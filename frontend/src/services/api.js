const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';


/**
 * Common request wrapper to automatically inject JWT token headers.
 */
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('studyflow_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    ...options,
    headers,
  };
  
  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }
  
  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  
  if (response.status === 204) {
    return null;
  }
  
  const data = await response.json();
  
  if (!response.ok) {
    let errorMessage = 'Something went wrong';
    if (data && data.detail) {
      if (typeof data.detail === 'string') {
        errorMessage = data.detail;
      } else if (Array.isArray(data.detail)) {
        errorMessage = data.detail.map(err => `${err.loc.join('.')}: ${err.msg}`).join(', ');
      } else if (typeof data.detail === 'object') {
        errorMessage = JSON.stringify(data.detail);
      }
    }
    throw new Error(errorMessage);
  }
  
  return data;
}

export const api = {
  // --- Auth Service ---
  auth: {
    register: (email, password) => {
      return request('/api/auth/register', {
        method: 'POST',
        body: { email, password },
      });
    },
    login: async (email, password) => {
      const data = await request('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      // Store token on success
      if (data.access_token) {
        localStorage.setItem('studyflow_token', data.access_token);
      }
      return data;
    },
    logout: () => {
      localStorage.removeItem('studyflow_token');
    },
    getMe: () => {
      return request('/api/auth/me');
    },
  },
  
  // --- Decks Service ---
  decks: {
    getDecks: () => {
      return request('/api/decks');
    },
    createDeck: (title, description) => {
      return request('/api/decks', {
        method: 'POST',
        body: { title, description },
      });
    },
    deleteDeck: (deckId) => {
      return request(`/api/decks/${deckId}`, {
        method: 'DELETE',
      });
    },
  },
  
  // --- Flashcards Service ---
  cards: {
    getCards: (deckId) => {
      return request(`/api/decks/${deckId}/cards`);
    },
    createCard: (deckId, front, back) => {
      return request(`/api/decks/${deckId}/cards`, {
        method: 'POST',
        body: { front, back },
      });
    },
    deleteCard: (cardId) => {
      return request(`/api/cards/${cardId}`, {
        method: 'DELETE',
      });
    },
    reviewCard: (cardId, rating) => {
      return request(`/api/cards/${cardId}/review?rating=${rating}`, {
        method: 'POST',
      });
    },
  },
  
  // --- AI Flashcards Service ---
  ai: {
    generateCards: (deckId, prompt, count = 5, description = '', level = 'undergraduate') => {
      return request(`/api/decks/${deckId}/generate-ai`, {
        method: 'POST',
        body: { prompt, count, description, level },
      });
    },
  },
};
