from pydantic import BaseModel, EmailStr
from typing import Optional

# Schema for creating a user
class UserCreate(BaseModel):
    email: EmailStr
    username: str

# Schema for returning a user (to the client)
class UserOut(BaseModel):
    id: str
    email: EmailStr
    username: str

# Schema for partial user update (PATCH)
class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None

# Schema for full replacement (PUT)
class UserPut(BaseModel):
    email: EmailStr
    username: str
