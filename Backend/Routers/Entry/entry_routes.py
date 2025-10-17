from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
from Schema.Entries.entry_schema import EntryCreate, EntryOut, EntryPut

# Router for entry-related endpoints
router = APIRouter(prefix="/v1/entries", tags=["entries"])

# temp in-memory "database" for now (replace later with Postgres)
_ENTRIES: dict[str, dict] = {}

def _new_id():
    # quick helper to make fake entry IDs like ent_1, ent_2, etc.
    return f"ent_{len(_ENTRIES) + 1}"

@router.get("", response_model=List[EntryOut])
def list_entries():
    # returns all active (non-deleted) entries
    return [EntryOut(**v) for v in _ENTRIES.values() if not v.get("deleted_at")]

@router.post("", response_model=EntryOut, status_code=201)
def create_entry(entry: EntryCreate):
    # create new entry (using schema for validation)
    # TODO: connect to real DB + link to authenticated user later
    ent_id = _new_id()
    record = {
        "id": ent_id,
        "user_id": "usr_1",
        "captured_at": (entry.captured_at or datetime.utcnow()).isoformat(),
        "text": entry.text or "",
        "lang": entry.lang,
        "deleted_at": None,
    }
    _ENTRIES[ent_id] = record
    return EntryOut(**record)

@router.get("/{entry_id}", response_model=EntryOut)
def get_entry(entry_id: str):
    # return one entry by ID
    # 404 if not found, 410 if deleted
    rec = _ENTRIES.get(entry_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Entry not found")
    if rec.get("deleted_at"):
        raise HTTPException(status_code=410, detail="Entry deleted")
    return EntryOut(**rec)

@router.put("/{entry_id}", response_model=EntryOut)
def put_entry(entry_id: str, body: EntryPut):
    # full update (PUT) — replace entry fields if they exist
    rec = _ENTRIES.get(entry_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Entry not found")
    if rec.get("deleted_at"):
        raise HTTPException(status_code=410, detail="Entry deleted")

    if body.text is not None:
        rec["text"] = body.text
    if body.captured_at is not None:
        rec["captured_at"] = body.captured_at.isoformat()
    if body.lang is not None:
        rec["lang"] = body.lang

    return EntryOut(**rec)

@router.delete("/{entry_id}", status_code=204)
def soft_delete_entry(entry_id: str):
    # mark entry as deleted instead of removing it completely
    rec = _ENTRIES.get(entry_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Entry not found")
    rec["deleted_at"] = datetime.utcnow().isoformat()
    return

@router.post("/{entry_id}/restore", response_model=EntryOut)
def restore_entry(entry_id: str):
    # restore a soft-deleted entry
    rec = _ENTRIES.get(entry_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Entry not found")
    rec["deleted_at"] = None
    return EntryOut(**rec)
