'use client';

import React from 'react';
import Link from 'next/link';
import { Users, MapPin, Calendar, Phone, Globe, Share2, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
        <CardContent className="p-6 space-y-4 h-full flex flex-col">
        {/* Logo Centered at Top */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-xl bg-[#1a3d2e] flex items-center justify-center overflow-hidden">
            {group.imageUrl ? (
              <img src={group.imageUrl} alt={group.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-white text-xl font-bold">{group.name.charAt(0)}</div>
            )}
          </div>
        </div>

        {/* Name and Badge Row */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900">
            {group.name}
          </h3>
          <Badge className="shrink-0 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 text-xs px-3">
            {group.category}
          </Badge>
        </div>

        {/* Location */}
        <p className="text-base font-semibold text-gray-700">{group.location || 'NYC'}</p>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {group.description}
        </p>

        {/* Info Row - Coverage, Members, Frequency */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="font-medium">Coverage:</span>
            <span>{group.location || 'Cambridge, MA'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{group.memberCount.toLocaleString()} members</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Weekly</span>
          </div>
        </div>

        {/* Action Icons and Buttons */}
        <div className="flex items-center justify-between pt-2 mt-auto">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Phone className="h-5 w-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Globe className="h-5 w-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Share2 className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-2 border-gray-300 hover:border-gray-400"
              onClick={(e) => e.preventDefault()}
            >
              View Profile
            </Button>
            <Button 
              className="bg-[#061B47] hover:bg-[#0a2558]"
              onClick={(e) => e.preventDefault()}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </Link>
  );
}
