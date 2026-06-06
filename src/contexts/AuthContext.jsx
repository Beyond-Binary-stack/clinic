import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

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
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  useEffect(() => {
    const verifyAuth = async () => {
      const storedToken = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        try {
          // Parse the stored user data
          const userData = JSON.parse(storedUser);
          
          // Set user and token immediately from localStorage
          setUser(userData);
          setToken(storedToken);
          
          // Try to verify with backend, but don't clear on failure
          try {
            // Add timeout to prevent hanging on slow backend
            const response = await Promise.race([
              authAPI.verify(),
              new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Verification timeout')), 5000)
              )
            ]);
            
            if (response.data.success) {
              // Update user data if verification successful
              setUser(response.data.user);
              localStorage.setItem('user', JSON.stringify(response.data.user));
            }
          } catch (verifyError) {
            console.log('Token verification failed, but keeping user logged in:', verifyError.message || verifyError);
            // Don't clear localStorage on verification failure
            // This prevents logout on network issues or temporary backend problems
          }
        } catch (parseError) {
          console.log('Error parsing stored user data:', parseError);
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };

    verifyAuth();
  }, []);

  const login = async (credentials) => {
    try {
      console.log('AuthContext login called with:', credentials);
      const response = await authAPI.login(credentials);
      
      console.log('Auth API response:', response.data);
      
      if (response.data.success) {
        const { token: newToken, user: userData } = response.data;
        
        console.log('Setting user data:', userData);
        console.log('Setting token:', newToken);
        
        localStorage.setItem('authToken', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        
        setToken(newToken);
        setUser(userData);
        
        console.log('User state updated, isAuthenticated:', !!userData);
        
        return { success: true };
      }
    } catch (error) {
      console.error('Login error in AuthContext:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      if (response.data.success) {
        return { success: true, user: response.data.user };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const hasPermission = (requiredRole) => {
    if (!user) return false;
    
    // Simple role check - user must have the exact role
    return user.role === requiredRole;
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    register,
    hasPermission,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
