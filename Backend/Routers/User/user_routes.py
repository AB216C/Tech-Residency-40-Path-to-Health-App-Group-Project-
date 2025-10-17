from fastapi import APIRouter, Depends, HTTPException
from Schema.User.user_schema import UserCreate, UserOut, UserUpdate, UserPut

# router for user-related endpoints
router = APIRouter(prefix="/v1", tags=["users"])

# temp in-memory "user" until we wire up Auth0 + DB
# NOTE: this is just so routes work and /docs is testable
_FAKE_USER = {"id": "usr_1", "email": "demo@example.com", "username": "demo"}

def current_user():
    # TODO: replace with real JWT/Auth0 validation and lookup
    # idea: decode token -> get sub -> map to users table
    return _FAKE_USER

@router.post("/users", response_model=UserOut)
def create_user(body: UserCreate):
    # create/ensure a user exists (placeholder behavior)
    # later: insert/find in DB based on Auth0 sub/email
    global _FAKE_USER
    _FAKE_USER = {"id": "usr_1", "email": body.email, "username": body.username}
    return _FAKE_USER

@router.get("/me", response_model=UserOut)
def get_me(user=Depends(current_user)):
    # return the "current" user (pulled from token later)
    return user

@router.patch("/me", response_model=UserOut)
def patch_me(body: UserUpdate, user=Depends(current_user)):
    # partial update for the current user (PATCH = only update what’s sent)
    if body.username is not None:
        user["username"] = body.username
    if body.email is not None:
        # EmailStr comes in as a pydantic type; cast to str for JSON
        user["email"] = str(body.email)
    return user

@router.put("/users/{user_id}", response_model=UserOut)
def put_user(user_id: str, body: UserPut, user=Depends(current_user)):
    # full replace for a user record (PUT)
    # simple rule for now: only allow self-update (no admin yet)
    if user_id != user["id"]:
        raise HTTPException(status_code=403, detail="forbidden")
    user["email"] = str(body.email)
    user["username"] = body.username
    return user
