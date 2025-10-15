from fastapi import APIRouter

router = APIRouter(prefix="/v1/stats", tags=["stats"])

@router.get("/summary")
def summary(window: str = "week"):
    return {"window": window, "top_symptoms": []}

@router.get("/timeline")
def timeline(from_: str, to: str, symptom_id: str | None = None):
    return {"points": []}

@router.get("/cooccurrence")
def cooccurrence(window: str = "month", top: int = 10):
    return {"window": window, "pairs": []}
