import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { getToken, removeToken, setToken } from '@/shared/api/token';
import { login as loginRequest } from '@/features/auth/api/login';
import { register as registerRequest } from '@/features/auth/api/register';
import { currentUser } from '@/features/auth/api/user';
import { setUnauthorizedHandler } from '@/shared/api/onUnauthorized';
import { clearCartStorage } from '@/features/cart/storage';

import type { LoginRequest, RegisterRequest, User } from '@/features/auth/types';

type AuthContextProps = {
  children: ReactNode;
};

export const AuthContextProvider = ({ children }: AuthContextProps) => {
  // Estado de la sesión
  const [token, setTokenState] = useState<string | null>(getToken());
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(getToken() !== null);

  useEffect(() => {
    if (token === null) {
      return;
    }

    async function loadUser() {
      try {
        setLoading(true);
        const userData = await currentUser();
        setUser(userData);
      } catch (error) {
        // No cerramos la sesión acá: si el token está vencido, el 401 ya
        // dispara el logout desde client.ts. Cualquier otro error (backend
        // caído, sin internet) es temporal — conservamos el token para
        // reintentar al recargar.
        console.error('No se pudo recuperar el usuario', error);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);

  // Acciones de autenticación.
  const login = async (credentials: LoginRequest) => {
    const response = await loginRequest(credentials);
    clearCartStorage();
    setToken(response.token);
    setTokenState(response.token);
  };

  const register = async (data: RegisterRequest) => {
    const response = await registerRequest(data);
    clearCartStorage();
    setToken(response.token);
    setTokenState(response.token);
  };

  const logout = useCallback(() => {
    removeToken();
    clearCartStorage();
    setTokenState(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const userData = await currentUser();
    setUser(userData);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
  }, [logout]);

  const isAuthenticated = user !== null;

  const authContextValue = {
    user,
    isAuthenticated,
    login,
    logout,
    register,
    loading,
    refreshUser,
  };

  return <AuthContext.Provider value={authContextValue}>{children}</AuthContext.Provider>;
};
