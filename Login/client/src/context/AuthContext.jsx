import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('admin_token'));
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('admin_token')));

  useEffect(() => {
    const hydrateSession = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await authService.getProfile();
        setAdmin(data.admin);
      } catch {
        localStorage.removeItem('admin_token');
        setToken(null);
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    hydrateSession();
  }, [token]);

  const saveSession = (nextToken, nextAdmin) => {
    localStorage.setItem('admin_token', nextToken);
    setToken(nextToken);
    setAdmin(nextAdmin);
  };

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    saveSession(data.token, data.admin);
    return data;
  };

  const register = async (formData) => {
    const { data } = await authService.register(formData);
    saveSession(data.token, data.admin);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        loading,
        isAuthenticated: Boolean(token && admin),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
