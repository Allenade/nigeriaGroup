"use client";

import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { GroupCard } from "@/components/features/GroupCard";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

// Sample data - replace with actual API call
const sampleGroups = [
  {
    id: "1",
    name: "Lagos Business Network",
    category: "Business",
    location: "Lagos, Nigeria",
    description:
      "A professional network for growing brands in Nigeria focused on strategic thinking and collaboration.",
    memberCount: 250,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Tech Innovators Abuja",
    category: "Technology",
    location: "Abuja, Nigeria",
    description:
      "Join tech enthusiasts and innovators building the future of technology in Nigeria's capital.",
    memberCount: 180,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Tech Innovators Abuja",
    category: "Technology",
    location: "Abuja, Nigeria",
    description:
      "Join tech enthusiasts and innovators building the future of technology in Nigeria's capital.",
    memberCount: 180,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Tech Innovators Abuja",
    category: "Technology",
    location: "Abuja, Nigeria",
    description:
      "Join tech enthusiasts and innovators building the future of technology in Nigeria's capital.",
    memberCount: 180,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Tech Innovators Abuja",
    category: "Technology",
    location: "Abuja, Nigeria",
    description:
      "Join tech enthusiasts and innovators building the future of technology in Nigeria's capital.",
    memberCount: 180,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Tech Innovators Abuja",
    category: "Technology",
    location: "Abuja, Nigeria",
    description:
      "Join tech enthusiasts and innovators building the future of technology in Nigeria's capital.",
    memberCount: 180,
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function SearchPage() {
  const handleSearch = (query: string, location?: string) => {
    console.log("Search:", query, location);
    // Add search logic here
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Header with Search */}
      <section className="bg-white border-b py-4 sm:py-5">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <SimpleSearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Main Content */}
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Find Communities
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Discover professional groups and vibrant spaces for Nigerian
            Diaspora
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8 bg-white p-4 rounded-lg border border-gray-200">
          {/* Filters Label with Icon */}
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            <span>Filters:</span>
          </div>

          {/* All Categories Dropdown */}
          <Button
            variant="outline"
            className="border border-gray-300 text-sm flex items-center gap-2 hover:bg-gray-50"
          >
            <span>All categories</span>
            <ChevronDown className="h-3 w-3" />
          </Button>

          {/* Any Membership Dropdown */}
          <Button
            variant="outline"
            className="border border-gray-300 text-sm flex items-center gap-2 hover:bg-gray-50"
          >
            <span>Any membership</span>
            <ChevronDown className="h-3 w-3" />
          </Button>

          {/* Any Size Dropdown */}
          <Button
            variant="outline"
            className="border border-gray-300 text-sm flex items-center gap-2 hover:bg-gray-50"
          >
            <span>Any size</span>
            <ChevronDown className="h-3 w-3" />
          </Button>
        </div>

        {/* Map Section */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Groups Near You
          </h2>
          <div className="aspect-video w-full bg-gray-200 rounded-xl overflow-hidden border-4 border-blue-400">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7230868896756!2d3.3792057!3d6.4281231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Search Results Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Search Results</h2>
          <Button
            variant="ghost"
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
          >
            Most Relevant
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleGroups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <Button variant="outline" className="border-2 border-gray-300">
            Load More Groups
          </Button>
        </div>
      </div>
    </div>
  );
}
