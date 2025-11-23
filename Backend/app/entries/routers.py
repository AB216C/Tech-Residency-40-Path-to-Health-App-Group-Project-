from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db
from app.entries.schemas import EntryCreate, EntryOut, EntryUpdate
from app.entries import service  

import logging
logger = logging.getLogger("app.entries")

router = APIRouter(prefix="/entries", tags=["entries"])


# GET /entries
@router.get("", response_model=List[EntryOut])
def list_entries(db: Session = Depends(get_db)):
    """
    Retrieve all entries that are not deleted.
    Delegates logic to the service layer, which enforces filtering and ownership.
    """
    logger.info("[LIST ENTRIES] Listing all non-deleted entries")
    entries = service.list_entries(db)
    logger.info(f"[LIST ENTRIES] returned={len(entries)} entries")
    return entries


# POST /entries
@router.post("", response_model=EntryOut, status_code=status.HTTP_201_CREATED)
def create_entry(body: EntryCreate, db: Session = Depends(get_db)):
    """
    Create a new entry.

    - Uses defaults for text/lang/captured_at if not provided.
    - Service layer handles validation and data persistence.
    """
    logger.info(f"[CREATE ENTRY] Incoming entry payload={body.model_dump(exclude_none=True)}")
    entry = service.create_entry(db, body)
    logger.info(f"[CREATE ENTRY] success id={entry.id}")
    return entry


# GET /entries/{entry_id}
@router.get("/{entry_id}", response_model=EntryOut)
def get_entry(entry_id: str, db: Session = Depends(get_db)):
    """
    Retrieve a single entry by its ID.

    - Raises 404 if not found.
    - Raises 410 if entry has been soft-deleted.
    - Raises 403 if user does not own the entry.
    """
    logger.info(f"[GET ENTRY] id={entry_id}")
    entry = service.get_entry(db, entry_id)
    logger.info(f"[GET ENTRY] success id={entry_id}")
    return entry


# PUT /entries/{entry_id}
@router.put("/{entry_id}", response_model=EntryOut)
def update_entry(entry_id: str, body: EntryUpdate, db: Session = Depends(get_db)):
    """
    Update an existing entry.

    - Raises 400 if no fields are provided.
    - Validates existence, deletion status, and ownership.
    - Returns the updated record.
    """
    logger.info(f"[UPDATE ENTRY] id={entry_id} fields={body.model_dump(exclude_unset=True)}")
    entry = service.update_entry(db, entry_id, body)
    logger.info(f"[UPDATE ENTRY] success id={entry_id}")
    return entry


# DELETE /entries/{entry_id}
@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_entry(entry_id: str, db: Session = Depends(get_db)):
    """
    Soft delete an entry.

    - Marks deleted_at timestamp instead of fully removing.
    - Idempotent: deleting again does not raise an error.
    - Returns HTTP 204 (no content).
    """
    logger.info(f"[DELETE ENTRY] id={entry_id}")
    service.delete_entry(db, entry_id)
    logger.info(f"[DELETE ENTRY] success id={entry_id}")
    return
