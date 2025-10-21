# Backend/app/api/router.py
from fastapi import APIRouter

# domain routers
from app.users.router import router as users_router
from app.entries.routers import router as entries_router
from app.catalog.router import router as catalog_router
from app.stats.router import router as stats_router

# the exported aggregator router
api_router = APIRouter(prefix="/v1")
api_router.include_router(users_router,  prefix="/v1/users",   tags=["users"])
api_router.include_router(entries_router, prefix="/v1/entries", tags=["entries"])
api_router.include_router(catalog_router, prefix="/v1/catalog", tags=["catalog"])
api_router.include_router(stats_router,   prefix="/v1/stats",   tags=["stats"])
