'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  User,
  LayoutDashboard,
  CalendarDays,
  CheckCircle,
  Building2,
  LogOut,
  Clock,
  BarChart3,
  Settings,
  Menu,
  X,
} from 'lucide-react';

const cleanerNavItems = [
  { label: 'Dashboard', href: '/cleaner/dashboard', icon: LayoutDashboard },
  { label: 'Assigned Rooms', href: '/cleaner/assigned-rooms', icon: Building2 },
  { label: 'Cleaning Schedule', href: '/cleaner/schedule', icon: CalendarDays },
  { label: 'Completed Tasks', href: '/cleaner/completed-tasks', icon: CheckCircle },
  
  { label: 'Profile', href: '/cleaner/profile', icon: User },
  
  { label: 'Settings', href: '/admin/profile', icon: Settings },

];

export default function CleanerSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    
    <aside className="w-64 fixed top-0 left-0 h-screen bg-white shadow-md border-r border-gray-200 py-2 overflow-y-auto z-50">
      {/* Mobile Toggle */}
      <button
        className="md:hidden fixed top-4 right-4 z-[60] bg-white p-2 rounded shadow"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Sidebar"
      >
        {isOpen ? <X className="w-6 h-6 text-green-800" /> : <Menu className="w-6 h-6 text-green-800" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-10 left-0 h-screen w-64 bg-white shadow-md  border-r border-gray-200 px-4  pt-0
          overflow-y-auto z-40
          transform transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
      >
        {/* Logo */}
        <Image
          src="/logo.jpeg"
          width={80}
          height={40}
          alt="Mzuzu University Logo"
          className="mb-4 mx-auto"
        />

        {/* Title */}
        <div className="text-center mb-4">
          <h1 className="font-extrabold text-green-950">Mzuzu University</h1>
          <p className="text-gray-500 text-sm">Cleaning services management system</p>
        </div>

        <hr className="mb-3" />

        {/* Navigation */}
        <nav className="space-y-4">
          {cleanerNavItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 text-green-700 hover:bg-gray-400 font-bold hover:text-white px-3 py-2 rounded-md transition-all"
              onClick={() => setIsOpen(false)}
            >
              <Icon className="w-6 h-6 text-gray-700" />
              <span className="text-base font-bold">{label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </aside>

  );
}
