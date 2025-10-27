'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (query: string, location?: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = 'Search by group name, keyword, or category...' }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);
    
    // Navigate to search results page with query parameters
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (location) params.set('location', location);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {/* White Container Card */}
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-4">
        {/* Search and Location Inputs in one row */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          {/* Search Input */}
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder={placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 sm:h-14 text-sm sm:text-base border-gray-300 focus:border-[#061B47] focus:ring-[#061B47] rounded-lg"
            />
          </div>
          
          {/* Location Input */}
          <div className="relative sm:w-64">
            <Input
              type="text"
              placeholder="Location (e.g., Lagos, Abuja)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-12 sm:h-14 text-sm sm:text-base border-gray-300 focus:border-[#061B47] focus:ring-[#061B47] rounded-lg"
            />
          </div>
        </div>

        {/* Search Button - Full Width */}
        <Button 
          type="submit" 
          className="w-full h-12 sm:h-14 bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold rounded-lg text-base sm:text-lg"
        >
          Search Groups
        </Button>
      </div>
    </form>
  );
}
