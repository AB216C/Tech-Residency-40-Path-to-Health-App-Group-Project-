from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.users import repository, schemas, models

def create_user(db: Session, payload: schemas.UserCreate) -> models.User:
    # Pre-checks (good UX; still race-safe thanks to try/except below)
    if repository.get_by_username(db, payload.username):
        raise HTTPException(status_code=409, detail="Username already exists")
    if repository.get_by_email(db, payload.email):
        raise HTTPException(status_code=409, detail="Email already exists")

    # Create the row with all required fields
    user = models.User(
        username=payload.username,
        email=payload.email,
        first_name=payload.first_name,
        last_name=payload.last_name,
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        # Covers race conditions or any unique constraint violation
        raise HTTPException(status_code=409, detail="User with same username or email exists")
    db.refresh(user)
    return user

def list_users(db: Session, skip: int = 0, limit: int = 10) -> list[models.User]:
    
    return repository.list_users(db, skip, limit)
