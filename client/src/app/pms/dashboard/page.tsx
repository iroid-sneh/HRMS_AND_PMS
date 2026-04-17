'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Activity, AlertTriangle, ArrowRight, BarChart2, Bug, CheckCircle2, DollarSign, FolderKanban, GitBranch, TrendingUp, Users, Zap, ChevronRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const portfolioHealth = [
  { month: 'Oct', onTrack: 4, atRisk: 2, delayed: 1, completed: 1 },
  { month: 'Nov', onTrack: 5, atRisk: 1, delayed: 2, completed: 2 },
  { month: 'Dec', onTrack: 6, atRisk: 2, delayed: 1, completed: 1 },
  { month: 'Jan', onTrack: 7, atRisk: 3, delayed: 2, completed: 3 },
  { month: 'Feb', onTrack: 8, atRisk: 2, delayed: 1, completed: 2 },
  { month: 'Mar', onTrack: 9, atRisk: 2, delayed: 2, completed: 4 },
  { month: 'Apr', onTrack: 7, atRisk: 3, delayed: 2, completed: 2 },
];

const sprintVelocity = [
  { sprint: 'S1', planned: 34, completed: 32, carryover: 2 },
  { sprint: 'S2', planned: 38, completed: 35, carryover: 3 },
  { sprint: 'S3', planned: 40, completed: 42, carryover: 0 },
  { sprint: 'S4', planned: 42, completed: 38, carryover: 4 },
  { sprint: 'S5', planned: 45, completed: 44, carryover: 1 },
  { sprint: 'S6', planned: 40, completed: 41, carryover: 0 },
  { sprint: 'S7', planned: 43, completed: 39, carryover: 4 },
];

const budgetBurndown = [
  { month: 'Jan', allocated: 2400000, spent: 380000, forecast: 420000 },
  { month: 'Feb', allocated: 2400000, spent: 820000, forecast: 860000 },
  { month: 'Mar', allocated: 2400000, spent: 1280000, forecast: 1350000 },
  { month: 'Apr', allocated: 2400000, spent: 1640000, forecast: 1720000 },
  { month: 'May', allocated: 2400000, spent: null, forecast: 2080000 },
  { month: 'Jun', allocated: 2400000, spent: null, forecast: 2440000 },
];

const resourceUtilization = [
  { name: 'Arjun S.', billable: 72, nonBillable: 18, bench: 10 },
  { name: 'Sneha P.', billable: 88, nonBillable: 8, bench: 4 },
  { name: 'Priya M.', billable: 82, nonBillable: 12, bench: 6 },
  { name: 'Karan J.', billable: 95, nonBillable: 5, bench: 0 },
  { name: 'Divya N.', billable: 65, nonBillable: 25, bench: 10 },
  { name: 'Rohan V.', billable: 78, nonBillable: 15, bench: 7 },
  { name: 'Meera K.', billable: 90, nonBillable: 7, bench: 3 },
];

const radarData = [
  { subject: 'Delivery', A: 76, fullMark: 100 },
  { subject: 'Quality', A: 82, fullMark: 100 },
  { subject: 'Resource', A: 80, fullMark: 100 },
  { subject: 'Budget', A: 71, fullMark: 100 },
  { subject: 'Risk Mgmt', A: 68, fullMark: 100 },
  { subject: 'Client Sat', A: 84, fullMark: 100 },
];

const activeProjects = [
  { id: 'P001', name: 'TruckNow – Flutter App', client: 'TruckNow Ltd', pm: 'Arjun S.', status: 'At Risk', health: 62, budget: 840000, spent: 620000, dueDate: '30 Apr 2026', sprints: 3, openRisks: 2, openBugs: 8 },
  { id: 'P002', name: 'LogiTrack Admin Panel', client: 'LogiTrack Inc', pm: 'Sneha P.', status: 'Delayed', health: 38, budget: 1100000, spent: 780000, dueDate: '15 Apr 2026', sprints: 2, openRisks: 4, openBugs: 12 },
  { id: 'P003', name: 'HealthSync Mobile', client: 'HealthSync', pm: 'Priya M.', status: 'On Track', health: 88, budget: 1450000, spent: 310000, dueDate: '20 Jun 2026', sprints: 5, openRisks: 1, openBugs: 3 },
  { id: 'P004', name: 'StyleNest E-commerce', client: 'StyleNest', pm: 'Karan J.', status: 'On Track', health: 79, budget: 480000, spent: 210000, dueDate: '10 May 2026', sprints: 4, openRisks: 2, openBugs: 5 },
  { id: 'P005', name: 'FinEdge Analytics', client: 'FinEdge Corp', pm: 'Divya N.', status: 'At Risk', health: 55, budget: 520000, spent: 180000, dueDate: '25 May 2026', sprints: 3, openRisks: 3, openBugs: 7 },
];

const topRisks = [
  { id: 'R001', title: 'API rate limit may block delivery', project: 'LogiTrack', severity: 'Critical', probability: 'High', owner: 'Sneha P.', daysOpen: 5 },
  { id: 'R002', title: 'Key developer on medical leave', project: 'TruckNow', severity: 'High', probability: 'Confirmed', owner: 'Arjun S.', daysOpen: 3 },
  { id: 'R003', title: 'Payment gateway integration delay', project: 'StyleNest', severity: 'Medium', probability: 'Medium', owner: 'Karan J.', daysOpen: 8 },
  { id: 'R004', title: 'Third-party data feed unstable', project: 'FinEdge', severity: 'High', probability: 'High', owner: 'Divya N.', daysOpen: 2 },
];

const upcomingMilestones = [
  { name: 'UI Screens Delivery', project: 'TruckNow', dueDate: '14 Apr', daysLeft: 2, status: 'At Risk', progress: 72 },
  { name: 'Backend API v2', project: 'LogiTrack', dueDate: '15 Apr', daysLeft: 3, status: 'Delayed', progress: 34 },
  { name: 'QA Sign-off', project: 'HealthSync', dueDate: '18 Apr', daysLeft: 6, status: 'On Track', progress: 88 },
  { name: 'Payment Integration', project: 'StyleNest', dueDate: '20 Apr', daysLeft: 8, status: 'At Risk', progress: 45 },
  { name: 'Dashboard Module', project: 'FinEdge', dueDate: '22 Apr', daysLeft: 10, status: 'On Track', progress: 61 },
];

const changeRequests = [
  { id: 'CR-012', title: 'Add multi-language support', project: 'TruckNow', impact: 'High', status: 'Pending', days: 4 },
  { id: 'CR-013', title: 'Redesign dashboard layout', project: 'FinEdge', impact: 'Medium', status: 'Under Review', days: 2 },
  { id: 'CR-014', title: 'New payment gateway', project: 'StyleNest', impact: 'High', status: 'Approved', days: 1 },
];

const healthPie = [
  { name: 'On Track', value: 5, color: '#22c55e' },
  { name: 'At Risk', value: 3, color: '#f59e0b' },
  { name: 'Delayed', value: 2, color: '#ef4444' },
  { name: 'On Hold', value: 1, color: '#94a3b8' },
  { name: 'Completed', value: 4, color: '#3b82f6' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const statusBadge: Record<string, string> = {
  'On Track': 'bg-green-50 text-green-700 border border-green-200',
  'At Risk': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Delayed': 'bg-red-50 text-red-700 border border-red-200',
  'On Hold': 'bg-gray-100 text-gray-600 border border-gray-200',
  'Completed': 'bg-blue-50 text-blue-700 border border-blue-200',
};

const severityBadge: Record<string, string> = {
  'Critical': 'bg-red-100 text-red-700',
  'High': 'bg-orange-100 text-orange-700',
  'Medium': 'bg-amber-100 text-amber-700',
  'Low': 'bg-gray-100 text-gray-600',
};

const impactBadge: Record<string, string> = {
  'High': 'bg-red-50 text-red-700',
  'Medium': 'bg-amber-50 text-amber-700',
  'Low': 'bg-green-50 text-green-700',
};

const crStatusBadge: Record<string, string> = {
  'Pending': 'bg-gray-100 text-gray-600',
  'Under Review': 'bg-blue-50 text-blue-700',
  'Approved': 'bg-green-50 text-green-700',
  'Rejected': 'bg-red-50 text-red-700',
};

function HealthBar({ value }: { value: number }) {
  const color = value >= 75 ? 'bg-green-500' : value >= 50 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{value}%</span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PMSDashboardPage() {
  const [period, setPeriod] = useState('This Quarter');

  const kpis = [
    { label: 'Portfolio Health', value: '74%', change: '+3%', up: true, icon: Activity, color: 'text-blue-700', bg: 'bg-blue-50' },
    { label: 'Active Projects', value: '12', change: '+2', up: true, icon: FolderKanban, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'On-Time Delivery', value: '76%', change: '+4%', up: true, icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Avg Sprint Velocity', value: '39 pts', change: '+2', up: true, icon: Zap, color: 'text-cyan-700', bg: 'bg-cyan-50' },
    { label: 'Open Risks', value: '14', change: '-3', up: true, icon: AlertTriangle, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Budget Variance', value: '-8%', change: '+3%', up: true, icon: DollarSign, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Avg Utilization', value: '80%', change: '-2%', up: false, icon: Users, color: 'text-indigo-700', bg: 'bg-indigo-50' },
    { label: 'Open Bugs', value: '35', change: '-8', up: true, icon: Bug, color: 'text-orange-700', bg: 'bg-orange-50' },
    { label: 'Change Requests', value: '7', change: '+2', up: false, icon: GitBranch, color: 'text-pink-700', bg: 'bg-pink-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              PMS Command Centre
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">iRoid Solutions · Portfolio overview across all active projects · Last updated 13 Apr 2026, 09:16 AM</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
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
              <option>This Year</option>
            </select>
            <Link href="/pms/reports" className="flex items-center gap-1.5 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
              <BarChart2 size={14} /> Full Reports
            </Link>
          </div>
        </div>

        {/* ── Hero KPI + Radar ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Hero Score */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest">Portfolio Health Score</p>
              <p className="text-6xl font-bold mt-2">74<span className="text-3xl text-blue-300">%</span></p>
              <p className="text-blue-200 text-sm mt-1">Composite across 6 dimensions</p>
            </div>
            <div className="mt-4 space-y-2">
              {radarData.map(d => (
                <div key={d.subject} className="flex items-center gap-2">
                  <span className="text-blue-200 text-xs w-20">{d.subject}</span>
                  <div className="flex-1 h-1.5 bg-blue-500/40 rounded-full overflow-hidden">
                    <div className="h-full bg-white/70 rounded-full" style={{ width: `${d.A}%` }} />
                  </div>
                  <span className="text-white text-xs font-semibold w-8 text-right">{d.A}%</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-4">
              <TrendingUp size={14} className="text-green-300" />
              <span className="text-green-300 text-xs font-medium">+3% vs last quarter</span>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">Health Radar</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip formatter={(v) => [`${v}%`, 'Score']} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Project Health Pie */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-700">Project Status Distribution</p>
              <Link href="/project-management/projects" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View All <ArrowRight size={11} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={healthPie} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                  {healthPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {healthPie.map(item => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-600">{item.name}: <strong>{item.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── KPI Bento ── */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {kpis.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-3`}>
              <div className="flex items-center justify-between mb-1.5">
                <k.icon size={14} className={k.color} />
                <span className={`text-[10px] font-semibold ${k.up ? 'text-green-600' : 'text-red-500'}`}>
                  {k.change}
                </span>
              </div>
              <p className={`text-lg font-bold ${k.color}`}>{k.value}</p>
              <p className="text-[10px] text-gray-500 leading-tight mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        {/* ── Portfolio Health Trend + Sprint Velocity ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-gray-700">Portfolio Health Trend</p>
                <p className="text-xs text-gray-400">Project status distribution over time</p>
              </div>
              <Link href="/pms/reports" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Details <ArrowRight size={11} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={portfolioHealth} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="onTrack" name="On Track" fill="#22c55e" stackId="a" radius={[0, 0, 0, 0]} />
                <Bar dataKey="atRisk" name="At Risk" fill="#f59e0b" stackId="a" />
                <Bar dataKey="delayed" name="Delayed" fill="#ef4444" stackId="a" />
                <Bar dataKey="completed" name="Completed" fill="#3b82f6" stackId="a" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-gray-700">Sprint Velocity Trend</p>
                <p className="text-xs text-gray-400">Planned vs completed story points</p>
              </div>
              <Link href="/project-management/sprints" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Sprints <ArrowRight size={11} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={sprintVelocity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="planned" name="Planned" stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} />
                <Line type="monotone" dataKey="carryover" name="Carryover" stroke="#ef4444" strokeWidth={1.5} dot={{ fill: '#ef4444', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Budget Burndown + Resource Utilization ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-gray-700">Portfolio Budget Burndown</p>
                <p className="text-xs text-gray-400">Actual spend vs forecast (₹)</p>
              </div>
              <Link href="/project-management/budget-tracking" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Budget <ArrowRight size={11} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={budgetBurndown}>
                <defs>
                  <linearGradient id="spentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => [`₹${(v / 100000).toFixed(1)}L`, '']} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="allocated" name="Budget Cap" stroke="#e5e7eb" strokeWidth={1.5} strokeDasharray="6 3" dot={false} />
                <Area type="monotone" dataKey="spent" name="Actual Spend" stroke="#3b82f6" strokeWidth={2} fill="url(#spentGrad)" connectNulls={false} />
                <Area type="monotone" dataKey="forecast" name="Forecast" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" fill="url(#forecastGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-gray-700">Resource Utilization</p>
                <p className="text-xs text-gray-400">Billable vs non-billable vs bench (%)</p>
              </div>
              <Link href="/project-management/resource-planning" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Resources <ArrowRight size={11} />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={resourceUtilization} layout="vertical" barSize={10}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={60} />
                <Tooltip formatter={(v) => [`${v}%`, '']} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="billable" name="Billable" fill="#22c55e" stackId="a" />
                <Bar dataKey="nonBillable" name="Non-Billable" fill="#f59e0b" stackId="a" />
                <Bar dataKey="bench" name="Bench" fill="#e5e7eb" stackId="a" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Active Projects Table ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div>
              <p className="text-sm font-semibold text-gray-700">Active Project Portfolio</p>
              <p className="text-xs text-gray-400">Health, budget, and risk at a glance</p>
            </div>
            <Link href="/project-management/projects" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              All Projects <ArrowRight size={11} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Project', 'Client', 'PM', 'Status', 'Health', 'Budget Used', 'Due Date', 'Risks', 'Bugs'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {activeProjects.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-gray-800 whitespace-nowrap">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.id}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{p.client}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{p.pm}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadge[p.status]}`}>{p.status}</span>
                    </td>
                    <td className="px-4 py-3 min-w-[120px]">
                      <HealthBar value={p.health} />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-semibold text-gray-700">₹{(p.spent / 100000).toFixed(1)}L / ₹{(p.budget / 100000).toFixed(1)}L</p>
                      <div className="h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div className={`h-full rounded-full ${(p.spent / p.budget) > 0.85 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${(p.spent / p.budget) * 100}%` }} />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{p.dueDate}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold ${p.openRisks >= 3 ? 'text-red-600' : p.openRisks >= 2 ? 'text-amber-600' : 'text-gray-500'}`}>{p.openRisks}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold ${p.openBugs >= 10 ? 'text-red-600' : p.openBugs >= 5 ? 'text-amber-600' : 'text-gray-500'}`}>{p.openBugs}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Upcoming Milestones + Top Risks + Change Requests ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Upcoming Milestones */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-gray-700">Upcoming Milestones</p>
              <Link href="/project-management/milestones" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                All <ArrowRight size={11} />
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingMilestones.map((m, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${m.status === 'On Track' ? 'bg-green-500' : m.status === 'At Risk' ? 'bg-amber-500' : 'bg-red-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{m.name}</p>
                    <p className="text-[10px] text-gray-400">{m.project} · Due {m.dueDate}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${m.progress >= 75 ? 'bg-green-500' : m.progress >= 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${m.progress}%` }} />
                      </div>
                      <span className="text-[10px] text-gray-500">{m.progress}%</span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${m.daysLeft <= 3 ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {m.daysLeft}d
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Risks */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-gray-700">Top Risks & Blockers</p>
              <Link href="/project-management/risk-register" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                Register <ArrowRight size={11} />
              </Link>
            </div>
            <div className="space-y-3">
              {topRisks.map(r => (
                <div key={r.id} className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-gray-800 leading-snug">{r.title}</p>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${severityBadge[r.severity]}`}>{r.severity}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] text-gray-400">{r.project}</span>
                    <span className="text-[10px] text-gray-300">·</span>
                    <span className="text-[10px] text-gray-400">{r.owner}</span>
                    <span className="text-[10px] text-gray-300">·</span>
                    <span className="text-[10px] text-gray-400">{r.daysOpen}d open</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Change Requests */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-gray-700">Pending Change Requests</p>
              <Link href="/project-management/change-requests" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                All CRs <ArrowRight size={11} />
              </Link>
            </div>
            <div className="space-y-3">
              {changeRequests.map(cr => (
                <div key={cr.id} className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold text-blue-600">{cr.id}</p>
                      <p className="text-xs font-medium text-gray-800 mt-0.5">{cr.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{cr.project} · {cr.days}d ago</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${impactBadge[cr.impact]}`}>{cr.impact}</span>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${crStatusBadge[cr.status]}`}>{cr.status}</span>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/project-management/change-requests" className="flex items-center justify-center gap-1 text-xs text-blue-600 hover:underline pt-1">
                View all 7 change requests <ChevronRight size={12} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
