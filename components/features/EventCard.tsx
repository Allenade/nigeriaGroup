'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Share2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface EventCardProps {
  image: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  tags: string[];
  onRegister?: () => void;
  onShare?: () => void;
}

export function EventCard({
  image,
  title,
  description,
  date,
  time,
  location,
  tags,
  onRegister,
  onShare,
}: EventCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {/* Event Badge */}
        <div className="absolute top-3 left-3 bg-[#061B47] text-white px-3 py-1 rounded text-xs font-semibold">
          Event
        </div>
      </div>

      <CardContent className="p-5 space-y-4">
        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>

        {/* Event Details */}
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-500" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span>{location}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={onShare}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Share2 className="h-5 w-5 text-gray-600" />
          </button>
          <Button
            onClick={onRegister}
            className="flex-1 bg-[#061B47] hover:bg-[#0a2558]"
          >
            Register
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
