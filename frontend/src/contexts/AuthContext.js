import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        console.log('🔄 AuthContext - Initializing auth state...');
        console.log('Token present:', token ? 'Yes' : 'No');
        console.log('User data present:', userData ? 'Yes' : 'No');
        
        if (token && userData) {
          const parsedUser = JSON.parse(userData);
          console.log('✅ User restored from localStorage:', parsedUser);
          setUser(parsedUser);
        } else {
          console.log('❌ No valid auth data found');
          setUser(null);
        }
      } catch (error) {
        console.error('❌ Error parsing stored user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    try {
      console.log('🔐 Starting login process...');
      const response = await authService.login(credentials);
      console.log('✅ Login API response:', response.data);

      const { token, id, username, email, roles } = response.data;

      if (!token) {
        throw new Error('No token received from server');
      }

      console.log('🔑 Token received (first 30 chars):', token.substring(0, 30) + '...');

      const userData = {
        id,
        username,
        email,
        roles: roles.map(role => ({ name: role }))
      };

      // Store with explicit logging
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      console.log('💾 Data stored in localStorage:');
      console.log('  Token stored:', localStorage.getItem('token') ? 'Yes' : 'No');
      console.log('  User stored:', localStorage.getItem('user') ? 'Yes' : 'No');
      
      setUser(userData);
      console.log('✅ Login process completed successfully');
      
      return response;
      
    } catch (error) {
      console.error('❌ Login process failed:', error);
      throw new Error(error.response?.data?.message || error.message || 'Login failed');
    }
  };

  const register = async (userData) => {
    try {
      console.log('📝 Registration attempt:', userData.username);
      const response = await authService.register(userData);
      console.log('✅ Registration response:', response.data);
      return response;
    } catch (error) {
      console.error('❌ Registration error:', error);
      throw error;
    }
  };

  const logout = () => {
    console.log('🚪 Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const hasRole = (role) => {
    const hasRoleResult = user?.roles?.some(userRole => userRole.name === role);
    console.log(`🔍 Checking role ${role}:`, hasRoleResult);
    return hasRoleResult;
  };

  // Listen for storage changes (for logout from other tabs)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'token' && !e.newValue) {
        console.log('🔄 Token removed from localStorage - auto logout');
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Listen for auth logout event
  useEffect(() => {
    const handleAuthLogout = () => {
      console.log('🔄 Auth logout event received');
      setUser(null);
    };

    window.addEventListener('auth-logout', handleAuthLogout);
    return () => window.removeEventListener('auth-logout', handleAuthLogout);
  }, []);

  const value = {
    user,
    login,
    register,
    logout,
    hasRole,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
