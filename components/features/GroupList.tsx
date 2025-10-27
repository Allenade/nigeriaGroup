'use client';

import React from 'react';
import { GroupCard } from './GroupCard';
import type { Group } from '@/types/api.types';

interface GroupListProps {
  groups: Group[];
  loading?: boolean;
  error?: string | null;
  onViewDetails?: (group: Group) => void;
}

export function GroupList({ groups, loading, error, onViewDetails }: GroupListProps) {
  // Loading state
  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-96 animate-pulse rounded-xl bg-muted"
          />
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-destructive">Error loading groups</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (!groups || groups.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium">No groups found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your filters or check back later
          </p>
        </div>
      </div>
    );
  }

  // Groups grid
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
