import { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import axiosClient from '../api/axiosClient';

// Tạo context (không cần export default, chỉ export Provider và hook)
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.sub) {
          setUser({
            id: decoded.userId,
            username: decoded.sub,
            role: decoded.role,
          });
        }
      } catch {
        localStorage.removeItem('accessToken');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const response = await axiosClient.post('/api/auth/login', { username, password });
    const { accessToken } = response.data;
    localStorage.setItem('accessToken', accessToken);
    const decoded = jwtDecode(accessToken);
    const userData = {
      id: decoded.userId,
      username: decoded.sub,
      role: decoded.role,
    };
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    role: user?.role,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}