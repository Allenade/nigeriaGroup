/**
 * Group Service - Handles all group-related API calls
 */

import apiClient from '@/lib/api-client';
import type { Group, PaginatedResponse, QueryParams } from '@/types/api.types';

export const groupService = {
  /**
   * Get all groups with pagination and filtering
   */
  async getGroups(params?: QueryParams) {
    const response = await apiClient.get<PaginatedResponse<Group>>('/groups', params);
    return response.data;
  },

  /**
   * Get a single group by ID
   */
  async getGroupById(id: string) {
    const response = await apiClient.get<Group>(`/groups/${id}`);
    return response.data;
  },

  /**
   * Search groups by query
   */
  async searchGroups(query: string, params?: QueryParams) {
    const response = await apiClient.get<PaginatedResponse<Group>>('/groups/search', {
      ...params,
      q: query,
    });
    return response.data;
  },

  /**
   * Get groups by category
   */
  async getGroupsByCategory(category: string, params?: QueryParams) {
    const response = await apiClient.get<PaginatedResponse<Group>>(`/groups/category/${category}`, params);
    return response.data;
  },

  /**
   * Create a new group
   */
  async createGroup(data: Partial<Group>) {
    const response = await apiClient.post<Group>('/groups', data);
    return response.data;
  },

  /**
   * Update a group
   */
  async updateGroup(id: string, data: Partial<Group>) {
    const response = await apiClient.patch<Group>(`/groups/${id}`, data);
    return response.data;
  },

  /**
   * Delete a group
   */
  async deleteGroup(id: string) {
    const response = await apiClient.delete<void>(`/groups/${id}`);
    return response.data;
  },
};

export default groupService;
