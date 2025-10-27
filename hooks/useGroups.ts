/**
 * useGroups Hook - Fetch and manage groups data
 */

'use client';

import { useState, useEffect } from 'react';
import { groupService } from '@/services';
import type { Group, PaginatedResponse, QueryParams } from '@/types/api.types';

interface UseGroupsOptions extends QueryParams {
  enabled?: boolean; // Whether to fetch immediately
}

export function useGroups(options: UseGroupsOptions = {}) {
  const { enabled = true, ...queryParams } = options;
  
  const [data, setData] = useState<PaginatedResponse<Group> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGroups = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await groupService.getGroups(queryParams);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch groups');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (enabled) {
      fetchGroups();
    }
  }, [enabled, JSON.stringify(queryParams)]);

  return {
    groups: data?.data || [],
    pagination: data?.pagination,
    loading,
    error,
    refetch: fetchGroups,
  };
}
