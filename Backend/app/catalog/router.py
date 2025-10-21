from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.deps import get_db

router = APIRouter(prefix="/v1/catalog", tags=["catalog"])

@router.get("/symptoms")
def search_symptoms(q: str = "", limit: int = 10, db: Session = Depends(get_db)):
    # placeholder - will query ICD table later
    return {"matches": []}

@router.get("/symptoms/{code_or_id}")
def get_symptom(code_or_id: str, db: Session = Depends(get_db)):
    return {"symptom_id": code_or_id, "label": {"en": "TBD"}}
