'use client';

import { CalendarDays, Building2, Clock } from 'lucide-react';

const scheduleData = [
  {
    id: 1,
    day: 'Monday',
    time: '08:00 AM - 10:00 AM',
    room: 'Lecture Hall A',
    building: 'Main Campus',
    status: 'Pending',
  },
  {
    id: 2,
    day: 'Tuesday',
    time: '09:00 AM - 11:00 AM',
    room: 'Computer Lab 2',
    building: 'Science Complex',
    status: 'Completed',
  },
  {
    id: 3,
    day: 'Friday',
    time: '02:00 PM - 03:30 PM',
    room: 'Admin Office 5',
    building: 'Admin Block',
    status: 'Pending',
  },
];

export default function CleaningSchedule() {
  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Cleaning Schedule</h1>
      <p className="text-gray-600 mb-6">
        View your assigned daily, weekly, or monthly cleaning tasks. Make sure to mark your schedule on time.
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-md shadow-md overflow-hidden">
          <thead className="bg-green-100 text-green-800">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium">Day</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Time</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Room</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Building</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData.map((task) => (
              <tr key={task.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 text-sm flex items-center gap-2 text-gray-700">
                  <CalendarDays className="w-4 h-4 text-green-700" />
                  {task.day}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <Clock className="w-4 h-4 inline mr-1 text-green-700" />
                  {task.time}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">{task.room}</td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <Building2 className="w-4 h-4 inline mr-1 text-green-700" />
                  {task.building}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      task.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
