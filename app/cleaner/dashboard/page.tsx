'use client';

import Link from 'next/link';
import {
  Building2,
  CalendarDays,
  CheckCircle,
  User,
  Clock,
  BarChart3,
} from 'lucide-react';

const cleanerLinks = [
  {
    label: 'Profile',
    href: '/cleaner/profile',
    icon: User,
    description: 'Update your profile and contact info.',
  },
  {
    label: 'Assigned Rooms',
    href: '/cleaner/assigned-rooms',
    icon: Building2,
    description: 'View all rooms assigned to you.',
  },
  {
    label: 'Cleaning Schedule',
    href: '/cleaner/schedule',
    icon: CalendarDays,
    description: 'View your daily and weekly schedule.',
  },
  {
    label: 'Completed Tasks',
    href: '/cleaner/completed-tasks',
    icon: CheckCircle,
    description: 'Check your completed cleaning records.',
  },
  {
    label: 'Mark Attendance',
    href: '/cleaner/attendance',
    icon: Clock,
    description: 'Mark your attendance for today.',
  },
  {
    label: 'Performance Report',
    href: '/cleaner/report',
    icon: BarChart3,
    description: 'View your cleaning performance report.',
  },
];

export default function CleanerDashboard() {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold text-green-800 mb-6">Cleaner Dashboard</h1>
      <p className="text-gray-700 mb-8">Welcome to your dashboard. Use the cards below to access your tools.</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cleanerLinks.map(({ label, href, icon: Icon, description }) => (
          <Link
            key={href}
            href={href}
            className={`bg-white border rounded-xl p-5 shadow hover:shadow-lg transition group ${
              label === 'Profile' ? 'col-span-full' : ''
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
    </div>
  );
}
