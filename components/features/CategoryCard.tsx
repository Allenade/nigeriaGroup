'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  iconColor?: string;
  onClick?: () => void;
  isActive?: boolean;
}

export function CategoryCard({ 
  icon: Icon, 
  title, 
  iconColor = "text-gray-700",
  onClick,
  isActive = false 
}: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        p-8 rounded-xl border-2 transition-all hover:border-blue-400 hover:shadow-md
        ${isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'}
      `}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Icon */}
        <div className={`${iconColor}`}>
          <Icon className="h-12 w-12" strokeWidth={1.5} />
        </div>
        
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900">
          {title}
        </h3>
      </div>
    </button>
  );
}
