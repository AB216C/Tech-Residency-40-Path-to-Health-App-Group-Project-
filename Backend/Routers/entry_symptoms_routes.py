from fastapi import APIRouter
from typing import List, Dict

# router for linking symptoms to a specific entry
router = APIRouter(prefix="/v1/entries", tags=["entry_symptoms"])

# temp in-memory links: entry_id -> list of {symptom_id, confidence, source}
# NOTE: swap this for a real join table later (entry_symptoms)
_ENTRY_SYMPTOMS: Dict[str, List[dict]] = {}

@router.get("/{entry_id}/symptoms", response_model=List[dict])
def list_entry_symptoms(entry_id: str):
    # return all symptom links for this entry
    return _ENTRY_SYMPTOMS.get(entry_id, [])

@router.put("/{entry_id}/symptoms", response_model=List[dict])
def replace_entry_symptoms(entry_id: str, body: List[dict]):
    """
    replace the entire set of symptoms for an entry (PUT = full replace)
    expected item shape (for now):
    { "symptom_id": "sym_headache", "confidence": 0.9, "source": "ai|manual" }
    """
    _ENTRY_SYMPTOMS[entry_id] = body or []
    return _ENTRY_SYMPTOMS[entry_id]

@router.delete("/{entry_id}/symptoms/{symptom_id}", status_code=204)
def unlink_symptom(entry_id: str, symptom_id: str):
    # remove a single symptom link from the entry
    links = _ENTRY_SYMPTOMS.get(entry_id, [])
    _ENTRY_SYMPTOMS[entry_id] = [l for l in links if l.get("symptom_id") != symptom_id]
    return
