import secrets
import string
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Annotated
from pydantic import BaseModel
from app.database import get_db
from app.auth import get_current_user, get_current_admin, get_current_client, get_password_hash
from app.models.user import User, UserRole
from app.models.project import ProjectRequest, ProjectStatus
from app.models.message import Message
from app.models.file import ProjectFile
from app.schemas import (
    ProjectRequestResponse,
    ProjectStatusUpdate,
    ProjectAcceptUpdate,
    MessageCreate,
    MessageResponse,
    FileResponse,
)
from app.services.email import notify_client_project_update
from app.services.storage import save_upload

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


class AcceptResponse(BaseModel):
    project: ProjectRequestResponse
    client_password: str | None = None


def _generate_password(length: int = 12) -> str:
    alphabet = string.ascii_letters + string.digits
    return ''.join(secrets.choice(alphabet) for _ in range(length))


def _message_response(msg: Message) -> MessageResponse:
    return MessageResponse(
        id=msg.id,
        project_id=msg.project_id,
        sender_id=msg.sender_id,
        sender_name=msg.sender.full_name if msg.sender else "Unknown",
        content=msg.content,
        is_from_admin=msg.is_from_admin,
        created_at=msg.created_at,
    )


def _file_response(f: ProjectFile) -> FileResponse:
    return FileResponse(
        id=f.id,
        project_id=f.project_id,
        filename=f.filename,
        original_name=f.original_name,
        file_size=f.file_size,
        uploaded_by_name=f.uploaded_by.full_name if f.uploaded_by else "Unknown",
        created_at=f.created_at,
    )


# Client endpoints
@router.get("/client/projects", response_model=list[ProjectRequestResponse])
def get_client_projects(
    current_user: Annotated[User, Depends(get_current_client)],
    db: Session = Depends(get_db),
):
    return (
        db.query(ProjectRequest)
        .filter(ProjectRequest.client_id == current_user.id)
        .order_by(ProjectRequest.created_at.desc())
        .all()
    )


@router.get("/client/projects/{project_id}", response_model=ProjectRequestResponse)
def get_client_project(
    project_id: int,
    current_user: Annotated[User, Depends(get_current_client)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(
        ProjectRequest.id == project_id,
        ProjectRequest.client_id == current_user.id,
    ).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.get("/client/projects/{project_id}/messages", response_model=list[MessageResponse])
def get_client_messages(
    project_id: int,
    current_user: Annotated[User, Depends(get_current_client)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(
        ProjectRequest.id == project_id,
        ProjectRequest.client_id == current_user.id,
    ).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    messages = db.query(Message).filter(Message.project_id == project_id).order_by(Message.created_at).all()
    return [_message_response(m) for m in messages]


@router.post("/client/projects/{project_id}/messages", response_model=MessageResponse)
def client_send_message(
    project_id: int,
    data: MessageCreate,
    current_user: Annotated[User, Depends(get_current_client)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(
        ProjectRequest.id == project_id,
        ProjectRequest.client_id == current_user.id,
    ).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    if project.is_accepted is False:
        raise HTTPException(status_code=403, detail="Project was not accepted")

    msg = Message(
        project_id=project_id,
        sender_id=current_user.id,
        content=data.content,
        is_from_admin=False,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return _message_response(msg)


@router.post("/client/projects/{project_id}/files", response_model=FileResponse)
async def client_upload_file(
    project_id: int,
    file: UploadFile = File(...),
    current_user: Annotated[User, Depends(get_current_client)] = None,
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(
        ProjectRequest.id == project_id,
        ProjectRequest.client_id == current_user.id,
    ).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    filename, original_name, file_size = await save_upload(file)
    project_file = ProjectFile(
        project_id=project_id,
        uploaded_by_id=current_user.id,
        filename=filename,
        original_name=original_name,
        file_path=filename,
        file_size=file_size,
    )
    db.add(project_file)
    db.commit()
    db.refresh(project_file)
    return _file_response(project_file)


@router.get("/client/projects/{project_id}/files", response_model=list[FileResponse])
def get_client_files(
    project_id: int,
    current_user: Annotated[User, Depends(get_current_client)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(
        ProjectRequest.id == project_id,
        ProjectRequest.client_id == current_user.id,
    ).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    files = db.query(ProjectFile).filter(ProjectFile.project_id == project_id).all()
    return [_file_response(f) for f in files]


# Admin endpoints
@router.get("/admin/projects", response_model=list[ProjectRequestResponse])
def get_all_projects(
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    return db.query(ProjectRequest).order_by(ProjectRequest.created_at.desc()).all()


@router.patch("/admin/projects/{project_id}/status", response_model=ProjectRequestResponse)
async def update_project_status(
    project_id: int,
    data: ProjectStatusUpdate,
    background_tasks: BackgroundTasks,
    current_user: Annotated[User, Depends(get_current_admin)] = None,
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    project.status = data.status
    db.commit()
    db.refresh(project)
    background_tasks.add_task(notify_client_project_update, project.email, data.status.value)
    return project


@router.patch("/admin/projects/{project_id}/accept", response_model=AcceptResponse)
def accept_reject_project(
    project_id: int,
    data: ProjectAcceptUpdate,
    current_user: Annotated[User, Depends(get_current_admin)] = None,
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    project.is_accepted = data.is_accepted
    client_password = None

    if not data.is_accepted:
        project.status = ProjectStatus.rejected
    else:
        project.status = ProjectStatus.under_discussion
        if project.client_id:
            client = db.query(User).filter(User.id == project.client_id).first()
            if client:
                client_password = _generate_password()
                client.hashed_password = get_password_hash(client_password)

    db.commit()
    db.refresh(project)
    return AcceptResponse(project=project, client_password=client_password)


@router.get("/admin/projects/{project_id}/messages", response_model=list[MessageResponse])
def get_admin_messages(
    project_id: int,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    messages = db.query(Message).filter(Message.project_id == project_id).order_by(Message.created_at).all()
    return [_message_response(m) for m in messages]


@router.post("/admin/projects/{project_id}/messages", response_model=MessageResponse)
def admin_send_message(
    project_id: int,
    data: MessageCreate,
    current_user: Annotated[User, Depends(get_current_admin)] = None,
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    msg = Message(
        project_id=project_id,
        sender_id=current_user.id,
        content=data.content,
        is_from_admin=True,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return _message_response(msg)


@router.post("/admin/projects/{project_id}/files", response_model=FileResponse)
async def admin_upload_file(
    project_id: int,
    file: UploadFile = File(...),
    current_user: Annotated[User, Depends(get_current_admin)] = None,
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    filename, original_name, file_size = await save_upload(file)
    project_file = ProjectFile(
        project_id=project_id,
        uploaded_by_id=current_user.id,
        filename=filename,
        original_name=original_name,
        file_path=filename,
        file_size=file_size,
    )
    db.add(project_file)
    db.commit()
    db.refresh(project_file)
    return _file_response(project_file)


@router.get("/admin/projects/{project_id}/files", response_model=list[FileResponse])
def get_admin_files(
    project_id: int,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    project = db.query(ProjectRequest).filter(ProjectRequest.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    files = db.query(ProjectFile).filter(ProjectFile.project_id == project_id).all()
    return [_file_response(f) for f in files]
