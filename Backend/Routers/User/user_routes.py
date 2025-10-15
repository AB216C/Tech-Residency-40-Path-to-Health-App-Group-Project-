from fastapi import APIRouter, Depends
from Schema.User.user_schema import UserCreate, UserOut, UserUpdate

router = APIRouter(prefix="/v1", tags=["users"])

# Temporary "fake" data for now until DB is wired up
_FAKE_USER = {"id": "usr_1", "email": "demo@example.com", "username": "demo"}

def current_user():
    # In future: replace with Auth0 verification or token check
    return _FAKE_USER

@router.post("/users", response_model=UserOut)
def create_user(body: UserCreate):
    global _FAKE_USER
    _FAKE_USER = {"id": "usr_1", "email": body.email, "username": body.username}
    return _FAKE_USER

@router.get("/me", response_model=UserOut)
def get_me(user=Depends(current_user)):
    return user

@router.patch("/me", response_model=UserOut)
def update_me(body: UserUpdate, user=Depends(current_user)):
    if body.username:
        user["username"] = body.username
    return user
