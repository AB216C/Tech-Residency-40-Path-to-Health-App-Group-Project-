from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db, get_current_user  # importing auth dependency
from app.users import service
from app.users.schemas import UserCreate, UserOut, UserUpdate

router = APIRouter(
    prefix="/users",
    tags=["users"],
    dependencies=[Depends(get_current_user)],  # makes swagger show auth
)


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def create_user(body: UserCreate, db: Session = Depends(get_db)):
    """Create a new user."""
    user = service.create_user(db, body)
    return user


@router.get("", response_model=List[UserOut])
def list_users(db: Session = Depends(get_db)):
    """List users (paged)."""
    return service.list_users(db)


@router.get("/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Retrieve a single user by id."""
    return service.get_user(db, user_id)


@router.put("/{user_id}", response_model=UserOut)
def update_user(user_id: int, body: UserUpdate, db: Session = Depends(get_db)):
    """Update existing user fields (partial allowed)."""
    return service.update_user(db, user_id, body)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, db: Session = Depends(get_db)):
    """Soft-delete a user."""
    service.delete_user(db, user_id)
    return
