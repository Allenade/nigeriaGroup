'use client';

import React from 'react';
import Link from 'next/link';
import { Users, MapPin, Calendar, Phone, Globe, Share2, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Group } from '@/types/api.types';

interface GroupCardProps {
  group: Group;
  onViewDetails?: (group: Group) => void;
}

export function GroupCard({ group, onViewDetails }: GroupCardProps) {
  const groupSlug = group.id || group.name.toLowerCase().replace(/\s+/g, '-');

  return (
    <Link href={`/groups/${groupSlug}`} className="block h-full">
      <Card className="overflow-hidden transition-all hover:shadow-xl border-gray-200 cursor-pointer h-full">
        <CardContent className="p-4 h-full flex flex-col">
          {/* Top Section - Logo and Content */}
          <div className="flex gap-3 mb-3">
            {/* Logo on Left */}
            <div className="w-14 h-14 shrink-0 rounded-xl bg-[#1a3d2e] flex items-center justify-center overflow-hidden">
              {group.imageUrl ? (
                <img src={group.imageUrl} alt={group.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-white text-xl font-bold">{group.name.charAt(0)}</div>
              )}
            </div>

            {/* Content on Right */}
            <div className="flex-1 min-w-0">
              {/* Name */}
              <h3 className="text-base font-bold text-gray-900 mb-1">
                {group.name}
              </h3>
              {/* Category Badge */}
              <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">
                {group.category}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-3 flex-1">
            {group.description}
          </p>

          {/* Info Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span className="font-medium">Coverage:</span>
              <span>{group.location || 'Cambridge, MA'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{group.memberCount.toLocaleString()} members</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Monthly</span>
            </div>
          </div>

          {/* Bottom Actions - NO BORDER */}
          <div className="flex items-center justify-between mt-auto">
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                <Phone className="h-4 w-4 text-gray-600" />
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                <Globe className="h-4 w-4 text-gray-600" />
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                <Share2 className="h-4 w-4 text-gray-600" />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 hover:border-gray-400 text-xs"
                onClick={(e) => e.preventDefault()}
              >
                View Profile
              </Button>
              <Button 
                size="sm"
                className="bg-[#061B47] hover:bg-[#0a2558] text-xs"
                onClick={(e) => e.preventDefault()}
              >
                Message
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
