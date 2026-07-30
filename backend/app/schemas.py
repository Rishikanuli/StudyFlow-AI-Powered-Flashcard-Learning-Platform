from datetime import datetime
from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional

# --- User Schemas ---
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters long")

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
        from_attributes = True


# --- Token Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None


# --- Flashcard Schemas ---
class FlashcardBase(BaseModel):
    front: str = Field(..., description="Front side of the flashcard (the question)")
    back: str = Field(..., description="Back side of the flashcard (the answer)")
    difficulty: Optional[str] = Field("medium", description="Difficulty level of the card (easy, medium, hard)")

class FlashcardCreate(FlashcardBase):
    pass

class FlashcardResponse(FlashcardBase):
    id: int
    deck_id: int
    created_at: datetime

    class Config:
        orm_mode = True
        from_attributes = True


# --- Deck Schemas ---
class DeckBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title of the deck")
    description: Optional[str] = None

class DeckCreate(DeckBase):
    pass

class DeckResponse(DeckBase):
    id: int
    user_id: int
    created_at: datetime
    # We can optionally include the count of cards in responses
    cards_count: Optional[int] = 0

    class Config:
        orm_mode = True
        from_attributes = True


# --- AI Generation Schemas ---
class AICardGenerationRequest(BaseModel):
    prompt: str = Field(..., min_length=3, description="Topic or text to generate flashcards from")
    count: Optional[int] = Field(5, ge=1, le=15, description="Number of cards to generate (1 to 15)")
    description: Optional[str] = Field(None, description="Detailed description of the deck context")
    level: Optional[str] = Field("undergraduate", description="Educational level of the target student: school_kid, undergraduate, or professional")

class StandaloneAIGenerateRequest(BaseModel):
    topic: str = Field(..., min_length=2, description="Topic to generate flashcards from")
    count: Optional[int] = Field(5, ge=5, le=10, description="Number of cards to generate (5 to 10)")

