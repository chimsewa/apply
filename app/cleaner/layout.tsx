'use client';

import { useState } from 'react';

import { Menu } from 'lucide-react';
import Sidebar from '@/componets/Sidebar';

export default function CleanerLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 transition-all duration-300">
        {/* Top bar */}
        <div className="md:hidden p-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-green-900" />
          </button>
          <h2 className="text-xl font-semibold text-green-900">Cleaner Dashboard</h2>
        </div>

        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
