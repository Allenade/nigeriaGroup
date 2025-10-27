"use client";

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
];

export default function CategoriesPage() {
  const handleSearch = (query: string, location?: string) => {
    console.log("Search:", query, location);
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
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Categories
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Find the perfect group that matches your interests and professional
            goals
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                className="bg-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300 group"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <IconComponent className="h-7 w-7" />
                </div>
                {/* Category Name */}
                <span className="text-sm font-semibold text-gray-900 text-center">
                  {category.name}
                </span>
              </button>
            );
          })}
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

        {/* Ad Preview Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Ad Preview 300x600 */}
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[600px]">
            <p className="text-gray-500 text-sm font-medium">
              Ads Preview (300×600)
            </p>
          </div>

          {/* Ad Preview 300x600 */}
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[600px]">
            <p className="text-gray-500 text-sm font-medium">
              Ads Preview (300×600)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
