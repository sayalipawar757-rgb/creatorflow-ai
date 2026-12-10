from pathlib import Path
from dotenv import load_dotenv

env_path = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(env_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.content import router as content_router

app = FastAPI(
    title="CreatorFlow AI",
    description="AI-powered content planning assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    content_router,
    prefix="/api",
    tags=["AI Content"]
)

@app.get("/")
def home():
    return {
        "message": "Welcome to CreatorFlow AI!",
        "status": "Backend is running"
    }

@app.get("/api/health")
def health():
    return {"status": "healthy"}

@app.get("/api/dashboard")
def dashboard():
    return {
        "total_ideas": 6,
        "scheduled_posts": 3,
        "total_drafts": 4,
        "published_posts": 4
    }
