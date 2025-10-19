from sqlalchemy.orm import Session
from app.users import repository, schemas, models

def create_user(db: Session, payload: schemas.UserCreate) -> models.User:
    if repository.get_by_username(db, payload.username):
        raise ValueError("username_taken")
    return repository.create(db, payload)

def list_users(db: Session, skip: int = 0, limit: int = 10) -> list[models.User]:
    return repository.list_users(db, skip, limit)
