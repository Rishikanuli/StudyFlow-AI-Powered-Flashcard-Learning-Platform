from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import crud, models, schemas
from app.database import get_db
from app.routers.auth import get_current_user

router = APIRouter(tags=["Flashcards"])

@router.get("/api/decks/{deck_id}/cards", response_model=List[schemas.FlashcardResponse])
def read_deck_cards(
    deck_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Retrieve all flashcards for a specific deck owned by the user."""
    db_deck = crud.get_deck_by_id(db, deck_id=deck_id)
    if not db_deck:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Deck not found"
        )
    if db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to view cards in this deck"
        )
    return crud.get_deck_cards(db, deck_id=deck_id)


@router.post("/api/decks/{deck_id}/cards", response_model=schemas.FlashcardResponse, status_code=status.HTTP_201_CREATED)
def create_card(
    deck_id: int,
    card: schemas.FlashcardCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Create a new manual flashcard within a deck owned by the user."""
    db_deck = crud.get_deck_by_id(db, deck_id=deck_id)
    if not db_deck:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Deck not found"
        )
    if db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to add cards to this deck"
        )
    return crud.create_deck_card(db=db, card=card, deck_id=deck_id)


@router.delete("/api/cards/{card_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_card(
    card_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Delete a flashcard."""
    db_card = crud.get_card_by_id(db, card_id=card_id)
    if not db_card:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Card not found"
        )
    
    # Check if the user owns the deck this card belongs to
    db_deck = crud.get_deck_by_id(db, deck_id=db_card.deck_id)
    if not db_deck or db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to delete this card"
        )
    
    crud.delete_card(db=db, card_id=card_id)
    return None


@router.post("/api/cards/{card_id}/review", status_code=status.HTTP_200_OK)
def review_card(
    card_id: int,
    rating: str, # "easy", "medium", "hard"
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Submit study feedback rating for a card. Returns mocked study/mastery impact."""
    db_card = crud.get_card_by_id(db, card_id=card_id)
    if not db_card:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Card not found"
        )
    
    db_deck = crud.get_deck_by_id(db, deck_id=db_card.deck_id)
    if not db_deck or db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_430_FORBIDDEN,
            detail="You do not have permission to review this card"
        )
        
    rating = rating.lower()
    if rating not in ["easy", "medium", "hard"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Rating must be 'easy', 'medium', or 'hard'"
        )
        
    # Return mocked feedback based on review difficulty
    streaks = {"easy": 10, "medium": 5, "hard": 1}
    intervals = {"easy": 7, "medium": 3, "hard": 1} # days
    
    return {
        "status": "success",
        "card_id": card_id,
        "rating": rating,
        "mastery_increase": streaks[rating],
        "next_review_interval_days": intervals[rating]
    }
