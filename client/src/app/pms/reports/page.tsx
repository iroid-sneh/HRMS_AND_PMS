'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Download, TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, CheckCircle2, BarChart2, Zap, Bug, Target, FolderKanban, Star, Filter } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, ComposedChart } from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const deliveryTrend = [
  { month: 'Oct', onTrack: 4, atRisk: 2, delayed: 1, completed: 1 },
  { month: 'Nov', onTrack: 5, atRisk: 1, delayed: 2, completed: 2 },
  { month: 'Dec', onTrack: 6, atRisk: 2, delayed: 1, completed: 1 },
  { month: 'Jan', onTrack: 7, atRisk: 3, delayed: 2, completed: 3 },
  { month: 'Feb', onTrack: 8, atRisk: 2, delayed: 1, completed: 2 },
  { month: 'Mar', onTrack: 9, atRisk: 2, delayed: 2, completed: 4 },
  { month: 'Apr', onTrack: 7, atRisk: 3, delayed: 2, completed: 2 },
];

const milestoneRate = [
  { month: 'Oct', rate: 78, target: 85 }, { month: 'Nov', rate: 82, target: 85 },
  { month: 'Dec', rate: 75, target: 85 }, { month: 'Jan', rate: 88, target: 85 },
  { month: 'Feb', rate: 85, target: 85 }, { month: 'Mar', rate: 79, target: 85 },
  { month: 'Apr', rate: 83, target: 85 },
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

const burndownData = [
  { day: 'D1', remaining: 120, ideal: 120 },
  { day: 'D2', remaining: 112, ideal: 108 },
  { day: 'D3', remaining: 105, ideal: 96 },
  { day: 'D4', remaining: 98, ideal: 84 },
  { day: 'D5', remaining: 88, ideal: 72 },
  { day: 'D6', remaining: 82, ideal: 60 },
  { day: 'D7', remaining: 70, ideal: 48 },
  { day: 'D8', remaining: 58, ideal: 36 },
  { day: 'D9', remaining: 45, ideal: 24 },
  { day: 'D10', remaining: 30, ideal: 12 },
];

const budgetByProject = [
  { project: 'TruckNow', budget: 840, spent: 620, remaining: 220 },
  { project: 'HealthSync', budget: 1100, spent: 780, remaining: 320 },
  { project: 'StyleNest', budget: 1450, spent: 310, remaining: 1140 },
  { project: 'FinEdge', budget: 480, spent: 210, remaining: 270 },
  { project: 'LogiTrack', budget: 520, spent: 180, remaining: 340 },
];

const effortData = [
  { month: 'Jan', planned: 1200, actual: 1180, billable: 980 },
  { month: 'Feb', planned: 1400, actual: 1350, billable: 1100 },
  { month: 'Mar', planned: 1600, actual: 1720, billable: 1400 },
  { month: 'Apr', planned: 1500, actual: 1420, billable: 1200 },
];

const resourceUtil = [
  { name: 'Arjun S.', billable: 72, nonBillable: 18, bench: 10 },
  { name: 'Sneha P.', billable: 88, nonBillable: 8, bench: 4 },
  { name: 'Priya M.', billable: 82, nonBillable: 12, bench: 6 },
  { name: 'Karan J.', billable: 95, nonBillable: 5, bench: 0 },
  { name: 'Divya N.', billable: 65, nonBillable: 25, bench: 10 },
  { name: 'Rohan V.', billable: 78, nonBillable: 15, bench: 7 },
];

const riskTrend = [
  { month: 'Oct', critical: 2, high: 4, medium: 6, resolved: 3 },
  { month: 'Nov', critical: 1, high: 5, medium: 5, resolved: 4 },
  { month: 'Dec', critical: 3, high: 3, medium: 7, resolved: 5 },
  { month: 'Jan', critical: 2, high: 6, medium: 4, resolved: 6 },
  { month: 'Feb', critical: 1, high: 4, medium: 5, resolved: 7 },
  { month: 'Mar', critical: 2, high: 3, medium: 6, resolved: 5 },
  { month: 'Apr', critical: 3, high: 5, medium: 4, resolved: 4 },
];

const bugTrend = [
  { sprint: 'S1', opened: 12, closed: 8, critical: 2 },
  { sprint: 'S2', opened: 15, closed: 14, critical: 3 },
  { sprint: 'S3', opened: 9, closed: 11, critical: 1 },
  { sprint: 'S4', opened: 18, closed: 12, critical: 4 },
  { sprint: 'S5', opened: 11, closed: 15, critical: 2 },
  { sprint: 'S6', opened: 8, closed: 10, critical: 1 },
];

const pmPerformance = [
  { pm: 'Arjun Sharma', projects: 3, onTime: 2, delayed: 1, clientScore: 4.2, utilization: 72, budget: 'On Budget' },
  { pm: 'Sneha Patil', projects: 2, onTime: 2, delayed: 0, clientScore: 4.6, utilization: 88, budget: 'Under Budget' },
  { pm: 'Priya Mehta', projects: 2, onTime: 1, delayed: 1, clientScore: 3.9, utilization: 82, budget: 'Over Budget' },
  { pm: 'Karan Joshi', projects: 2, onTime: 1, delayed: 1, clientScore: 4.1, utilization: 95, budget: 'On Budget' },
  { pm: 'Divya Nair', projects: 2, onTime: 2, delayed: 0, clientScore: 4.4, utilization: 65, budget: 'Under Budget' },
];

const taskTypeBreakdown = [
  { name: 'Feature', value: 68, color: '#3b82f6' },
  { name: 'Bug Fix', value: 18, color: '#ef4444' },
  { name: 'Testing', value: 8, color: '#8b5cf6' },
  { name: 'DevOps', value: 6, color: '#06b6d4' },
];

const deliveryKPIs = [
  { label: 'On-Time Delivery Rate', value: '76%', target: '85%', status: 'Below Target' },
  { label: 'Milestone Completion Rate', value: '83%', target: '90%', status: 'Below Target' },
  { label: 'Sprint Goal Achievement', value: '88%', target: '85%', status: 'On Target' },
  { label: 'Avg Cycle Time (days)', value: '4.2', target: '3.5', status: 'Below Target' },
  { label: 'Defect Escape Rate', value: '3.1%', target: '< 5%', status: 'On Target' },
  { label: 'Rework Rate', value: '8.4%', target: '< 10%', status: 'On Target' },
];

const riskMatrix = [
  { project: 'LogiTrack', risks: 4, severity: 'Critical', probability: 'High' },
  { project: 'TruckNow', risks: 2, severity: 'High', probability: 'Confirmed' },
  { project: 'FinEdge', risks: 3, severity: 'High', probability: 'High' },
  { project: 'StyleNest', risks: 2, severity: 'Medium', probability: 'Medium' },
  { project: 'HealthSync', risks: 1, severity: 'Low', probability: 'Low' },
];

const TABS = [
  { key: 'overview', label: 'Overview', icon: BarChart2 },
  { key: 'delivery', label: 'Delivery', icon: CheckCircle2 },
  { key: 'sprint', label: 'Sprint & Agile', icon: Zap },
  { key: 'budget', label: 'Budget & Cost', icon: DollarSign },
  { key: 'resource', label: 'Resource', icon: Users },
  { key: 'risk', label: 'Risk & Quality', icon: AlertTriangle },
  { key: 'pm', label: 'PM Performance', icon: Star },
] as const;

type TabKey = typeof TABS[number]['key'];

const budgetBadge: Record<string, string> = {
  'On Budget': 'bg-blue-50 text-blue-700',
  'Under Budget': 'bg-green-50 text-green-700',
  'Over Budget': 'bg-red-50 text-red-700',
};

const kpiStatusBadge: Record<string, string> = {
  'On Target': 'bg-green-50 text-green-700',
  'Below Target': 'bg-red-50 text-red-700',
  'Above Target': 'bg-blue-50 text-blue-700',
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PMSReportsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [dateRange, setDateRange] = useState('last-quarter');

  const summaryKPIs = [
    { label: 'Active Projects', value: '12', change: '+2', up: true, icon: FolderKanban, color: 'text-blue-700', bg: 'bg-blue-50' },
    { label: 'On-Time Delivery', value: '76%', change: '+4%', up: true, icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Avg Utilization', value: '80%', change: '-2%', up: false, icon: Users, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'Budget Variance', value: '-8%', change: '+3%', up: true, icon: DollarSign, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Open Risks', value: '14', change: '-3', up: true, icon: AlertTriangle, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Avg Client Score', value: '4.2/5', change: '+0.1', up: true, icon: Star, color: 'text-cyan-700', bg: 'bg-cyan-50' },
    { label: 'Sprint Velocity', value: '39 pts', change: '+2', up: true, icon: Zap, color: 'text-indigo-700', bg: 'bg-indigo-50' },
    { label: 'Open Bugs', value: '35', change: '-8', up: true, icon: Bug, color: 'text-orange-700', bg: 'bg-orange-50' },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              PMS Strategic Reports & Analytics
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Portfolio delivery, sprint health, budget, resource, risk, and PM performance insights</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={dateRange}
              onChange={e => setDateRange(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="this-month">This Month</option>
              <option value="last-quarter">Last Quarter</option>
              <option value="this-year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <Filter size={14} /> Filter
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* ── Summary KPIs ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {summaryKPIs.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-3`}>
              <div className="flex items-center justify-between mb-1.5">
                <k.icon size={14} className={k.color} />
                <span className={`text-[10px] font-semibold ${k.up ? 'text-green-600' : 'text-red-500'}`}>
                  {k.up ? <TrendingUp size={9} className="inline" /> : <TrendingDown size={9} className="inline" />} {k.change}
                </span>
              </div>
              <p className={`text-lg font-bold ${k.color}`}>{k.value}</p>
              <p className="text-[10px] text-gray-500 leading-tight">{k.label}</p>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}
            >
              <tab.icon size={13} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Overview Tab ── */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Project Health Pie */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Project Health Distribution</p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={[
                      { name: 'On Track', value: 5, color: '#22c55e' },
                      { name: 'At Risk', value: 3, color: '#f59e0b' },
                      { name: 'Delayed', value: 2, color: '#ef4444' },
                      { name: 'On Hold', value: 1, color: '#94a3b8' },
                      { name: 'Completed', value: 4, color: '#3b82f6' },
                    ]} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                      {[{ color: '#22c55e' }, { color: '#f59e0b' }, { color: '#ef4444' }, { color: '#94a3b8' }, { color: '#3b82f6' }].map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-1 mt-2">
                  {[{ name: 'On Track', value: 5, color: '#22c55e' }, { name: 'At Risk', value: 3, color: '#f59e0b' }, { name: 'Delayed', value: 2, color: '#ef4444' }, { name: 'On Hold', value: 1, color: '#94a3b8' }, { name: 'Completed', value: 4, color: '#3b82f6' }].map(p => (
                    <div key={p.name} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                      <span className="text-xs text-gray-600">{p.name}: {p.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Trend */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Portfolio Health Trend</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={deliveryTrend} barSize={14}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="onTrack" name="On Track" fill="#22c55e" stackId="a" />
                    <Bar dataKey="atRisk" name="At Risk" fill="#f59e0b" stackId="a" />
                    <Bar dataKey="delayed" name="Delayed" fill="#ef4444" stackId="a" />
                    <Bar dataKey="completed" name="Completed" fill="#3b82f6" stackId="a" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Milestone Rate */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Milestone On-Time Completion Rate vs Target</p>
              <ResponsiveContainer width="100%" height={180}>
                <ComposedChart data={milestoneRate}>
                  <defs>
                    <linearGradient id="rateGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip formatter={(v: number) => [`${v}%`, '']} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="rate" name="Completion Rate" stroke="#3b82f6" strokeWidth={2} fill="url(#rateGrad2)" dot={{ fill: '#3b82f6', r: 4 }} />
                  <Line type="monotone" dataKey="target" name="Target" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Task Type Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Task Type Breakdown</p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={taskTypeBreakdown} cx="50%" cy="50%" outerRadius={80} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                      {taskTypeBreakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [`${v}%`, '']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Effort Distribution (Hours)</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={effortData} barSize={18}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="planned" name="Planned" fill="#e5e7eb" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="actual" name="Actual" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="billable" name="Billable" fill="#22c55e" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ── Delivery Tab ── */}
        {activeTab === 'delivery' && (
          <div className="space-y-5">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {deliveryKPIs.map(k => (
                <div key={k.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-gray-500">{k.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{k.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Target: {k.target}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${kpiStatusBadge[k.status]}`}>{k.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Trend */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Delivery Health Trend (7 months)</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deliveryTrend} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="onTrack" name="On Track" fill="#22c55e" stackId="a" />
                  <Bar dataKey="atRisk" name="At Risk" fill="#f59e0b" stackId="a" />
                  <Bar dataKey="delayed" name="Delayed" fill="#ef4444" stackId="a" />
                  <Bar dataKey="completed" name="Completed" fill="#3b82f6" stackId="a" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Milestone Rate */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Milestone On-Time Rate vs 85% Target</p>
              <ResponsiveContainer width="100%" height={200}>
                <ComposedChart data={milestoneRate}>
                  <defs>
                    <linearGradient id="mGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip formatter={(v: number) => [`${v}%`, '']} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="rate" name="Actual Rate" stroke="#3b82f6" strokeWidth={2} fill="url(#mGrad)" dot={{ fill: '#3b82f6', r: 4 }} />
                  <Line type="monotone" dataKey="target" name="Target (85%)" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Project Delivery Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">Project Delivery Summary</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Project', 'PM', 'Status', 'Health', 'Milestones', 'Sprints Done', 'Due Date', 'Delay Risk'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'TruckNow – Flutter App', pm: 'Arjun S.', status: 'At Risk', health: 62, ms: '4/7', sprints: 3, due: '30 Apr', risk: 'High' },
                    { name: 'LogiTrack Admin Panel', pm: 'Sneha P.', status: 'Delayed', health: 38, ms: '2/6', sprints: 2, due: '15 Apr', risk: 'Critical' },
                    { name: 'HealthSync Mobile', pm: 'Priya M.', status: 'On Track', health: 88, ms: '6/8', sprints: 5, due: '20 Jun', risk: 'Low' },
                    { name: 'StyleNest E-commerce', pm: 'Karan J.', status: 'On Track', health: 79, ms: '3/5', sprints: 4, due: '10 May', risk: 'Medium' },
                    { name: 'FinEdge Analytics', pm: 'Divya N.', status: 'At Risk', health: 55, ms: '2/5', sprints: 3, due: '25 May', risk: 'High' },
                  ].map(p => (
                    <tr key={p.name} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-800 whitespace-nowrap">{p.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{p.pm}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.status === 'On Track' ? 'bg-green-50 text-green-700' : p.status === 'At Risk' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>{p.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${p.health >= 75 ? 'bg-green-500' : p.health >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${p.health}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{p.health}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{p.ms}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{p.sprints}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{p.due}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.risk === 'Critical' ? 'bg-red-100 text-red-700' : p.risk === 'High' ? 'bg-orange-100 text-orange-700' : p.risk === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-50 text-green-700'}`}>{p.risk}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Sprint & Agile Tab ── */}
        {activeTab === 'sprint' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Avg Velocity', value: '39 pts', sub: 'Per sprint', color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Sprint Goal Hit Rate', value: '88%', sub: 'Last 7 sprints', color: 'text-green-700', bg: 'bg-green-50' },
                { label: 'Avg Carryover', value: '2.0 pts', sub: 'Per sprint', color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: 'Avg Cycle Time', value: '4.2 days', sub: 'Task to done', color: 'text-violet-700', bg: 'bg-violet-50' },
              ].map(k => (
                <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{k.label}</p>
                  <p className="text-xs text-gray-400">{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Sprint Velocity (Planned vs Completed)</p>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={sprintVelocity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="planned" name="Planned" fill="#e5e7eb" radius={[3, 3, 0, 0]} barSize={14} />
                    <Bar dataKey="completed" name="Completed" fill="#3b82f6" radius={[3, 3, 0, 0]} barSize={14} />
                    <Line type="monotone" dataKey="carryover" name="Carryover" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Sprint Burndown (Current Sprint)</p>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={burndownData}>
                    <defs>
                      <linearGradient id="burnGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="remaining" name="Remaining" stroke="#3b82f6" strokeWidth={2} fill="url(#burnGrad)" dot={{ fill: '#3b82f6', r: 3 }} />
                    <Line type="monotone" dataKey="ideal" name="Ideal Burndown" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sprint Summary Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">Sprint Summary</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Sprint', 'Planned', 'Completed', 'Carryover', 'Velocity', 'Goal Hit'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {sprintVelocity.map(s => (
                    <tr key={s.sprint} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-semibold text-gray-700">{s.sprint}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{s.planned} pts</td>
                      <td className="px-4 py-3 text-sm font-semibold text-blue-700">{s.completed} pts</td>
                      <td className="px-4 py-3">
                        <span className={`text-sm font-semibold ${s.carryover > 0 ? 'text-red-600' : 'text-green-600'}`}>{s.carryover} pts</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(s.completed / 50) * 100}%` }} />
                          </div>
                          <span className="text-xs text-gray-600">{s.completed}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.completed >= s.planned ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                          {s.completed >= s.planned ? '✓ Yes' : '✗ No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Budget & Cost Tab ── */}
        {activeTab === 'budget' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Portfolio Budget', value: '₹43.9L', sub: 'Across 5 projects', color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Total Spent', value: '₹21.0L', sub: '47.8% consumed', color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: 'Budget Variance', value: '-8%', sub: 'Under budget', color: 'text-green-700', bg: 'bg-green-50' },
                { label: 'Forecast Overrun', value: '1 project', sub: 'LogiTrack at risk', color: 'text-red-700', bg: 'bg-red-50' },
              ].map(k => (
                <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{k.label}</p>
                  <p className="text-xs text-gray-400">{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Budget vs Spent by Project (₹ in thousands)</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={budgetByProject} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="project" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}K`} />
                  <Tooltip formatter={(v: number) => [`₹${v}K`, '']} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="budget" name="Budget" fill="#e5e7eb" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="spent" name="Spent" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="remaining" name="Remaining" fill="#22c55e" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Budget Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">Project Budget Breakdown</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Project', 'Total Budget', 'Spent', 'Remaining', '% Used', 'Status'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'TruckNow – Flutter App', budget: 840000, spent: 620000, status: 'On Budget' },
                    { name: 'LogiTrack Admin Panel', budget: 1100000, spent: 780000, status: 'Over Budget' },
                    { name: 'HealthSync Mobile', budget: 1450000, spent: 310000, status: 'Under Budget' },
                    { name: 'StyleNest E-commerce', budget: 480000, spent: 210000, status: 'Under Budget' },
                    { name: 'FinEdge Analytics', budget: 520000, spent: 180000, status: 'On Budget' },
                  ].map(p => {
                    const pct = Math.round((p.spent / p.budget) * 100);
                    return (
                      <tr key={p.name} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">{p.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">₹{(p.budget / 100000).toFixed(1)}L</td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-800">₹{(p.spent / 100000).toFixed(1)}L</td>
                        <td className="px-4 py-3 text-sm text-gray-600">₹{((p.budget - p.spent) / 100000).toFixed(1)}L</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${pct > 85 ? 'bg-red-500' : pct > 60 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs font-semibold text-gray-700">{pct}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${budgetBadge[p.status]}`}>{p.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Resource Tab ── */}
        {activeTab === 'resource' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Avg Billable Utilization', value: '80%', sub: 'Target: 85%', color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Bench Strength', value: '6%', sub: '3 members on bench', color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: 'Overallocated', value: '2', sub: 'Members > 100%', color: 'text-red-700', bg: 'bg-red-50' },
                { label: 'Billable Hours (Apr)', value: '1,420h', sub: 'vs 1,500h planned', color: 'text-green-700', bg: 'bg-green-50' },
              ].map(k => (
                <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{k.label}</p>
                  <p className="text-xs text-gray-400">{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Team Utilization Breakdown (%)</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={resourceUtil} layout="vertical" barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={65} />
                  <Tooltip formatter={(v) => [`${v}%`, '']} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="billable" name="Billable" fill="#22c55e" stackId="a" />
                  <Bar dataKey="nonBillable" name="Non-Billable" fill="#f59e0b" stackId="a" />
                  <Bar dataKey="bench" name="Bench" fill="#e5e7eb" stackId="a" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">Effort Trend (Planned vs Actual vs Billable)</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={effortData} barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="planned" name="Planned" fill="#e5e7eb" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="actual" name="Actual" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="billable" name="Billable" fill="#22c55e" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── Risk & Quality Tab ── */}
        {activeTab === 'risk' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Open Risks', value: '14', sub: '3 critical', color: 'text-red-700', bg: 'bg-red-50' },
                { label: 'Resolved This Month', value: '4', sub: 'Risk closure rate: 29%', color: 'text-green-700', bg: 'bg-green-50' },
                { label: 'Open Bugs', value: '35', sub: '7 critical', color: 'text-orange-700', bg: 'bg-orange-50' },
                { label: 'Defect Escape Rate', value: '3.1%', sub: 'Target < 5%', color: 'text-blue-700', bg: 'bg-blue-50' },
              ].map(k => (
                <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{k.label}</p>
                  <p className="text-xs text-gray-400">{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Risk Trend by Severity</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={riskTrend} barSize={12}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="critical" name="Critical" fill="#ef4444" stackId="a" />
                    <Bar dataKey="high" name="High" fill="#f97316" stackId="a" />
                    <Bar dataKey="medium" name="Medium" fill="#f59e0b" stackId="a" radius={[3, 3, 0, 0]} />
                    <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Bug Trend (Opened vs Closed)</p>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={bugTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="opened" name="Opened" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={14} />
                    <Bar dataKey="closed" name="Closed" fill="#22c55e" radius={[3, 3, 0, 0]} barSize={14} />
                    <Line type="monotone" dataKey="critical" name="Critical" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316', r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Risk Matrix Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">Risk Summary by Project</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Project', 'Open Risks', 'Highest Severity', 'Probability', 'Action Required'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {riskMatrix.map(r => (
                    <tr key={r.project} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-gray-800">{r.project}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-700">{r.risks}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${r.severity === 'Critical' ? 'bg-red-100 text-red-700' : r.severity === 'High' ? 'bg-orange-100 text-orange-700' : r.severity === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>{r.severity}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{r.probability}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${r.severity === 'Critical' || r.severity === 'High' ? 'text-red-600' : 'text-gray-500'}`}>
                          {r.severity === 'Critical' ? 'Immediate escalation' : r.severity === 'High' ? 'Review this week' : 'Monitor'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PM Performance Tab ── */}
        {activeTab === 'pm' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Avg Client Score', value: '4.2/5', sub: '+0.1 vs last quarter', color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'On-Time Delivery', value: '76%', sub: 'Across all PMs', color: 'text-green-700', bg: 'bg-green-50' },
                { label: 'PMs On Target', value: '3/5', sub: '60% hitting goals', color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: 'Avg Utilization', value: '80%', sub: 'Target: 85%', color: 'text-violet-700', bg: 'bg-violet-50' },
              ].map(k => (
                <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{k.label}</p>
                  <p className="text-xs text-gray-400">{k.sub}</p>
                </div>
              ))}
            </div>

            {/* PM Performance Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">PM Performance Scorecard</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Project Manager', 'Projects', 'On Time', 'Delayed', 'Client Score', 'Utilization', 'Budget Status'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {pmPerformance.map(pm => (
                    <tr key={pm.pm} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">
                            {pm.pm.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-sm font-medium text-gray-800">{pm.pm}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{pm.projects}</td>
                      <td className="px-4 py-3"><span className="text-sm font-semibold text-green-700">{pm.onTime}</span></td>
                      <td className="px-4 py-3"><span className={`text-sm font-semibold ${pm.delayed > 0 ? 'text-red-600' : 'text-gray-400'}`}>{pm.delayed}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-amber-700">{pm.clientScore}</span>
                          <span className="text-xs text-gray-400">/5</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${pm.utilization >= 85 ? 'bg-green-500' : pm.utilization >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${pm.utilization}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{pm.utilization}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${budgetBadge[pm.budget]}`}>{pm.budget}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Client Score Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3">PM Client Satisfaction Scores</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pmPerformance} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="pm" tick={{ fontSize: 10 }} tickFormatter={(v) => v.split(' ')[0]} />
                  <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [`${v}/5`, 'Client Score']} />
                  <ReferenceLine y={4} stroke="#22c55e" strokeDasharray="4 4" label={{ value: 'Target 4.0', position: 'right', fontSize: 10, fill: '#22c55e' }} />
                  <Bar dataKey="clientScore" name="Client Score" radius={[4, 4, 0, 0]}>
                    {pmPerformance.map((entry, i) => (
                      <Cell key={i} fill={entry.clientScore >= 4.3 ? '#22c55e' : entry.clientScore >= 4.0 ? '#3b82f6' : '#f59e0b'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
