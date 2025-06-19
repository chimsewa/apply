'use client';

import Link from 'next/link';
import {
  CalendarDays,
  Clock,
  BarChart3,
  User,
} from 'lucide-react';

const supervisorLinks = [
  {
    label: 'Profile',
    href: '/supervisor/profile',
    icon: User,
    description: 'Update your personal and contact details.',
    fullWidth: true,
  },
  {
    label: 'Schedule Management',
    href: '/supervisor/schedule',
    icon: CalendarDays,
    description: 'Manage cleaning schedules for assigned cleaners.',
  },
  {
    label: 'Attendance Overview',
    href: '/supervisor/attendance',
    icon: Clock,
    description: 'View attendance records of all cleaners.',
  },
  {
    label: 'Performance Reports',
    href: '/supervisor/performance',
    icon: BarChart3,
    description: 'Analyze performance metrics of your team.',
  },
];

export default function SupervisorDashboard() {
  return (
  <main className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-6">Supervisor Dashboard</h1>
      <p className="text-gray-700 mb-8">Welcome! Use the cards below to access your tools and manage your team efficiently.</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {supervisorLinks.map(({ label, href, icon: Icon, description, fullWidth }) => (
          <Link
            key={href}
            href={href}
            className={`bg-white border rounded-xl p-5 shadow hover:shadow-lg transition group ${
              fullWidth ? 'col-span-full' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-full text-green-700 group-hover:bg-green-700 group-hover:text-white">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{label}</h2>
                <p className="text-sm text-gray-500">{description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
