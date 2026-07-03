from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import Annotated
from app.database import get_db
from app.auth import get_current_admin
from app.config import get_settings
from app.models.user import User
from app.models.portfolio import PortfolioItem
from app.schemas import PortfolioCreate, PortfolioUpdate, PortfolioResponse

router = APIRouter(prefix="/portfolio", tags=["portfolio"])
settings = get_settings()


@router.get("", response_model=list[PortfolioResponse])
def get_portfolio(db: Session = Depends(get_db)):
    return (
        db.query(PortfolioItem)
        .filter(PortfolioItem.is_published == True)
        .order_by(PortfolioItem.sort_order, PortfolioItem.created_at.desc())
        .all()
    )


@router.get("/all", response_model=list[PortfolioResponse])
def get_all_portfolio(
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    return db.query(PortfolioItem).order_by(PortfolioItem.sort_order).all()


@router.post("", response_model=PortfolioResponse)
def create_portfolio(
    data: PortfolioCreate,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = PortfolioItem(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=PortfolioResponse)
def update_portfolio(
    item_id: int,
    data: PortfolioUpdate,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = db.query(PortfolioItem).filter(PortfolioItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Portfolio item not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}")
def delete_portfolio(
    item_id: int,
    current_user: Annotated[User, Depends(get_current_admin)],
    db: Session = Depends(get_db),
):
    item = db.query(PortfolioItem).filter(PortfolioItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Portfolio item not found")
    db.delete(item)
    db.commit()
    return {"message": "Deleted"}
