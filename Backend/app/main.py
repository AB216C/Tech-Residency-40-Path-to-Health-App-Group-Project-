from fastapi import FastAPI
from app.core.config import settings
from app.api.router import api_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title=settings.app_name)

@app.get("/v1/healthz")
def healthz():
    return {"status": "ok"}

app.include_router(api_router)

# If you need the connections below, uncomment lines 17 - 40. Then create a js react file to fetch the 'http://localhost:5500/'. This may not be needed.
# app = FastAPI()

# origins = [
#     "http://localhost:3000",
#     "http://127.0.0.1:3000",
#     "http://localhost:19000",
#     "http://127.0.0.1:19000",
#     "http://localhost:19001",
#     "http://127.0.0.1:19001",
#     "http://localhost:19002",
#     "http://127.0.0.1:19002",
#     "http://localhost:19006",
#     "http://127.0.0.1:19006",
# ]

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=origins,
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# async def main():
#     return {"message" : "Hello Frontend Devs!"}
