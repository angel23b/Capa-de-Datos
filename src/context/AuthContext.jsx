import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { setApiAuthToken } from '../services/api';

const AuthContext = createContext(null);
const AUTH_TOKEN_KEY = 'pet-center-token';
const AUTH_STORAGE_KEY = 'pet-center-user';
const DEMO_EMAIL = 'cliente@petcenter.com';
const DEMO_PASSWORD = 'secret123';

function getInitialUser() {
  if (typeof window === 'undefined') {
    return null;
  }

  const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
  return storedUser ? JSON.parse(storedUser) : null;
}

function getInitialToken() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);
  const [token, setToken] = useState(getInitialToken);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function persistAuth(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    setApiAuthToken(nextToken);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AUTH_TOKEN_KEY, nextToken);
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
    }
  }

  function clearAuth() {
    setToken(null);
    setUser(null);
    setApiAuthToken(null);

    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }

  useEffect(() => {
    async function restoreSession() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        setApiAuthToken(token);
        const { data } = await api.get('/auth/me');
        setUser(data.user);
      } catch (restoreError) {
        clearAuth();
        setError(restoreError?.response?.data?.message || 'No se pudo restaurar la sesión.');
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      error,
      isAuthenticated: Boolean(user && token),
      login: async ({ email, password }) => {
        setError(null);
        const { data } = await api.post('/auth/login', { email, password });
        persistAuth(data.token, data.user);
        return data;
      },
      register: async (payload) => {
        setError(null);
        const { data } = await api.post('/auth/register', payload);
        persistAuth(data.token, data.user);
        return data;
      },
      refreshSession: async () => {
        if (!token) {
          return null;
        }

        const { data } = await api.get('/auth/me');
        setUser(data.user);
        return data.user;
      },
      logout: () => {
        clearAuth();
      },
      setError,
      clearError: () => setError(null),
      demoCredentials: {
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
      },
    }),
    [error, loading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}