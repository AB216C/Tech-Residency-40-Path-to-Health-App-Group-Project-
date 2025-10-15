from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime

router = APIRouter(prefix="/v1/entries", tags=["entries"])

_ENTRIES = {}  # placeholder until DB model is connected

def _new_id():
    return f"ent_{len(_ENTRIES) + 1}"

@router.get("", response_model=List[dict])
def list_entries():
    return [v for v in _ENTRIES.values() if not v.get("deleted_at")]

@router.post("", response_model=dict, status_code=201)
def create_entry(entry: dict):
    ent_id = _new_id()
    record = {
        "id": ent_id,
        "user_id": "usr_1",  # temp static user
        "captured_at": datetime.utcnow().isoformat(),
        "text": entry.get("text", ""),
        "deleted_at": None,
    }
    _ENTRIES[ent_id] = record
    return record

@router.delete("/{entry_id}", status_code=204)
def soft_delete_entry(entry_id: str):
    entry = _ENTRIES.get(entry_id)
    if not entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    entry["deleted_at"] = datetime.utcnow().isoformat()
