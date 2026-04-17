'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Download, TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, CheckCircle2, BarChart2 } from 'lucide-react';
import { toast } from 'sonner';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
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

const effortData = [
  { month: 'Jan', planned: 1200, actual: 1180, billable: 980 },
  { month: 'Feb', planned: 1400, actual: 1350, billable: 1100 },
  { month: 'Mar', planned: 1600, actual: 1720, billable: 1400 },
  { month: 'Apr', planned: 1500, actual: 1420, billable: 1200 },
];

const budgetData = [
  { project: 'TruckNow', budget: 840000, spent: 620000, remaining: 220000 },
  { project: 'HealthSync', budget: 1100000, spent: 780000, remaining: 320000 },
  { project: 'StyleNest', budget: 1450000, spent: 310000, remaining: 1140000 },
  { project: 'FinEdge', budget: 480000, spent: 210000, remaining: 270000 },
  { project: 'LogiTrack', budget: 520000, spent: 180000, remaining: 340000 },
];

const velocityData = [
  { sprint: 'S1', planned: 34, completed: 32 },
  { sprint: 'S2', planned: 38, completed: 35 },
  { sprint: 'S3', planned: 40, completed: 42 },
  { sprint: 'S4', planned: 42, completed: 38 },
  { sprint: 'S5', planned: 45, completed: 44 },
  { sprint: 'S6', planned: 40, completed: 41 },
];

const teamUtilization = [
  { name: 'Arjun Sharma', billable: 72, nonBillable: 18, leave: 10 },
  { name: 'Sneha Patil', billable: 88, nonBillable: 8, leave: 4 },
  { name: 'Priya Mehta', billable: 82, nonBillable: 12, leave: 6 },
  { name: 'Karan Joshi', billable: 95, nonBillable: 5, leave: 0 },
  { name: 'Divya Nair', billable: 65, nonBillable: 25, leave: 10 },
  { name: 'Rohan Verma', billable: 78, nonBillable: 15, leave: 7 },
];

const projectHealthPie = [
  { name: 'On Track', value: 5, color: '#22c55e' },
  { name: 'At Risk', value: 3, color: '#f59e0b' },
  { name: 'Delayed', value: 2, color: '#ef4444' },
  { name: 'On Hold', value: 1, color: '#94a3b8' },
  { name: 'Completed', value: 1, color: '#3b82f6' },
];

const taskTypeBreakdown = [
  { name: 'Feature', value: 68, color: '#3b82f6' },
  { name: 'Bug', value: 18, color: '#ef4444' },
  { name: 'Testing', value: 8, color: '#8b5cf6' },
  { name: 'DevOps', value: 6, color: '#06b6d4' },
];

const pmPerformance = [
  { pm: 'Arjun Sharma', projects: 3, onTime: 2, delayed: 1, clientScore: 4.2, utilization: 72 },
  { pm: 'Sneha Patil', projects: 2, onTime: 2, delayed: 0, clientScore: 4.6, utilization: 88 },
  { pm: 'Priya Mehta', projects: 2, onTime: 1, delayed: 1, clientScore: 3.9, utilization: 82 },
  { pm: 'Karan Joshi', projects: 2, onTime: 1, delayed: 1, clientScore: 4.1, utilization: 95 },
  { pm: 'Divya Nair', projects: 2, onTime: 2, delayed: 0, clientScore: 4.4, utilization: 65 },
];

const milestoneCompletionRate = [
  { month: 'Oct', rate: 78 }, { month: 'Nov', rate: 82 }, { month: 'Dec', rate: 75 },
  { month: 'Jan', rate: 88 }, { month: 'Feb', rate: 85 }, { month: 'Mar', rate: 79 }, { month: 'Apr', rate: 83 },
];

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function PMReportsPage() {
  const [activeReport, setActiveReport] = useState<'overview' | 'delivery' | 'effort' | 'budget' | 'team'>('overview');
  const [dateRange, setDateRange] = useState('last-quarter');

  const kpis = [
    { label: 'Active Projects', value: '12', change: '+2', up: true, icon: BarChart2, color: 'text-blue-700', bg: 'bg-blue-50' },
    { label: 'On-Time Delivery', value: '76%', change: '+4%', up: true, icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Avg Utilization', value: '80%', change: '-2%', up: false, icon: Users, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'Budget Variance', value: '-8%', change: '+3%', up: true, icon: DollarSign, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Open Risks', value: '8', change: '-3', up: true, icon: AlertTriangle, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Avg Client Score', value: '4.2/5', change: '+0.1', up: true, icon: TrendingUp, color: 'text-cyan-700', bg: 'bg-cyan-50' },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Reports & Analytics</h1>
            <p className="text-sm text-gray-500 mt-0.5">Project delivery, effort, budget, and team performance insights</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="this-month">This Month</option>
              <option value="last-quarter">Last Quarter</option>
              <option value="this-year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
            <button onClick={() => toast.success('Report exported')} className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* Report Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5 overflow-x-auto">
          {([
            { key: 'overview', label: 'Overview' },
            { key: 'delivery', label: 'Delivery' },
            { key: 'effort', label: 'Effort & Time' },
            { key: 'budget', label: 'Budget' },
            { key: 'team', label: 'Team' },
          ] as const).map(tab => (
            <button key={tab.key} onClick={() => setActiveReport(tab.key)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeReport === tab.key ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
          {kpis.map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className={`${k.bg} rounded-xl p-3`}>
                <div className="flex items-center justify-between mb-1">
                  <Icon size={16} className={k.color} />
                  <span className={`text-xs font-medium ${k.up ? 'text-green-600' : 'text-red-600'}`}>
                    {k.up ? <TrendingUp size={10} className="inline" /> : <TrendingDown size={10} className="inline" />} {k.change}
                  </span>
                </div>
                <p className={`text-xl font-bold ${k.color}`}>{k.value}</p>
                <p className="text-xs text-gray-500">{k.label}</p>
              </div>
            );
          })}
        </div>

        {/* Overview Tab */}
        {activeReport === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Project Health */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Project Health Distribution</p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={projectHealthPie} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                      {projectHealthPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => [v, 'Projects']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-1 mt-2">
                  {projectHealthPie.map(p => (
                    <div key={p.name} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                      <span className="text-xs text-gray-600">{p.name}: {p.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Trend */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 lg:col-span-2">
                <p className="text-sm font-semibold text-gray-700 mb-3">Delivery Health Trend</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={deliveryTrend} barSize={16}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="onTrack" name="On Track" fill="#22c55e" radius={[3, 3, 0, 0]} stackId="a" />
                    <Bar dataKey="atRisk" name="At Risk" fill="#f59e0b" radius={[0, 0, 0, 0]} stackId="a" />
                    <Bar dataKey="delayed" name="Delayed" fill="#ef4444" radius={[3, 3, 0, 0]} stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Milestone Completion Rate */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Milestone On-Time Completion Rate (%)</p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={milestoneCompletionRate}>
                  <defs>
                    <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => [`${v}%`, 'On-Time Rate']} />
                  <Area type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={2} fill="url(#rateGrad)" dot={{ fill: '#3b82f6', r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* PM Performance Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">PM Performance Summary</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Project Manager', 'Projects', 'On Time', 'Delayed', 'Client Score', 'Utilization'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {pmPerformance.map(pm => (
                    <tr key={pm.pm} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">{pm.pm.split(' ').map(n => n[0]).join('')}</div>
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
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${pm.utilization >= 85 ? 'bg-green-500' : pm.utilization >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${pm.utilization}%` }} />
                          </div>
                          <span className="text-xs font-medium text-gray-600 w-8">{pm.utilization}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Delivery Tab */}
        {activeReport === 'delivery' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Sprint Velocity (Story Points)</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={velocityData} barSize={20}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="planned" name="Planned" fill="#e2e8f0" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="completed" name="Completed" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Task Type Breakdown</p>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={taskTypeBreakdown} cx="50%" cy="50%" outerRadius={80} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                      {taskTypeBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Delivery Health Trend */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Monthly Delivery Health</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deliveryTrend} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="onTrack" name="On Track" fill="#22c55e" radius={[3, 3, 0, 0]} stackId="a" />
                  <Bar dataKey="atRisk" name="At Risk" fill="#f59e0b" stackId="a" />
                  <Bar dataKey="delayed" name="Delayed" fill="#ef4444" radius={[3, 3, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Effort Tab */}
        {activeReport === 'effort' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Monthly Effort (Hours)</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={effortData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="planned" name="Planned" fill="#e2e8f0" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="actual" name="Actual" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="billable" name="Billable" fill="#22c55e" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Team Utilization */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Team Utilization Breakdown (%)</p>
              <div className="space-y-3">
                {teamUtilization.map(member => (
                  <div key={member.name} className="flex items-center gap-3">
                    <div className="w-24 text-xs text-gray-600 font-medium truncate">{member.name.split(' ')[0]}</div>
                    <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden flex">
                      <div className="h-full bg-blue-500 flex items-center justify-center" style={{ width: `${member.billable}%` }}>
                        {member.billable > 15 && <span className="text-xs text-white font-medium">{member.billable}%</span>}
                      </div>
                      <div className="h-full bg-amber-400" style={{ width: `${member.nonBillable}%` }} />
                      <div className="h-full bg-gray-300" style={{ width: `${member.leave}%` }} />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">{member.billable + member.nonBillable + member.leave}%</span>
                  </div>
                ))}
                <div className="flex gap-4 mt-2">
                  {[{ color: 'bg-blue-500', label: 'Billable' }, { color: 'bg-amber-400', label: 'Non-Billable' }, { color: 'bg-gray-300', label: 'Leave' }].map(l => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <div className={`w-3 h-3 rounded-sm ${l.color}`} />
                      <span className="text-xs text-gray-500">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Budget Tab */}
        {activeReport === 'budget' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Budget vs Spent by Project (₹)</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={budgetData} barSize={20} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
                  <YAxis dataKey="project" type="category" tick={{ fontSize: 11 }} width={80} />
                  <Tooltip formatter={(v: number) => [`₹${(v / 100000).toFixed(2)}L`]} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="budget" name="Budget" fill="#e2e8f0" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="spent" name="Spent" fill="#3b82f6" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {budgetData.map(p => {
                const pct = Math.round((p.spent / p.budget) * 100);
                return (
                  <div key={p.project} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <p className="text-sm font-semibold text-gray-800 mb-3">{p.project}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Budget</span>
                        <span className="font-medium text-gray-700">₹{(p.budget / 100000).toFixed(1)}L</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Spent</span>
                        <span className="font-medium text-blue-700">₹{(p.spent / 100000).toFixed(1)}L</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Remaining</span>
                        <span className="font-medium text-green-700">₹{(p.remaining / 100000).toFixed(1)}L</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
                        <div className={`h-full rounded-full ${pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-xs text-gray-400 text-right">{pct}% used</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeReport === 'team' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-700">Team Workload & Performance</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Team Member', 'Billable %', 'Non-Billable %', 'Leave %', 'Total Utilization'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {teamUtilization.map(m => {
                    const total = m.billable + m.nonBillable + m.leave;
                    return (
                      <tr key={m.name} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">{m.name.split(' ').map(n => n[0]).join('')}</div>
                            <span className="text-sm font-medium text-gray-800">{m.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className="text-sm font-semibold text-blue-700">{m.billable}%</span></td>
                        <td className="px-4 py-3"><span className="text-sm font-semibold text-amber-700">{m.nonBillable}%</span></td>
                        <td className="px-4 py-3"><span className="text-sm text-gray-500">{m.leave}%</span></td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${total >= 90 ? 'bg-red-500' : total >= 75 ? 'bg-green-500' : 'bg-amber-500'}`} style={{ width: `${total}%` }} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">{total}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
