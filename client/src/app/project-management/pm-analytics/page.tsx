'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Download, TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, CheckCircle2, BarChart2, Bug } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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
  { sprint: 'S7', planned: 44, completed: 40 },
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

const bugTrend = [
  { month: 'Jan', opened: 24, closed: 20, critical: 3 },
  { month: 'Feb', opened: 18, closed: 22, critical: 2 },
  { month: 'Mar', opened: 32, closed: 28, critical: 5 },
  { month: 'Apr', opened: 22, closed: 18, critical: 4 },
];

const effortByType = [
  { type: 'Feature Dev', hours: 680, pct: 48 },
  { type: 'Bug Fixing', hours: 210, pct: 15 },
  { type: 'Testing/QA', hours: 196, pct: 14 },
  { type: 'Meetings', hours: 140, pct: 10 },
  { type: 'DevOps', hours: 98, pct: 7 },
  { type: 'Documentation', hours: 84, pct: 6 },
];

const tabs = ['Overview', 'Delivery', 'Effort', 'Budget', 'Team', 'Bugs'] as const;
type TabType = typeof tabs[number];

export default function PMAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('Overview');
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
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              PM Reports & Analytics
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Comprehensive project management insights and performance metrics</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="last-month">Last Month</option>
              <option value="last-quarter">Last Quarter</option>
              <option value="ytd">Year to Date</option>
            </select>
            <button onClick={() => toast.success('Generating PDF report...')} className="btn-primary text-sm flex items-center gap-1.5">
              <Download size={14} /> Export Report
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <k.icon size={16} className={k.color} />
                <span className={`text-xs font-medium flex items-center gap-0.5 ${k.up ? 'text-green-600' : 'text-red-500'}`}>
                  {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {k.change}
                </span>
              </div>
              <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Delivery Trend (Monthly)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={deliveryTrend} barSize={18}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="onTrack" fill="#22c55e" radius={[3, 3, 0, 0]} name="On Track" stackId="a" />
                    <Bar dataKey="atRisk" fill="#f59e0b" name="At Risk" stackId="a" />
                    <Bar dataKey="delayed" fill="#ef4444" radius={[3, 3, 0, 0]} name="Delayed" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Project Health Distribution</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={projectHealthPie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                      {projectHealthPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Milestone Completion Rate</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={milestoneCompletionRate}>
                    <defs>
                      <linearGradient id="rateGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} domain={[60, 100]} unit="%" />
                    <Tooltip formatter={(v) => [`${v}%`, 'Completion Rate']} />
                    <Area type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={2} fill="url(#rateGrad2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Task Type Breakdown</h3>
                <div className="flex items-center gap-6">
                  <ResponsiveContainer width="50%" height={160}>
                    <PieChart>
                      <Pie data={taskTypeBreakdown} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                        {taskTypeBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip formatter={(v) => [`${v}%`]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {taskTypeBreakdown.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                        <span className="text-xs text-gray-600">{item.name}: <strong>{item.value}%</strong></span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delivery Tab */}
        {activeTab === 'Delivery' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">PM Performance Summary</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Project Manager</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Projects</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">On Time</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Delayed</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">On-Time Rate</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Client Score</th>
                      <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Utilization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {pmPerformance.map((pm) => {
                      const onTimeRate = Math.round((pm.onTime / pm.projects) * 100);
                      return (
                        <tr key={pm.pm} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                                <span className="text-white text-[10px] font-semibold">{pm.pm.split(' ').map(n => n[0]).join('')}</span>
                              </div>
                              <span className="text-sm font-medium text-gray-800">{pm.pm}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-sm text-gray-700">{pm.projects}</td>
                          <td className="px-4 py-3.5 text-sm text-green-600 font-medium">{pm.onTime}</td>
                          <td className="px-4 py-3.5 text-sm text-red-600 font-medium">{pm.delayed}</td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${onTimeRate >= 75 ? 'bg-green-500' : 'bg-amber-500'}`} style={{ width: `${onTimeRate}%` }} />
                              </div>
                              <span className="text-xs font-semibold text-gray-700">{onTimeRate}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`text-sm font-semibold ${pm.clientScore >= 4.5 ? 'text-green-600' : pm.clientScore >= 4.0 ? 'text-amber-600' : 'text-red-600'}`}>
                              ★ {pm.clientScore}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${pm.utilization >= 90 ? 'bg-red-500' : pm.utilization >= 70 ? 'bg-blue-500' : 'bg-green-500'}`} style={{ width: `${pm.utilization}%` }} />
                              </div>
                              <span className="text-xs font-semibold text-gray-700">{pm.utilization}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Effort Tab */}
        {activeTab === 'Effort' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Planned vs Actual Effort (hrs)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={effortData} barSize={22}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="planned" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Planned" />
                    <Bar dataKey="actual" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Actual" />
                    <Bar dataKey="billable" fill="#22c55e" radius={[3, 3, 0, 0]} name="Billable" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Effort by Activity Type</h3>
                <div className="space-y-3">
                  {effortByType.map((item) => (
                    <div key={item.type}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">{item.type}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{item.hours} hrs</span>
                          <span className="text-xs font-semibold text-gray-700">{item.pct}%</span>
                        </div>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Budget Tab */}
        {activeTab === 'Budget' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Budget vs Spent by Project (₹)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={budgetData} barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="project" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: number) => [`₹${(v / 100000).toFixed(2)}L`]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="budget" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Budget" />
                <Bar dataKey="spent" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Spent" />
                <Bar dataKey="remaining" fill="#22c55e" radius={[3, 3, 0, 0]} name="Remaining" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === 'Team' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Team Utilization Breakdown</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={teamUtilization} barSize={20} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10 }} domain={[0, 100]} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={100} />
                <Tooltip formatter={(v) => [`${v}%`]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="billable" fill="#3b82f6" radius={[0, 0, 0, 0]} name="Billable" stackId="a" />
                <Bar dataKey="nonBillable" fill="#e2e8f0" radius={[0, 3, 3, 0]} name="Non-Billable" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Bugs Tab */}
        {activeTab === 'Bugs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Bug Trend (Monthly)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={bugTrend} barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="opened" fill="#ef4444" radius={[3, 3, 0, 0]} name="Opened" />
                  <Bar dataKey="closed" fill="#22c55e" radius={[3, 3, 0, 0]} name="Closed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Sprint Velocity Trend</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={velocityData} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="planned" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Planned" />
                  <Bar dataKey="completed" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Completed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
