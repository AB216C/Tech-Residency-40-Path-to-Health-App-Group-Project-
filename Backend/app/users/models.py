from sqlalchemy import Column, Integer, String, DateTime, func
from app.db.base import Base  # whatever your Base is imported from

class User(Base):
    __tablename__ = "users"
    __table_args__ = {"schema": "app"}  # 👈 point SQLAlchemy at app.users

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
