'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Star, Clock, CheckCircle2, Plus, Download, Search, Eye, Award, AlertTriangle } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const reviewCycles = [
  { id: 'RC-001', name: 'April 2026 Monthly Review', type: 'Monthly', period: 'Apr 2026', total: 32, completed: 24, pending: 8, status: 'Active' },
  { id: 'RC-002', name: 'Q1 2026 Quarterly Review', type: 'Quarterly', period: 'Jan–Mar 2026', total: 32, completed: 32, pending: 0, status: 'Completed' },
  { id: 'RC-003', name: 'Annual Appraisal 2025', type: 'Annual', period: 'FY 2025', total: 28, completed: 28, pending: 0, status: 'Completed' },
];

const employees = [
  { id: 'E001', name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', score: 4.82, selfScore: 4.7, reviewerScore: 4.9, status: 'Completed', trend: '+0.12', avatar: 'AR' },
  { id: 'E002', name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', score: 4.71, selfScore: 4.6, reviewerScore: 4.8, status: 'Completed', trend: '+0.08', avatar: 'SK' },
  { id: 'E003', name: 'Priya Desai', role: 'Flutter Dev', dept: 'Engineering', score: 4.55, selfScore: 4.4, reviewerScore: 4.7, status: 'Completed', trend: '+0.15', avatar: 'PD' },
  { id: 'E004', name: 'Amit Shah', role: 'React Dev', dept: 'Engineering', score: 0, selfScore: 0, reviewerScore: 0, status: 'Self Pending', trend: '-0.03', avatar: 'AS' },
  { id: 'E005', name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', score: 0, selfScore: 0, reviewerScore: 0, status: 'Reviewer Pending', trend: '+0.10', avatar: 'RP' },
  { id: 'E006', name: 'Kiran Mehta', role: 'Project Manager', dept: 'Delivery', score: 0, selfScore: 0, reviewerScore: 0, status: 'Self Pending', trend: '+0.02', avatar: 'KM' },
];

const radarData = [
  { subject: 'Delivery', A: 4.4, fullMark: 5 }, { subject: 'Quality', A: 4.5, fullMark: 5 },
  { subject: 'Client', A: 4.3, fullMark: 5 }, { subject: 'Collab', A: 4.4, fullMark: 5 },
  { subject: 'Learning', A: 4.2, fullMark: 5 },
];

const scoreTrend = [
  { month: 'Oct', avg: 4.12 }, { month: 'Nov', avg: 4.18 }, { month: 'Dec', avg: 4.25 },
  { month: 'Jan', avg: 4.28 }, { month: 'Feb', avg: 4.31 }, { month: 'Mar', avg: 4.35 }, { month: 'Apr', avg: 4.37 },
];

const deptScores = [
  { dept: 'Engineering', score: 4.42 }, { dept: 'Design', score: 4.38 },
  { dept: 'QA', score: 4.25 }, { dept: 'Delivery', score: 4.55 },
  { dept: 'HR', score: 4.18 }, { dept: 'Sales', score: 4.31 },
];

const statusColor: Record<string, string> = {
  Completed: 'bg-green-50 text-green-700',
  'Self Pending': 'bg-amber-50 text-amber-700',
  'Reviewer Pending': 'bg-blue-50 text-blue-700',
  'Not Started': 'bg-gray-100 text-gray-600',
};

export default function PerformanceManagementPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'cycles'>('overview');
  const [search, setSearch] = useState('');

  const filtered = employees.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.dept.toLowerCase().includes(search.toLowerCase()));
  const pending = employees.filter(e => e.status !== 'Completed').length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Performance Management</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Performance Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 Review Cycle · {pending} reviews pending</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/performance/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Start Review Cycle</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Avg Team Score', value: '4.37', sub: 'April 2026', icon: Star, color: 'bg-amber-50 text-amber-700' },
            { label: 'Reviews Completed', value: '24/32', sub: '75% completion', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
            { label: 'Pending Reviews', value: String(pending), sub: 'Requires follow-up', icon: Clock, color: 'bg-red-50 text-red-700' },
            { label: 'Top Performer', value: 'Anita Rao', sub: 'Score: 4.82', icon: Award, color: 'bg-violet-50 text-violet-700' },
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
          {(['overview', 'reviews', 'cycles'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'overview' ? 'Analytics' : tab === 'reviews' ? 'Review Status' : 'Review Cycles'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Team Competency Radar</h3>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <Radar name="Team Avg" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Score Trend</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={scoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[3.8, 5]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="avg" name="Avg Score" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Score by Department</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptScores} layout="vertical" barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" domain={[3.5, 5]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} width={70} />
                  <Tooltip />
                  <Bar dataKey="score" name="Avg Score" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <>
            <div className="relative max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="card overflow-hidden p-0">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Employee', 'Department', 'Self Score', 'Reviewer Score', 'Final Score', 'Trend', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(emp => (
                    <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-xs font-semibold text-violet-700">{emp.avatar}</div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">{emp.name}</p>
                            <p className="text-xs text-gray-400">{emp.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{emp.dept}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{emp.selfScore || '—'}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{emp.reviewerScore || '—'}</td>
                      <td className="px-4 py-3">
                        {emp.score ? (
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-sm font-bold text-gray-900">{emp.score}</span>
                          </div>
                        ) : <span className="text-sm text-gray-400">—</span>}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${emp.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{emp.trend}</span>
                      </td>
                      <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[emp.status]}`}>{emp.status}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link href={`/hrms/performance/${emp.id}`} className="p-1.5 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Eye size={14} /></Link>
                          {emp.status !== 'Completed' && (
                            <button className="p-1.5 hover:bg-amber-50 rounded-lg text-gray-400 hover:text-amber-600 transition-colors" onClick={() => toast.success(`Reminder sent to ${emp.name}`)}><AlertTriangle size={14} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'cycles' && (
          <div className="space-y-3">
            {reviewCycles.map(cycle => (
              <div key={cycle.id} className="card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-800">{cycle.name}</p>
                    <p className="text-xs text-gray-500">{cycle.type} · {cycle.period}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cycle.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{cycle.status}</span>
                </div>
                <div className="flex items-center gap-6 mb-3">
                  <div className="text-center"><p className="text-lg font-bold text-gray-900">{cycle.total}</p><p className="text-xs text-gray-500">Total</p></div>
                  <div className="text-center"><p className="text-lg font-bold text-green-700">{cycle.completed}</p><p className="text-xs text-gray-500">Completed</p></div>
                  <div className="text-center"><p className="text-lg font-bold text-amber-700">{cycle.pending}</p><p className="text-xs text-gray-500">Pending</p></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>Completion</span><span className="font-semibold">{Math.round((cycle.completed / cycle.total) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full bg-green-500" style={{ width: `${(cycle.completed / cycle.total) * 100}%` }} />
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href="/hrms/performance" className="btn-secondary text-xs">View Details</Link>
                  {cycle.status === 'Active' && <button className="btn-primary text-xs" onClick={() => toast.success('Reminders sent to all pending reviewers')}>Send Reminders</button>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
