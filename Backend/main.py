from fastapi import FastAPI

from Routers.User import user_routes
from Routers.Entry import entry_routes
from Routers import catalog_routes, stats_routes, entry_symptoms_routes

app = FastAPI(title="ELRE Backend API")

# Include routers
app.include_router(user_routes.router)
app.include_router(entry_routes.router)
app.include_router(entry_symptoms_routes.router)
app.include_router(catalog_routes.router)
app.include_router(stats_routes.router)

@app.get("/v1/healthz")
def healthz():
    return {"status": "ok"}  # Quick check to confirm backend is live
