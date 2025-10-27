/**
 * useAuth Hook - Authentication state and actions
 */

'use client';

import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services';
import { useState } from 'react';

export function useAuth() {
  const { user, setUser, clearUser, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await authService.login({ email, password });
      setUser(result.user);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await authService.register({ name, email, password });
      setUser(result.user);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'Registration failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    
    try {
      await authService.logout();
      clearUser();
    } catch (err: any) {
      console.error('Logout error:', err);
      // Clear user anyway on logout
      clearUser();
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
  };
}
