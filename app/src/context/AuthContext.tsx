import React, { createContext, useContext, useState, useCallback } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  coins?: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  signOut: () => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string): boolean => {
    if (email && password.length >= 6) {
      setUser({
        id: 'user-1',
        name: email.split('@')[0],
        email,
        avatar: '/logo.jpg',
        coins: 1200,
      });
      return true;
    }
    return false;
  }, []);

  const signup = useCallback((name: string, email: string, password: string): boolean => {
    if (name && email && password.length >= 6) {
      setUser({
        id: 'user-1',
        name,
        email,
        avatar: '/logo.jpg',
        coins: 1200,
      });
      return true;
    }
    return false;
  }, []);

  const addCoins = useCallback((amount: number) => {
    setUser((current) =>
      current
        ? { ...current, coins: (current.coins ?? 0) + amount }
        : current
    );
  }, []);

  const spendCoins = useCallback((amount: number) => {
    setUser((current) =>
      current
        ? { ...current, coins: Math.max(0, (current.coins ?? 0) - amount) }
        : current
    );
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        signOut: logout,
        addCoins,
        spendCoins,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
