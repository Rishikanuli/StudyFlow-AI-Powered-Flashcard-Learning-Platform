import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize and check current authentication state
  useEffect(() => {
    async function checkAuth() {
      const token = localStorage.getItem('studyflow_token');
      if (token) {
        try {
          const userData = await api.auth.getMe();
          setUser(userData);
        } catch (err) {
          console.error('Invalid token or network error:', err.message);
          api.auth.logout(); // Clear bad token
          setUser(null);
        }
      }
      setLoading(false);
    }
    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      await api.auth.login(email, password);
      const userData = await api.auth.getMe();
      setUser(userData);
      return userData;
    } catch (err) {
      setUser(null);
      throw err;
    }
  };

  const register = async (email, password) => {
    try {
      const newUser = await api.auth.register(email, password);
      // Automatically log in the user upon successful registration
      await api.auth.login(email, password);
      const userData = await api.auth.getMe();
      setUser(userData);
      return newUser;
    } catch (err) {
      setUser(null);
      throw err;
    }
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
