from fastapi import APIRouter

router = APIRouter(prefix="/v1/catalog", tags=["catalog"])

@router.get("/symptoms")
def search_symptoms(q: str = "", limit: int = 10):
    # placeholder search
    return {"matches": []}

@router.get("/symptoms/{code_or_id}")
def get_symptom(code_or_id: str):
    # placeholder detail
    return {"symptom_id": code_or_id, "label": {"en": "TBD"}}
