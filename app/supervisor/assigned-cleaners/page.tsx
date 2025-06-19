'use client';

import { useState } from 'react';

type Cleaner = {
  id: number;
  name: string;
  email: string;
  phone: string;
  area: string | null; // null = unassigned
};

export default function AssignedCleaners() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cleaners, setCleaners] = useState<Cleaner[]>([
    { id: 1, name: 'Alice Banda', email: 'alice@example.com', phone: '0991 123 456', area: 'Block A' },
    { id: 2, name: 'Brian Mvula', email: 'brian@example.com', phone: '0882 654 321', area: null },
    { id: 3, name: 'Chikondi Phiri', email: 'chikondi@example.com', phone: '0993 777 888', area: 'Library' },
  ]);

  const filteredCleaners = cleaners.filter((cleaner) =>
    cleaner.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssign = (id: number) => {
    const newArea = prompt('Enter area to assign:');
    if (newArea) {
      setCleaners((prev) =>
        prev.map((cleaner) =>
          cleaner.id === id ? { ...cleaner, area: newArea } : cleaner
        )
      );
    }
  };

  const handleUnassign = (id: number) => {
    if (confirm('Are you sure you want to unassign this cleaner?')) {
      setCleaners((prev) =>
        prev.map((cleaner) =>
          cleaner.id === id ? { ...cleaner, area: null } : cleaner
        )
      );
    }
  };

  return (
     <main className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Assigned Cleaners</h1>
      <p className="text-gray-600 mb-6">Assign or unassign areas for cleaners under your supervision.</p>

      <div className="mb-4 max-w-md">
        <input
          type="text"
          placeholder="Search cleaners by name..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-md">
          <thead>
            <tr className="bg-green-100 text-green-800">
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Email</th>
              <th className="py-2 px-4 text-left">Phone</th>
              <th className="py-2 px-4 text-left">Assigned Area</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCleaners.length > 0 ? (
              filteredCleaners.map((cleaner) => (
                <tr key={cleaner.id} className="border-t">
                  <td className="py-2 px-4">{cleaner.name}</td>
                  <td className="py-2 px-4">{cleaner.email}</td>
                  <td className="py-2 px-4">{cleaner.phone}</td>
                  <td className="py-2 px-4">
                    {cleaner.area ? (
                      <span className="text-green-700 font-medium">{cleaner.area}</span>
                    ) : (
                      <span className="text-gray-400 italic">Unassigned</span>
                    )}
                  </td>
                  <td className="py-2 px-4 space-x-2">
                    {cleaner.area ? (
                      <button
                        onClick={() => handleUnassign(cleaner.id)}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
                      >
                        Unassign
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAssign(cleaner.id)}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm"
                      >
                        Assign
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-4">
                  No cleaners found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
