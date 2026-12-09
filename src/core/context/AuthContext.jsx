import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthService } from '../../infrastructure/services/AuthService';
import { isDemoModeEnabled } from '../demo/demoConfig';
import {
  getDemoSessionUser,
  setDemoSessionUser,
  clearDemoSessionUser,
} from '../demo/demoData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const demoMode = isDemoModeEnabled();

  useEffect(() => {
    if (demoMode) {
      const demoUser = getDemoSessionUser();
      if (demoUser) {
        setUser(demoUser);
        setRole(demoUser.role);
      }
      setLoading(false);
      return;
    }

    // Check for persisted session
    const savedUser = localStorage.getItem('legal_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setRole(parsedUser.role);
    }
    setLoading(false);
  }, [demoMode]);

  const login = async (email, password) => {
    try {
      const userData = await AuthService.login(email, password);
      setUser(userData);
      setRole(userData.role);
      if (demoMode) {
        setDemoSessionUser(userData);
      } else {
        localStorage.setItem('legal_user', JSON.stringify(userData));
      }
      return userData;
    } catch (error) {
      throw error;
    }
  };

  const loginAsDemo = async (demoRole) => {
    if (!demoMode) {
      throw new Error('Demo login is available only when Demo Mode is enabled.');
    }
    const demoUser = await AuthService.loginDemoRole(demoRole);
    setUser(demoUser);
    setRole(demoUser.role);
    setDemoSessionUser(demoUser);
    return demoUser;
  };

  const signup = async (userData) => {
    try {
      const newUser = await AuthService.signup(userData);
      // Auto-login after signup
      setUser(newUser);
      setRole(newUser.role);
      if (demoMode) {
        setDemoSessionUser(newUser);
      } else {
        localStorage.setItem('legal_user', JSON.stringify(newUser));
      }
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    if (demoMode) {
      clearDemoSessionUser();
    } else {
      localStorage.removeItem('legal_user');
    }
  };

  const value = {
    user,
    role,
    loading,
    login,
    loginAsDemo,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
