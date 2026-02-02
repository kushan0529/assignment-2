// src/Context/AuthContext.jsx - MOCK VERSION
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ token, username: 'admin' });
    }
    setLoading(false);
  }, []);

  const login = ({ username, password }) => {
    // ✅ MOCK LOGIN - works without backend!
    if (username === 'admin' && password === 'admin') {
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('token', token);
      setUser({ token, username: 'admin' });
      return true;
    }
    alert('Use: admin / admin');
    return false;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
