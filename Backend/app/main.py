# Backend/app/main.py
from fastapi import FastAPI
from app.api.router import api_router
from app.db.session import create_all
from app.core.config import settings

app = FastAPI(title=settings.app_name)

# Dev convenience: auto-create tables until Alembic is added
@app.on_event("startup")
def _startup() -> None:
    create_all()

# Health check
@app.get("/v1/healthz")
def healthz():
    return {"status": "ok"}

# Mount all domain routers (users, entries, catalog, stats)
app.include_router(api_router)
