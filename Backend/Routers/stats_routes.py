from fastapi import APIRouter
from datetime import date, timedelta

# router for simple stats/trends (placeholder logic for now)
router = APIRouter(prefix="/v1/stats", tags=["stats"])

@router.get("/summary")
def summary(window: str = "week", from_: str | None = None, to: str | None = None):
    """
    summary counts (fake data for now)
    - window: day|week|month (later controls grouping)
    - from_/to: optional ISO dates; later used in SQL GROUP BY
    """
    return {
        "window": window,
        "top_symptoms": [
            {"symptom_id": "sym_fatigue", "count": 3},
            {"symptom_id": "sym_headache", "count": 2},
        ],
        "cooccurrence": [["sym_fatigue", "sym_headache", 2]],
    }

@router.get("/timeline")
def timeline(from_: date, to: date, symptom_id: str | None = None):
    """
    simple date buckets for charts (fake)
    - later: generate from entries table (GROUP BY day)
    """
    days = (to - from_).days + 1
    points = [{"date": (from_ + timedelta(days=i)).isoformat(), "count": (i % 2)} for i in range(max(0, days))]
    return {"points": points, "symptom_id": symptom_id}

@router.get("/cooccurrence")
def cooccurrence(window: str = "month", top: int = 10):
    """
    placeholder for "often seen together" pairs
    - later: compute from entry_symptoms pairs within a time window
    """
    return {"window": window, "pairs": [["sym_fatigue", "sym_headache", 3]][:top]}
