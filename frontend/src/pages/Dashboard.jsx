import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, BookOpen, Trash2, FolderPlus, HelpCircle, Layers } from 'lucide-react';

export default function Dashboard() {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllDecks, setShowAllDecks] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDecks();
  }, []);

  const fetchDecks = async () => {
    try {
      const data = await api.decks.getDecks();
      setDecks(data);
    } catch (err) {
      console.error('Failed to load decks:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDeck = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Deck title is required');
      return;
    }

    // Check for duplicate deck name (case-insensitive check)
    const isDuplicate = decks.some(
      (deck) => deck.title.toLowerCase() === trimmedTitle.toLowerCase()
    );
    if (isDuplicate) {
      setError(`A deck named "${trimmedTitle}" already exists. Please choose a unique title.`);
      return;
    }

    setCreating(true);
    try {
      const newDeck = await api.decks.createDeck(trimmedTitle, description);
      setDecks((prev) => [newDeck, ...prev]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message || 'Failed to create deck');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteDeck = async (e, deckId) => {
    e.stopPropagation(); // Stop navigation click
    if (!window.confirm('Are you sure you want to delete this deck? This will remove all associated flashcards.')) {
      return;
    }

    try {
      await api.decks.deleteDeck(deckId);
      setDecks((prev) => prev.filter((d) => d.id !== deckId));

      // Clean up from localStorage studied cards mapping
      if (user) {
        const storageKey = `studyflow_studied_${user.id}_cards_by_deck`;
        const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
        if (studiedDecks[deckId]) {
          delete studiedDecks[deckId];
          localStorage.setItem(storageKey, JSON.stringify(studiedDecks));
        }
      }
    } catch (err) {
      alert(err.message || 'Failed to delete deck');
    }
  };

  // Format date helper
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  };

  // Dynamic sorting helper
  const getSortedDecks = () => {
    const sorted = [...decks];
    if (sortBy === 'recent') {
      return sorted.sort((a, b) => (b.id || 0) - (a.id || 0));
    } else if (sortBy === 'oldest') {
      return sorted.sort((a, b) => (a.id || 0) - (b.id || 0));
    } else if (sortBy === 'alphabetical') {
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      
      {/* Dashboard Header Panel */}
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
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Study Space
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Welcome back, <strong style={{ color: 'var(--primary)' }}>{user?.email}</strong>. Ready to master your subjects?
          </p>
        </div>

        {/* Dynamic Mini Stats */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="glass" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Layers style={{ color: 'var(--secondary)' }} />
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{decks.length}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Decks</div>
            </div>
          </div>
          <div className="glass" style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen style={{ color: 'var(--primary)' }} />
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                {decks.reduce((sum, d) => sum + (d.cards_count || 0), 0)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Cards</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 320px)',
        gap: '40px',
        alignItems: 'start'
      }}>
        
        {/* Decks Grid List */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <h2 style={{
              fontSize: '1.45rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              margin: 0
            }}>
              Your Decks
            </h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {decks.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      padding: '6px 14px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      color: 'var(--text-secondary)',
                      background: '#FFFFFF',
                      border: '1.5px solid var(--border-color)',
                      borderRadius: '50px',
                      outline: 'none',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)',
                      fontFamily: 'inherit'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  >
                    <option value="recent">Recent (Newest)</option>
                    <option value="oldest">First Created</option>
                    <option value="alphabetical">Alphabetical</option>
                  </select>
                </div>
              )}

              {decks.length > 6 && (
                <span 
                  onClick={() => setShowAllDecks(!showAllDecks)}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    padding: '6px 12px',
                    borderRadius: '50px',
                    background: 'var(--primary-glow)'
                  }} 
                  onMouseOver={(e) => e.target.style.opacity = '0.8'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >
                  {showAllDecks ? 'Show less' : `View all (${decks.length})`}
                </span>
              )}
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
              Loading your study flow decks...
            </div>
          ) : decks.length === 0 ? (
            <div className="glass" style={{
              padding: '60px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              border: '2px dashed #D1D5DB',
              background: '#FFFFFF',
              boxShadow: 'none' /* clean flat dashed card */
            }}>
              <BookOpen size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px', opacity: 0.5 }} />
              <p style={{ fontSize: '1.1rem', marginBottom: '8px' }}>No decks created yet</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                Create a deck on the right side manually, or let AI generate a fully populated deck instantly!
              </p>
            </div>
          ) : (
            <div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '28px',
                paddingLeft: '12px',
                paddingBottom: '12px'
              }}>
                {(showAllDecks ? getSortedDecks() : getSortedDecks().slice(0, 6)).map((deck) => {
                  const storageKey = user ? `studyflow_studied_${user.id}_cards_by_deck` : 'studyflow_studied_cards_by_deck';
                  const studiedDecks = JSON.parse(localStorage.getItem(storageKey) || '{}');
                  const studiedCount = studiedDecks[deck.id] ? studiedDecks[deck.id].length : 0;
                  const totalCount = deck.cards_count || 0;
                  const actualStudiedCount = Math.min(studiedCount, totalCount);
                  const progress = totalCount > 0 ? Math.round((actualStudiedCount / totalCount) * 100) : 0;
                  return (
                    <div
                      key={deck.id}
                      className="deck-card-stack animate-fade-in"
                      onClick={() => navigate(`/decks/${deck.id}`)}
                      style={{
                        padding: '28px 24px 24px',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        minHeight: '230px',
                        position: 'relative'
                      }}
                    >
                      {/* Faint dot coordinate grids in corners */}
                      <div className="deck-corner-dots top-left" />
                      <div className="deck-corner-dots bottom-right" />

                      {/* Top stack icon */}
                      <div className="deck-card-icon-container">
                        <Layers size={18} />
                      </div>

                      {/* Centered text details */}
                      <h3 style={{
                        fontSize: '1.18rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                        textAlign: 'center',
                        wordBreak: 'break-word',
                        lineHeight: '1.3'
                      }}>
                        {deck.title}
                      </h3>
                      
                      <span style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        fontWeight: '500',
                        marginBottom: '24px'
                      }}>
                        {deck.cards_count || 0} cards
                      </span>

                      {/* Progress Bar & percentage */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                        gap: '12px',
                        marginTop: 'auto'
                      }}>
                        <div style={{
                          flex: '1',
                          height: '6px',
                          background: '#F1F5F9',
                          borderRadius: '50px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${progress}%`,
                            height: '100%',
                            background: 'var(--primary)',
                            borderRadius: '50px'
                          }} />
                        </div>
                        <span style={{
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap'
                        }}>
                          {progress}%
                        </span>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={(e) => handleDeleteDeck(e, deck.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          transition: 'var(--transition-fast)',
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          zIndex: '5',
                          padding: '4px'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                        title="Delete Deck"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>

              {decks.length > 6 && (
                <button
                  onClick={() => setShowAllDecks(!showAllDecks)}
                  className="btn btn-secondary"
                  style={{
                    width: 'calc(100% - 12px)',
                    padding: '14px',
                    fontSize: '0.95rem',
                    borderStyle: showAllDecks ? 'solid' : 'dashed',
                    borderColor: 'var(--primary)',
                    color: 'var(--primary)',
                    marginTop: '24px',
                    marginLeft: '12px',
                    boxShadow: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {showAllDecks ? 'Show Less Decks' : `View All Decks (${decks.length})`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Creation Panel */}
        <div className="glass" style={{ padding: '28px', position: 'sticky', top: '100px' }}>
          <h3 style={{
            fontSize: '1.2rem',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '12px'
          }}>
            <FolderPlus size={18} style={{ color: 'var(--secondary)' }} /> New Study Deck
          </h3>

          {error && (
            <div style={{
              background: 'rgba(255, 74, 118, 0.12)',
              border: '1px solid var(--danger)',
              color: '#ff6b8b',
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              marginBottom: '16px'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleCreateDeck} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label>Deck Title</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g., Biology 101"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={creating}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '0' }}>
              <label>Description (Optional)</label>
              <textarea
                className="input-field"
                placeholder="Briefly describe what this deck covers..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={creating}
                rows={4}
                style={{ resize: 'none', fontFamily: 'inherit' }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '10px 16px', fontSize: '0.9rem' }}
              disabled={creating}
            >
              {creating ? (
                'Creating...'
              ) : (
                <>
                  Create Deck <Plus size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
