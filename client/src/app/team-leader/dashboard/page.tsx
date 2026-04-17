'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Users, TrendingUp, TrendingDown, ArrowRight, Plus, CalendarDays, BarChart2, Zap, Star, ChevronRight, Activity, Timer, UserCheck } from 'lucide-react';
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const sprintBurndown = [
  { day: 'D1', remaining: 48, ideal: 48 }, { day: 'D2', remaining: 44, ideal: 43 },
  { day: 'D3', remaining: 40, ideal: 38 }, { day: 'D4', remaining: 35, ideal: 33 },
  { day: 'D5', remaining: 30, ideal: 28 }, { day: 'D6', remaining: 28, ideal: 24 },
  { day: 'D7', remaining: 22, ideal: 19 }, { day: 'D8', remaining: 18, ideal: 14 },
  { day: 'D9', remaining: 14, ideal: 9 }, { day: 'D10', remaining: 10, ideal: 5 },
];

const teamTaskStatus = [
  { name: 'Arjun M.', done: 8, inProgress: 3, todo: 2 },
  { name: 'Sneha P.', done: 6, inProgress: 4, todo: 1 },
  { name: 'Priya S.', done: 9, inProgress: 2, todo: 3 },
  { name: 'Karan V.', done: 5, inProgress: 5, todo: 2 },
  { name: 'Divya R.', done: 7, inProgress: 3, todo: 1 },
];

const attendancePie = [
  { name: 'Present', value: 7, color: '#22c55e' },
  { name: 'WFH', value: 2, color: '#3b82f6' },
  { name: 'On Leave', value: 1, color: '#f59e0b' },
];

const weeklyVelocity = [
  { sprint: 'S-18', points: 38 }, { sprint: 'S-19', points: 42 },
  { sprint: 'S-20', points: 36 }, { sprint: 'S-21', points: 45 },
  { sprint: 'S-22', points: 41 }, { sprint: 'S-23', points: 48 },
];

const pendingApprovals = [
  { id: 1, type: 'Leave', member: 'Arjun Mehta', detail: 'Casual Leave · 2 days', date: '16–17 Apr', urgency: 'Today' },
  { id: 2, type: 'Timesheet', member: 'Sneha Patel', detail: 'Week 14 · 38h logged', date: '12 Apr', urgency: 'Today' },
  { id: 3, type: 'Leave', member: 'Karan Verma', detail: 'Sick Leave · 1 day', date: '15 Apr', urgency: 'Tomorrow' },
  { id: 4, type: 'Timesheet', member: 'Priya Sharma', detail: 'Week 14 · 40h logged', date: '12 Apr', urgency: 'Tomorrow' },
];

const recentActivity = [
  { id: 1, text: 'Arjun completed "API Integration" task', time: '1h ago', color: 'bg-green-100 text-green-700' },
  { id: 2, text: 'Sprint 23 kicked off — 48 story points', time: '3h ago', color: 'bg-blue-100 text-blue-700' },
  { id: 3, text: 'Sneha raised a blocker on Auth module', time: '4h ago', color: 'bg-red-100 text-red-700' },
  { id: 4, text: 'Priya submitted timesheet for Week 14', time: '5h ago', color: 'bg-violet-100 text-violet-700' },
  { id: 5, text: 'Team standup notes updated', time: '6h ago', color: 'bg-amber-100 text-amber-700' },
  { id: 6, text: 'Karan moved 3 tasks to In Review', time: '1d ago', color: 'bg-cyan-100 text-cyan-700' },
];

const quickActions = [
  { label: 'Assign Task', icon: Plus, href: '/team-leader/tasks', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { label: 'Approve Leaves', icon: CalendarDays, href: '/team-leader/leave-approvals', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
  { label: 'Sprint Board', icon: Zap, href: '/team-leader/sprint-board', color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
  { label: 'Log Attendance', icon: UserCheck, href: '/team-leader/attendance', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { label: 'Timesheets', icon: Timer, href: '/team-leader/timesheets', color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
  { label: 'Team Performance', icon: Star, href: '/team-leader/performance', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
];

const urgencyColor: Record<string, string> = {
  Today: 'bg-red-50 text-red-700',
  Tomorrow: 'bg-amber-50 text-amber-700',
};

const typeColor: Record<string, string> = {
  Leave: 'bg-blue-100 text-blue-700',
  Timesheet: 'bg-violet-100 text-violet-700',
};

export default function TeamLeaderDashboard() {
  const [period, setPeriod] = useState('This Sprint');

  const kpis = [
    { label: 'Team Health Score', value: '87%', sub: 'Sprint 23 · 10 members', change: '+5%', up: true, hero: true, color: 'text-blue-600', bg: 'bg-blue-600' },
    { label: 'Tasks Completed', value: '35', change: '+8', up: true, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Sprint Progress', value: '72%', change: '+12%', up: true, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'Blockers', value: '3', change: '+1', up: false, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Pending Approvals', value: '4', change: '-2', up: true, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Avg Velocity', value: '42 pts', change: '+4', up: true, color: 'text-cyan-700', bg: 'bg-cyan-50' },
  ];

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Team Leader Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Sprint 23 · Team iRoid Alpha · 10 members</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={period}
              onChange={e => setPeriod(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {['This Sprint', 'Last Sprint', 'This Month'].map(p => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <Link href="/team-leader/tasks" className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Assign Task
            </Link>
          </div>
        </div>

        {/* KPI Bento Grid */}
        <div className="grid grid-cols-12 gap-4">
          {/* Hero KPI */}
          <div className={`col-span-12 md:col-span-4 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px]`} style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)' }}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-100">Team Health Score</span>
              <Activity size={20} className="text-blue-200" />
            </div>
            <div>
              <div className="text-5xl font-bold mt-2">87%</div>
              <div className="flex items-center gap-1 mt-2 text-sm text-blue-100">
                <TrendingUp size={14} />
                <span>+5% vs last sprint</span>
              </div>
              <div className="text-xs text-blue-200 mt-1">Sprint 23 · Team iRoid Alpha</div>
            </div>
          </div>

          {/* Supporting KPIs */}
          {kpis.slice(1).map((kpi) => (
            <div key={kpi.label} className="col-span-6 md:col-span-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center mb-3`}>
                <BarChart2 size={16} className={kpi.color} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
                <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${kpi.up ? 'text-green-600' : 'text-red-500'}`}>
                  {kpi.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {kpi.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <Link key={action.label} href={action.href} className={`flex flex-col items-center gap-2 p-3 rounded-xl ${action.color} transition-colors text-center`}>
              <action.icon size={20} />
              <span className="text-xs font-semibold">{action.label}</span>
            </Link>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-12 gap-4">
          {/* Sprint Burndown */}
          <div className="col-span-12 md:col-span-7 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Sprint 23 Burndown</h3>
                <p className="text-xs text-gray-500">Remaining story points vs ideal</p>
              </div>
              <Link href="/team-leader/sprint-board" className="text-xs text-blue-600 hover:underline flex items-center gap-1">View Sprint <ChevronRight size={12} /></Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={sprintBurndown}>
                <defs>
                  <linearGradient id="remainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="ideal" stroke="#94a3b8" strokeDasharray="4 4" fill="none" name="Ideal" />
                <Area type="monotone" dataKey="remaining" stroke="#3b82f6" fill="url(#remainGrad)" name="Remaining" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Today */}
          <div className="col-span-12 md:col-span-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Today's Attendance</h3>
                <p className="text-xs text-gray-500">10 team members</p>
              </div>
              <Link href="/team-leader/attendance" className="text-xs text-blue-600 hover:underline flex items-center gap-1">Details <ChevronRight size={12} /></Link>
            </div>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={120} height={120}>
                <PieChart>
                  <Pie data={attendancePie} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value" paddingAngle={3}>
                    {attendancePie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 flex-1">
                {attendancePie.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-gray-600">{item.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: 'Present', value: '7', color: 'bg-green-50 text-green-700' },
                { label: 'WFH', value: '2', color: 'bg-blue-50 text-blue-700' },
                { label: 'On Leave', value: '1', color: 'bg-amber-50 text-amber-700' },
              ].map(s => (
                <div key={s.label} className={`rounded-lg p-2 text-center ${s.color}`}>
                  <div className="text-lg font-bold">{s.value}</div>
                  <div className="text-[10px] font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Task Distribution + Velocity */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-7 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Team Task Distribution</h3>
                <p className="text-xs text-gray-500">Current sprint tasks per member</p>
              </div>
              <Link href="/team-leader/tasks" className="text-xs text-blue-600 hover:underline flex items-center gap-1">All Tasks <ChevronRight size={12} /></Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={teamTaskStatus} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={60} />
                <Tooltip />
                <Legend />
                <Bar dataKey="done" name="Done" fill="#22c55e" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="inProgress" name="In Progress" fill="#3b82f6" stackId="a" />
                <Bar dataKey="todo" name="To Do" fill="#e2e8f0" stackId="a" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="col-span-12 md:col-span-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Sprint Velocity</h3>
                <p className="text-xs text-gray-500">Story points delivered per sprint</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyVelocity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="points" name="Story Points" fill="#7c3aed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Approvals + Activity */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Pending Approvals</h3>
              <span className="text-xs bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded-full">{pendingApprovals.length}</span>
            </div>
            <div className="space-y-3">
              {pendingApprovals.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeColor[item.type]}`}>{item.type}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{item.member}</p>
                      <p className="text-xs text-gray-500">{item.detail} · {item.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${urgencyColor[item.urgency] || 'bg-gray-100 text-gray-600'}`}>{item.urgency}</span>
                    <button className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/team-leader/leave-approvals" className="flex items-center justify-center gap-1 mt-4 text-sm text-blue-600 hover:underline">
              View All Approvals <ArrowRight size={14} />
            </Link>
          </div>

          <div className="col-span-12 md:col-span-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <div className="space-y-3">
              {recentActivity.map(item => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.color.split(' ')[0]}`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{item.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'My Team', sub: '10 members', href: '/team-leader/my-team', icon: Users, color: 'bg-blue-50 text-blue-700', border: 'border-blue-100' },
            { label: 'Sprint Board', sub: 'Sprint 23 active', href: '/team-leader/sprint-board', icon: Zap, color: 'bg-violet-50 text-violet-700', border: 'border-violet-100' },
            { label: 'Performance', sub: '8 reviews pending', href: '/team-leader/performance', icon: Star, color: 'bg-amber-50 text-amber-700', border: 'border-amber-100' },
            { label: 'Timesheets', sub: '4 pending review', href: '/team-leader/timesheets', icon: Timer, color: 'bg-green-50 text-green-700', border: 'border-green-100' },
          ].map(card => (
            <Link key={card.label} href={card.href} className={`bg-white rounded-2xl border ${card.border} p-5 hover:shadow-md transition-shadow flex flex-col gap-3`}>
              <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center`}>
                <card.icon size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{card.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{card.sub}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-blue-600">
                View <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
