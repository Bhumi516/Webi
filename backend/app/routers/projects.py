from fastapi import APIRouter, Depends, UploadFile, File, Form, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Annotated
from app.database import get_db
from app.auth import get_password_hash, get_user_by_email
from app.config import get_settings
from app.models.user import User, UserRole
from app.models.project import ProjectRequest, ProjectStatus
from app.models.file import ProjectFile
from app.schemas import ProjectRequestResponse
from app.services.email import notify_admin_new_project
from app.services.storage import save_upload

router = APIRouter(prefix="/projects", tags=["projects"])
settings = get_settings()


@router.post("/submit", response_model=ProjectRequestResponse)
async def submit_project_request(
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    full_name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    business_name: str = Form(...),
    business_category: str = Form(...),
    project_type: str = Form(...),
    preferred_style: str = Form(...),
    required_features: str = Form(...),
    project_description: str = Form(...),
    reference_website: str | None = Form(None),
    files: list[UploadFile] = File(default=[]),
):
    client = get_user_by_email(db, email)
    if not client:
        temp_password = get_password_hash(f"temp_{email}_{full_name}")
        client = User(
            email=email,
            full_name=full_name,
            phone=phone,
            hashed_password=temp_password,
            role=UserRole.client,
        )
        db.add(client)
        db.flush()

    project = ProjectRequest(
        client_id=client.id,
        full_name=full_name,
        email=email,
        phone=phone,
        business_name=business_name,
        business_category=business_category,
        project_type=project_type,
        preferred_style=preferred_style,
        required_features=required_features,
        project_description=project_description,
        reference_website=reference_website or None,
        status=ProjectStatus.received,
    )
    db.add(project)
    db.flush()

    for upload in files:
        if upload.filename:
            filename, original_name, file_size = await save_upload(upload)
            project_file = ProjectFile(
                project_id=project.id,
                uploaded_by_id=client.id,
                filename=filename,
                original_name=original_name,
                file_path=filename,
                file_size=file_size,
            )
            db.add(project_file)

    db.commit()
    db.refresh(project)

    background_tasks.add_task(
        notify_admin_new_project,
        settings.admin_email,
        {
            "full_name": full_name,
            "email": email,
            "phone": phone,
            "business_name": business_name,
            "project_type": project_type,
            "project_description": project_description,
        },
    )

    return project
