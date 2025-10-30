"use client";

import Image from "next/image";
import { SearchBar } from "@/components/features/SearchBar";
import { GroupCard } from "@/components/features/GroupCard";
import { CategoryCard } from "@/components/features/CategoryCard";
import { DealCard } from "@/components/features/DealCard";
import { EventCard } from "@/components/features/EventCard";
import { NewsAndBlogSection } from "@/components/sections/NewsAndBlogSection";
import { FAQSection } from "@/components/sections/FAQSection";
import type { Group } from "@/types/api.types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Users,
  Calendar,
  Phone,
  Globe,
  Share2,
  MessageCircle,
  Briefcase,
  Music,
  GraduationCap,
  Heart,
  UsersRound,
  Building2,
  Globe2,
  UtensilsCrossed,
} from "lucide-react";

export default function Home() {
  const handleSearch = (query: string, location?: string) => {
    console.log("Search query:", query);
    console.log("Location:", location);
    // TODO: Implement search navigation
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-12"
          style={{
            backgroundImage: 'url("/Image/Image (20).svg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#061B47] via-[#061B47]/95 to-[#DAA520]/90" />

        {/* Content */}
        <div className="relative z-20 container space-y-4 sm:space-y-6 md:space-y-8 text-center py-10 sm:py-16 md:py-20 px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Find and Connect with <br className="hidden sm:block" />
            <span className="text-[#DAA520]">Nigerian Groups</span>
            <br className="hidden sm:block" />
            Around the World
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-gray-200 px-4">
            Discover professional networks, cultural associations, student
            groups, and community organizations in your area
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-4xl">
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Stats Section */}
          <div className="pt-6 sm:pt-8 md:pt-12">
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">500+</div>
                <div className="text-xs sm:text-sm text-gray-300">Groups Listed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">50+</div>
                <div className="text-xs sm:text-sm text-gray-300">Cities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">25k+</div>
                <div className="text-xs sm:text-sm text-gray-300">Members Connected</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ads Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 flex items-center justify-center">
        <div className="container px-4">
          <div className="w-full h-16 sm:h-20 md:h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs sm:text-sm">
            Ads Placeholder (728x90)
          </div>
        </div>
      </section>

      {/* Popular Groups */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Popular Groups
            </h2>
            <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
              Join thousands of Nigerians connecting through these engaging
              communities
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {sampleGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>

          <div className="flex items-center justify-center py-6 sm:py-8">
            <Button variant="ghost" className="border border-[#061B47] w-full sm:w-auto">
              More Groups
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Group */}
      <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Featured Group
            </h2>
            <p className="text-blue-600 text-xs sm:text-sm">
              Spotlight on an exceptional community making a difference
            </p>
          </div>

          {/* Featured Group Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-stretch">
            {/* Left - Content Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-4 sm:p-6 md:p-8 h-full">
                <div className="flex gap-4">
                  {/* Logo */}
                  <div className="shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-[#1a3d2e] flex items-center justify-center overflow-hidden">
                      <Image
                        src="/Image/professionals.svg"
                        alt="Nigerian Medical Association International"
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    {/* Header with Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-gray-900">
                        Nigerian Medical Association International
                      </h3>
                      <Badge className="bg-blue-600 text-white hover:bg-blue-700 text-xs px-3 py-1 shrink-0">
                        Professional
                      </Badge>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      The Nigerian Medical Association International (NMAI) is a global network of Nigerian healthcare 
                      professionals dedicated to advancing medical practice, research, and healthcare delivery. We organize 
                      medical conferences, continuing education programs, and provide mentorship opportunities to young 
                      physicians worldwide.
                    </p>

                    {/* Info Row */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        <span className="font-medium">Coverage:</span>
                        <span>Global Network</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3 w-3" />
                        <span>3,500 members</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        <span>Monthly Virtual, Quarterly Regional</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="px-3 py-1 text-xs">
                        Professional
                      </Badge>
                      <Badge variant="secondary" className="px-3 py-1 text-xs">
                        Networking
                      </Badge>
                      <Badge variant="secondary" className="px-3 py-1 text-xs">
                        Monthly Events
                      </Badge>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                          <Phone className="h-4 w-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                          <Globe className="h-4 w-4 text-gray-600" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
                          <Share2 className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-gray-300 hover:border-gray-400 text-xs"
                        >
                          View Profile
                        </Button>
                        <Button size="sm" className="bg-[#061B47] hover:bg-[#0a2558] text-xs">
                          Message
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image (Separate Div) - Desktop Only */}
            <div className="hidden lg:block lg:col-span-1 lg:self-stretch">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 via-orange-50 to-green-50">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Featured Group - People collaborating"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Browse by Category
            </h2>
            <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
              Find the perfect group that matches your interests and
              professional goals
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.title}
                icon={category.icon}
                title={category.title}
                iconColor={category.color}
                isActive={index === 0}
              />
            ))}
          </div>

          {/* Ads Preview Placeholders */}
          <div className="mt-8 sm:mt-10 md:mt-12 space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="aspect-[336/280] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50"
                >
                  <span className="text-gray-400 text-xs sm:text-sm">
                    Ads Preview (336 × 280)
                  </span>
                </div>
              ))}
            </div>

            {/* View All Categories Button */}
            <div className="flex justify-center">
              <Button variant="outline" className="border-gray-300 w-full sm:w-auto">
                View All Categories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Deals & Opportunities */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Deals & Opportunities
            </h2>
            <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
              Exclusive offers, events, and opportunities for our community
              members
            </p>
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                image={deal.image}
                badge={deal.badge}
                badgeColor={deal.badgeColor}
                categoryIcon={deal.categoryIcon}
                categoryLabel={deal.categoryLabel}
                categoryBadge={deal.categoryBadge}
                title={deal.title}
                description={deal.description}
                dateInfo={deal.dateInfo}
                locationInfo={deal.locationInfo}
                buttonText={deal.buttonText}
                verified={deal.verified}
              />
            ))}
          </div>

          {/* View All Opportunities Button */}
          <div className="flex justify-center mt-6 sm:mt-8">
            <Button variant="outline" className="border-gray-300 w-full sm:w-auto">
              View All Opportunities
            </Button>
          </div>
        </div>
      </section>

      {/* Ad Preview */}
      <section className="py-4 sm:py-6 md:py-8">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="aspect-[728/90] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
            <span className="text-gray-400 text-xs sm:text-sm">Ads Preview (728×90)</span>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Upcoming Events
            </h2>
            <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
              Discover exciting events happening in your community. From
              workshops to networking sessions and educational seminars - find
              events that match your interests
            </p>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {events.map((event) => (
              <EventCard
                key={event.id}
                image={event.image}
                title={event.title}
                description={event.description}
                date={event.date}
                time={event.time}
                location={event.location}
                tags={event.tags}
              />
            ))}
          </div>

          {/* View More Button */}
          <div className="flex justify-center mt-6 sm:mt-8">
            <Button variant="outline" className="border-gray-300 w-full sm:w-auto">
              View More
            </Button>
          </div>
        </div>
      </section>

      {/* Stay Connected, From Our Blog & Latest News */}
      <section>
        <NewsAndBlogSection />
      </section>

      {/* Frequently Asked Questions */}
      <section>
        <FAQSection />
      </section>
    </div>
  );
}

// Sample groups data
const sampleGroups: Group[] = [
  {
    id: "1",
    name: "Nigerian Students Union Harvard",
    description:
      "Supporting Nigerian students at Harvard University through academic support, social activities, and cultural activities.",
    memberCount: 289,
    category: "Student",
    location: "Cambridge, MA",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "2",
    name: "Nigerian Students Union Harvard",
    description:
      "Supporting Nigerian students at Harvard University through academic support, social activities, and cultural activities.",
    memberCount: 289,
    category: "Student",
    location: "Cambridge, MA",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "3",
    name: "Nigerian Students Union Harvard",
    description:
      "Supporting Nigerian students at Harvard University through academic support, social activities, and cultural activities.",
    memberCount: 289,
    category: "Student",
    location: "Cambridge, MA",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "4",
    name: "Nigerian Professionals Network NYC",
    description:
      "Connecting Nigerian professionals in the New York tri-state area for networking, mentorship, and career development.",
    memberCount: 156,
    category: "Professional",
    location: "New York, NY",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "5",
    name: "Nigerian Business Network",
    description:
      "Empowering Nigerian entrepreneurs and business owners with opportunities for collaboration and growth.",
    memberCount: 428,
    category: "Business",
    location: "Toronto, Canada",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "6",
    name: "Lagos Tech Community",
    description:
      "A vibrant community of tech enthusiasts, developers, and entrepreneurs building the future of technology in Lagos.",
    memberCount: 342,
    category: "Cultural",
    location: "Lagos, Nigeria",
    imageUrl: "/Image/professionals.svg",
    isPublic: true,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
];

// Categories data
const categories = [
  { icon: Briefcase, title: "Professional", color: "text-blue-600" },
  { icon: Music, title: "Cultural", color: "text-yellow-600" },
  { icon: GraduationCap, title: "Student", color: "text-green-600" },
  { icon: Heart, title: "Religious", color: "text-red-500" },
  { icon: UsersRound, title: "Women's Groups", color: "text-orange-500" },
  { icon: Building2, title: "Business", color: "text-indigo-600" },
  { icon: Globe2, title: "Social", color: "text-gray-600" },
  { icon: UtensilsCrossed, title: "Food & Culture", color: "text-yellow-500" },
];

// Deals & Opportunities data
const deals = [
  {
    id: 1,
    image: "/deals/tech-conference.jpg",
    badge: "Early Bird 30% Off",
    badgeColor: "bg-red-600",
    categoryIcon: Calendar,
    categoryLabel: "Event",
    categoryBadge: "Early Bird",
    title: "Nigerian Tech Conference 2024",
    description:
      "Join Nigeria's top professionals at our annual networking, workshops, and keynote sessions.",
    dateInfo: "March 15-17, 2024",
    locationInfo: "Lagos, Nigeria",
    buttonText: "Register Now",
    verified: true,
  },
  {
    id: 2,
    image: "/deals/mentorship.jpg",
    badge: "100% Free",
    badgeColor: "bg-green-600",
    categoryIcon: Users,
    categoryLabel: "Program",
    title: "Mentorship Program - Free",
    description:
      "Connect with experienced professionals who can help you grow your career and guidance.",
    dateInfo: "Quarterly",
    locationInfo: "Virtual",
    buttonText: "Apply Now",
    verified: true,
  },
  {
    id: 3,
    image: "/deals/networking.jpg",
    badge: "Members Only",
    badgeColor: "bg-orange-600",
    categoryIcon: UsersRound,
    categoryLabel: "Networking",
    title: "Business Network Meetup",
    description:
      "Monthly gatherings for Nigerian entrepreneurs and business owner's to connect and collaborate.",
    dateInfo: "Every 2nd Friday",
    locationInfo: "Multiple Cities",
    buttonText: "Learn More",
  },
  {
    id: 4,
    image: "/deals/scholarship.jpg",
    badge: "Up to $80,000",
    badgeColor: "bg-blue-600",
    categoryIcon: GraduationCap,
    categoryLabel: "Education",
    categoryBadge: "Limited Time",
    title: "Scholarship Opportunities",
    description:
      "Exclusive funding opportunities for Nigerian students pursuing higher education worldwide.",
    dateInfo: "Rolling Applications",
    locationInfo: "Worldwide",
    buttonText: "Learn More",
    verified: false,
  },
];

// Upcoming Events data
const events = [
  {
    id: 1,
    image: "/events/tech-summit.jpg",
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that will reshape our industry. Network with industry leaders and innovators.",
    date: "Sat, Jan 18, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Education", "Networking"],
  },
  {
    id: 2,
    image: "/events/tech-summit-2.jpg",
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that will reshape our industry. Network with industry leaders and innovators.",
    date: "Sat, Jan 18, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Education", "Networking"],
  },
  {
    id: 3,
    image: "/events/tech-summit-3.jpg",
    title: "Annual Tech Innovation Summit",
    description:
      "Join us for a comprehensive exploration of emerging technologies that will reshape our industry. Network with industry leaders and innovators.",
    date: "Sat, Jan 18, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Convention Center West, San Francisco, CA, USA",
    tags: ["Technology", "Education", "Networking"],
  },
];
