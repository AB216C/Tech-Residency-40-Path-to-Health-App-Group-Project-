# app/entries/router.py

from fastapi import APIRouter, Depends, status, Request
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db
from app.entries.schemas import EntryCreate, EntryOut, EntryUpdate
from app.entries import service

# Security + Rate limiting
from app.core.security import Limiter, UserClaims, get_remote_address, validate_token

router = APIRouter(prefix="/entries", tags=["entries"])

limiter = Limiter(key_func=get_remote_address)


# GET /entries
@router.get("", response_model=List[EntryOut])
@limiter.limit("10/minute")
def list_entries(
    request: Request,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """
    Retrieve all entries that are not deleted.
    Delegates logic to the service layer, which enforces filtering and ownership.
    """
    return service.list_entries(db)


# POST /entries
@router.post("", response_model=EntryOut, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/minute")
def create_entry(
    request: Request,
    body: EntryCreate,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """
    Create a new entry.
    - Uses defaults for text/lang/captured_at if not provided.
    - Service layer handles validation and persistence.
    """
    return service.create_entry(db, body)


# GET /entries/{entry_id}
@router.get("/{entry_id}", response_model=EntryOut)
@limiter.limit("20/minute")
def get_entry(
    request: Request,
    entry_id: str,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """
    Retrieve a single entry.
    - Raises 404 if not found.
    - Raises 410 if deleted.
    - Raises 403 if unauthorized.
    """
    return service.get_entry(db, entry_id)


# PUT /entries/{entry_id}
@router.put("/{entry_id}", response_model=EntryOut)
@limiter.limit("10/minute")
def update_entry(
    request: Request,
    entry_id: str,
    body: EntryUpdate,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """
    Update an existing entry.
    """
    return service.update_entry(db, entry_id, body)


# DELETE /entries/{entry_id}
@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("5/minute")
def delete_entry(
    request: Request,
    entry_id: str,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """
    Soft delete an entry.
    """
    service.delete_entry(db, entry_id)
    return
