import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, RefreshCw, CheckCircle, Award, Sparkles, Smile, Frown, Meh, Star, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

export default function StudyPage() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cards, setCards] = useState([]);
  const [deck, setDeck] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviews, setReviews] = useState([]); // Array of rating objects for summary
  const [showSummary, setShowSummary] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  
  // Floating mastery indicator
  const [masteryNotice, setMasteryNotice] = useState(null);

  const formatCardText = (text) => {
    if (!text) return '';
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} style={{ color: 'var(--primary)', fontWeight: '700' }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  useEffect(() => {
    fetchDeckAndCards();
  }, [deckId]);

  const fetchDeckAndCards = async () => {
    try {
      setLoading(true);

      // Reset previous progress/selections in user-scoped localStorage for a fresh study attempt
      if (user && deckId) {
        const storageKey = `studyflow_studied_${user.id}_cards_by_deck`;
        const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
        studiedDecks[deckId] = [];
        localStorage.setItem(storageKey, JSON.stringify(studiedDecks));
      }

      const userDecks = await api.decks.getDecks();
      const currentDeck = userDecks.find((d) => d.id === parseInt(deckId));
      if (!currentDeck) {
        navigate('/dashboard');
        return;
      }
      setDeck(currentDeck);

      const deckCards = await api.cards.getCards(deckId);
      // Randomize cards for a more organic study session
      const shuffled = [...deckCards].sort(() => 0.5 - Math.random());
      setCards(shuffled);
    } catch (err) {
      console.error('Error starting study session:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFlip = () => {
    setFlipped(!flipped);
  };

  const handleRateRecall = async (rating) => {
    const card = cards[currentIndex];
    
    try {
      // Send review update to backend (simulating recall calculations)
      const res = await api.cards.reviewCard(card.id, rating);
      
      // Track reviews for summary stats (replace previous rating for this card with latest selection)
      setReviews((prev) => {
        const filtered = prev.filter((r) => r.cardId !== card.id);
        return [...filtered, { cardId: card.id, rating }];
      });

      // Save studied card to user-scoped localStorage
      if (user) {
        const storageKey = `studyflow_studied_${user.id}_cards_by_deck`;
        const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
        if (!studiedDecks[deckId]) {
          studiedDecks[deckId] = [];
        }
        if (!studiedDecks[deckId].includes(card.id)) {
          studiedDecks[deckId].push(card.id);
          localStorage.setItem(storageKey, JSON.stringify(studiedDecks));
        }
      }

      // Trigger floating mastery reward feedback
      setMasteryNotice(`+${res.mastery_increase} Mastery`);
      setTimeout(() => setMasteryNotice(null), 1200);

      // Transition handling (conveniently auto-advance except on the last card)
      if (currentIndex < cards.length - 1) {
        // Clear flip state, wait briefly for transition, and slide next card
        setFlipped(false);
        setTimeout(() => {
          setCurrentIndex((prev) => prev + 1);
        }, 300);
      } else {
        // After rating the last card, automatically open the Submit Confirmation Modal!
        // This gives the user immediate submit controls instead of just staying there, while avoiding auto-submission.
        setTimeout(() => {
          setShowSubmitModal(true);
        }, 300);
      }
    } catch (err) {
      console.error('Failed to log review:', err.message);
    }
  };

  const handleRestart = () => {
    // Clear progress for this deck in user-scoped localStorage for a fresh attempt
    if (user && deckId) {
      const storageKey = `studyflow_studied_${user.id}_cards_by_deck`;
      const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
      studiedDecks[deckId] = [];
      localStorage.setItem(storageKey, JSON.stringify(studiedDecks));
    }
    setCurrentIndex(0);
    setFlipped(false);
    setReviews([]);
    setShowSummary(false);
    // Re-shuffle cards
    setCards((prev) => [...prev].sort(() => 0.5 - Math.random()));
  };

  const handlePrevCard = () => {
    if (currentIndex > 0) {
      setFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1);
      }, 200);
    }
  };

  const handleNextCard = () => {
    if (currentIndex < cards.length - 1) {
      setFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 200);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-secondary)' }}>
        Loading flashcards study space...
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="container animate-fade-in" style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div className="glass" style={{
          padding: '48px',
          maxWidth: '600px',
          margin: '0 auto',
          border: '2px dashed #D1D5DB',
          background: '#FFFFFF',
          boxShadow: 'none' /* clean flat dashed card */
        }}>
          <h3>No Cards to Study</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '16px 0 24px' }}>
            There are no flashcards in this deck yet. Add some cards to begin!
          </p>
          <Link to={`/decks/${deckId}`} className="btn btn-primary">
            Go to Deck Settings
          </Link>
        </div>
      </div>
    );
  }

  const currentCard = cards[currentIndex];
  const currentReview = reviews.find((r) => r.cardId === currentCard?.id);
  const currentRating = currentReview ? currentReview.rating : null;

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '800px' }}>
      
      {/* Upper Navigation Row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px'
      }}>
        <Link to={`/decks/${deckId}`} style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontSize: '0.95rem',
          transition: 'var(--transition-fast)'
        }} onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
           onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
          <ArrowLeft size={16} /> Exit Study Session
        </Link>

        {!showSummary && (
          <span className="glass" style={{
            padding: '4px 12px',
            fontSize: '0.85rem',
            fontWeight: '600',
            color: 'var(--secondary)'
          }}>
            Card {currentIndex + 1} of {cards.length}
          </span>
        )}
      </div>

      {showSummary ? (
        /* Immersive Session Summary Report */
        <div className="glass animate-fade-in" style={{
          padding: '48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          background: '#FFFFFF',
          border: '2px solid var(--primary)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.08)'
        }}>
          {/* Luminous background sphere */}
          <div style={{
            position: 'absolute',
            top: '-60px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.05)',
            filter: 'blur(45px)',
            pointerEvents: 'none'
          }} />

          <div style={{
            display: 'inline-flex',
            padding: '16px',
            borderRadius: '50%',
            background: 'var(--primary-glow)',
            border: '1px solid rgba(107, 143, 113, 0.3)',
            marginBottom: '24px',
            color: 'var(--primary)'
          }}>
            <Award size={36} />
          </div>

          <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
            Session Mastered!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 40px', lineHeight: '1.6' }}>
            Excellent job! You finished studying <strong>{reviews.length}</strong> of <strong>{cards.length}</strong> cards in <strong style={{ color: 'var(--primary)' }}>{deck?.title}</strong>.
          </p>

          {/* Recall Stats Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            marginBottom: '40px'
          }}>
            <div className="glass" style={{ padding: '16px', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
              <Frown style={{ color: 'var(--danger)', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>
                {reviews.filter(r => r.rating === 'hard').length}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hard</div>
            </div>
            
            <div className="glass" style={{ padding: '16px', borderColor: 'rgba(30, 41, 59, 0.08)' }}>
              <Meh style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>
                {reviews.filter(r => r.rating === 'medium').length}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Medium</div>
            </div>

            <div className="glass" style={{ padding: '16px', borderColor: 'rgba(34, 197, 94, 0.15)' }}>
              <Smile style={{ color: 'var(--success)', marginBottom: '8px' }} />
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>
                {reviews.filter(r => r.rating === 'easy').length}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Easy</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <button onClick={handleRestart} className="btn btn-secondary">
              Study Again <RefreshCw size={16} />
            </button>
            <Link to={`/decks/${deckId}`} className="btn btn-primary">
              Back to Deck Workspace
            </Link>
          </div>
        </div>
      ) : (
        /* Active Flashcard Viewer */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
          
          {/* Float Mastery Reward Banner */}
          {masteryNotice && (
            <div style={{
              position: 'absolute',
              top: '-40px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              color: '#ffffff',
              padding: '6px 16px',
              borderRadius: '20px',
              fontWeight: '800',
              fontSize: '0.85rem',
              boxShadow: '0 4px 15px rgba(107, 143, 113, 0.3)',
              zIndex: '10',
              pointerEvents: 'none',
              animation: 'fadeInUp 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}>
              <Sparkles size={12} style={{ marginRight: '4px', display: 'inline' }} /> {masteryNotice}
            </div>
          )}

          {/* Immersive Navigation Slider Row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            width: '100%'
          }}>
            {/* Left Chevron Arrow */}
            <button
              onClick={handlePrevCard}
              disabled={currentIndex === 0}
              className="btn btn-secondary"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: currentIndex === 0 ? 0.3 : 1,
                cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                borderColor: '#D1D5DB',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                flexShrink: 0
              }}
              title="Previous Card"
            >
              <ChevronLeft size={24} />
            </button>

            {/* 3D Flashcard Flip Block & Shadow Container */}
            <div style={{ flex: '1', maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div
                className={`flip-card-container ${flipped ? 'flipped' : ''}`}
                onClick={handleFlip}
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <span className="card-badge">Question</span>
                    {currentCard?.difficulty && (
                      <span style={{
                        position: 'absolute',
                        top: '24px',
                        right: '64px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        background: currentCard.difficulty === 'easy' ? 'rgba(34, 197, 94, 0.08)' :
                                    currentCard.difficulty === 'hard' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(71, 85, 105, 0.08)',
                        color: currentCard.difficulty === 'easy' ? '#16A34A' :
                               currentCard.difficulty === 'hard' ? '#EF4444' : '#475569',
                        border: currentCard.difficulty === 'easy' ? '1px solid rgba(34, 197, 94, 0.2)' :
                                currentCard.difficulty === 'hard' ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(71, 85, 105, 0.2)'
                      }}>
                        {currentCard.difficulty}
                      </span>
                    )}
                    <div className="card-star">
                      <Star size={20} />
                    </div>
                    <div className="card-content-text">
                      {formatCardText(currentCard?.front)}
                    </div>
                  </div>

                  <div className="flip-card-back">
                    <span className="card-badge">Answer</span>
                    {currentCard?.difficulty && (
                      <span style={{
                        position: 'absolute',
                        top: '24px',
                        right: '64px',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        background: currentCard.difficulty === 'easy' ? 'rgba(34, 197, 94, 0.08)' :
                                    currentCard.difficulty === 'hard' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(71, 85, 105, 0.08)',
                        color: currentCard.difficulty === 'easy' ? '#16A34A' :
                               currentCard.difficulty === 'hard' ? '#EF4444' : '#475569',
                        border: currentCard.difficulty === 'easy' ? '1px solid rgba(34, 197, 94, 0.2)' :
                                currentCard.difficulty === 'hard' ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(71, 85, 105, 0.2)'
                      }}>
                        {currentCard.difficulty}
                      </span>
                    )}
                    <div className="card-star">
                      <Star size={20} />
                    </div>
                    <div className="card-content-text">
                      {formatCardText(currentCard?.back)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-ellipse-shadow" style={{ marginTop: '0' }} />
            </div>

            {/* Right Chevron Arrow */}
            <button
              onClick={handleNextCard}
              disabled={currentIndex === cards.length - 1}
              className="btn btn-secondary"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: currentIndex === cards.length - 1 ? 0.3 : 1,
                cursor: currentIndex === cards.length - 1 ? 'not-allowed' : 'pointer',
                borderColor: '#D1D5DB',
                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                flexShrink: 0
              }}
              title="Next Card"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Prompt Indicator below card */}
          {!flipped && (
            <div style={{
              textAlign: 'center',
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
              marginTop: '-8px'
            }}>
              💡 Tap or Click the card to reveal the answer!
            </div>
          )}

          {/* Recall rating options (only active when card is flipped) */}
          <div style={{
            transition: 'var(--transition-smooth)',
            opacity: flipped ? 1 : 0.3,
            pointerEvents: flipped ? 'auto' : 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            alignItems: 'center'
          }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
              How well did you recall this card?
            </div>
            
            <div style={{
              display: 'flex',
              gap: '16px',
              width: '100%',
              maxWidth: '480px'
            }}>
              <button
                onClick={() => handleRateRecall('hard')}
                className="btn"
                style={{
                  flex: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 8px',
                  gap: '4px',
                  background: currentRating === 'hard' ? '#FCA5A5' : '#FEE2E2',
                  color: '#EF4444',
                  border: currentRating === 'hard' ? '2.5px solid #EF4444' : '1.5px solid rgba(239, 68, 68, 0.2)',
                  boxShadow: currentRating === 'hard' ? '0 6px 14px rgba(239, 68, 68, 0.2)' : '0 4px 10px rgba(239, 68, 68, 0.05)',
                  transform: currentRating === 'hard' ? 'scale(1.05)' : 'none',
                  transition: 'var(--transition-fast)'
                }}
                onMouseOver={(e) => {
                  if (currentRating !== 'hard') e.currentTarget.style.background = '#FCA5A5';
                }}
                onMouseOut={(e) => {
                  if (currentRating !== 'hard') e.currentTarget.style.background = '#FEE2E2';
                }}
              >
                <Frown size={20} />
                <span style={{ fontSize: '0.85rem' }}>Hard</span>
              </button>
              
              <button
                onClick={() => handleRateRecall('medium')}
                className="btn"
                style={{
                  flex: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 8px',
                  gap: '4px',
                  background: currentRating === 'medium' ? '#CBD5E1' : '#F1F5F9',
                  color: '#1E293B',
                  border: currentRating === 'medium' ? '2.5px solid #1E293B' : '1.5px solid rgba(30, 41, 59, 0.08)',
                  boxShadow: currentRating === 'medium' ? '0 6px 14px rgba(30, 41, 59, 0.15)' : '0 4px 10px rgba(30, 41, 59, 0.03)',
                  transform: currentRating === 'medium' ? 'scale(1.05)' : 'none',
                  transition: 'var(--transition-fast)'
                }}
                onMouseOver={(e) => {
                  if (currentRating !== 'medium') e.currentTarget.style.background = '#E2E8F0';
                }}
                onMouseOut={(e) => {
                  if (currentRating !== 'medium') e.currentTarget.style.background = '#F1F5F9';
                }}
              >
                <Meh size={20} style={{ color: '#1E293B' }} />
                <span style={{ fontSize: '0.85rem' }}>Medium</span>
              </button>
              
              <button
                onClick={() => handleRateRecall('easy')}
                className="btn"
                style={{
                  flex: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 8px',
                  gap: '4px',
                  background: currentRating === 'easy' ? '#16A34A' : '#22C55E',
                  color: '#ffffff',
                  border: currentRating === 'easy' ? '2.5px solid #15803D' : 'none',
                  boxShadow: currentRating === 'easy' ? '0 6px 14px rgba(34, 197, 94, 0.4)' : '0 4px 10px rgba(34, 197, 94, 0.2)',
                  transform: currentRating === 'easy' ? 'scale(1.05)' : 'none',
                  transition: 'var(--transition-fast)'
                }}
                onMouseOver={(e) => {
                  if (currentRating !== 'easy') e.currentTarget.style.background = '#16a34a';
                }}
                onMouseOut={(e) => {
                  if (currentRating !== 'easy') e.currentTarget.style.background = '#22C55E';
                }}
              >
                <Smile size={20} style={{ color: '#ffffff' }} />
                <span style={{ fontSize: '0.85rem' }}>Easy</span>
              </button>
            </div>
          </div>

          {/* Explicit Session Submit Panel */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: '24px',
            borderTop: '1.5px solid #E2E8F0',
            paddingTop: '28px',
            gap: '12px'
          }}>
            <span style={{
              fontSize: '0.88rem',
              fontWeight: '600',
              color: 'var(--text-secondary)'
            }}>
              Progress: <strong style={{ color: 'var(--primary)' }}>{reviews.length}</strong> of <strong>{cards.length}</strong> cards rated
            </span>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="btn btn-primary"
              style={{
                padding: '14px 44px',
                fontSize: '0.98rem',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                color: '#ffffff',
                border: 'none',
                boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)'
              }}
            >
              Submit Study Session <CheckCircle size={16} />
            </button>
          </div>

        </div>
      )}

      {/* Premium Glassmorphic Confirmation Modal */}
      {showSubmitModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(30, 41, 59, 0.65)', /* Dark Slate overlay */
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '9999',
          animation: 'fadeInUp 0.25s ease forwards'
        }}>
          <div className="glass animate-fade-in" style={{
            padding: '36px',
            maxWidth: '480px',
            width: '90%',
            textAlign: 'center',
            background: '#FFFFFF',
            border: '2px solid var(--primary)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {/* Help / Question Icon */}
            <div style={{
              display: 'inline-flex',
              alignSelf: 'center',
              padding: '14px',
              borderRadius: '50%',
              background: 'var(--primary-glow)',
              color: 'var(--primary)',
              border: '1px solid rgba(34, 197, 94, 0.2)'
            }}>
              <HelpCircle size={28} />
            </div>

            <div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: '800', marginBottom: '8px' }}>
                Submit Study Session?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                You have answered <strong style={{ color: 'var(--primary)' }}>{reviews.length}</strong> of <strong>{cards.length}</strong> cards.
              </p>
            </div>

            {/* Unanswered Cards Warning Callout */}
            {reviews.length < cards.length && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.05)',
                border: '1px solid rgba(239, 68, 68, 0.15)',
                color: 'var(--danger)',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.88rem',
                textAlign: 'left',
                lineHeight: '1.4',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ fontSize: '1rem' }}>⚠️</span>
                <div>
                  <strong>{cards.length - reviews.length} cards unanswered.</strong>
                  <div style={{ opacity: 0.85, fontSize: '0.8rem', marginTop: '2px' }}>
                    You can still submit now; unanswered cards will not have recall stats recorded.
                  </div>
                </div>
              </div>
            )}

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', fontWeight: '500' }}>
              Are you sure you want to submit?
            </p>

            {/* Modal Actions */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="btn btn-secondary"
                style={{ flex: '1', padding: '12px 20px', fontSize: '0.9rem' }}
              >
                Continue Attempt
              </button>
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  setShowSummary(true);
                }}
                className="btn btn-primary"
                style={{
                  flex: '1',
                  padding: '12px 20px',
                  fontSize: '0.9rem',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                  border: 'none',
                  color: '#ffffff',
                  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.2)'
                }}
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
