"use client";

import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock } from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "Public",
    badgeColor: "bg-[#061B47]",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 2,
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "New",
    badgeColor: "bg-green-500",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 3,
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "Public",
    badgeColor: "bg-[#061B47]",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 4,
    title: "Annual Tech Innovation Summit",
    description: "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "New",
    badgeColor: "bg-green-500",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 5,
    title: "Annual Tech Innovation Summit",
    description: "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "Public",
    badgeColor: "bg-red-600",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 6,
    title: "Annual Tech Innovation Summit",
    description: "Join us for a comprehensive exploration of emerging technologies that are reshaping our industry. Network with thought leaders and gain insights from keynote speakers.",
    badge: "New",
    badgeColor: "bg-green-500",
    startDate: "Mar 14, 2024",
    endDate: "Mar 16, 2024",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Innovation", "Networking"],
    imageUrl: "/Image/professionals.svg",
  },
];

export default function NewsPage() {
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

        {/* Upcoming Events Section */}
        <div className="mb-12">
          {/* Section Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Upcoming Events
            </h1>
            <p className="text-base text-gray-600">
              Discover exciting events happening in your community. From
              workshops and networking to festivals and educational seminars -
              find events that match your interests.
            </p>
          </div>

          {/* Events Header with Button */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <h2 className="text-xl font-bold text-gray-900">
                Upcoming Events
              </h2>
            </div>
            <Button
              variant="outline"
              className="border-2 border-gray-300 font-medium"
            >
              View All Events
            </Button>
          </div>

          {/* Events Grid with Ads */}
          <div className="space-y-6">
            {/* First Row - 3 Events on Desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.slice(0, 3).map((event, index) => (
              <div
                key={event.id}
                className={`border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white ${
                  index === 2 ? 'hidden lg:block' : ''
                }`}
              >
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 ${event.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}
                  >
                    {event.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">
                    {event.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Date */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <Calendar className="h-4 w-4" />
                      <span>Date</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.startDate} - {event.endDate}
                    </p>
                  </div>

                  {/* Time */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <Clock className="h-4 w-4" />
                      <span>Time</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.startTime} - {event.endTime}
                    </p>
                  </div>

                  {/* Location */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <MapPin className="h-4 w-4" />
                      <span>Location</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.location}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-2 mb-5">
                    {event.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs font-medium bg-gray-100 px-3 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 border-2 border-gray-300 font-semibold"
                    >
                      More
                    </Button>
                    <Button className="flex-1 bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold">
                      Register
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            </div>

            {/* Ads Preview - Only on Desktop */}
            <div className="hidden lg:block bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[90px]">
              <p className="text-gray-400 text-sm font-medium">
                Ads Preview (728×90)
              </p>
            </div>

            {/* Second Row - 3 Events on Desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.slice(3, 6).map((event, index) => (
              <div
                key={event.id}
                className={`border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white ${
                  index === 2 ? 'hidden lg:block' : ''
                }`}
              >
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 ${event.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}
                  >
                    {event.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">
                    {event.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Date */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <Calendar className="h-4 w-4" />
                      <span>Date</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.startDate} - {event.endDate}
                    </p>
                  </div>

                  {/* Time */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <Clock className="h-4 w-4" />
                      <span>Time</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.startTime} - {event.endTime}
                    </p>
                  </div>

                  {/* Location */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
                      <MapPin className="h-4 w-4" />
                      <span>Location</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">
                      {event.location}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-2 mb-5">
                    {event.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs font-medium bg-gray-100 px-3 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 border-2 border-gray-300 font-semibold"
                    >
                      More
                    </Button>
                    <Button className="flex-1 bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold">
                      Register
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            </div>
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
