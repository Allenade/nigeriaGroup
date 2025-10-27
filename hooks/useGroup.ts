/**
 * useGroup Hook - Fetch single group by ID
 */

'use client';

import { useState, useEffect } from 'react';
import { groupService } from '@/services';
import type { Group } from '@/types/api.types';

interface UseGroupOptions {
  enabled?: boolean;
}

export function useGroup(id: string, options: UseGroupOptions = {}) {
  const { enabled = true } = options;
  
  const [data, setData] = useState<Group | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGroup = async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await groupService.getGroupById(id);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch group');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (enabled && id) {
      fetchGroup();
    }
  }, [id, enabled]);

  return {
    group: data,
    loading,
    error,
    refetch: fetchGroup,
  };
}
