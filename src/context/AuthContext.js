import React, { createContext, useContext, useState, useCallback } from 'react';
import { loginUser } from '../api/authApi';

const AuthContext = createContext(null);

// Akun khusus untuk demo/presentasi UAS, tidak dicek ke DummyJSON
const CUSTOM_ACCOUNT = {
  username: 'rafli',
  password: 'rafli123',
  profile: {
    id: 'custom-1',
    username: 'rafli',
    email: 'rafliramadhan@student.uir.ac.id',
    firstName: 'Rafli',
    lastName: 'Ramadhan',
    image: 'custom', // ditangani khusus di ProfileScreen, pakai aset lokal
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setIsLoading(true);
    setError(null);

    // Jalur khusus: akun demo lokal, tidak lewat API
    if (username === CUSTOM_ACCOUNT.username && password === CUSTOM_ACCOUNT.password) {
      setUser(CUSTOM_ACCOUNT.profile);
      setIsLoading(false);
      return true;
    }

    try {
      const data = await loginUser(username, password);
      setUser({
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      });
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return ctx;
}
