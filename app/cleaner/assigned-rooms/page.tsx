'use client';

import { useEffect, useState } from 'react';
import { Building2, CalendarDays } from 'lucide-react';

interface AssignedRoom {
  id: number;
  name: string;
  building: string;
  schedule: string;
  status: string;
}

export default function AssignedRooms() {
  const [assignedRooms, setAssignedRooms] = useState<AssignedRoom[]>([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/assigned-rooms');
        const data = await res.json();
        setAssignedRooms(data);
      } catch (error) {
        console.error('Failed to fetch assigned rooms', error);
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Assigned Rooms</h1>
      <p className="text-gray-600 mb-6">Below is the list of rooms assigned to you for cleaning tasks.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {assignedRooms.map((room) => (
          <div
            key={room.id}
            className="bg-white border rounded-xl shadow p-4 flex flex-col gap-2 hover:shadow-md transition"
          >
            <div className="flex items-center gap-2 text-green-800">
              <Building2 className="w-5 h-5" />
              <h2 className="text-lg font-semibold">{room.name}</h2>
            </div>
            <p className="text-sm text-gray-700">
              <strong>Building:</strong> {room.building}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CalendarDays className="w-4 h-4" />
              <span>{room.schedule}</span>
            </div>
            <span
              className={`inline-block w-fit px-2 py-1 rounded-full text-xs font-medium ${
                room.status === 'Completed'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {room.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
