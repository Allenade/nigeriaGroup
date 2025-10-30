"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Eye, CheckCircle, Clock, Edit, Plus } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

// Mock data - will be replaced with real API calls
const stats = [
  {
    label: "Groups",
    value: "3",
    icon: Users,
    color: "bg-[#061B47]",
    iconColor: "text-white",
  },
  {
    label: "Total Views",
    value: "1289",
    icon: Eye,
    color: "bg-blue-500",
    iconColor: "text-white",
  },
  {
    label: "Active Groups",
    value: "7",
    icon: CheckCircle,
    color: "bg-green-500",
    iconColor: "text-white",
  },
  {
    label: "Pending",
    value: "13",
    icon: Clock,
    color: "bg-orange-500",
    iconColor: "text-white",
  },
];

const myGroups = [
  {
    id: 1,
    name: "Nigerian Medical Association-International",
    logo: "🏥",
    members: "5,000",
    posts: "325",
    updated: "Updated 2 days ago",
    status: "Active",
    statusColor: "bg-green-500",
  },
  {
    id: 2,
    name: "Lagos Business Network",
    logo: "💼",
    members: "3,500",
    posts: "118",
    updated: "Updated 3 hours ago",
    status: "Pending",
    statusColor: "bg-orange-500",
  },
  {
    id: 3,
    name: "Nigerian Medical Association-International",
    logo: "🏥",
    members: "5,000",
    posts: "325",
    updated: "Updated 2 days ago",
    status: "Active",
    statusColor: "bg-green-500",
  },
  {
    id: 4,
    name: "Lagos Business Network",
    logo: "💼",
    members: "3,500",
    posts: "112",
    updated: "Updated 2 hours ago",
    status: "Pending",
    statusColor: "bg-orange-500",
  },
];

export function DashboardContent() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          <Link href="/" className="hover:text-[#061B47]">Home</Link> / Dashboard
        </p>
      </div>

      {/* Main Content */}
      <div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 font-medium mb-1">{stat.label}</p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</h3>
                  </div>
                  <div className={`${stat.color} p-3 sm:p-4 rounded-lg`}>
                    <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* My Groups Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">My Groups</h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Groups you have added to the platform
                </p>
              </div>
              <Button className="bg-[#061B47] hover:bg-[#0a2558] flex items-center gap-2 w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                Add Group
              </Button>
            </div>

            {/* Groups Table - Desktop */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="border-b">
                  <tr className="text-left">
                    <th className="pb-3 text-sm font-semibold text-gray-700">Group Name</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700">Members</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700">Posts</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700">Last Updated</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700">Status</th>
                    <th className="pb-3 text-sm font-semibold text-gray-700"></th>
                  </tr>
                </thead>
                <tbody>
                  {myGroups.map((group, index) => (
                    <motion.tr
                      key={group.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="border-b last:border-0 hover:bg-gray-50"
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                            {group.logo}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{group.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1 text-gray-700">
                          <Users className="h-4 w-4" />
                          <span className="text-sm font-medium">{group.members}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-gray-700">{group.posts}</span>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-gray-600">{group.updated}</span>
                      </td>
                      <td className="py-4">
                        <span
                          className={`${group.statusColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                        >
                          {group.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <button className="text-[#061B47] hover:text-[#0a2558]">
                          <Edit className="h-4 w-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Groups Cards - Mobile */}
            <div className="md:hidden space-y-4">
              {myGroups.map((group, index) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="border rounded-lg p-4 hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {group.logo}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{group.name}</p>
                        <div className="flex items-center gap-1 text-gray-700 mt-1">
                          <Users className="h-3 w-3" />
                          <span className="text-xs">{group.members}</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-[#061B47]">
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{group.posts} posts</span>
                    <span>{group.updated}</span>
                  </div>
                  <div className="mt-3">
                    <span
                      className={`${group.statusColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                    >
                      {group.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
