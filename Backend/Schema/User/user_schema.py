from pydantic import BaseModel, EmailStr
from typing import Optional

class UserCreate(BaseModel):
    email: EmailStr
    username: str

class UserOut(BaseModel):
    id: str
    email: EmailStr
    username: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
