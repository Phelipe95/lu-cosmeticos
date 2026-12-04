import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiError } from '../services/ApiError';
import { authService } from '../services/authService';
import { credentialsStore } from '../services/credentialsStore';
import { setUnauthorizedHandler } from '../services/httpClient';
import { AuthContext, type AuthContextValue } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => credentialsStore.get() !== null);

  const logout = useCallback(() => {
    credentialsStore.clear();
    setIsAuthenticated(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    credentialsStore.save(username, password);
    try {
      await authService.getCurrentUser();
      setIsAuthenticated(true);
    } catch (error) {
      credentialsStore.clear();
      if (error instanceof ApiError && error.isUnauthorized) {
        throw new Error('Usuário ou senha inválidos.');
      }
      throw error;
    }
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const value = useMemo<AuthContextValue>(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
