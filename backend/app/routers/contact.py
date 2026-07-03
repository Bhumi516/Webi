from fastapi import APIRouter, Depends, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Annotated
from app.database import get_db
from app.auth import get_current_admin
from app.config import get_settings
from app.models.user import User
from app.models.contact import ContactSubmission
from app.schemas import ContactCreate, ContactResponse
from app.services.email import notify_admin_contact

router = APIRouter(prefix="/contact", tags=["contact"])
settings = get_settings()


@router.post("", response_model=ContactResponse)
async def submit_contact(
    data: ContactCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    submission = ContactSubmission(**data.model_dump())
    db.add(submission)
    db.commit()
    db.refresh(submission)
    background_tasks.add_task(
        notify_admin_contact,
        settings.admin_email,
        data.model_dump(),
    )
    return submission


@router.get("/submissions", response_model=list[ContactResponse])
def get_contact_submissions(
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    return db.query(ContactSubmission).order_by(ContactSubmission.created_at.desc()).all()
