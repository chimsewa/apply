'use client';

import { useState } from 'react';

type Schedule = {
  id: number;
  cleaner: string;
  date: string;
  shift: string;
  area: string;
};

export default function SupervisorSchedulePage() {
  const [schedules, setSchedules] = useState<Schedule[]>([
    { id: 1, cleaner: 'Alice Banda', date: '2025-05-27', shift: 'Morning', area: 'Library' },
    { id: 2, cleaner: 'Brian Mvula', date: '2025-05-28', shift: 'Afternoon', area: 'Admin Block' },
  ]);

  const [form, setForm] = useState({
    cleaner: '',
    date: '',
    shift: 'Morning',
    area: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddSchedule = () => {
    if (!form.cleaner || !form.date || !form.area) {
      alert('Please fill all fields.');
      return;
    }

    setSchedules((prev) => [
      ...prev,
      { id: prev.length + 1, ...form },
    ]);

    setForm({ cleaner: '', date: '', shift: 'Morning', area: '' });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this schedule?')) {
      setSchedules((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
     <main className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Schedule Management</h1>
      <p className="text-gray-700 mb-6">View and adjust cleaning schedules for your assigned cleaners.</p>

      {/* Add Schedule Form */}
      <div className="bg-white border rounded-md shadow p-6 mb-8 max-w-2xl">
        <h2 className="text-lg font-semibold text-green-700 mb-4">Assign New Schedule</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            name="cleaner"
            placeholder="Cleaner name"
            value={form.cleaner}
            onChange={handleChange}
            className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <select
            name="shift"
            value={form.shift}
            onChange={handleChange}
            className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
          <input
            type="text"
            name="area"
            placeholder="Area assigned"
            value={form.area}
            onChange={handleChange}
            className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <button
          onClick={handleAddSchedule}
          className="mt-4 px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-800"
        >
          Assign Schedule
        </button>
      </div>

      {/* Schedule List */}
      <div className="overflow-x-auto bg-white shadow rounded-md">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-green-100 text-green-800">
            <tr>
              <th className="py-2 px-4 text-left">Cleaner</th>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-left">Shift</th>
              <th className="py-2 px-4 text-left">Area</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {schedules.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="py-2 px-4">{s.cleaner}</td>
                <td className="py-2 px-4">{s.date}</td>
                <td className="py-2 px-4">{s.shift}</td>
                <td className="py-2 px-4">{s.area}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {schedules.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-4">
                  No schedules assigned yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
