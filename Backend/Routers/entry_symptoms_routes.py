from fastapi import APIRouter
from typing import List

router = APIRouter(prefix="/v1/entries", tags=["entry_symptoms"])

# List symptoms linked to an entry
@router.get("/{entry_id}/symptoms", response_model=List[dict])
def list_entry_symptoms(entry_id: str):
    # placeholder until DB wired up
    return []

# Replace full set of symptoms for an entry
@router.put("/{entry_id}/symptoms", response_model=List[dict])
def replace_entry_symptoms(entry_id: str, body: List[dict]):
    return body

# Unlink a single symptom
@router.delete("/{entry_id}/symptoms/{symptom_id}", status_code=204)
def unlink_symptom(entry_id: str, symptom_id: str):
    return
