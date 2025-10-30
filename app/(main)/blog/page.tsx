"use client";

import { useState } from "react";
import Image from "next/image";
import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ChevronDown } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Nigerian Tech Conference 2024",
    description:
      "Join 500+ Nigerian tech professionals for networking, workshops, and keynote sessions.",
    topBadge: "Early Bird 30% Off",
    topBadgeColor: "bg-red-600",
    category: "Event",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "March 15-17, 2024",
    location: "Lagos, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 2,
    title: "Business Networking Meetup",
    description:
      "Connect with entrepreneurs and business leaders across various industries.",
    topBadge: "Limited Spots",
    topBadgeColor: "bg-red-600",
    category: "Networking",
    categoryBadge: "Hot",
    categoryBadgeColor: "bg-orange-500",
    date: "April 20, 2024",
    location: "Abuja, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 3,
    title: "NaijaFestVal Pepper-Fest",
    description:
      "Celebrate Nigerian culture with food, music, and entertainment for the whole family.",
    topBadge: "Just Added",
    topBadgeColor: "bg-red-600",
    category: "Festival",
    categoryBadge: "New",
    categoryBadgeColor: "bg-green-500",
    date: "May 5-6, 2024",
    location: "Port Harcourt, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 4,
    title: "Business Networking Meetup",
    description:
      "Connect with entrepreneurs and business leaders across various industries.",
    topBadge: "Limited Spots",
    topBadgeColor: "bg-red-600",
    category: "Networking",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "April 20, 2024",
    location: "Abuja, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 5,
    title: "NaijaFestVal Pepper-Fest",
    description:
      "Celebrate Nigerian culture with food, music, and entertainment for the whole family.",
    topBadge: "Just Added",
    topBadgeColor: "bg-red-600",
    category: "Festival",
    categoryBadge: "Hot",
    categoryBadgeColor: "bg-orange-500",
    date: "May 5-6, 2024",
    location: "Port Harcourt, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 6,
    title: "Nigerian Tech Conference 2024",
    description:
      "Join 500+ Nigerian tech professionals for networking, workshops, and keynote sessions.",
    topBadge: "Early Bird 30% Off",
    topBadgeColor: "bg-red-600",
    category: "Event",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "March 15-17, 2024",
    location: "Lagos, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 7,
    title: "NaijaFestVal Pepper-Fest",
    description:
      "Celebrate Nigerian culture with food, music, and entertainment for the whole family.",
    topBadge: "Just Added",
    topBadgeColor: "bg-red-600",
    category: "Festival",
    categoryBadge: "New",
    categoryBadgeColor: "bg-green-500",
    date: "May 5-6, 2024",
    location: "Port Harcourt, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 8,
    title: "Nigerian Tech Conference 2024",
    description:
      "Join 500+ Nigerian tech professionals for networking, workshops, and keynote sessions.",
    topBadge: "Early Bird 30% Off",
    topBadgeColor: "bg-red-600",
    category: "Event",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "March 15-17, 2024",
    location: "Lagos, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 9,
    title: "Business Networking Meetup",
    description:
      "Connect with entrepreneurs and business leaders across various industries.",
    topBadge: "Limited Spots",
    topBadgeColor: "bg-red-600",
    category: "Networking",
    categoryBadge: "Hot",
    categoryBadgeColor: "bg-orange-500",
    date: "April 20, 2024",
    location: "Abuja, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
];

export default function BlogPage() {
  const handleSearch = (query: string, location?: string) => {
    console.log("Search:", query, location);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-white border-b">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              NigerianGroups.com
            </h1>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <SimpleSearchBar onSearch={handleSearch} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Ads Preview (728×90) */}
        <div className="mb-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[90px]">
          <p className="text-gray-400 text-sm font-medium">
            Ads Preview (728×90)
          </p>
        </div>

        {/* Deals & Opportunities Section */}
        <div className="bg-white">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Deals & Opportunities
              </h2>
              <p className="text-sm text-gray-600">
                Exclusive offers, events, and opportunities for our community members
              </p>
            </div>
            <Button
              variant="outline"
              className="border border-gray-300 text-sm font-medium flex items-center gap-2"
            >
              Popular
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          {/* Blog Posts Grid - 3 Columns on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-48 bg-[#C4A57B]">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 ${post.topBadgeColor} text-white text-xs font-bold px-3 py-1 rounded`}
                  >
                    {post.topBadge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="flex items-center gap-1 text-xs font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded">
                      <Calendar className="h-3 w-3" />
                      {post.category}
                    </span>
                    <span
                      className={`text-xs font-semibold text-white ${post.categoryBadgeColor} px-2 py-1 rounded`}
                    >
                      {post.categoryBadge}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      {post.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {post.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{post.location}</span>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold mt-auto">
                    Register now
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Ads Preview (728×90) */}
          <div className="mb-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[90px]">
            <p className="text-gray-400 text-sm font-medium">
              Ads Preview (728×90)
            </p>
          </div>

          {/* Load More Button */}
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              className="border-2 border-gray-300 px-8 py-2 font-medium hover:bg-gray-50"
            >
              Load More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
