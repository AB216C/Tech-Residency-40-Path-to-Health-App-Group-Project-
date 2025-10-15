from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class EntryCreate(BaseModel):
    text: Optional[str]
    captured_at: Optional[datetime] = None

class EntryOut(BaseModel):
    id: str
    user_id: str
    captured_at: datetime
    text: Optional[str] = None
