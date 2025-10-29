from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.router import api_router

app = FastAPI(title=settings.app_name)

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:19000",
    "http://127.0.0.1:19000",
    "http://localhost:19001",
    "http://127.0.0.1:19001",
    "http://localhost:19002",
    "http://127.0.0.1:19002",
    "http://localhost:19006",
    "http://127.0.0.1:19006",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,    
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE", "PUT", "OPTION"],
    allow_headers=["*"],
)

@app.get("/v1/healthz")
def healthz():
    return {"status": "ok"}

app.include_router(api_router)
