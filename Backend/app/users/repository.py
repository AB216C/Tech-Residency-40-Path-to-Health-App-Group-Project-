from sqlalchemy.orm import Session
from app.users import models, schemas

def get_by_username(db: Session, username: str) -> models.User | None:
    return db.query(models.User).filter(models.User.username == username).first()

def create(db: Session, payload: schemas.UserCreate) -> models.User:
    user = models.User(username=payload.username, email=payload.email)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def list_users(db: Session, skip: int = 0, limit: int = 10) -> list[models.User]:
    return db.query(models.User).offset(skip).limit(limit).all()
