from datetime import datetime
from pydantic import BaseModel, EmailStr, Field
from app.models.user import UserRole
from app.models.project import ProjectStatus


# Auth
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: int | None = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    phone: str | None = None


class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    phone: str | None
    role: UserRole
    created_at: datetime

    class Config:
        from_attributes = True


# Project Request
class ProjectRequestCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    phone: str = Field(..., min_length=5, max_length=50)
    business_name: str = Field(..., min_length=2, max_length=255)
    business_category: str = Field(..., min_length=2, max_length=255)
    project_type: str = Field(..., min_length=2, max_length=255)
    preferred_style: str = Field(..., min_length=2, max_length=255)
    required_features: str = Field(..., min_length=10)
    project_description: str = Field(..., min_length=20)
    reference_website: str | None = None


class ProjectRequestResponse(BaseModel):
    id: int
    full_name: str
    email: str
    phone: str
    business_name: str
    business_category: str
    project_type: str
    preferred_style: str
    required_features: str
    project_description: str
    reference_website: str | None
    status: ProjectStatus
    is_accepted: bool | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ProjectStatusUpdate(BaseModel):
    status: ProjectStatus


class ProjectAcceptUpdate(BaseModel):
    is_accepted: bool


# Messages
class MessageCreate(BaseModel):
    content: str = Field(..., min_length=1, max_length=5000)


class MessageResponse(BaseModel):
    id: int
    project_id: int
    sender_id: int
    sender_name: str
    content: str
    is_from_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Portfolio
class PortfolioCreate(BaseModel):
    title: str
    category: str
    description: str
    image_url: str
    live_demo_url: str | None = None
    technologies: str | None = None
    is_published: bool = True
    sort_order: int = 0


class PortfolioUpdate(BaseModel):
    title: str | None = None
    category: str | None = None
    description: str | None = None
    image_url: str | None = None
    live_demo_url: str | None = None
    technologies: str | None = None
    is_published: bool | None = None
    sort_order: int | None = None


class PortfolioResponse(BaseModel):
    id: int
    title: str
    category: str
    description: str
    image_url: str
    live_demo_url: str | None
    technologies: str | None
    is_published: bool
    sort_order: int
    created_at: datetime

    class Config:
        from_attributes = True


# Testimonials
class TestimonialCreate(BaseModel):
    client_name: str
    company: str
    review: str
    rating: int = Field(default=5, ge=1, le=5)
    photo_url: str | None = None
    is_published: bool = True
    sort_order: int = 0


class TestimonialUpdate(BaseModel):
    client_name: str | None = None
    company: str | None = None
    review: str | None = None
    rating: int | None = Field(default=None, ge=1, le=5)
    photo_url: str | None = None
    is_published: bool | None = None
    sort_order: int | None = None


class TestimonialResponse(BaseModel):
    id: int
    client_name: str
    company: str
    review: str
    rating: int
    photo_url: str | None
    is_published: bool
    sort_order: int
    created_at: datetime

    class Config:
        from_attributes = True


# Contact
class ContactCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    phone: str | None = None
    subject: str = Field(..., min_length=2, max_length=255)
    message: str = Field(..., min_length=10)


class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None
    subject: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Files
class FileResponse(BaseModel):
    id: int
    project_id: int
    filename: str
    original_name: str
    file_size: int
    uploaded_by_name: str
    created_at: datetime

    class Config:
        from_attributes = True
