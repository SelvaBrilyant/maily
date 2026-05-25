'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from './api-client';
import type { User, Tenant, AuthResponse } from './types';

interface AuthContextType {
  user: User | null;
  tenant: Tenant | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string, workspaceName: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('mailwave_token');
    const savedUser = localStorage.getItem('mailwave_user');
    const savedTenant = localStorage.getItem('mailwave_tenant');

    setTimeout(() => {
      if (savedToken && savedUser && savedTenant) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setTenant(JSON.parse(savedTenant));
      }
      setIsLoading(false);
    }, 0);
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    const result = await api.login({ email, password });
    setToken(result.accessToken);
    setUser(result.user);
    setTenant(result.tenant);
    localStorage.setItem('mailwave_token', result.accessToken);
    localStorage.setItem('mailwave_user', JSON.stringify(result.user));
    localStorage.setItem('mailwave_tenant', JSON.stringify(result.tenant));
    return result.user;
  };

  const register = async (name: string, email: string, password: string, workspaceName: string) => {
    const result: AuthResponse = await api.register({ name, email, password, workspaceName });
    setToken(result.accessToken);
    setUser(result.user);
    setTenant(result.tenant);
    localStorage.setItem('mailwave_token', result.accessToken);
    localStorage.setItem('mailwave_user', JSON.stringify(result.user));
    localStorage.setItem('mailwave_tenant', JSON.stringify(result.tenant));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setTenant(null);
    localStorage.removeItem('mailwave_token');
    localStorage.removeItem('mailwave_user');
    localStorage.removeItem('mailwave_tenant');
  };

  return (
    <AuthContext.Provider value={{ user, tenant, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

