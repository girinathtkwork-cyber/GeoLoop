import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as api from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    try {
      const session = await api.getSession();
      if (session?.user) {
        setUser(session.user);
        setIsAuthenticated(true);
      }
    } catch (e) {
      console.log('No existing session');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLogin(email, password) {
    setIsLoading(true);
    try {
      const { user: u } = await api.login(email, password);
      setUser(u);
      setIsAuthenticated(true);
      return { success: true, user: u };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSignup(username, email, password) {
    setIsLoading(true);
    try {
      const { user: u } = await api.signup(email, password, username);
      setUser(u);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLogout() {
    setIsLoading(true);
    try {
      await api.logout();
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  }

  const value = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated,
    login: handleLogin,
    signup: handleSignup,
    logout: handleLogout,
  }), [user, isLoading, isAuthenticated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}

export { AuthContext };
