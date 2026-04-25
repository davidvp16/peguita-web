import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../data';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'joinedAt'>) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for session on mount
    const savedUser = localStorage.getItem('peguita_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        // Migration: If the ID is a legacy mock ID (like 'u1'), clear it to force a real login
        if (parsed.id && (parsed.id.startsWith('u') || !parsed.id.includes('-'))) {
          console.warn('Legacy user ID detected, clearing session...');
          localStorage.removeItem('peguita_user');
          setUser(null);
        } else {
          setUser(parsed);
        }
      } catch (e) {
        localStorage.removeItem('peguita_user');
      }
    }
    setIsLoading(false);
  }, []);


  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      const loggedUser = await authService.login(email, pass);
      if (loggedUser) {
        setUser(loggedUser);
        localStorage.setItem('peguita_user', JSON.stringify(loggedUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id' | 'joinedAt'>): Promise<boolean> => {
    try {
      const newUser = await authService.register(userData);
      setUser(newUser);
      localStorage.setItem('peguita_user', JSON.stringify(newUser));
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    localStorage.removeItem('peguita_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
