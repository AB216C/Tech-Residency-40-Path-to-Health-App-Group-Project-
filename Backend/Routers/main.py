# This a placeholder file. Place this where it needs to go. This'll provide a way for FE to call and test.
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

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
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def main():
    return {"message" : "Hello Frontend Devs!"}