from sqlalchemy.orm import Session
from app import models, schemas, auth

# --- User CRUD ---

def get_user_by_email(db: Session, email: str):
    """Retrieve a user by their email address."""
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    """Create a new user account with a hashed password."""
    hashed_pw = auth.get_password_hash(user.password)
    db_user = models.User(email=user.email, hashed_password=hashed_pw)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# --- Deck CRUD ---

def get_user_decks(db: Session, user_id: int):
    """Retrieve all decks created by a specific user, with card counts populated."""
    decks = db.query(models.Deck).filter(models.Deck.user_id == user_id).order_by(models.Deck.id.desc()).all()
    for deck in decks:
        # Populate transient card count attribute for schema serialization
        deck.cards_count = len(deck.cards)
    return decks

def get_deck_by_id(db: Session, deck_id: int):
    """Retrieve a specific deck by ID."""
    return db.query(models.Deck).filter(models.Deck.id == deck_id).first()

def create_user_deck(db: Session, deck: schemas.DeckCreate, user_id: int):
    """Create a new deck for a user."""
    db_deck = models.Deck(title=deck.title, description=deck.description, user_id=user_id)
    db.add(db_deck)
    db.commit()
    db.refresh(db_deck)
    db_deck.cards_count = 0
    return db_deck

def delete_user_deck(db: Session, deck_id: int):
    """Delete a deck by ID (relationships cascade and delete cards)."""
    db_deck = db.query(models.Deck).filter(models.Deck.id == deck_id).first()
    if db_deck:
        db.delete(db_deck)
        db.commit()
        return True
    return False


# --- Flashcard CRUD ---

def get_deck_cards(db: Session, deck_id: int):
    """Retrieve all flashcards inside a deck."""
    return db.query(models.Flashcard).filter(models.Flashcard.deck_id == deck_id).all()

def get_card_by_id(db: Session, card_id: int):
    """Retrieve a flashcard by its individual ID."""
    return db.query(models.Flashcard).filter(models.Flashcard.id == card_id).first()

def create_deck_card(db: Session, card: schemas.FlashcardCreate, deck_id: int):
    """Create a manual flashcard within a deck."""
    db_card = models.Flashcard(front=card.front, back=card.back, difficulty=card.difficulty, deck_id=deck_id)
    db.add(db_card)
    db.commit()
    db.refresh(db_card)
    return db_card

def delete_card(db: Session, card_id: int):
    """Delete a flashcard by ID."""
    db_card = db.query(models.Flashcard).filter(models.Flashcard.id == card_id).first()
    if db_card:
        db.delete(db_card)
        db.commit()
        return True
    return False
