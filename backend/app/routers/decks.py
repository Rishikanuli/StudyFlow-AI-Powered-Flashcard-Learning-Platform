from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import crud, models, schemas
from app.database import get_db
from app.routers.auth import get_current_user

router = APIRouter(prefix="/api/decks", tags=["Decks"])

@router.get("", response_model=List[schemas.DeckResponse])
def read_decks(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Retrieve all flashcard decks belonging to the current user."""
    return crud.get_user_decks(db, user_id=current_user.id)


@router.post("", response_model=schemas.DeckResponse, status_code=status.HTTP_201_CREATED)
def create_deck(
    deck: schemas.DeckCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Create a new flashcard deck for the current user."""
    trimmed_title = deck.title.strip() if deck.title else ""
    if not trimmed_title:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Deck title is required and cannot be empty."
        )
    
    existing_decks = crud.get_user_decks(db, user_id=current_user.id)
    if any(d.title.strip().lower() == trimmed_title.lower() for d in existing_decks):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"A deck named '{trimmed_title}' already exists. Please choose a unique title."
        )
    
    deck.title = trimmed_title
    return crud.create_user_deck(db=db, deck=deck, user_id=current_user.id)


@router.delete("/{deck_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_deck(
    deck_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """Delete a deck belonging to the current user."""
    db_deck = crud.get_deck_by_id(db, deck_id=deck_id)
    if not db_deck:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Deck not found"
        )
    
    if db_deck.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to delete this deck"
        )
    
    crud.delete_user_deck(db=db, deck_id=deck_id)
    return None
