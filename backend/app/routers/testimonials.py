from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Annotated
from app.database import get_db
from app.auth import get_current_admin
from app.models.user import User
from app.models.testimonial import Testimonial
from app.schemas import TestimonialCreate, TestimonialUpdate, TestimonialResponse

router = APIRouter(prefix="/testimonials", tags=["testimonials"])


@router.get("", response_model=list[TestimonialResponse])
def get_testimonials(db: Session = Depends(get_db)):
    return (
        db.query(Testimonial)
        .filter(Testimonial.is_published == True)
        .order_by(Testimonial.sort_order, Testimonial.created_at.desc())
        .all()
    )


@router.get("/all", response_model=list[TestimonialResponse])
def get_all_testimonials(
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    return db.query(Testimonial).order_by(Testimonial.sort_order).all()


@router.post("", response_model=TestimonialResponse)
def create_testimonial(
    data: TestimonialCreate,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = Testimonial(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=TestimonialResponse)
def update_testimonial(
    item_id: int,
    data: TestimonialUpdate,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}")
def delete_testimonial(
    item_id: int,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    db.delete(item)
    db.commit()
    return {"message": "Deleted"}
