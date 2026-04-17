'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Clock, CheckCircle2, XCircle, AlertTriangle, Download, Eye, X, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

type TSStatus = 'Pending' | 'Approved' | 'Rejected';

interface Timesheet {
  id: string;
  employee: string;
  avatar: string;
  avatarColor: string;
  role: string;
  week: string;
  totalHours: number;
  billableHours: number;
  projects: string[];
  submittedOn: string;
  status: TSStatus;
  breakdown: { day: string; hours: number; project: string }[];
}

const timesheets: Timesheet[] = [
  {
    id: 'TS-001', employee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', role: 'Sr. Flutter Dev',
    week: 'Apr 7–12, 2026', totalHours: 42, billableHours: 38, projects: ['TruckNow App', 'Internal'],
    submittedOn: '12 Apr', status: 'Pending',
    breakdown: [
      { day: 'Mon', hours: 8, project: 'TruckNow App' }, { day: 'Tue', hours: 8, project: 'TruckNow App' },
      { day: 'Wed', hours: 7, project: 'TruckNow App' }, { day: 'Thu', hours: 8, project: 'TruckNow App' },
      { day: 'Fri', hours: 8, project: 'Internal' }, { day: 'Sat', hours: 3, project: 'TruckNow App' },
    ],
  },
  {
    id: 'TS-002', employee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', role: 'React Developer',
    week: 'Apr 7–12, 2026', totalHours: 38, billableHours: 35, projects: ['LogiTrack Admin'],
    submittedOn: '12 Apr', status: 'Pending',
    breakdown: [
      { day: 'Mon', hours: 8, project: 'LogiTrack Admin' }, { day: 'Tue', hours: 7, project: 'LogiTrack Admin' },
      { day: 'Wed', hours: 8, project: 'LogiTrack Admin' }, { day: 'Thu', hours: 8, project: 'LogiTrack Admin' },
      { day: 'Fri', hours: 7, project: 'LogiTrack Admin' }, { day: 'Sat', hours: 0, project: '-' },
    ],
  },
  {
    id: 'TS-003', employee: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', role: 'UI/UX Designer',
    week: 'Apr 7–12, 2026', totalHours: 40, billableHours: 40, projects: ['HealthSync Mobile'],
    submittedOn: '11 Apr', status: 'Approved',
    breakdown: [
      { day: 'Mon', hours: 8, project: 'HealthSync Mobile' }, { day: 'Tue', hours: 8, project: 'HealthSync Mobile' },
      { day: 'Wed', hours: 8, project: 'HealthSync Mobile' }, { day: 'Thu', hours: 8, project: 'HealthSync Mobile' },
      { day: 'Fri', hours: 8, project: 'HealthSync Mobile' }, { day: 'Sat', hours: 0, project: '-' },
    ],
  },
  {
    id: 'TS-004', employee: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', role: 'Backend Dev',
    week: 'Apr 7–12, 2026', totalHours: 36, billableHours: 32, projects: ['StyleNest Backend', 'Internal'],
    submittedOn: '12 Apr', status: 'Pending',
    breakdown: [
      { day: 'Mon', hours: 0, project: 'Leave' }, { day: 'Tue', hours: 0, project: 'Leave' },
      { day: 'Wed', hours: 8, project: 'StyleNest Backend' }, { day: 'Thu', hours: 8, project: 'StyleNest Backend' },
      { day: 'Fri', hours: 8, project: 'StyleNest Backend' }, { day: 'Sat', hours: 4, project: 'Internal' },
    ],
  },
  {
    id: 'TS-005', employee: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', role: 'QA Engineer',
    week: 'Apr 7–12, 2026', totalHours: 24, billableHours: 20, projects: ['TruckNow QA'],
    submittedOn: '12 Apr', status: 'Approved',
    breakdown: [
      { day: 'Mon', hours: 8, project: 'TruckNow QA' }, { day: 'Tue', hours: 8, project: 'TruckNow QA' },
      { day: 'Wed', hours: 0, project: 'Leave' }, { day: 'Thu', hours: 0, project: 'Leave' },
      { day: 'Fri', hours: 0, project: 'Leave' }, { day: 'Sat', hours: 0, project: '-' },
    ],
  },
  {
    id: 'TS-006', employee: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', role: 'Flutter Developer',
    week: 'Apr 7–12, 2026', totalHours: 40, billableHours: 38, projects: ['HealthSync Mobile'],
    submittedOn: '12 Apr', status: 'Rejected',
    breakdown: [
      { day: 'Mon', hours: 8, project: 'HealthSync Mobile' }, { day: 'Tue', hours: 8, project: 'HealthSync Mobile' },
      { day: 'Wed', hours: 8, project: 'HealthSync Mobile' }, { day: 'Thu', hours: 8, project: 'HealthSync Mobile' },
      { day: 'Fri', hours: 8, project: 'HealthSync Mobile' }, { day: 'Sat', hours: 0, project: '-' },
    ],
  },
];

const utilizationData = [
  { name: 'Arjun', billable: 38, nonBillable: 4 },
  { name: 'Sneha', billable: 35, nonBillable: 3 },
  { name: 'Priya', billable: 40, nonBillable: 0 },
  { name: 'Karan', billable: 32, nonBillable: 4 },
  { name: 'Divya', billable: 20, nonBillable: 4 },
  { name: 'Rohit', billable: 38, nonBillable: 2 },
];

const statusConfig: Record<TSStatus, { color: string; icon: React.ElementType }> = {
  Pending: { color: 'bg-amber-100 text-amber-700', icon: Clock },
  Approved: { color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  Rejected: { color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function TimesheetsPage() {
  const [sheets, setSheets] = useState<Timesheet[]>(timesheets);
  const [filter, setFilter] = useState<'All' | TSStatus>('All');
  const [selected, setSelected] = useState<Timesheet | null>(null);

  const filtered = sheets.filter(s => filter === 'All' || s.status === filter);

  const handleApprove = (id: string) => {
    setSheets(prev => prev.map(s => s.id === id ? { ...s, status: 'Approved' as TSStatus } : s));
    setSelected(null);
  };

  const handleReject = (id: string) => {
    setSheets(prev => prev.map(s => s.id === id ? { ...s, status: 'Rejected' as TSStatus } : s));
    setSelected(null);
  };

  const counts = {
    All: sheets.length,
    Pending: sheets.filter(s => s.status === 'Pending').length,
    Approved: sheets.filter(s => s.status === 'Approved').length,
    Rejected: sheets.filter(s => s.status === 'Rejected').length,
  };

  const totalBillable = sheets.reduce((sum, s) => sum + s.billableHours, 0);
  const totalHours = sheets.reduce((sum, s) => sum + s.totalHours, 0);

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Timesheet Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Week: Apr 7–12, 2026 · {counts.Pending} pending review</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button className="flex items-center gap-2 border border-gray-200 text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Hours Logged', value: `${totalHours}h`, icon: Clock, color: 'bg-blue-50 text-blue-700' },
            { label: 'Billable Hours', value: `${totalBillable}h`, icon: TrendingUp, color: 'bg-green-50 text-green-700' },
            { label: 'Pending Review', value: counts.Pending, icon: AlertTriangle, color: 'bg-amber-50 text-amber-700' },
            { label: 'Utilization Rate', value: `${Math.round((totalBillable / totalHours) * 100)}%`, icon: BarChart, color: 'bg-violet-50 text-violet-700' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${kpi.color} flex items-center justify-center flex-shrink-0`}>
                <kpi.icon size={18} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Utilization Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Team Utilization — This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={utilizationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="billable" name="Billable Hours" fill="#22c55e" stackId="a" />
              <Bar dataKey="nonBillable" name="Non-Billable" fill="#94a3b8" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f} ({counts[f]})
            </button>
          ))}
        </div>

        {/* Timesheets Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Employee', 'Week', 'Total Hours', 'Billable', 'Projects', 'Submitted', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(ts => {
                const StatusIcon = statusConfig[ts.status].icon;
                return (
                  <tr key={ts.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${ts.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>{ts.avatar}</div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{ts.employee}</p>
                          <p className="text-xs text-gray-400">{ts.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{ts.week}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">{ts.totalHours}h</td>
                    <td className="px-4 py-3 text-sm font-semibold text-green-700">{ts.billableHours}h</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {ts.projects.map(p => (
                          <span key={p} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{p}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{ts.submittedOn}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[ts.status].color}`}>
                        <StatusIcon size={10} /> {ts.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setSelected(ts)} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          <Eye size={12} /> View
                        </button>
                        {ts.status === 'Pending' && (
                          <>
                            <button onClick={() => handleApprove(ts.id)} className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                            <button onClick={() => handleReject(ts.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Detail Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center" onClick={() => setSelected(null)}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg space-y-4" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Timesheet — {selected.id}</h3>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-10 h-10 rounded-full ${selected.avatarColor} flex items-center justify-center text-white font-bold`}>{selected.avatar}</div>
                <div>
                  <p className="font-semibold text-gray-900">{selected.employee}</p>
                  <p className="text-xs text-gray-500">{selected.role} · {selected.week}</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-gray-100">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Day', 'Hours', 'Project'].map(h => (
                        <th key={h} className="text-left text-xs font-semibold text-gray-500 px-3 py-2">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {selected.breakdown.map(row => (
                      <tr key={row.day} className="hover:bg-gray-50">
                        <td className="px-3 py-2 text-xs font-medium text-gray-700">{row.day}</td>
                        <td className="px-3 py-2 text-xs font-semibold text-gray-800">{row.hours}h</td>
                        <td className="px-3 py-2 text-xs text-gray-600">{row.project}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-50 font-semibold">
                      <td className="px-3 py-2 text-xs text-gray-700">Total</td>
                      <td className="px-3 py-2 text-xs text-gray-900">{selected.totalHours}h</td>
                      <td className="px-3 py-2 text-xs text-green-700">{selected.billableHours}h billable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {selected.status === 'Pending' && (
                <div className="flex gap-2">
                  <button onClick={() => handleApprove(selected.id)} className="flex-1 bg-green-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                  <button onClick={() => handleReject(selected.id)} className="flex-1 bg-red-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
