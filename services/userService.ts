/**
 * User Service - Handles all user-related API calls
 */

import apiClient from '@/lib/api-client';
import type { User, PaginatedResponse, QueryParams } from '@/types/api.types';

export const userService = {
  /**
   * Get current authenticated user
   */
  async getCurrentUser() {
    const response = await apiClient.get<User>('/users/me');
    return response.data;
  },

  /**
   * Get all users with pagination
   */
  async getUsers(params?: QueryParams) {
    const response = await apiClient.get<PaginatedResponse<User>>('/users', params);
    return response.data;
  },

  /**
   * Get a single user by ID
   */
  async getUserById(id: string) {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  /**
   * Update user profile
   */
  async updateUser(id: string, data: Partial<User>) {
    const response = await apiClient.patch<User>(`/users/${id}`, data);
    return response.data;
  },

  /**
   * Delete user account
   */
  async deleteUser(id: string) {
    const response = await apiClient.delete<void>(`/users/${id}`);
    return response.data;
  },
};

export default userService;
