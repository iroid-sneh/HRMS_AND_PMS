'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';

import { FolderKanban, Target, AlertTriangle, CheckCircle2, Clock, TrendingUp, Users, DollarSign, Zap, BarChart2, Plus, ArrowRight, XCircle, PauseCircle, Activity, MessageSquare, Bug, GitBranch, Package } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import Icon from '@/components/ui/AppIcon';


const deliveryTrend = [
  { month: 'Oct', onTrack: 4, atRisk: 2, delayed: 1 },
  { month: 'Nov', onTrack: 5, atRisk: 1, delayed: 2 },
  { month: 'Dec', onTrack: 6, atRisk: 2, delayed: 1 },
  { month: 'Jan', onTrack: 7, atRisk: 3, delayed: 2 },
  { month: 'Feb', onTrack: 8, atRisk: 2, delayed: 1 },
  { month: 'Mar', onTrack: 9, atRisk: 2, delayed: 2 },
  { month: 'Apr', onTrack: 7, atRisk: 3, delayed: 2 },
];

const milestoneCompletionRate = [
  { month: 'Oct', rate: 78 }, { month: 'Nov', rate: 82 }, { month: 'Dec', rate: 75 },
  { month: 'Jan', rate: 88 }, { month: 'Feb', rate: 85 }, { month: 'Mar', rate: 79 }, { month: 'Apr', rate: 83 },
];

const projectHealthPie = [
  { name: 'On Track', value: 5, color: '#22c55e' },
  { name: 'At Risk', value: 3, color: '#f59e0b' },
  { name: 'Delayed', value: 2, color: '#ef4444' },
  { name: 'On Hold', value: 1, color: '#94a3b8' },
  { name: 'Completed', value: 1, color: '#3b82f6' },
];

const upcomingMilestones = [
  { id: 'ms-001', name: 'UI Screens Delivery', project: 'TruckNow – Flutter App', dueDate: '14 Apr 2026', daysLeft: 2, status: 'At Risk', progress: 72 },
  { id: 'ms-002', name: 'Backend API v2', project: 'LogiTrack Admin Panel', dueDate: '15 Apr 2026', daysLeft: 3, status: 'Delayed', progress: 34 },
  { id: 'ms-003', name: 'QA Sign-off', project: 'HealthSync Mobile', dueDate: '18 Apr 2026', daysLeft: 6, status: 'On Track', progress: 88 },
  { id: 'ms-004', name: 'Payment Integration', project: 'StyleNest E-commerce', dueDate: '20 Apr 2026', daysLeft: 8, status: 'At Risk', progress: 45 },
  { id: 'ms-005', name: 'Dashboard Module', project: 'FinEdge Analytics', dueDate: '22 Apr 2026', daysLeft: 10, status: 'On Track', progress: 61 },
];

const recentActivity = [
  { id: 1, type: 'milestone', text: 'Milestone "Auth Module" marked complete', project: 'TruckNow', time: '2h ago', color: 'bg-green-100 text-green-700' },
  { id: 2, type: 'risk', text: 'New risk raised: API rate limit exceeded', project: 'LogiTrack', time: '4h ago', color: 'bg-red-100 text-red-700' },
  { id: 3, type: 'task', text: '5 tasks moved to In Review', project: 'HealthSync', time: '5h ago', color: 'bg-blue-100 text-blue-700' },
  { id: 4, type: 'cr', text: 'Change request CR-007 approved', project: 'StyleNest', time: '1d ago', color: 'bg-violet-100 text-violet-700' },
  { id: 5, type: 'bug', text: '3 critical bugs reported in build v2.1', project: 'FinEdge', time: '1d ago', color: 'bg-amber-100 text-amber-700' },
  { id: 6, type: 'meeting', text: 'Sprint review meeting scheduled', project: 'SalesForge', time: '2d ago', color: 'bg-cyan-100 text-cyan-700' },
];

const teamUtilization = [
  { name: 'Arjun', billable: 72, nonBillable: 18 },
  { name: 'Sneha', billable: 88, nonBillable: 8 },
  { name: 'Priya', billable: 82, nonBillable: 12 },
  { name: 'Karan', billable: 95, nonBillable: 5 },
  { name: 'Divya', billable: 65, nonBillable: 25 },
  { name: 'Rohan', billable: 78, nonBillable: 15 },
];

const quickActions = [
  { label: 'New Project', icon: FolderKanban, href: '/project-management/projects/new', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { label: 'Add Milestone', icon: Target, href: '/project-management/milestones/new', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
  { label: 'Create Task', icon: CheckCircle2, href: '/project-management/tasks/new', color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
  { label: 'Log Time', icon: Clock, href: '/project-management/time-tracking', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { label: 'New Sprint', icon: Zap, href: '/project-management/sprints', color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
  { label: 'Schedule Meeting', icon: MessageSquare, href: '/project-management/meetings', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'On Track': { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle2 },
  'At Risk': { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertTriangle },
  'Delayed': { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
  'On Hold': { bg: 'bg-gray-100', text: 'text-gray-600', icon: PauseCircle },
  'Completed': { bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle2 },
};

export default function PMDashboardPage() {
  const [period, setPeriod] = useState('This Quarter');

  const kpis = [
    {
      label: 'Delivery Health Index',
      value: '76%',
      sub: 'On-time delivery rate',
      change: '+4%',
      up: true,
      icon: TrendingUp,
      color: 'text-blue-700',
      bg: 'bg-blue-600',
      hero: true,
    },
    { label: 'Active Projects', value: '12', change: '+2', up: true, icon: FolderKanban, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'Milestones Due (7d)', value: '5', change: '+1', up: false, icon: Target, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Open Risks', value: '8', change: '-3', up: true, icon: AlertTriangle, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Avg Utilization', value: '80%', change: '-2%', up: false, icon: Users, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Budget Variance', value: '-8%', change: '+3%', up: true, icon: DollarSign, color: 'text-cyan-700', bg: 'bg-cyan-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Project Manager Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">iRoid Solutions · Last updated 12 Apr 2026, 09:16 AM</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Live
            </div>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option>This Week</option>
              <option>This Month</option>
              <option>This Quarter</option>
            </select>
          </div>
        </div>

        {/* KPI Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Hero KPI */}
          <div className="col-span-2 bg-blue-600 rounded-2xl p-5 text-white flex items-center justify-between shadow-lg">
            <div>
              <p className="text-blue-200 text-xs font-medium uppercase tracking-wide">Delivery Health Index</p>
              <p className="text-5xl font-bold mt-1">76%</p>
              <p className="text-blue-200 text-xs mt-1">On-time delivery rate</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp size={12} className="text-green-300" />
                <span className="text-green-300 text-xs font-medium">+4% vs last quarter</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-blue-500/40 rounded-2xl flex items-center justify-center">
              <Activity size={32} className="text-white" />
            </div>
          </div>

          {kpis.slice(1).map((k) => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <k.icon size={16} className={k.color} />
                <span className={`text-xs font-medium ${k.up ? 'text-green-600' : 'text-red-500'}`}>
                  {k.change}
                </span>
              </div>
              <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors cursor-pointer ${action.color}`}
              >
                <action.icon size={20} />
                <span className="text-xs font-medium text-center">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Delivery Trend */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Delivery Trend</h3>
              <Link href="/project-management/reports" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Full Report <ArrowRight size={12} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deliveryTrend} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="onTrack" fill="#22c55e" radius={[3, 3, 0, 0]} name="On Track" stackId="a" />
                <Bar dataKey="atRisk" fill="#f59e0b" radius={[0, 0, 0, 0]} name="At Risk" stackId="a" />
                <Bar dataKey="delayed" fill="#ef4444" radius={[3, 3, 0, 0]} name="Delayed" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Project Health Pie */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Project Health</h3>
              <Link href="/project-management/projects" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={projectHealthPie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {projectHealthPie.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {projectHealthPie.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                  <span className="text-xs text-gray-600">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Milestone Completion Rate + Team Utilization */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Milestone Completion Rate</h3>
              <span className="text-xs text-gray-400">Last 7 months</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={milestoneCompletionRate}>
                <defs>
                  <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[60, 100]} unit="%" />
                <Tooltip formatter={(v) => [`${v}%`, 'Completion Rate']} />
                <Area type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={2} fill="url(#rateGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Team Utilization</h3>
              <Link href="/project-management/team-allocation" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Manage <ArrowRight size={12} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={teamUtilization} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
                <Tooltip formatter={(v) => [`${v}%`]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="billable" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Billable" stackId="a" />
                <Bar dataKey="nonBillable" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Non-Billable" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row: Upcoming Milestones + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Milestones */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-700">Milestones Due in 7 Days</h3>
              <Link href="/project-management/milestones" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View All <ArrowRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {upcomingMilestones.map((ms) => {
                const cfg = statusConfig[ms.status];
                const Icon = cfg.icon;
                return (
                  <div key={ms.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                      <Icon size={14} className={cfg.text} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{ms.name}</p>
                      <p className="text-xs text-gray-400 truncate">{ms.project}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="w-24">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">{ms.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${ms.status === 'On Track' ? 'bg-green-500' : ms.status === 'Delayed' ? 'bg-red-500' : 'bg-amber-500'}`}
                            style={{ width: `${ms.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-gray-700">{ms.dueDate}</p>
                        <p className={`text-xs font-semibold ${ms.daysLeft <= 3 ? 'text-red-600' : ms.daysLeft <= 7 ? 'text-amber-600' : 'text-gray-500'}`}>
                          {ms.daysLeft}d left
                        </p>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>
                        {ms.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-700">Recent Activity</h3>
              <span className="text-xs text-gray-400">Today</span>
            </div>
            <div className="divide-y divide-gray-50">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <span className={`text-xs font-semibold px-1.5 py-0.5 rounded mt-0.5 flex-shrink-0 ${item.color}`}>
                    {item.type.toUpperCase().slice(0, 2)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 leading-relaxed">{item.text}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-blue-600 font-medium">{item.project}</span>
                      <span className="text-[10px] text-gray-400">{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Module Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            { label: 'Projects', icon: FolderKanban, href: '/project-management/projects', badge: '12', color: 'text-blue-600' },
            { label: 'Milestones', icon: Target, href: '/project-management/milestones', badge: '5', color: 'text-green-600' },
            { label: 'Tasks', icon: CheckCircle2, href: '/project-management/tasks', badge: '14', color: 'text-violet-600' },
            { label: 'Sprints', icon: Zap, href: '/project-management/sprints', badge: '1', color: 'text-cyan-600' },
            { label: 'Bugs', icon: Bug, href: '/project-management/bug-tracker', badge: '5', color: 'text-red-600' },
            { label: 'Changes', icon: GitBranch, href: '/project-management/change-requests', badge: '2', color: 'text-amber-600' },
            { label: 'Builds', icon: Package, href: '/project-management/build-release', badge: '3', color: 'text-orange-600' },
            { label: 'Reports', icon: BarChart2, href: '/project-management/reports', badge: null, color: 'text-gray-600' },
          ].map((mod) => (
            <Link
              key={mod.label}
              href={mod.href}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col items-center gap-2 hover:border-blue-200 hover:shadow-md transition-all group"
            >
              <mod.icon size={22} className={`${mod.color} group-hover:scale-110 transition-transform`} />
              <span className="text-xs font-medium text-gray-700">{mod.label}</span>
              {mod.badge && (
                <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 rounded-full px-1.5 py-0.5">{mod.badge}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
