from fastapi import FastAPI
from fastapi import FastAPI

# Importing routers (organized by module for readability)
from Routers.User import user_routes
from Routers.Entry import entry_routes
from Routers.catalog_routes import router as catalog_router
from Routers.stats_routes import router as stats_router
from Routers.entry_symptoms_routes import router as entry_symptoms_router

# Initialize the FastAPI app
app = FastAPI(title="ELRE Backend API")

# Register each router so routes are grouped logically in Swagger docs
app.include_router(user_routes.router)
app.include_router(entry_routes.router)
app.include_router(entry_symptoms_router)
app.include_router(catalog_router)
app.include_router(stats_router)

# Health check endpoint
@app.get("/v1/healthz")
def healthz():
    return {"status": "ok"} # Quick check to confirm backend is live
