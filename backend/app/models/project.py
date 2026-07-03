import enum
from datetime import datetime
from sqlalchemy import String, DateTime, Enum, ForeignKey, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class ProjectStatus(str, enum.Enum):
    received = "Received"
    under_discussion = "Under Discussion"
    in_progress = "In Progress"
    review = "Review"
    completed = "Completed"
    rejected = "Rejected"


class ProjectRequest(Base):
    __tablename__ = "project_requests"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    client_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    full_name: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255), index=True)
    phone: Mapped[str] = mapped_column(String(50))
    business_name: Mapped[str] = mapped_column(String(255))
    business_category: Mapped[str] = mapped_column(String(255))
    project_type: Mapped[str] = mapped_column(String(255))
    preferred_style: Mapped[str] = mapped_column(String(255))
    required_features: Mapped[str] = mapped_column(Text)
    project_description: Mapped[str] = mapped_column(Text)
    reference_website: Mapped[str | None] = mapped_column(String(500), nullable=True)
    status: Mapped[ProjectStatus] = mapped_column(Enum(ProjectStatus), default=ProjectStatus.received)
    is_accepted: Mapped[bool | None] = mapped_column(Boolean, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    client = relationship("User", back_populates="project_requests")
    messages: Mapped[list["Message"]] = relationship(back_populates="project", cascade="all, delete-orphan")
    files: Mapped[list["ProjectFile"]] = relationship(back_populates="project", cascade="all, delete-orphan")
