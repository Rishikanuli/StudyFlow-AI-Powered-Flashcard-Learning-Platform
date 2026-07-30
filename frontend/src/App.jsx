import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DeckDetails from './pages/DeckDetails';
import StudyPage from './pages/StudyPage';
import { Sparkles, LogOut, User, BookOpen } from 'lucide-react';

/**
 * Route guard for pages requiring authentication.
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--text-secondary)'
      }}>
        Loading StudyFlow workspace...
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

/**
 * Route guard for guest/public pages (Login, Register).
 * Redirects authenticated users to the dashboard.
 */
function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--text-secondary)'
      }}>
        Loading StudyFlow workspace...
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
}

/**
 * Premium Navigation Header (Navbar) component.
 */
function NavigationHeader() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: '0',
      zIndex: '100',
      borderRadius: '0',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)'
    }}>
      <div className="container" style={{
        height: '70px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        
        {/* Soft Modern Logo */}
        <Link to="/dashboard" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'var(--text-primary)',
          fontWeight: '800',
          fontSize: '1.4rem',
          fontFamily: 'var(--font-display)'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            padding: '8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            color: '#ffffff'
          }}>
            <Sparkles size={18} />
          </div>
          <span className="gradient-text">StudyFlow</span>
        </Link>

        {/* User profile and Log out controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          <div className="glass" style={{
            padding: '6px 14px',
            borderRadius: '20px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.85rem',
            background: 'var(--primary-glow)',
            borderColor: 'rgba(34, 197, 94, 0.2)',
            color: 'var(--primary)',
            transition: 'var(--transition-fast)',
            cursor: 'default'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'var(--primary)';
            e.currentTarget.style.color = '#ffffff';
            e.currentTarget.style.borderColor = 'var(--primary)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'var(--primary-glow)';
            e.currentTarget.style.color = 'var(--primary)';
            e.currentTarget.style.borderColor = 'rgba(34, 197, 94, 0.2)';
          }}
          >
            <User size={13} style={{ color: 'inherit' }} />
            <span style={{ color: 'inherit', fontWeight: '600' }}>{user?.email}</span>
          </div>

          <button
            onClick={logout}
            className="btn btn-secondary"
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(239, 68, 68, 0.05)',
              borderColor: 'rgba(239, 68, 68, 0.15)',
              color: 'var(--danger)',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'var(--danger)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.borderColor = 'var(--danger)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)';
              e.currentTarget.style.color = 'var(--danger)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.15)';
            }}
          >
            Sign Out <LogOut size={14} />
          </button>

        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <NavigationHeader />
        
        <Routes>
          {/* Guest/Public Authentication Routes */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          {/* Authenticated Workspace Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/decks/:deckId" element={
            <ProtectedRoute>
              <DeckDetails />
            </ProtectedRoute>
          } />
          
          <Route path="/decks/:deckId/study" element={
            <ProtectedRoute>
              <StudyPage />
            </ProtectedRoute>
          } />

          {/* Root Wildcard Routing */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
