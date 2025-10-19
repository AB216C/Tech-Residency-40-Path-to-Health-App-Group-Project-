# Backend/app/api/router.py
from fastapi import APIRouter
from app.users.router import router as users_router
from app.entries.router import router as entries_router
from app.catalog.router import router as catalog_router
from app.stats.router import router as stats_router

api_router = APIRouter()
api_router.include_router(users_router)
api_router.include_router(entries_router)
api_router.include_router(catalog_router)
api_router.include_router(stats_router)
