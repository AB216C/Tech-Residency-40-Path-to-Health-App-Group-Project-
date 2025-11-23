from fastapi import APIRouter, Depends, status, Request
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db, get_current_user  # importing auth dependency
from app.users import service
from app.users.schemas import UserCreate, UserOut, UserUpdate
from app.core.security import Limiter, UserClaims, get_remote_address, validate_token

router = APIRouter(
    prefix="/users",
    tags=["users"],
    dependencies=[Depends(get_current_user)],  # makes swagger show auth
)


limiter = Limiter(key_func=get_remote_address)


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def create_user(
    request: Request,
    body: UserCreate,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """Create a new user."""
    user = service.create_user(db, body)
    return user


@router.get("", response_model=List[UserOut])
@limiter.limit("5/minute")
def list_users(
    request: Request,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """List users (paged)."""
    return service.list_users(db)


@router.get("/{user_id}", response_model=UserOut)
@limiter.limit("5/minute")
def get_user(
    request: Request,
    user_id: int,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """Retrieve a single user by id."""
    return service.get_user(db, user_id)


@router.put("/{user_id}", response_model=UserOut)
@limiter.limit("5/minute")
def update_user(
    request: Request,
    user_id: int,
    body: UserUpdate,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
    
):
    """Update existing user fields (partial allowed)."""
    return service.update_user(db, user_id, body)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("5/minute")
def delete_user(
    request: Request,
    user_id: int,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """Soft-delete a user"""
    service.delete_user(db, user_id)
    return

@router.get("/auth/{auth_id}", response_model=UserOut)
@limiter.limit("5/minute")
def get_user_by_auth_id(
    request: Request,
    auth_id: str,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """Retrieve a single user by Auth0 ID."""
    user = service.get_by_auth_id(db, auth_id)
    if not user:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.delete("/auth/{auth_id}", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("5/minute")
def delete_user_by_auth_id(
    request: Request,
    auth_id: str,
    db: Session = Depends(get_db),
    user_claims: UserClaims = Depends(validate_token),
):
    """Soft-delete a user by Auth0 ID."""
    success = service.soft_delete_by_auth_id(db, auth_id)
    if not success:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="User not found")
    return
