"use client";

import { SimpleSearchBar } from "@/components/features/SimpleSearchBar";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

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
    title: "Mentorship Program - Free",
    description:
      "Connect with experienced Nigerian professionals in your field for career guidance.",
    topBadge: "100% Free",
    topBadgeColor: "bg-green-600",
    category: "Program",
    categoryBadge: "New",
    categoryBadgeColor: "bg-green-500",
    date: "Ongoing",
    location: "Online",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 3,
    title: "Business Networking Summit",
    description:
      "Connect with entrepreneurs and business leaders across various industries.",
    topBadge: "Limited Spots",
    topBadgeColor: "bg-orange-600",
    category: "Networking",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "April 20, 2024",
    location: "Abuja, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 4,
    title: "Career Development Workshop",
    description:
      "Learn essential skills for career advancement from industry experts.",
    topBadge: "Early Bird 25% Off",
    topBadgeColor: "bg-red-600",
    category: "Workshop",
    categoryBadge: "New",
    categoryBadgeColor: "bg-green-500",
    date: "May 5-6, 2024",
    location: "Port Harcourt, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 5,
    title: "Tech Innovation Hackathon",
    description:
      "48-hour coding challenge with prizes and networking opportunities.",
    topBadge: "Registration Open",
    topBadgeColor: "bg-blue-600",
    category: "Event",
    categoryBadge: "Featured",
    categoryBadgeColor: "bg-[#061B47]",
    date: "June 10-12, 2024",
    location: "Lagos, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
  {
    id: 6,
    title: "Women in Leadership Forum",
    description:
      "Empowering Nigerian women through mentorship and leadership development.",
    topBadge: "Free Event",
    topBadgeColor: "bg-green-600",
    category: "Forum",
    categoryBadge: "New",
    categoryBadgeColor: "bg-green-500",
    date: "July 15, 2024",
    location: "Abuja, Nigeria",
    imageUrl: "/Image/professionals.svg",
  },
];

export default function BlogPage() {
  const handleSearch = (query: string, location?: string) => {
    console.log("Search:", query, location);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header with Search */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white border-b py-6"
      >
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <SimpleSearchBar onSearch={handleSearch} />
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Ad Preview Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center h-[90px]"
        >
          <p className="text-gray-400 text-sm font-medium">
            Ads Preview (728×90)
          </p>
        </motion.div>

        {/* Deals & Opportunities Section */}
        <div className="bg-white">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Deals & Opportunities
              </h2>
              <p className="text-sm text-gray-600">
                Exclusive offers, events, and opportunities for our community
                members
              </p>
            </div>
            <Button
              variant="outline"
              className="border border-gray-300 text-sm font-medium flex items-center gap-2"
            >
              Popular
              <ChevronDown className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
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

                    <p className="text-sm text-gray-600 mb-4">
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

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="w-full bg-[#061B47] hover:bg-[#0a2558] text-white font-semibold mt-auto">
                      Register now
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex justify-center mt-8"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                className="border-2 border-gray-300 px-8 py-2 font-medium hover:bg-gray-50"
              >
                Load More
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
