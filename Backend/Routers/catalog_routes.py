from fastapi import APIRouter
from typing import List

# router for the canonical symptom catalog (ICD-aligned later)
router = APIRouter(prefix="/v1/catalog", tags=["catalog"])

# small fake catalog so the UI/docs have something to show
_FAKE_CATALOG = [
    {"symptom_id": "sym_fatigue", "icd_code": "MB26.0", "label": {"en": "Fatigue", "tr": "Yorgunluk"}},
    {"symptom_id": "sym_headache", "icd_code": "MB20.1", "label": {"en": "Headache", "tr": "Baş ağrısı"}},
]

@router.get("/symptoms")
def search_symptoms(q: str = "", lang: str = "en", limit: int = 10):
    """
    naive search over fake catalog; later this will hit Postgres + pgvector
    q matches english/turkish labels or code; limit caps results
    """
    ql = (q or "").lower()
    results: List[dict] = []
    for s in _FAKE_CATALOG:
        haystack = f"{s['label'].get('en','')} {s['label'].get('tr','')} {s.get('icd_code','')}".lower()
        if ql in haystack:
            results.append(s)
        if len(results) >= limit:
            break
    return {"matches": results}

@router.get("/symptoms/{code_or_id}")
def get_symptom(code_or_id: str):
    # find by internal id or icd_code
    for s in _FAKE_CATALOG:
        if s["symptom_id"] == code_or_id or s.get("icd_code") == code_or_id:
            return s
    return {"error": "not found"}  # simple placeholder; later raise 404
