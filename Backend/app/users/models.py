from sqlalchemy import Column, Integer, String, DateTime,TIMESTAMP, text, func
from app.db.base import Base  # whatever your Base is imported from

class User(Base):
    __tablename__ = "users"
    __table_args__ = {"schema": "app"}

    id = Column(Integer, primary_key=True, index=True)

    # Required fields (DB enforces NOT NULL)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)

    email = Column(String(255), unique=True, index=True, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(TIMESTAMP(timezone=True), server_default=text('now()'), onupdate=text('now()'))
