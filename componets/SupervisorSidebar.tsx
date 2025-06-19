'use client';

import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  BarChart3,
  Clock,
  User,
  LogOut,
} from 'lucide-react';

const supervisorNavItems = [
  { label: 'Dashboard', href: '/supervisor/dashboard', icon: LayoutDashboard },
  { label: 'Assigned Cleaners', href: '/supervisor/assigned-cleaners', icon: Users },
  { label: 'Schedule Management', href: '/supervisor/schedule', icon: CalendarDays },
  { label: 'Attendance Overview', href: '/supervisor/attendance', icon: Clock },
  { label: 'Cleaner Performance', href: '/supervisor/performance', icon: BarChart3 },
  { label: 'Profile', href: '/supervisor/profile', icon: User },
  { label: 'Logout', href: '/login', icon: LogOut },
];

export default function SupervisorSidebar() {
  return (
    <aside className="w-64 fixed top-0 left-0 h-screen bg-white shadow-md border-r border-gray-200 p-4 overflow-y-auto z-50">
      <h1 className="text-2xl text-green-900 font-bold mb-4">Supervisor Panel</h1>
      <nav className="space-y-2">
        {supervisorNavItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 text-green-700 hover:bg-gray-400 font-bold hover:text-white px-3 py-2 rounded-md transition-all"
          >
            <Icon className="w-5 h-5" />
            <span className="text-sm font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
