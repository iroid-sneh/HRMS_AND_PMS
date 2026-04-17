'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { CheckSquare, Zap, Star, ArrowRight, CalendarDays, BookOpen, Timer, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const weeklyHours = [
  { day: 'Mon', logged: 8, billable: 7 },
  { day: 'Tue', logged: 7.5, billable: 6.5 },
  { day: 'Wed', logged: 8, billable: 8 },
  { day: 'Thu', logged: 6, billable: 5 },
  { day: 'Fri', logged: 7, billable: 6 },
];

const sprintBurndown = [
  { day: 'D1', remaining: 32, ideal: 32 },
  { day: 'D2', remaining: 29, ideal: 28.8 },
  { day: 'D3', remaining: 26, ideal: 25.6 },
  { day: 'D4', remaining: 22, ideal: 22.4 },
  { day: 'D5', remaining: 20, ideal: 19.2 },
  { day: 'D6', remaining: 17, ideal: 16 },
  { day: 'D7', remaining: 14, ideal: 12.8 },
  { day: 'D8', remaining: 11, ideal: 9.6 },
  { day: 'D9', remaining: 8, ideal: 6.4 },
  { day: 'D10', remaining: 5, ideal: 3.2 },
];

const taskStatusData = [
  { name: 'Done', value: 12, color: '#22c55e' },
  { name: 'In Progress', value: 5, color: '#3b82f6' },
  { name: 'To Do', value: 4, color: '#e5e7eb' },
  { name: 'Blocked', value: 1, color: '#ef4444' },
];

const myTasks = [
  { id: 1, title: 'Implement OAuth2 login flow', priority: 'High', status: 'In Progress', due: 'Today', points: 5 },
  { id: 2, title: 'Fix pagination bug on reports page', priority: 'Medium', status: 'In Progress', due: 'Tomorrow', points: 3 },
  { id: 3, title: 'Write unit tests for auth module', priority: 'Medium', status: 'To Do', due: '15 Apr', points: 3 },
  { id: 4, title: 'Code review: PR #142 – Dashboard', priority: 'Low', status: 'To Do', due: '16 Apr', points: 2 },
];

const recentActivity = [
  { id: 1, text: 'You completed "API rate limiting" task', time: '2h ago', color: 'bg-green-100 text-green-700', icon: CheckSquare },
  { id: 2, text: 'Sprint 23 started — 32 story points assigned', time: '1d ago', color: 'bg-blue-100 text-blue-700', icon: Zap },
  { id: 3, text: 'Timesheet for Week 14 submitted', time: '2d ago', color: 'bg-violet-100 text-violet-700', icon: Timer },
  { id: 4, text: 'Leave request approved by Rahul K.', time: '3d ago', color: 'bg-amber-100 text-amber-700', icon: CalendarDays },
  { id: 5, text: 'Performance review cycle opened', time: '4d ago', color: 'bg-pink-100 text-pink-700', icon: Star },
];

const quickActions = [
  { label: 'My Tasks', icon: CheckSquare, href: '/team-member/my-tasks', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { label: 'Sprint Board', icon: Zap, href: '/team-member/sprint-board', color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
  { label: 'Log Timesheet', icon: Timer, href: '/team-member/timesheet', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
  { label: 'Apply Leave', icon: CalendarDays, href: '/team-member/leave-request', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { label: 'My Attendance', icon: Activity, href: '/team-member/attendance', color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
  { label: 'Learning', icon: BookOpen, href: '/team-member/learning', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
];

const priorityColor: Record<string, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

const statusColor: Record<string, string> = {
  'In Progress': 'bg-blue-100 text-blue-700',
  'To Do': 'bg-gray-100 text-gray-600',
  Done: 'bg-green-100 text-green-700',
  Blocked: 'bg-red-100 text-red-700',
};

export default function TeamMemberDashboard() {
  const [period, setPeriod] = useState('This Sprint');

  const kpis = [
    { label: 'My Productivity Score', value: '84%', sub: 'Sprint 23 · 32 pts assigned', change: '+6%', up: true, hero: true },
    { label: 'Tasks Completed', value: '12', change: '+3', up: true },
    { label: 'Hours Logged', value: '36.5h', change: '+2.5h', up: true },
    { label: 'Sprint Points Done', value: '22/32', change: '69%', up: true },
    { label: 'Pending Reviews', value: '2', change: '-1', up: true },
    { label: 'Leave Balance', value: '14 days', change: 'CL: 8 · SL: 6', up: true },
  ];

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Developer Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Welcome back, Arjun Mehta · Sprint 23 · Apr 7–18, 2025</p>
          </div>
          <div className="flex items-center gap-2">
            {['This Sprint', 'This Month', 'This Quarter'].map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${period === p ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((kpi, i) => (
            <div key={i} className={`rounded-xl border p-4 ${kpi.hero ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-600 xl:col-span-2' : 'bg-white border-gray-100'}`}>
              <p className={`text-xs font-medium ${kpi.hero ? 'text-blue-100' : 'text-gray-500'}`}>{kpi.label}</p>
              <p className={`text-2xl font-bold mt-1 ${kpi.hero ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</p>
              {kpi.sub && <p className={`text-xs mt-0.5 ${kpi.hero ? 'text-blue-200' : 'text-gray-400'}`}>{kpi.sub}</p>}
              <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${kpi.hero ? 'text-blue-100' : kpi.up ? 'text-green-600' : 'text-red-500'}`}>
                {kpi.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                <span>{kpi.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map((a) => (
            <Link key={a.href} href={a.href} className={`flex flex-col items-center gap-2 p-3 rounded-xl text-center transition-colors ${a.color}`}>
              <a.icon size={20} />
              <span className="text-xs font-medium">{a.label}</span>
            </Link>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Sprint Burndown */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Sprint 23 Burndown</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={sprintBurndown}>
                <defs>
                  <linearGradient id="remGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="ideal" stroke="#d1d5db" strokeDasharray="4 4" fill="none" name="Ideal" />
                <Area type="monotone" dataKey="remaining" stroke="#3b82f6" fill="url(#remGrad)" name="Remaining" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Task Status Pie */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">My Task Status</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={taskStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                  {taskStatusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {taskStatusData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  {d.name}: <span className="font-semibold text-gray-800">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Weekly Hours */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">This Week's Hours</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={weeklyHours} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="logged" fill="#3b82f6" name="Logged" radius={[3, 3, 0, 0]} />
                <Bar dataKey="billable" fill="#22c55e" name="Billable" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* My Tasks */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">My Active Tasks</h3>
              <Link href="/team-member/my-tasks" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-2">
              {myTasks.map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{t.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Due: {t.due} · {t.points} pts</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityColor[t.priority]}`}>{t.priority}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor[t.status]}`}>{t.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${a.color}`}>
                  <a.icon size={13} />
                </span>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{a.text}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
