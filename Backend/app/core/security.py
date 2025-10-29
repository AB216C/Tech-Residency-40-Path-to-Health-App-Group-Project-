from fastapi.params import Depends
from typing_extensions import Annotated
from fastapi import APIRouter, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel
from starlette.responses import RedirectResponse
from jose import ExpiredSignatureError, JWSError, JWTError, jwt, jws
from jose.exceptions import JWTClaimsError
import requests

router = APIRouter(prefix="/auth", tags=["auth"])

jwks_endpoint = "https://dev-2siyddrbx6u3mzlq.us.auth0.com/.well-known/jwks.json"

jwks = requests.get(jwks_endpoint).json()["keys"]

security = HTTPBearer()


def find_public_key(kid):
    for key in jwks:
        if key["kid"] == kid:
            return key

def validate_token(credentials: Annotated[HTTPAuthorizationCredentials, Depends(security)]):
    try: 
        unverified_token = jws.get_unverified_header(credentials.credentials)
        public_key = find_public_key(unverified_token["kid"])
        token_payload = jwt.decode(
            token=credentials.credentials,
            key=public_key,
            audience="https://apithreats.com/api/elre",
            algorithms="RS256", 
    )
        return UserClaims(
            sub=token_payload["sub"], 
            permissions=token_payload["permissions"]
    )
    except (
        ExpiredSignatureError, 
        JWTClaimsError,
        JWSError,
        JWTError,
    ) as error:
        return HTTPException(status_code=401, detail=str(error))

class UserClaims(BaseModel):
    sub: str
    permissions: list[str]

    
@router.get("/protected")
def protected(user_claims: UserClaims = Depends(validate_token)):
    return user_claims

@router.get("/login")
def login():
    return RedirectResponse(
        "https://dev-2siyddrbx6u3mzlq.us.auth0.com/authorize"
        "?response_type=code"
        "&client_id=lAU215KbpDsBudRB7WBCT0buhCVCUdKU"
        "&redirect_uri=http://localhost:8000/docs"
        "&scope=offline_access openid profile email"
        "&audience=https://apithreats.com/api/elre"
    )

@router.get("/logout")
def logout():
    return RedirectResponse(
        "https://dev-2siyddrbx6u3mzlq.us.auth0.com/logout"
        "?returnTo=http://localhost:8000/docs"
        "&client_id=lAU215KbpDsBudRB7WBCT0buhCVCUdKU"
    )
   
@router.get("/token")
def get_access_token(code: str):
    payload = (
        "grant_type=authorization_code"
        "&client_id=lAU215KbpDsBudRB7WBCT0buhCVCUdKU"
        "&client_secret=HppKk-YH_DMU7ggR20Z_HaaJSNVQGKnT_iAIcDdRQ5BwfRSajND-YZCBHvy6twc5"
        f"&code={code}"
        f"&redirect_uri=http://localhost:8000/docs"
    )
    
    headers = {"content-type": "application/x-www-form-urlencoded"}
    response = requests.post(
        "https://dev-2siyddrbx6u3mzlq.us.auth0.com/oauth/token",
        payload,
        headers=headers
    )
    return response.json()