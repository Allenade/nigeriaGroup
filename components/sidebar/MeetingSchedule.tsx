import { Calendar, Clock } from "lucide-react";

export function MeetingSchedule() {
  const meetings = [
    {
      id: 1,
      title: "Tech Professionals Meetup",
      date: "Every 2nd Monday",
      time: "7:00 PM",
    },
    {
      id: 2,
      title: "Business Networking",
      date: "1st Friday Monthly",
      time: "6:30 PM",
    },
    {
      id: 3,
      title: "Cultural Exchange",
      date: "3rd Saturday",
      time: "3:00 PM",
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Meeting Schedule</h3>
      
      <div className="space-y-3">
        {meetings.map((meeting) => (
          <div
            key={meeting.id}
            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <h4 className="font-semibold text-gray-900 text-sm mb-2">
              {meeting.title}
            </h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Calendar className="h-3 w-3" />
                <span>{meeting.date}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="h-3 w-3" />
                <span>{meeting.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
