import os
import secrets
import warnings

class Settings:
    PROJECT_NAME: str = "StudyFlow API"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./studyflow.db")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours for convenient local testing
    
    # Allowed origins for CORS (configured via environment variable or defaulted to frontend development ports)
    CORS_ORIGINS: list[str] = [
        origin.strip() for origin in os.getenv(
            "CORS_ORIGINS", 
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000"
        ).split(",") if origin.strip()
    ]

    def __init__(self):
        if not self.SECRET_KEY:
            warnings.warn("SECRET_KEY environment variable not found. Generating a secure temporary secret key for session operations.")
            self.SECRET_KEY = secrets.token_hex(32)

settings = Settings()

