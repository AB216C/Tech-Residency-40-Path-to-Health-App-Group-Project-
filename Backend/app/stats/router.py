from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.deps import get_db

router = APIRouter(prefix="/v1/stats", tags=["stats"])

@router.get("/summary")
def summary(window: str = "week", db: Session = Depends(get_db)):
    return {"window": window, "top_symptoms": []}

@router.get("/timeline")
def timeline(from_: str, to: str, symptom_id: str | None = None, db: Session = Depends(get_db)):
    return {"points": []}

@router.get("/cooccurrence")
def cooccurrence(window: str = "month", top: int = 10, db: Session = Depends(get_db)):
    return {"window": window, "pairs": []}
