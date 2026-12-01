import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('gestao_stock_token'));
  const [isLoading, setIsLoading] = useState(true);

  // Inicialização: Carrega dados do utilizador se o token existir
  useEffect(() => {
    const savedUser = localStorage.getItem('gestao_stock_user');
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('gestao_stock_user');
        localStorage.removeItem('gestao_stock_token');
        setToken(null);
      }
    }
    setIsLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const response = await api.login(email, password);
    const authToken = response.data?.token;
    const authUser = response.data?.user;

    if (authToken && authUser) {
      localStorage.setItem('gestao_stock_token', authToken);
      localStorage.setItem('gestao_stock_user', JSON.stringify(authUser));
      setToken(authToken);
      setUser(authUser);
    }

    return response;
  };

  const logout = async () => {
    try {
      if (token) {
        await api.logout();
      }
    } catch {
      // Ignora falhas de rede no logout
    } finally {
      localStorage.removeItem('gestao_stock_token');
      localStorage.removeItem('gestao_stock_user');
      setToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }
  return context;
}
