'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MapPin,
  Phone,
  Globe,
  Share2,
  ChevronDown,
  SlidersHorizontal,
  Users,
  Calendar,
} from "lucide-react";

const mockGroups = [
  {
    id: 1,
    name: "Lagos Business Network",
    category: "Business",
    description:
      "Connecting African entrepreneurs for business builders in Lagos, sharing and growth and opportunities",
    location: "Lagos, Nigeria",
    members: "5k+ members",
    events: "10 monthly",
    tags: ["Professional", "Networking", "Member Events"],
    logo: "B",
    logoColor: "bg-[#1a8f5f]",
  },
  {
    id: 2,
    name: "Tech Innovators Abuja",
    category: "Technology",
    description:
      "Community of software developers in the digital transformation in the FCT",
    location: "Abuja, FCT",
    members: "3k+ members",
    events: "8 monthly",
    tags: ["Professional", "Networking", "Member Events"],
    logo: "T",
    logoColor: "bg-[#1a8f5f]",
  },
  {
    id: 3,
    name: "Port Harcourt Entrepreneurs",
    category: "Entrepreneurship",
    description:
      "Supporting young entrepreneurs and startups in the oil city with workshops, resources...",
    location: "Port Harcourt, Rivers State",
    members: "2k+ members",
    events: "5 monthly",
    tags: ["Professional", "Networking", "Member Events"],
    logo: "P",
    logoColor: "bg-[#1a8f5f]",
  },
];

const recentSearches = [
  "All Naija Groups",
  "Abuja medical docs",
  "Professional University",
  "Entertainment for women",
  "Trading groups from...",
];

export default function GroupProfilePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-white border-b">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Find Communities
            </h1>
            <p className="text-gray-600 text-sm">
              Discover professional groups and networks across the Naija Diaspora
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search groups, keywords, or interests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Location (e.g. Lagos, Accra)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <Button className="bg-[#061B47] hover:bg-[#061B47]/90 px-8 py-3 h-auto">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Main Container - Filters + Content */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Filters Bar */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              All categories
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Any membership
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Any size
            </Button>
          </div>

          {/* Three Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sidebar - Recent Searches */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Searches
                </h2>
                <div className="space-y-3">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    className="block w-full text-left text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {search}
                  </button>
                ))}
                </div>
              </div>
            </div>

          {/* Middle - Search Results */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Search Results
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {mockGroups.length} Results found
                </p>
              </div>
              <Button
                variant="ghost"
                className="text-gray-700 hover:bg-gray-50"
              >
                Most Relevant
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Group Cards */}
            <div className="space-y-6">
              {mockGroups.map((group) => (
                <div
                  key={group.id}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    {/* Logo */}
                    <div className="shrink-0">
                      <div
                        className={`w-16 h-16 ${group.logoColor} rounded-lg flex items-center justify-center text-white text-2xl font-bold`}
                      >
                        {group.logo}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {group.name}
                          </h3>
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-blue-50 text-blue-700 hover:bg-blue-50"
                        >
                          {group.category}
                        </Badge>
                      </div>

                      <p className="text-gray-600 text-sm mb-3">
                        {group.description}
                      </p>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{group.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{group.members}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{group.events}</span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {group.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-3">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Phone className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Globe className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Share2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                        <div className="flex gap-3">
                          <Button
                            variant="outline"
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            View Profile
                          </Button>
                          <Button className="bg-[#061B47] hover:bg-[#061B47]/90">
                            Join Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Results Button */}
            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8"
              >
                Load More Results
              </Button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3">
            {/* Groups Near You - Map */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  Groups Near You
                </h2>
              </div>
              <div className="relative h-[400px] bg-gray-100">
                {/* Map placeholder - You can integrate Google Maps or similar */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">Map View</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ads Preview - Below Map */}
            <div className="mt-6 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg aspect-[300/600] flex items-center justify-center">
              <p className="text-gray-500 text-sm">Ads Preview (300×600)</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
