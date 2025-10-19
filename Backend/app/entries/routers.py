from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from app.api.deps import get_db
from app.entries.schemas import EntryCreate, EntryOut

router = APIRouter(prefix="/v1/entries", tags=["entries"])

# temporary in-memory store until DB models are added
_ENTRIES: dict[str, dict] = {}

def _new_id() -> str:
    return f"ent_{len(_ENTRIES) + 1}"

@router.get("", response_model=List[EntryOut])
def list_entries(db: Session = Depends(get_db)):
    return [EntryOut(**v) for v in _ENTRIES.values() if not v.get("deleted_at")]

@router.post("", response_model=EntryOut, status_code=201)
def create_entry(body: EntryCreate, db: Session = Depends(get_db)):
    ent_id = _new_id()
    rec = {
        "id": ent_id,
        "user_id": "usr_1",  # replace with authenticated user later
        "captured_at": (body.captured_at or datetime.utcnow()).isoformat(),
        "text": body.text or "",
        "lang": body.lang or "en",
        "deleted_at": None,
    }
    _ENTRIES[ent_id] = rec
    return EntryOut(**rec)

@router.get("/{entry_id}", response_model=EntryOut)
def get_entry(entry_id: str, db: Session = Depends(get_db)):
    rec = _ENTRIES.get(entry_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Entry not found")
    if rec.get("deleted_at"):
        raise HTTPException(status_code=410, detail="Entry deleted")
    return EntryOut(**rec)
