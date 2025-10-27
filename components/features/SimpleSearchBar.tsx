"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SimpleSearchBarProps {
  onSearch: (query: string, location?: string) => void;
}

export function SimpleSearchBar({ onSearch }: SimpleSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);

    // Navigate to search results page with query parameters
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("location", location);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {/* White container wrapper */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        {/* Simple inline layout */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          {/* Search Input */}
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Search groups, keywords, or interests..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 text-sm border-gray-300 focus:border-[#061B47] focus:ring-[#061B47]"
            />
          </div>

          {/* Location Input */}
          <div className="relative sm:w-64">
            <Input
              type="text"
              placeholder="Location (e.g., Lagos, Abuja)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-11 text-sm border-gray-300 focus:border-[#061B47] focus:ring-[#061B47]"
            />
          </div>

          {/* Search Button */}
          <Button
            type="submit"
            className="h-11 px-8 bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold"
          >
            Search
          </Button>
        </div>
      </div>
    </form>
  );
}
