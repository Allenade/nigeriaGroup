"use client";

import { useState } from "react";
import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import {
  Briefcase,
  Globe2,
  GraduationCap,
  Church,
  Users,
  Building2,
  Hotel,
  Music,
  Heart,
  FlaskConical,
  UsersRound,
  UtensilsCrossed,
  Shield,
  Store,
  TrendingUp,
  Wrench,
} from "lucide-react";

const categories = [
  { id: 1, name: "Professional", icon: Briefcase, color: "bg-blue-100 text-blue-600" },
  { id: 2, name: "Cultural", icon: Globe2, color: "bg-yellow-100 text-yellow-600" },
  { id: 3, name: "Student", icon: GraduationCap, color: "bg-green-100 text-green-600" },
  { id: 4, name: "Religious", icon: Church, color: "bg-purple-100 text-purple-600" },
  { id: 5, name: "Women", icon: Users, color: "bg-green-100 text-green-600" },
  { id: 6, name: "Professional", icon: Building2, color: "bg-cyan-100 text-cyan-600" },
  { id: 7, name: "Hotel", icon: Hotel, color: "bg-pink-100 text-pink-600" },
  { id: 8, name: "Lake Entertainment", icon: Music, color: "bg-blue-100 text-blue-600" },
  { id: 9, name: "Clubs", icon: Heart, color: "bg-pink-100 text-pink-600" },
  { id: 10, name: "Scientist", icon: FlaskConical, color: "bg-gray-100 text-gray-600" },
  { id: 11, name: "Social", icon: UsersRound, color: "bg-blue-100 text-blue-600" },
  { id: 12, name: "Food", icon: UtensilsCrossed, color: "bg-red-100 text-red-600" },
  { id: 13, name: "Security", icon: Shield, color: "bg-blue-100 text-blue-600" },
  { id: 14, name: "Dealers", icon: Store, color: "bg-red-100 text-red-600" },
  { id: 15, name: "Business", icon: TrendingUp, color: "bg-yellow-100 text-yellow-600" },
  { id: 16, name: "Engineers", icon: Wrench, color: "bg-purple-100 text-purple-600" },
  { id: 17, name: "Clubs", icon: Heart, color: "bg-pink-100 text-pink-600" },
  { id: 18, name: "Scientist", icon: FlaskConical, color: "bg-gray-100 text-gray-600" },
  { id: 19, name: "Social", icon: UsersRound, color: "bg-blue-100 text-blue-600" },
  { id: 20, name: "Food", icon: UtensilsCrossed, color: "bg-red-100 text-red-600" },
  { id: 21, name: "Women", icon: Users, color: "bg-green-100 text-green-600" },
  { id: 22, name: "Professional", icon: Building2, color: "bg-cyan-100 text-cyan-600" },
  { id: 23, name: "Hotel", icon: Hotel, color: "bg-pink-100 text-pink-600" },
  { id: 24, name: "Lake Entertainment", icon: Music, color: "bg-blue-100 text-blue-600" },
];

export default function CategoriesPage() {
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
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Categories */}
          <div className="lg:col-span-8">
            {/* Page Title */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Categories
              </h2>
              <p className="text-sm text-gray-600">
                Find the perfect group that matches your interests and professional goals
              </p>
            </div>

            {/* Categories Grid with Ads */}
            <div className="space-y-6">
              {/* First 8 Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {categories.slice(0, 8).map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      className="bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300 group"
                    >
                      <div
                        className={`w-14 h-14 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="h-7 w-7" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 text-center">
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Ads Preview (728×90) */}
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <p className="text-gray-500 text-sm">Ads Preview (728×90)</p>
              </div>

              {/* Next 8 Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {categories.slice(8, 16).map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      className="bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300 group"
                    >
                      <div
                        className={`w-14 h-14 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="h-7 w-7" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 text-center">
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Ads Preview (728×90) */}
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <p className="text-gray-500 text-sm">Ads Preview (728×90)</p>
              </div>

              {/* Third Set of 8 Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {categories.slice(16, 24).map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      className="bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300 group"
                    >
                      <div
                        className={`w-14 h-14 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <IconComponent className="h-7 w-7" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 text-center">
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Groups Near You - Map */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-semibold text-gray-900">
                  Groups Near You
                </h3>
                <p className="text-xs text-gray-500 mt-1">23 Ikolaba Gidan Gada, Lagos, Nigeria</p>
              </div>
              <div className="relative h-[400px] bg-gray-100">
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

            {/* Ads Preview (300×600) */}
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg aspect-[300/600] flex items-center justify-center">
              <p className="text-gray-500 text-sm">Ads Preview (300×600)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
