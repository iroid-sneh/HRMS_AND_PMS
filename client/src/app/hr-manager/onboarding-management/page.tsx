'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { UserCheck, Plus, Search, CheckCircle2, Clock, Download, Calendar, Users, Laptop, Mail } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const onboardees = [
  { id: 'ob-001', name: 'Vikram Singh', role: 'iOS Developer', dept: 'Engineering', joinDate: '15 Apr 2026', manager: 'Suresh Kumar', progress: 35, status: 'In Progress', daysLeft: 3, email: 'vikram@iroid.in', phone: '+91 98765 43210' },
  { id: 'ob-002', name: 'Meera Joshi', role: 'UI/UX Designer', dept: 'Design', joinDate: '10 Apr 2026', manager: 'Anita Rao', progress: 72, status: 'In Progress', daysLeft: 0, email: 'meera@iroid.in', phone: '+91 98765 43211' },
  { id: 'ob-003', name: 'Rohit Sharma', role: 'React Developer', dept: 'Engineering', joinDate: '08 Apr 2026', manager: 'Priya Desai', progress: 90, status: 'Almost Done', daysLeft: 0, email: 'rohit@iroid.in', phone: '+91 98765 43212' },
  { id: 'ob-004', name: 'Divya Nair', role: 'Business Analyst', dept: 'Delivery', joinDate: '20 Apr 2026', manager: 'Anita Rao', progress: 0, status: 'Upcoming', daysLeft: 8, email: 'divya@iroid.in', phone: '+91 98765 43213' },
  { id: 'ob-005', name: 'Karan Mehta', role: 'QA Engineer', dept: 'Quality', joinDate: '01 Apr 2026', manager: 'Suresh Kumar', progress: 100, status: 'Completed', daysLeft: 0, email: 'karan@iroid.in', phone: '+91 98765 43214' },
];

const checklistTemplate = [
  { category: 'HR', tasks: ['Offer letter signed', 'ID proof submitted', 'Bank details collected', 'PF/ESIC enrollment', 'Employee ID issued'] },
  { category: 'IT', tasks: ['Laptop provisioned', 'Email account created', 'Software licenses assigned', 'VPN access granted', 'Security training completed'] },
  { category: 'Admin', tasks: ['Access card issued', 'Desk assigned', 'Parking pass issued', 'Canteen registration'] },
  { category: 'Manager', tasks: ['Team introduction done', 'Project briefing', '30-day goals set', 'Buddy assigned'] },
];

const progressData = [
  { name: 'Vikram', progress: 35 }, { name: 'Meera', progress: 72 },
  { name: 'Rohit', progress: 90 }, { name: 'Divya', progress: 0 }, { name: 'Karan', progress: 100 },
];

const statusColor: Record<string, string> = {
  'In Progress': 'bg-blue-50 text-blue-700',
  'Almost Done': 'bg-amber-50 text-amber-700',
  'Upcoming': 'bg-gray-100 text-gray-600',
  'Completed': 'bg-green-50 text-green-700',
};

export default function OnboardingManagementPage() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>('ob-001');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set(['Offer letter signed', 'ID proof submitted', 'Email account created']));

  const filtered = onboardees.filter(o => o.name.toLowerCase().includes(search.toLowerCase()) || o.role.toLowerCase().includes(search.toLowerCase()));
  const selected = onboardees.find(o => o.id === selectedId);

  const toggleTask = (task: string) => {
    const next = new Set(completedTasks);
    if (next.has(task)) { next.delete(task); } else { next.add(task); toast.success(`Task "${task}" marked complete`); }
    setCompletedTasks(next);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Onboarding Management</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Onboarding Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">5 employees · 3 active onboardings · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/onboarding/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Start Onboarding</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Onboardings', value: '3', sub: 'In progress', icon: UserCheck, color: 'bg-blue-50 text-blue-700' },
            { label: 'Upcoming Joiners', value: '1', sub: 'Next 7 days', icon: Calendar, color: 'bg-violet-50 text-violet-700' },
            { label: 'Completed This Month', value: '1', sub: 'Karan Mehta', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
            { label: 'Avg Completion Time', value: '12 days', sub: '-2 days vs last month', icon: Clock, color: 'bg-amber-50 text-amber-700' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center flex-shrink-0`}><Icon size={18} /></div>
                <div>
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left: Onboardee List */}
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex-1">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div className="space-y-2">
              {filtered.map(o => (
                <button key={o.id} onClick={() => setSelectedId(o.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${selectedId === o.id ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {o.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{o.name}</p>
                      <p className="text-xs text-gray-500 truncate">{o.role}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${statusColor[o.status]}`}>{o.status}</span>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>Progress</span><span className="font-semibold text-gray-700">{o.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-blue-500 transition-all" style={{ width: `${o.progress}%` }} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Checklist Detail */}
          <div className="md:col-span-2 space-y-4">
            {selected ? (
              <>
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-semibold">
                        {selected.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{selected.name}</p>
                        <p className="text-xs text-gray-500">{selected.role} · {selected.dept}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[selected.status]}`}>{selected.status}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div className="flex items-center gap-1.5 text-gray-600"><Calendar size={12} className="text-gray-400" /> Join: {selected.joinDate}</div>
                    <div className="flex items-center gap-1.5 text-gray-600"><Users size={12} className="text-gray-400" /> Manager: {selected.manager}</div>
                    <div className="flex items-center gap-1.5 text-gray-600"><Mail size={12} className="text-gray-400" /> {selected.email}</div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700">Overall Progress</span>
                      <span className="font-bold text-gray-900">{selected.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all" style={{ width: `${selected.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4">Onboarding Checklist</h3>
                  <div className="space-y-4">
                    {checklistTemplate.map(section => {
                      const done = section.tasks.filter(t => completedTasks.has(t)).length;
                      return (
                        <div key={section.category}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{section.category}</span>
                            <span className="text-xs text-gray-400">{done}/{section.tasks.length}</span>
                          </div>
                          <div className="space-y-1.5">
                            {section.tasks.map(task => (
                              <button key={task} onClick={() => toggleTask(task)}
                                className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left">
                                <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border transition-all ${completedTasks.has(task) ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                                  {completedTasks.has(task) && <CheckCircle2 size={10} className="text-white" />}
                                </div>
                                <span className={`text-sm ${completedTasks.has(task) ? 'line-through text-gray-400' : 'text-gray-700'}`}>{task}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="btn-primary text-sm flex-1" onClick={() => toast.success('Checklist saved')}>Save Progress</button>
                    <button className="btn-secondary text-sm" onClick={() => toast.success('Reminder sent to manager')}>Send Reminder</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="card flex items-center justify-center h-64 text-gray-400">
                <p className="text-sm">Select an employee to view onboarding details</p>
              </div>
            )}
          </div>
        </div>

        {/* Progress Chart */}
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Onboarding Progress Overview</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={progressData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} unit="%" domain={[0, 100]} />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Bar dataKey="progress" name="Progress" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  );
}
