import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Sparkles, BookOpen, Trash2, ArrowLeft, PenTool, Cpu, FileText, ChevronRight } from 'lucide-react';

export default function DeckDetails() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllCards, setShowAllCards] = useState(false);

  // Manual Card Form
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [cardError, setCardError] = useState('');
  const [addingCard, setAddingCard] = useState(false);

  // AI Card Form
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiCount, setAiCount] = useState(5);
  const [aiLevel, setAiLevel] = useState('undergraduate');
  const [aiError, setAiError] = useState('');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchDeckAndCards();
  }, [deckId]);

  const fetchDeckAndCards = async () => {
    try {
      setLoading(true);
      // Fetch user decks to find this specific deck
      const userDecks = await api.decks.getDecks();
      const currentDeck = userDecks.find((d) => d.id === parseInt(deckId));
      
      if (!currentDeck) {
        navigate('/dashboard');
        return;
      }
      setDeck(currentDeck);

      // Fetch cards
      const deckCards = await api.cards.getCards(deckId);
      setCards(deckCards);
    } catch (err) {
      console.error('Error fetching deck details:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddManualCard = async (e) => {
    e.preventDefault();
    setCardError('');

    if (!front.trim() || !back.trim()) {
      setCardError('Please fill in both sides of the card');
      return;
    }

    setAddingCard(true);
    try {
      const newCard = await api.cards.createCard(deckId, front, back);
      setCards((prev) => [...prev, newCard]);
      setFront('');
      setBack('');
    } catch (err) {
      setCardError(err.message || 'Failed to add card');
    } finally {
      setAddingCard(false);
    }
  };

  const handleGenerateAICards = async (e) => {
    e.preventDefault();
    setAiError('');

    if (!aiPrompt.trim()) {
      setAiError('Please enter a topic prompt');
      return;
    }

    setGenerating(true);
    try {
      const newCards = await api.ai.generateCards(deckId, aiPrompt, aiCount, deck?.description || '', aiLevel);
      setCards((prev) => [...prev, ...newCards]);
      setAiPrompt('');
    } catch (err) {
      setAiError(err.message || 'AI Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteCard = async (cardId) => {
    if (!window.confirm('Delete this card?')) {
      return;
    }

    try {
      await api.cards.deleteCard(cardId);
      setCards((prev) => prev.filter((c) => c.id !== cardId));

      // Clean up from localStorage studied cards mapping
      if (user) {
        const storageKey = `studyflow_studied_${user.id}_cards_by_deck`;
        const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
        if (studiedDecks[deckId]) {
          studiedDecks[deckId] = studiedDecks[deckId].filter(id => id !== cardId);
          localStorage.setItem(storageKey, JSON.stringify(studiedDecks));
        }
      }
    } catch (err) {
      alert(err.message || 'Failed to delete card');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-secondary)' }}>
        Loading deck workspace...
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      
      {/* Back button and Deck Title Header */}
      <Link to="/dashboard" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        color: 'var(--text-secondary)',
        textDecoration: 'none',
        fontSize: '0.95rem',
        marginBottom: '24px',
        transition: 'var(--transition-fast)'
      }} onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
         onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
        <ArrowLeft size={16} /> Back to Space
      </Link>

      <div className="glass" style={{
        padding: '32px',
        marginBottom: '40px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px',
        background: '#FFFFFF',
        border: '2px solid var(--primary)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.08)'
      }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            {deck?.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            {deck?.description || 'No description provided.'}
          </p>
        </div>

        {cards.length > 0 && (
          <button
            onClick={() => navigate(`/decks/${deckId}/study`)}
            className="btn btn-primary"
            style={{
              padding: '14px 28px',
              fontSize: '1rem',
              boxShadow: '0 4px 14px rgba(34, 197, 94, 0.25)',
              animation: 'pulse 2s infinite'
            }}
          >
            Study Now ({cards.length} Cards) <BookOpen size={18} />
          </button>
        )}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 340px)',
        gap: '40px',
        alignItems: 'start'
      }}>
        
        {/* Flashcards List */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FileText size={20} style={{ color: 'var(--secondary)' }} /> Cards inside this Deck ({cards.length})
            </h2>
            {cards.length > 5 && (
              <span 
                onClick={() => setShowAllCards(!showAllCards)}
                style={{
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: 'var(--primary)',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }} 
                onMouseOver={(e) => e.target.style.opacity = '0.85'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >
                {showAllCards ? 'Show less' : `View all (${cards.length})`}
              </span>
            )}
          </div>

          {cards.length === 0 ? (
            <div className="glass" style={{
              padding: '48px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              border: '2px dashed #D1D5DB',
              background: '#FFFFFF',
              boxShadow: 'none' /* clean flat dashed card */
            }}>
              <Cpu size={32} style={{ color: 'var(--text-muted)', marginBottom: '12px', opacity: 0.6 }} />
              <p style={{ fontSize: '1rem', marginBottom: '8px' }}>This deck is empty</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Add cards manually on the right or type a topic in the AI generator to instantly load flashcards!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {(showAllCards ? cards : cards.slice(0, 5)).map((card, index) => (
                <div key={card.id} className="glass" style={{
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px'
                }}>
                  <div style={{ flex: '1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '4px'
                      }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Front
                        </span>
                        {card.difficulty && (
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '0.65rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            background: card.difficulty === 'easy' ? 'rgba(34, 197, 94, 0.08)' :
                                        card.difficulty === 'hard' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(71, 85, 105, 0.08)',
                            color: card.difficulty === 'easy' ? '#16A34A' :
                                   card.difficulty === 'hard' ? '#EF4444' : '#475569',
                            border: card.difficulty === 'easy' ? '1px solid rgba(34, 197, 94, 0.15)' :
                                    card.difficulty === 'hard' ? '1px solid rgba(239, 68, 68, 0.15)' : '1px solid rgba(71, 85, 105, 0.15)'
                          }}>
                            {card.difficulty}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--text-primary)', wordBreak: 'break-word' }}>
                        {card.front}
                      </div>
                    </div>
                    <div style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '20px' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.05em' }}>
                        Back
                      </div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', wordBreak: 'break-word' }}>
                        {card.back}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteCard(card.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)',
                      padding: '8px'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    title="Delete Card"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {cards.length > 5 && (
                <button
                  onClick={() => setShowAllCards(!showAllCards)}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '0.9rem',
                    borderStyle: showAllCards ? 'solid' : 'dashed',
                    borderColor: 'var(--primary)',
                    color: 'var(--primary)',
                    marginTop: '8px',
                    boxShadow: 'none'
                  }}
                >
                  {showAllCards ? 'Show Less Cards' : `View All Cards (${cards.length})`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Controls (Manual Card + AI Gen) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Panel 1: Create Manual Card */}
          <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{
              fontSize: '1.1rem',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '10px'
            }}>
              <PenTool size={16} style={{ color: 'var(--primary)' }} /> Add Manual Card
            </h3>

            {cardError && (
              <div style={{
                background: 'rgba(255, 74, 118, 0.1)',
                border: '1px solid var(--danger)',
                color: '#ff6b8b',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                marginBottom: '12px'
              }}>
                {cardError}
              </div>
            )}

            <form onSubmit={handleAddManualCard} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group" style={{ marginBottom: '0', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem' }}>Front / Question</label>
                <textarea
                  className="input-field"
                  placeholder="What is the speed of light?"
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  disabled={addingCard}
                  rows={2}
                  style={{ resize: 'none', fontSize: '0.85rem' }}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '0', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem' }}>Back / Answer</label>
                <textarea
                  className="input-field"
                  placeholder="299,792,458 meters per second."
                  value={back}
                  onChange={(e) => setBack(e.target.value)}
                  disabled={addingCard}
                  rows={2}
                  style={{ resize: 'none', fontSize: '0.85rem' }}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-secondary"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.85rem' }}
                disabled={addingCard}
              >
                {addingCard ? 'Saving...' : 'Add Flashcard'}
              </button>
            </form>
          </div>

          {/* Panel 2: AI Flashcard Generator */}
          <div className="glass" style={{
            padding: '24px',
            background: '#FFFFFF',
            border: '1.5px solid #D1D5DB',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{
              fontSize: '1.1rem',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '10px'
            }}>
              <Sparkles size={16} style={{ color: 'var(--primary)' }} /> AI Card Generator
            </h3>

            {aiError && (
              <div style={{
                background: 'rgba(255, 74, 118, 0.1)',
                border: '1px solid var(--danger)',
                color: '#ff6b8b',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8rem',
                marginBottom: '12px'
              }}>
                {aiError}
              </div>
            )}

            <form onSubmit={handleGenerateAICards} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group" style={{ marginBottom: '0', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem' }}>Prompt / Subject Topic</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., JavaScript, React, Python"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  disabled={generating}
                  style={{ fontSize: '0.85rem' }}
                  required
                />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Try typing <strong>javascript</strong> or <strong>python</strong> for tailored cards!
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '0', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem' }}>Target Student Level</label>
                <select
                  className="input-field"
                  value={aiLevel}
                  onChange={(e) => setAiLevel(e.target.value)}
                  disabled={generating}
                  style={{ fontSize: '0.85rem' }}
                >
                  <option value="school_kid">School Kid (Simple explanations)</option>
                  <option value="undergraduate">Undergraduate (Academic rigor)</option>
                  <option value="professional">Working Professional (Practical & Advanced)</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '0', gap: '6px' }}>
                <label style={{ fontSize: '0.8rem' }}>Number of Cards</label>
                <select
                  className="input-field"
                  value={aiCount}
                  onChange={(e) => setAiCount(parseInt(e.target.value))}
                  disabled={generating}
                  style={{ fontSize: '0.85rem' }}
                >
                  <option value={3}>3 Cards</option>
                  <option value={5}>5 Cards</option>
                  <option value={10}>10 Cards</option>
                  <option value={15}>15 Cards</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.85rem', fontWeight: 'bold' }}
                disabled={generating}
              >
                {generating ? (
                  'Generating AI Cards...'
                ) : (
                  <>
                    Generate with AI <Sparkles size={14} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
