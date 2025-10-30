import { Badge } from "@/components/ui/badge";
import { Users, MapPin } from "lucide-react";

export function SidebarFeaturedGroup() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Featured Group</h3>
      
      {/* Group Card */}
      <div className="space-y-3">
        {/* Logo and Title */}
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-lg bg-[#1a3d2e] flex items-center justify-center shrink-0">
            <img
              src="/Image/professionals.svg"
              alt="Nigerian Medical Association"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-900 text-sm line-clamp-2">
              Nigerian Medical Association-International
            </h4>
            <Badge className="mt-1 bg-blue-50 text-blue-700 border-blue-200 text-xs">
              Professional
            </Badge>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-600 line-clamp-3">
          Connecting Nigerian healthcare professionals dedicated to advancing medical practice, 
          research, and healthcare delivery globally.
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>3,500</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>Global</span>
          </div>
        </div>

        {/* View Button */}
        <button className="w-full py-2 px-3 bg-[#061B47] hover:bg-[#0a2558] text-white text-sm rounded-md transition-colors">
          View Group
        </button>
      </div>
    </div>
  );
}
