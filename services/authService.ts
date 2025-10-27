/**
 * Auth Service - Handles authentication API calls
 */

import apiClient from '@/lib/api-client';
import type { User } from '@/types/api.types';

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export const authService = {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials) {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    
    // Store token if login successful
    if (response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response.data;
  },

  /**
   * Register new user
   */
  async register(data: RegisterData) {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    
    // Store token if registration successful
    if (response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response.data;
  },

  /**
   * Logout user
   */
  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Always remove token, even if API call fails
      apiClient.removeAuthToken();
    }
  },

  /**
   * Refresh authentication token
   */
  async refreshToken(refreshToken: string) {
    const response = await apiClient.post<AuthResponse>('/auth/refresh', {
      refreshToken,
    });
    
    if (response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response.data;
  },

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string) {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string) {
    const response = await apiClient.post('/auth/reset-password', {
      token,
      password: newPassword,
    });
    return response.data;
  },
};

export default authService;
