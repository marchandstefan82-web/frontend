/**
 * Authentication Context
 *
 * Manages global authentication state across the application.
 *
 * Design Decisions:
 * 1. Uses localStorage for token persistence across browser sessions
 * 2. Stores both token and user data for easy access throughout the app
 * 3. Loading state prevents flash of unauthenticated content on page load
 * 4. Context pattern allows any component to access auth state without prop drilling
 */

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * On mount, check if user is already logged in
   * This allows users to stay logged in across browser sessions
   */
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse stored user data:', error);
      // Clear corrupted data
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Login function - stores token and user data in both state and localStorage
   * @param {string} token - JWT token from backend
   * @param {object} userData - User information from backend
   */
  const loginUser = useCallback((token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(token);
    setUser(userData);
  }, []);

  /**
   * Logout function - clears all authentication data
   * Removes data from both state and localStorage
   */
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  // Memoize isAuthenticated to prevent recalculation
  const isAuthenticated = useMemo(() => !!token, [token]);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    user,
    token,
    loading,
    loginUser,
    logout,
    isAuthenticated,
  }), [user, token, loading, loginUser, logout, isAuthenticated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

