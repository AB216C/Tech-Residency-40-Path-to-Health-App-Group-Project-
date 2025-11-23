from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db
from app.users import service
from app.users.schemas import UserCreate, UserOut, UserUpdate

import logging
logger = logging.getLogger("app.users")

router = APIRouter(prefix="/users", tags=["users"])


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def create_user(body: UserCreate, db: Session = Depends(get_db)):
    """Create a new user."""
    logger.info(f"[CREATE USER] email={body.email}")
    user = service.create_user(db, body)
    logger.info(f"[CREATE USER] success id={user.id}")
    return user


@router.get("", response_model=List[UserOut])
def list_users(db: Session = Depends(get_db)):
    """List users (paged)."""
    logger.info("[LIST USERS] Request to list all users")
    users = service.list_users(db)
    logger.info(f"[LIST USERS] returned {len(users)} users")
    return users


@router.get("/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Retrieve a single user by id."""
    logger.info(f"[GET USER] id={user_id}")
    user = service.get_user(db, user_id)
    logger.info(f"[GET USER] success id={user_id}")
    return user


@router.put("/{user_id}", response_model=UserOut)
def update_user(user_id: int, body: UserUpdate, db: Session = Depends(get_db)):
    """Update existing user fields (partial allowed)."""

    # Pydantic v1 & v2 safe way to get only provided fields
    if hasattr(body, "model_dump"):
        fields = body.model_dump(exclude_unset=True)
    else:
        fields = body.dict(exclude_unset=True)

    logger.info(f"[UPDATE USER] id={user_id} fields={fields}")
    updated = service.update_user(db, user_id, body)
    logger.info(f"[UPDATE USER] success id={user_id}")
    return updated


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, db: Session = Depends(get_db)):
    """Soft-delete a user"""
    logger.info(f"[DELETE USER] id={user_id}")
    service.delete_user(db, user_id)
    logger.info(f"[DELETE USER] success id={user_id}")
    return
