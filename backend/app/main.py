from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import Base, engine
from app.routers import auth, decks, cards, ai

# Initialize SQLite database tables automatically at startup
Base.metadata.create_all(bind=engine)

# Database column migration callout to ensure 'difficulty' column is added to flashcards table
from sqlalchemy import inspect, text
inspector = inspect(engine)
if "flashcards" in inspector.get_table_names():
    columns = [col["name"] for col in inspector.get_columns("flashcards")]
    if "difficulty" not in columns:
        with engine.begin() as conn:
            conn.execute(text("ALTER TABLE flashcards ADD COLUMN difficulty VARCHAR DEFAULT 'medium'"))

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Scalable backend API for StudyFlow, an AI-powered flashcard learning platform.",
    version="1.0.0"
)

# Enable CORS (Cross-Origin Resource Sharing)
# Restrict allowed origins to specific domains configured via settings.CORS_ORIGINS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route modules
app.include_router(auth.router)
app.include_router(decks.router)
app.include_router(cards.router)
app.include_router(ai.router)
app.include_router(ai.standalone_router)

@app.get("/")
def read_root():
    """Simple API status check endpoint."""
    return {
        "status": "online",
        "project": settings.PROJECT_NAME,
        "message": "Welcome to StudyFlow API. Visit /docs for Swagger UI documentation."
    }
