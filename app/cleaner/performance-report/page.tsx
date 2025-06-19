'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import { ChartBar } from 'lucide-react';

const weeklyData = [
  { date: 'Mon', tasksCompleted: 5 },
  { date: 'Tue', tasksCompleted: 7 },
  { date: 'Wed', tasksCompleted: 6 },
  { date: 'Thu', tasksCompleted: 8 },
  { date: 'Fri', tasksCompleted: 4 },
  { date: 'Sat', tasksCompleted: 6 },
  { date: 'Sun', tasksCompleted: 3 },
];

const monthlyData = [
  { date: 'Week 1', tasksCompleted: 25 },
  { date: 'Week 2', tasksCompleted: 30 },
  { date: 'Week 3', tasksCompleted: 28 },
  { date: 'Week 4', tasksCompleted: 33 },
];

export default function PerformanceReport() {
  const [filter, setFilter] = useState<'week' | 'month'>('week');

  const data = filter === 'week' ? weeklyData : monthlyData;

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
        <ChartBar className="w-6 h-6" />
        Cleaner Performance Report
      </h1>
      <p className="text-gray-600 mb-6">
        This chart shows the number of tasks completed {filter === 'week' ? 'each day for the current week' : 'each week for the current month'}.
      </p>

      {/* Filter Selector */}
      <div className="mb-6">
        <label htmlFor="filter" className="mr-2 font-medium text-green-700">
          View:
        </label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'week' | 'month')}
          className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 shadow-md rounded-md">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="tasksCompleted" fill="#047857" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
