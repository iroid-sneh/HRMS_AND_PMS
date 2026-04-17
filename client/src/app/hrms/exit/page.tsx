'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Plus, Search, AlertCircle, CheckCircle2, Clock, User, ChevronRight, Download, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const exitRequests = [
  { id: 'ex-001', name: 'Divya Singh', role: 'iOS Developer', dept: 'Engineering', resignDate: '10 Apr 2026', lastWorkingDay: '10 May 2026', reason: 'Better opportunity', status: 'In Progress', noticePeriod: '30 days', manager: 'Suresh Kumar', avatar: 'DS', color: 'from-rose-400 to-rose-600' },
  { id: 'ex-002', name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', resignDate: '01 Apr 2026', lastWorkingDay: '30 Apr 2026', reason: 'Higher education', status: 'Completed', noticePeriod: '30 days', manager: 'Suresh Kumar', avatar: 'RP', color: 'from-orange-400 to-orange-600' },
];

const exitChecklist = [
  { category: 'HR', tasks: ['Resignation acceptance letter', 'Exit interview scheduled', 'F&F settlement initiated', 'Experience letter prepared'] },
  { category: 'IT', tasks: ['Laptop returned', 'Access revoked (email, Jira, GitHub)', 'Data backup completed'] },
  { category: 'Finance', tasks: ['Pending reimbursements cleared', 'Salary settlement calculated', 'PF withdrawal form submitted'] },
  { category: 'Manager', tasks: ['Knowledge transfer completed', 'Handover document prepared', 'Replacement hiring initiated'] },
];

const exitInterviews = [
  { emp: 'Ravi Patel', date: '25 Apr 2026', interviewer: 'Meera Joshi', reason: 'Higher education', wouldRejoin: 'Yes', rating: 4, feedback: 'Great culture and team. Leaving for personal growth.' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Completed':   { bg: 'bg-green-50',  text: 'text-green-700' },
  'Pending':     { bg: 'bg-amber-50',  text: 'text-amber-700' },
};

export default function ExitManagementPage() {
  const [activeTab, setActiveTab] = useState<'exits' | 'checklist' | 'interviews'>('exits');
  const [search, setSearch] = useState('');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Exit Management</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Exit Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">2 active exits · April 2026 · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exit report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New exit process initiated')}><Plus size={14} /> Initiate Exit</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Exits', value: '1', sub: 'In progress', color: 'blue', icon: User },
            { label: 'Completed', value: '1', sub: 'This month', color: 'green', icon: CheckCircle2 },
            { label: 'Pending F&F', value: '1', sub: 'Settlement due', color: 'amber', icon: Clock },
            { label: 'Attrition Rate', value: '3.1%', sub: 'YTD 2026', color: 'red', icon: AlertCircle },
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

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['exits', 'checklist', 'interviews'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'exits' ? 'Exit Requests' : tab === 'checklist' ? 'Exit Checklist' : 'Exit Interviews'}
            </button>
          ))}
        </div>

        {/* Exit Requests */}
        {activeTab === 'exits' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Exit Requests</h3>
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-40" />
              </div>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Resignation Date', 'Last Working Day', 'Reason', 'Notice Period', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {exitRequests.map(ex => {
                  const sc = statusColors[ex.status];
                  return (
                    <tr key={ex.id} className="data-table-row">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${ex.color} flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-xs font-semibold">{ex.avatar}</span>
                          </div>
                          <div>
                            <Link href={`/hrms/exit/${ex.id}`} className="font-medium text-gray-800 text-sm hover:text-blue-600">{ex.name}</Link>
                            <p className="text-[10px] text-gray-400">{ex.role} · {ex.dept}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">{ex.resignDate}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{ex.lastWorkingDay}</td>
                      <td className="px-5 py-3 text-sm text-gray-500">{ex.reason}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{ex.noticePeriod}</td>
                      <td className="px-5 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{ex.status}</span></td>
                      <td className="px-5 py-3">
                        <Link href={`/hrms/exit/${ex.id}`} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
                          Manage <ChevronRight size={12} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Exit Checklist Template */}
        {activeTab === 'checklist' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Exit Checklist Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {exitChecklist.map((section, i) => (
                <div key={i} className="border border-gray-100 rounded-lg p-4">
                  <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">{section.category}</h4>
                  <div className="space-y-2">
                    {section.tasks.map((task, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <CheckCircle2 size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-gray-600">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Exit Interviews */}
        {activeTab === 'interviews' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Exit Interview Records</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Schedule exit interview dialog opened')}><MessageSquare size={12} /> Schedule Interview</button>
            </div>
            {exitInterviews.map((iv, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{iv.emp}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Interview Date: {iv.date} · Interviewer: {iv.interviewer}</p>
                  </div>
                  <span className="status-badge bg-green-50 text-green-700 text-[10px]">Completed</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-50">
                  <div><p className="text-[10px] text-gray-400">Primary Reason</p><p className="text-sm font-medium text-gray-700 mt-0.5">{iv.reason}</p></div>
                  <div><p className="text-[10px] text-gray-400">Would Rejoin</p><p className="text-sm font-medium text-gray-700 mt-0.5">{iv.wouldRejoin}</p></div>
                  <div><p className="text-[10px] text-gray-400">Company Rating</p><p className="text-sm font-medium text-gray-700 mt-0.5">{iv.rating}/5</p></div>
                </div>
                <div className="mt-3">
                  <p className="text-[10px] text-gray-400">Feedback</p>
                  <p className="text-sm text-gray-600 mt-0.5 italic">"{iv.feedback}"</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
