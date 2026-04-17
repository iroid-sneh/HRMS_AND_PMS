'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { DollarSign, TrendingUp, TrendingDown, AlertTriangle, Clock, Plus, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const projects = [
  { id: 'PRJ-001', name: 'StyleNest E-commerce', client: 'StyleNest Retail', pm: 'Rahul Kapoor', totalValue: 2400000, received: 1440000, pending: 960000, budgetHours: 2800, spentHours: 1736, costPerHour: 850, status: 'On Track', progress: 62 },
  { id: 'PRJ-002', name: 'HealthSync Mobile App', client: 'HealthSync Inc', pm: 'Rahul Kapoor', totalValue: 1800000, received: 1620000, pending: 180000, budgetHours: 2200, spentHours: 1870, costPerHour: 820, status: 'On Track', progress: 85 },
  { id: 'PRJ-003', name: 'TruckNow Flutter App', client: 'TruckNow Logistics', pm: 'Rahul Kapoor', totalValue: 1500000, received: 750000, pending: 750000, budgetHours: 1800, spentHours: 1080, costPerHour: 830, status: 'At Risk', progress: 60 },
  { id: 'PRJ-004', name: 'FinEdge Analytics', client: 'FinEdge Capital', pm: 'Rahul Kapoor', totalValue: 3200000, received: 2880000, pending: 320000, budgetHours: 3500, spentHours: 3150, costPerHour: 910, status: 'On Track', progress: 90 },
];

const paymentSchedule = [
  { id: 'PAY-001', project: 'StyleNest', milestone: 'Project Kickoff', amount: 480000, dueDate: '01 Jan 2026', status: 'Received', receivedDate: '03 Jan 2026' },
  { id: 'PAY-002', project: 'StyleNest', milestone: 'UI/UX Design Approval', amount: 480000, dueDate: '28 Feb 2026', status: 'Received', receivedDate: '02 Mar 2026' },
  { id: 'PAY-003', project: 'StyleNest', milestone: 'Backend API Completion', amount: 480000, dueDate: '31 Mar 2026', status: 'Received', receivedDate: '05 Apr 2026' },
  { id: 'PAY-004', project: 'StyleNest', milestone: 'Mobile App Delivery', amount: 480000, dueDate: '30 Apr 2026', status: 'Pending', receivedDate: null },
  { id: 'PAY-005', project: 'StyleNest', milestone: 'Final Delivery & Go-Live', amount: 480000, dueDate: '15 Jul 2026', status: 'Pending', receivedDate: null },
  { id: 'PAY-006', project: 'HealthSync', milestone: 'Project Kickoff', amount: 360000, dueDate: '15 Jan 2026', status: 'Received', receivedDate: '18 Jan 2026' },
  { id: 'PAY-007', project: 'HealthSync', milestone: 'Beta Release', amount: 720000, dueDate: '15 Mar 2026', status: 'Received', receivedDate: '20 Mar 2026' },
  { id: 'PAY-008', project: 'HealthSync', milestone: 'App Store Launch', amount: 540000, dueDate: '30 Apr 2026', status: 'Overdue', receivedDate: null },
  { id: 'PAY-009', project: 'TruckNow', milestone: 'Phase 1 Delivery', amount: 750000, dueDate: '31 Mar 2026', status: 'Received', receivedDate: '08 Apr 2026' },
  { id: 'PAY-010', project: 'TruckNow', milestone: 'Phase 2 Delivery', amount: 750000, dueDate: '30 Jun 2026', status: 'Pending', receivedDate: null },
];

const monthlyRevenue = [
  { month: 'Jan', received: 840000, projected: 900000 },
  { month: 'Feb', received: 480000, projected: 600000 },
  { month: 'Mar', received: 1230000, projected: 1200000 },
  { month: 'Apr', received: 485000, projected: 1440000 },
  { month: 'May', received: 0, projected: 960000 },
  { month: 'Jun', received: 0, projected: 750000 },
];

const effortCostData = projects.map(p => ({
  name: p.name.split(' ').slice(0, 2).join(' '),
  budgeted: Math.round(p.budgetHours * p.costPerHour / 1000),
  actual: Math.round(p.spentHours * p.costPerHour / 1000),
  remaining: Math.round((p.budgetHours - p.spentHours) * p.costPerHour / 1000),
}));

const revenueDistribution = projects.map(p => ({
  name: p.name.split(' ').slice(0, 2).join(' '),
  value: p.totalValue / 1000,
}));

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const paymentStatusColors: Record<string, { bg: string; text: string }> = {
  Received: { bg: 'bg-green-50',  text: 'text-green-700' },
  Pending:  { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Overdue:  { bg: 'bg-red-50',    text: 'text-red-700' },
};

const projectStatusColors: Record<string, { bg: string; text: string }> = {
  'On Track': { bg: 'bg-blue-50',  text: 'text-blue-700' },
  'At Risk':  { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Delayed':  { bg: 'bg-red-50',   text: 'text-red-700' },
};

export default function BudgetCostPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'effort'>('overview');
  const [filterProject, setFilterProject] = useState('All');

  const totalValue = projects.reduce((s, p) => s + p.totalValue, 0);
  const totalReceived = projects.reduce((s, p) => s + p.received, 0);
  const totalPending = projects.reduce((s, p) => s + p.pending, 0);
  const overdueAmount = paymentSchedule.filter(p => p.status === 'Overdue').reduce((s, p) => s + p.amount, 0);

  const filteredPayments = paymentSchedule.filter(p => filterProject === 'All' || p.project === filterProject);
  const paymentProjects = ['All', ...Array.from(new Set(paymentSchedule.map(p => p.project)))];

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Budget & Cost Tracking
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Project financials, payment schedules & effort costs · FY 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exporting financial report')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New payment entry form opened')}>
              <Plus size={14} /> Record Payment
            </button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Portfolio Value', value: `₹${(totalValue / 100000).toFixed(1)}L`, sub: `${projects.length} active projects`, icon: DollarSign, color: 'blue' },
            { label: 'Revenue Received', value: `₹${(totalReceived / 100000).toFixed(1)}L`, sub: `${Math.round((totalReceived / totalValue) * 100)}% collected`, icon: TrendingUp, color: 'green' },
            { label: 'Pending Collection', value: `₹${(totalPending / 100000).toFixed(1)}L`, sub: 'across all projects', icon: Clock, color: 'amber' },
            { label: 'Overdue Amount', value: `₹${(overdueAmount / 100000).toFixed(1)}L`, sub: `${paymentSchedule.filter(p => p.status === 'Overdue').length} overdue invoices`, icon: AlertTriangle, color: 'red' },
          ].map((kpi, i) => {
            const KpiIcon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:  { badge: 'bg-blue-100',  text: 'text-blue-600' },
              green: { badge: 'bg-green-100', text: 'text-green-600' },
              amber: { badge: 'bg-amber-100', text: 'text-amber-600' },
              red:   { badge: 'bg-red-100',   text: 'text-red-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <KpiIcon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['overview', 'payments', 'effort'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'overview' ? '📊 Overview' : tab === 'payments' ? '💳 Payments' : '⏱ Effort Cost'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Monthly Revenue Chart */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Monthly Revenue (₹K)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={monthlyRevenue} barSize={16} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`₹${(v / 1000).toFixed(0)}K`]} />
                    <Bar dataKey="received" name="Received" fill="#10b981" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="projected" name="Projected" fill="#e0f2fe" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Revenue Distribution */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Portfolio Value Distribution</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={revenueDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                      {revenueDistribution.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`₹${v}K`]} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Project Financial Summary */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Project Financial Summary</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-50">
                    {['Project', 'Client', 'Total Value', 'Received', 'Pending', 'Collection %', 'Status'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {projects.map(p => {
                    const sc = projectStatusColors[p.status] || projectStatusColors['On Track'];
                    const collectionPct = Math.round((p.received / p.totalValue) * 100);
                    return (
                      <tr key={p.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Opening ${p.name} financials`)}>
                        <td className="px-5 py-3 font-medium text-gray-800">{p.name}</td>
                        <td className="px-5 py-3 text-gray-500 text-xs">{p.client}</td>
                        <td className="px-5 py-3 font-semibold text-gray-900 tabular-nums">₹{(p.totalValue / 100000).toFixed(1)}L</td>
                        <td className="px-5 py-3 text-green-600 font-medium tabular-nums">₹{(p.received / 100000).toFixed(1)}L</td>
                        <td className="px-5 py-3 text-amber-600 font-medium tabular-nums">₹{(p.pending / 100000).toFixed(1)}L</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full bg-green-500 rounded-full" style={{ width: `${collectionPct}%` }} />
                            </div>
                            <span className="text-xs text-gray-500 tabular-nums">{collectionPct}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{p.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <select
                value={filterProject}
                onChange={e => setFilterProject(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white text-gray-700"
              >
                {paymentProjects.map(p => <option key={p} value={p}>{p === 'All' ? 'All Projects' : p}</option>)}
              </select>
              <div className="flex items-center gap-3 ml-auto text-xs text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500 inline-block" />Received</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />Pending</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" />Overdue</span>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    {['Invoice', 'Project', 'Milestone', 'Amount', 'Due Date', 'Received Date', 'Status', 'Action'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredPayments.map(pay => {
                    const sc = paymentStatusColors[pay.status] || paymentStatusColors['Pending'];
                    return (
                      <tr key={pay.id} className="data-table-row">
                        <td className="px-5 py-3 text-xs font-mono text-gray-400">{pay.id}</td>
                        <td className="px-5 py-3 text-sm text-gray-700 font-medium">{pay.project}</td>
                        <td className="px-5 py-3 text-sm text-gray-600">{pay.milestone}</td>
                        <td className="px-5 py-3 font-semibold text-gray-900 tabular-nums">₹{(pay.amount / 1000).toFixed(0)}K</td>
                        <td className="px-5 py-3 text-xs text-gray-600">{pay.dueDate}</td>
                        <td className="px-5 py-3 text-xs text-gray-500">{pay.receivedDate || '—'}</td>
                        <td className="px-5 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{pay.status}</span>
                        </td>
                        <td className="px-5 py-3">
                          {pay.status !== 'Received' && (
                            <button
                              className={`text-xs font-medium ${pay.status === 'Overdue' ? 'text-red-600 hover:text-red-700' : 'text-blue-600 hover:text-blue-700'}`}
                              onClick={() => toast.success(`Payment ${pay.id} marked as received`)}
                            >
                              {pay.status === 'Overdue' ? 'Send Reminder' : 'Mark Received'}
                            </button>
                          )}
                          {pay.status === 'Received' && (
                            <button className="text-xs text-gray-400 hover:text-gray-600" onClick={() => toast.success('Downloading invoice')}>
                              Download
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Effort Cost Tab */}
        {activeTab === 'effort' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Effort Cost by Project (₹K)</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={effortCostData} barSize={20} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} tickFormatter={v => `${v}K`} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`₹${v}K`]} />
                  <Bar dataKey="budgeted" name="Budgeted" fill="#e0e7ff" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="actual" name="Actual Spent" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Effort Cost Analysis</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-50">
                    {['Project', 'Budget Hours', 'Spent Hours', 'Remaining', 'Cost/Hr', 'Budgeted Cost', 'Actual Cost', 'Variance'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {projects.map(p => {
                    const budgetedCost = p.budgetHours * p.costPerHour;
                    const actualCost = p.spentHours * p.costPerHour;
                    const variance = budgetedCost - actualCost;
                    const isOverBudget = variance < 0;
                    return (
                      <tr key={p.id} className="data-table-row">
                        <td className="px-5 py-3 font-medium text-gray-800">{p.name.split(' ').slice(0, 2).join(' ')}</td>
                        <td className="px-5 py-3 text-gray-600 tabular-nums">{p.budgetHours.toLocaleString()}h</td>
                        <td className="px-5 py-3 text-blue-600 font-medium tabular-nums">{p.spentHours.toLocaleString()}h</td>
                        <td className="px-5 py-3 text-violet-600 tabular-nums">{(p.budgetHours - p.spentHours).toLocaleString()}h</td>
                        <td className="px-5 py-3 text-gray-600 tabular-nums">₹{p.costPerHour}</td>
                        <td className="px-5 py-3 font-medium text-gray-900 tabular-nums">₹{(budgetedCost / 100000).toFixed(1)}L</td>
                        <td className="px-5 py-3 font-medium text-gray-900 tabular-nums">₹{(actualCost / 100000).toFixed(1)}L</td>
                        <td className="px-5 py-3">
                          <span className={`flex items-center gap-1 text-sm font-semibold tabular-nums ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
                            {isOverBudget ? <TrendingDown size={13} /> : <TrendingUp size={13} />}
                            ₹{(Math.abs(variance) / 100000).toFixed(1)}L
                          </span>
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
