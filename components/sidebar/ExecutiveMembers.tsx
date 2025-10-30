import { User } from "lucide-react";

export function ExecutiveMembers() {
  const members = [
    {
      id: 1,
      name: "Dr. Oluwaseun Adeyemi",
      title: "President",
      avatar: "/avatars/member1.jpg",
    },
    {
      id: 2,
      name: "Chioma Okonkwo",
      title: "Vice President",
      avatar: "/avatars/member2.jpg",
    },
    {
      id: 3,
      name: "Babatunde Ibrahim",
      title: "Secretary",
      avatar: "/avatars/member3.jpg",
    },
    {
      id: 4,
      name: "Ngozi Eze",
      title: "Treasurer",
      avatar: "/avatars/member4.jpg",
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Executive Members</h3>
      
      <div className="space-y-3">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm truncate">
                {member.name}
              </h4>
              <p className="text-xs text-gray-600">{member.title}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-3 py-2 px-3 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm rounded-md transition-colors">
        View All Members
      </button>
    </div>
  );
}
