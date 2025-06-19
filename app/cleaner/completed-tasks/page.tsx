'use client';

import { CalendarDays, Building2, CheckCircle, Clock } from 'lucide-react';

const completedTasks = [
  {
    id: 1,
    date: '2025-05-20',
    time: '08:00 AM - 10:00 AM',
    room: 'Library Block',
    building: 'Main Campus',
    verified: true,
  },
  {
    id: 2,
    date: '2025-05-19',
    time: '01:00 PM - 02:30 PM',
    room: 'Lecture Room 4',
    building: 'Science Complex',
    verified: true,
  },
  {
    id: 3,
    date: '2025-05-18',
    time: '10:00 AM - 11:00 AM',
    room: 'Computer Lab',
    building: 'ICT Building',
    verified: false,
  },
];

export default function CompletedTasks() {
  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Completed Tasks</h1>
      <p className="text-gray-600 mb-6">
        This page shows a history of your completed cleaning tasks. Verified tasks are confirmed by your supervisor.
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-md shadow-md overflow-hidden">
          <thead className="bg-green-100 text-green-800">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium">Date</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Time</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Room</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Building</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {completedTasks.map((task) => (
              <tr key={task.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700 flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-green-700" />
                  {task.date}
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
                    className={`text-xs font-medium px-2 py-1 rounded-full inline-flex items-center gap-1 ${
                      task.verified
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {task.verified ? 'Verified' : 'Pending'}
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
