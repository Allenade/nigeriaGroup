'use client';

import React from 'react';
import { Calendar, MapPin, LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface DealCardProps {
  image: string;
  badge: string;
  badgeColor?: string;
  categoryIcon?: LucideIcon;
  categoryLabel: string;
  categoryBadge?: string;
  title: string;
  description: string;
  dateInfo?: string;
  locationInfo?: string;
  buttonText?: string;
  buttonVariant?: 'default' | 'outline';
  verified?: boolean;
}

export function DealCard({
  image,
  badge,
  badgeColor = 'bg-red-600',
  categoryIcon: Icon,
  categoryLabel,
  categoryBadge,
  title,
  description,
  dateInfo,
  locationInfo,
  buttonText = 'Learn More',
  buttonVariant = 'default',
  verified = false,
}: DealCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      {/* Image with Badge */}
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {/* Badge Overlay */}
        <div className={`absolute top-3 left-3 ${badgeColor} text-white px-3 py-1 rounded text-sm font-semibold`}>
          {badge}
        </div>
      </div>

      <CardContent className="p-5 space-y-4">
        {/* Category and Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-gray-600" />}
            <span className="text-sm text-gray-600">{categoryLabel}</span>
          </div>
          {categoryBadge && (
            <Badge variant="secondary" className="text-xs">
              {categoryBadge}
            </Badge>
          )}
          {verified && (
            <Badge className="bg-green-600 text-white text-xs">
              Verified
            </Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

        {/* Date and Location Info */}
        {(dateInfo || locationInfo) && (
          <div className="space-y-1 text-sm text-gray-600">
            {dateInfo && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{dateInfo}</span>
              </div>
            )}
            {locationInfo && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{locationInfo}</span>
              </div>
            )}
          </div>
        )}

        {/* Action Button */}
        <Button
          className={`w-full ${
            buttonVariant === 'default'
              ? 'bg-[#061B47] hover:bg-[#0a2558]'
              : ''
          }`}
          variant={buttonVariant}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}
