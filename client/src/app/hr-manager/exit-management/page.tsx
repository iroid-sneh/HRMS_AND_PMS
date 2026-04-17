'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { UserMinus, CheckCircle2, Download, Search, Eye, DollarSign, MessageSquare } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const exitRequests = [
  { id: 'EX-001', name: 'Kavya Nair', role: 'QA Engineer', dept: 'Quality', resignDate: '01 Apr', lastDay: '30 Apr', reason: 'Better opportunity', status: 'In Progress', checklistProgress: 60, ffAmount: '₹42,000', interviewDone: false, avatar: 'KN' },
  { id: 'EX-002', name: 'Dev Kapoor', role: 'DevOps Engineer', dept: 'Infrastructure', resignDate: '05 Apr', lastDay: '04 May', reason: 'Higher studies', status: 'Initiated', checklistProgress: 20, ffAmount: '₹38,500', interviewDone: false, avatar: 'DK' },
  { id: 'EX-003', name: 'Pooja Sharma', role: 'Business Analyst', dept: 'Delivery', resignDate: '15 Mar', lastDay: '14 Apr', reason: 'Relocation', status: 'Completed', checklistProgress: 100, ffAmount: '₹55,200', interviewDone: true, avatar: 'PS' },
  { id: 'EX-004', name: 'Raj Verma', role: 'iOS Developer', dept: 'Engineering', resignDate: '10 Apr', lastDay: '09 May', reason: 'Personal reasons', status: 'Initiated', checklistProgress: 10, ffAmount: '₹48,000', interviewDone: false, avatar: 'RV' },
];

const exitReasonData = [
  { name: 'Better Opportunity', value: 42, color: '#6366f1' },
  { name: 'Higher Studies', value: 18, color: '#22c55e' },
  { name: 'Relocation', value: 15, color: '#f59e0b' },
  { name: 'Personal', value: 14, color: '#94a3b8' },
  { name: 'Work-Life Balance', value: 11, color: '#ef4444' },
];

const monthlyAttrition = [
  { month: 'Oct', exits: 1 }, { month: 'Nov', exits: 2 }, { month: 'Dec', exits: 1 },
  { month: 'Jan', exits: 2 }, { month: 'Feb', exits: 3 }, { month: 'Mar', exits: 1 }, { month: 'Apr', exits: 2 },
];

const checklistSections = [
  { section: 'HR', items: ['Resignation accepted', 'Notice period confirmed', 'Exit interview scheduled', 'F&F initiated'] },
  { section: 'IT', items: ['Laptop returned', 'Access revoked', 'Email deactivated', 'Data backup done'] },
  { section: 'Finance', items: ['Salary dues calculated', 'Reimbursements cleared', 'F&F payment processed'] },
  { section: 'Manager', items: ['Knowledge transfer done', 'Projects handed over', 'NOC issued'] },
];

const statusColor: Record<string, string> = {
  'In Progress': 'bg-blue-50 text-blue-700',
  Initiated: 'bg-amber-50 text-amber-700',
  Completed: 'bg-green-50 text-green-700',
};

export default function ExitManagementPage() {
  const [activeTab, setActiveTab] = useState<'list' | 'analytics' | 'checklist'>('list');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>('EX-001');
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set(['Resignation accepted', 'Notice period confirmed', 'Laptop returned']));

  const filtered = exitRequests.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.dept.toLowerCase().includes(search.toLowerCase()));
  const selected = exitRequests.find(e => e.id === selectedId);

  const toggleItem = (item: string) => {
    const next = new Set(completedItems);
    if (next.has(item)) { next.delete(item); } else { next.add(item); toast.success(`"${item}" marked complete`); }
    setCompletedItems(next);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Exit Management</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Exit Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">4 active exits · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Exits', value: '4', sub: 'In progress', icon: UserMinus, color: 'bg-red-50 text-red-700' },
            { label: 'Pending F&F', value: '3', sub: 'Settlement pending', icon: DollarSign, color: 'bg-amber-50 text-amber-700' },
            { label: 'Exit Interviews Pending', value: '3', sub: 'To be scheduled', icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
            { label: 'Completed This Month', value: '1', sub: 'Pooja Sharma', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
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

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['list', 'checklist', 'analytics'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'list' ? 'Exit Requests' : tab === 'checklist' ? 'Offboarding Checklist' : 'Analytics'}
            </button>
          ))}
        </div>

        {activeTab === 'list' && (
          <>
            <div className="relative max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="card overflow-hidden p-0">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Employee', 'Department', 'Resign Date', 'Last Day', 'Reason', 'F&F Amount', 'Checklist', 'Exit Interview', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-3 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(req => (
                    <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center text-xs font-semibold text-red-700">{req.avatar}</div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">{req.name}</p>
                            <p className="text-xs text-gray-400">{req.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{req.dept}</td>
                      <td className="px-3 py-3 text-sm text-gray-600">{req.resignDate}</td>
                      <td className="px-3 py-3 text-sm font-medium text-red-600">{req.lastDay}</td>
                      <td className="px-3 py-3 text-sm text-gray-600 max-w-[120px] truncate">{req.reason}</td>
                      <td className="px-3 py-3 text-sm font-semibold text-gray-800">{req.ffAmount}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5">
                            <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${req.checklistProgress}%` }} />
                          </div>
                          <span className="text-xs text-gray-600">{req.checklistProgress}%</span>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        {req.interviewDone
                          ? <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-semibold">Done</span>
                          : <button className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-semibold hover:bg-amber-100" onClick={() => toast.success(`Interview scheduled for ${req.name}`)}>Schedule</button>
                        }
                      </td>
                      <td className="px-3 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[req.status]}`}>{req.status}</span></td>
                      <td className="px-3 py-3">
                        <Link href={`/hrms/exit/${req.id}`} className="p-1.5 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors inline-flex"><Eye size={14} /></Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'checklist' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Select Employee</h3>
              <div className="space-y-2">
                {exitRequests.filter(e => e.status !== 'Completed').map(e => (
                  <button key={e.id} onClick={() => setSelectedId(e.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${selectedId === e.id ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center text-xs font-semibold text-red-700">{e.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{e.name}</p>
                        <p className="text-xs text-gray-500">Last day: {e.lastDay}</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${e.checklistProgress}%` }} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2 card">
              {selected ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-semibold text-gray-800">{selected.name} — Offboarding Checklist</p>
                      <p className="text-xs text-gray-500">Last day: {selected.lastDay} · F&F: {selected.ffAmount}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[selected.status]}`}>{selected.status}</span>
                  </div>
                  <div className="space-y-4">
                    {checklistSections.map(section => {
                      const done = section.items.filter(i => completedItems.has(i)).length;
                      return (
                        <div key={section.section}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{section.section}</span>
                            <span className="text-xs text-gray-400">{done}/{section.items.length}</span>
                          </div>
                          <div className="space-y-1.5">
                            {section.items.map(item => (
                              <button key={item} onClick={() => toggleItem(item)}
                                className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left">
                                <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border transition-all ${completedItems.has(item) ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                                  {completedItems.has(item) && <CheckCircle2 size={10} className="text-white" />}
                                </div>
                                <span className={`text-sm ${completedItems.has(item) ? 'line-through text-gray-400' : 'text-gray-700'}`}>{item}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="btn-primary text-sm flex-1" onClick={() => toast.success('Checklist saved')}>Save Progress</button>
                    <button className="btn-secondary text-sm" onClick={() => toast.success('F&F initiated')}>Initiate F&F</button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-48 text-gray-400">
                  <p className="text-sm">Select an employee to view checklist</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Exits</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyAttrition} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="exits" name="Exits" fill="#ef4444" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Exit Reasons</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={exitReasonData} cx="50%" cy="50%" outerRadius={70} dataKey="value">
                    {exitReasonData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1 mt-2">
                {exitReasonData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
