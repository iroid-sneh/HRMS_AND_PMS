'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Target, TrendingUp, CheckCircle2, Clock, AlertCircle, Download } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { toast } from 'sonner';

const goals = [
  { id: 'g001', title: 'Deliver TruckNow v3.2 on time', assignee: 'Suresh Kumar', dept: 'Backend', category: 'Delivery', weight: 30, target: '30 Apr 2026', progress: 75, status: 'On Track', kra: 'Project Delivery' },
  { id: 'g002', title: 'Complete AWS Certification', assignee: 'Suresh Kumar', dept: 'Backend', category: 'Learning', weight: 20, target: '30 Jun 2026', progress: 45, status: 'On Track', kra: 'Skill Development' },
  { id: 'g003', title: 'Reduce bug reopen rate to <5%', assignee: 'Ravi Patel', dept: 'QA', category: 'Quality', weight: 25, target: '30 Apr 2026', progress: 60, status: 'At Risk', kra: 'Quality Assurance' },
  { id: 'g004', title: 'Onboard 3 new clients in Q2', assignee: 'Rahul Kapoor', dept: 'Management', category: 'Business', weight: 35, target: '30 Jun 2026', progress: 33, status: 'On Track', kra: 'Business Growth' },
  { id: 'g005', title: 'Complete Flutter migration for StyleNest', assignee: 'Priya Desai', dept: 'Flutter', category: 'Delivery', weight: 40, target: '15 Apr 2026', progress: 90, status: 'On Track', kra: 'Project Delivery' },
  { id: 'g006', title: 'Implement design system v2.0', assignee: 'Neha Gupta', dept: 'Design', category: 'Quality', weight: 30, target: '30 May 2026', progress: 20, status: 'Delayed', kra: 'Design Excellence' },
  { id: 'g007', title: 'Achieve 4.5+ client feedback score', assignee: 'Anita Rao', dept: 'PM', category: 'Client', weight: 25, target: '30 Jun 2026', progress: 80, status: 'On Track', kra: 'Client Satisfaction' },
];

const kraCategories = [
  { subject: 'Delivery', A: 85, fullMark: 100 },
  { subject: 'Quality', A: 72, fullMark: 100 },
  { subject: 'Learning', A: 68, fullMark: 100 },
  { subject: 'Client', A: 90, fullMark: 100 },
  { subject: 'Teamwork', A: 78, fullMark: 100 },
  { subject: 'Innovation', A: 65, fullMark: 100 },
];

const deptProgress = [
  { dept: 'Backend', avg: 60 },
  { dept: 'Flutter', dept2: 'Flutter', avg: 83 },
  { dept: 'QA', avg: 60 },
  { dept: 'Design', avg: 25 },
  { dept: 'PM', avg: 80 },
  { dept: 'Management', avg: 33 },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'On Track': { bg: 'bg-green-50', text: 'text-green-700' },
  'At Risk': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Delayed': { bg: 'bg-red-50', text: 'text-red-700' },
  'Completed': { bg: 'bg-blue-50', text: 'text-blue-700' },
};

const categoryColors: Record<string, string> = {
  Delivery: 'bg-blue-100 text-blue-700',
  Learning: 'bg-violet-100 text-violet-700',
  Quality: 'bg-green-100 text-green-700',
  Business: 'bg-amber-100 text-amber-700',
  Client: 'bg-teal-100 text-teal-700',
};

export default function GoalsKRAPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', assignee: '', category: 'Delivery', weight: '', target: '', kra: '' });

  const handleCreate = () => {
    if (!form.title || !form.assignee) { toast.error('Please fill required fields'); return; }
    toast.success('Goal created and assigned successfully');
    setShowForm(false);
    setForm({ title: '', assignee: '', category: 'Delivery', weight: '', target: '', kra: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/performance" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Performance / Goals & KRA</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Goals & KRA Setup</h1>
              <p className="text-sm text-gray-500 mt-0.5">7 active goals · Q2 2026 cycle</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Goals exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> Add Goal</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Goals', value: '7', sub: 'Q2 2026', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'On Track', value: '5', sub: '71% of goals', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'At Risk / Delayed', value: '2', sub: 'Needs attention', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Avg Progress', value: '57.6%', sub: 'Across all goals', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">KRA Category Performance</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={kraCategories}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Goal Progress by Department</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={deptProgress} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} width={70} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="avg" name="Avg Progress" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Add Goal Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Create New Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Goal Title *</label>
                <input className="input-field text-sm" placeholder="e.g. Deliver project X on time" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Assignee *</label>
                <input className="input-field text-sm" placeholder="Employee name" value={form.assignee} onChange={e => setForm({ ...form, assignee: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
                <select className="input-field text-sm" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {['Delivery', 'Quality', 'Learning', 'Business', 'Client', 'Teamwork'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Weight (%)</label>
                <input className="input-field text-sm" placeholder="e.g. 25" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Target Date</label>
                <input type="date" className="input-field text-sm" value={form.target} onChange={e => setForm({ ...form, target: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleCreate}>Create Goal</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Goals Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-800">All Goals</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{['Goal', 'Assignee', 'Category', 'Weight', 'Target', 'Progress', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {goals.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900 text-sm">{row.title}</p>
                      <p className="text-xs text-gray-400">{row.kra}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{row.assignee}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[row.category] || 'bg-gray-100 text-gray-600'}`}>{row.category}</span></td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{row.weight}%</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{row.target}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 min-w-[60px]">
                          <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${row.progress}%` }} />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{row.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>
                        {row.status === 'On Track' ? <CheckCircle2 size={11} /> : row.status === 'Delayed' ? <AlertCircle size={11} /> : <Clock size={11} />}
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success('Goal updated')}>Update</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
