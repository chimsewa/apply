'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';

interface MarkAttendanceProps {
  cleanerId: number;
  roomId: number;
}

export default function MarkAttendance({ cleanerId, roomId }: MarkAttendanceProps) {
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMarkAttendance = async () => {
    setIsSubmitting(true);
    setStatus(null);
    setError(null);

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cleaner_id: cleanerId,
          room_id: roomId,
          // You can send date and status manually if needed
          // date: new Date().toISOString().split('T')[0],
          status: 'present',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to mark attendance');
      }

      const now = new Date();
      const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
      const time = now.toLocaleTimeString();

      setStatus(`Attendance marked successfully on ${dayName} at ${time}`);
    } catch (err) {
      setError('❌ Could not mark attendance. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
        <Clock className="w-6 h-6" />
        Mark Attendance
      </h1>
      <p className="text-gray-600 mb-6">
        Click the button below to mark your attendance for today.
      </p>

      <div className="bg-white shadow rounded-md p-6">
        <button
          onClick={handleMarkAttendance}
          disabled={isSubmitting}
          className="bg-green-700 text-white px-6 py-2 rounded-md font-medium hover:bg-green-800 transition disabled:opacity-50"
        >
          {isSubmitting ? 'Marking...' : 'Mark Attendance'}
        </button>

        {status && (
          <div className="mt-4 text-green-700 font-semibold">
            ✅ {status}
          </div>
        )}
        {error && (
          <div className="mt-4 text-red-600 font-semibold">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
