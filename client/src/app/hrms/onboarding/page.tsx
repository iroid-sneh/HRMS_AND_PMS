'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Plus, Search, CheckCircle2, Clock, AlertCircle, User, ChevronRight, Download } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const newJoiners = [
  { id: 'ob-001', name: 'Rohan Trivedi', role: 'Flutter Developer', dept: 'Engineering', joiningDate: '15 Apr 2026', manager: 'Suresh Kumar', progress: 75, status: 'In Progress', tasksCompleted: 9, totalTasks: 12, avatar: 'RT', color: 'from-blue-400 to-blue-600' },
  { id: 'ob-002', name: 'Simran Kaur', role: 'UI/UX Designer', dept: 'Design', joiningDate: '10 Apr 2026', manager: 'Rahul Kapoor', progress: 100, status: 'Completed', tasksCompleted: 10, totalTasks: 10, avatar: 'SK', color: 'from-pink-400 to-pink-600' },
  { id: 'ob-003', name: 'Aditya Jain', role: 'QA Engineer', dept: 'Quality', joiningDate: '20 Apr 2026', manager: 'Suresh Kumar', progress: 20, status: 'In Progress', tasksCompleted: 2, totalTasks: 10, avatar: 'AJ', color: 'from-green-400 to-green-600' },
  { id: 'ob-004', name: 'Pooja Reddy', role: 'HR Executive', dept: 'Human Resources', joiningDate: '22 Apr 2026', manager: 'Meera Joshi', progress: 0, status: 'Not Started', tasksCompleted: 0, totalTasks: 10, avatar: 'PR', color: 'from-violet-400 to-violet-600' },
  { id: 'ob-005', name: 'Nikhil Sharma', role: 'Backend Developer', dept: 'Engineering', joiningDate: '01 Apr 2026', manager: 'Suresh Kumar', progress: 100, status: 'Completed', tasksCompleted: 12, totalTasks: 12, avatar: 'NS', color: 'from-teal-400 to-teal-600' },
];

const checklistTemplates = [
  { category: 'Pre-Joining', tasks: ['Offer letter sent', 'Background verification', 'Document collection', 'System access request'] },
  { category: 'Day 1', tasks: ['Welcome kit', 'ID card & access card', 'Laptop setup', 'Email account creation', 'Team introduction'] },
  { category: 'Week 1', tasks: ['HR policy briefing', 'Tool access (Jira, Slack, GitHub)', 'Project overview', 'Buddy assignment'] },
  { category: 'Month 1', tasks: ['30-day check-in', 'KRA goal setting', 'Probation review scheduled'] },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'Completed':   { bg: 'bg-green-50',  text: 'text-green-700' },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Not Started': { bg: 'bg-gray-100',  text: 'text-gray-600' },
  'Overdue':     { bg: 'bg-red-50',    text: 'text-red-700' },
};

export default function OnboardingPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = newJoiners.filter(j => {
    const matchSearch = j.name.toLowerCase().includes(search.toLowerCase()) || j.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || j.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Onboarding</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Employee Onboarding</h1>
            <p className="text-sm text-gray-500 mt-0.5">5 new joiners this month · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Onboarding report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/onboarding/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Add Joiner</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'New Joiners', value: '5', sub: 'This month', color: 'blue', icon: User },
            { label: 'Completed', value: '2', sub: 'Onboarding done', color: 'green', icon: CheckCircle2 },
            { label: 'In Progress', value: '2', sub: 'Active onboarding', color: 'amber', icon: Clock },
            { label: 'Not Started', value: '1', sub: 'Pending start', color: 'red', icon: AlertCircle },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600' },
              green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600' },
              amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600' },
              red:   { bg: 'bg-red-50',   text: 'text-red-700',   badge: 'bg-red-100 text-red-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-64">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search joiners..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            <option>All</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Not Started</option>
          </select>
        </div>

        {/* Joiners Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50">
            <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>New Joiners</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joining Date</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Manager</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(j => {
                const sc = statusColors[j.status];
                return (
                  <tr key={j.id} className="data-table-row">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${j.color} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-white text-xs font-semibold">{j.avatar}</span>
                        </div>
                        <div>
                          <Link href={`/hrms/onboarding/${j.id}`} className="font-medium text-gray-800 text-sm hover:text-blue-600">{j.name}</Link>
                          <p className="text-[10px] text-gray-400">{j.role} · {j.dept}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-600">{j.joiningDate}</td>
                    <td className="px-3 py-3 text-sm text-gray-600">{j.manager}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 w-24">
                          <div className={`h-1.5 rounded-full ${j.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${j.progress}%` }} />
                        </div>
                        <span className="text-xs text-gray-500">{j.tasksCompleted}/{j.totalTasks}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{j.status}</span></td>
                    <td className="px-3 py-3">
                      <Link href={`/hrms/onboarding/${j.id}`} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
                        View <ChevronRight size={12} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Checklist Templates */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Onboarding Checklist Template</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {checklistTemplates.map((template, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-4">
                <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">{template.category}</h4>
                <div className="space-y-2">
                  {template.tasks.map((task, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-green-500 flex-shrink-0" />
                      <span className="text-xs text-gray-600">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
