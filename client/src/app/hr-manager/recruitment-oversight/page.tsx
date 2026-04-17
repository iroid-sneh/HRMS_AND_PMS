'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Briefcase, Plus, Search, Download, Users, Clock, CheckCircle2, XCircle, Star, Eye, Edit2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const jobOpenings = [
  { id: 'JO-001', title: 'Senior Flutter Developer', dept: 'Engineering', type: 'Full-time', location: 'Ahmedabad', postedDate: '01 Apr', deadline: '30 Apr', applicants: 24, shortlisted: 6, status: 'Active', priority: 'High', hiringManager: 'Rahul Kapoor' },
  { id: 'JO-002', title: 'React Developer', dept: 'Engineering', type: 'Full-time', location: 'Remote', postedDate: '05 Apr', deadline: '25 Apr', applicants: 18, shortlisted: 4, status: 'Active', priority: 'Medium', hiringManager: 'Priya Desai' },
  { id: 'JO-003', title: 'UI/UX Designer', dept: 'Design', type: 'Full-time', location: 'Ahmedabad', postedDate: '03 Apr', deadline: '20 Apr', applicants: 12, shortlisted: 3, status: 'Active', priority: 'High', hiringManager: 'Anita Rao' },
  { id: 'JO-004', title: 'QA Engineer', dept: 'Quality', type: 'Full-time', location: 'Ahmedabad', postedDate: '08 Apr', deadline: '28 Apr', applicants: 9, shortlisted: 2, status: 'Active', priority: 'Low', hiringManager: 'Suresh Kumar' },
  { id: 'JO-005', title: 'DevOps Engineer', dept: 'Infrastructure', type: 'Full-time', location: 'Remote', postedDate: '10 Apr', deadline: '05 May', applicants: 7, shortlisted: 1, status: 'Active', priority: 'Medium', hiringManager: 'Rahul Kapoor' },
  { id: 'JO-006', title: 'Business Analyst', dept: 'Delivery', type: 'Contract', location: 'Ahmedabad', postedDate: '02 Apr', deadline: '15 Apr', applicants: 15, shortlisted: 5, status: 'Closed', priority: 'High', hiringManager: 'Anita Rao' },
];

const pipelineData = [
  { stage: 'Applied', count: 85 }, { stage: 'Screened', count: 42 }, { stage: 'Practical', count: 22 },
  { stage: 'Interview', count: 14 }, { stage: 'Offer', count: 6 }, { stage: 'Hired', count: 3 },
];

const sourceData = [
  { name: 'LinkedIn', value: 38, color: '#0077b5' },
  { name: 'Naukri', value: 28, color: '#f97316' },
  { name: 'Referral', value: 18, color: '#22c55e' },
  { name: 'Indeed', value: 10, color: '#6366f1' },
  { name: 'Direct', value: 6, color: '#94a3b8' },
];

const recentCandidates = [
  { id: 'c001', name: 'Priya Sharma', role: 'Flutter Developer', stage: 'Interview', score: 4.2, appliedDate: '08 Apr', source: 'LinkedIn' },
  { id: 'c002', name: 'Arjun Mehta', role: 'React Developer', stage: 'Practical', score: 3.8, appliedDate: '06 Apr', source: 'Naukri' },
  { id: 'c003', name: 'Sneha Patel', role: 'UI/UX Designer', stage: 'Offer', score: 4.5, appliedDate: '05 Apr', source: 'Referral' },
  { id: 'c004', name: 'Rahul Verma', role: 'Backend Developer', stage: 'Screening', score: 3.5, appliedDate: '10 Apr', source: 'LinkedIn' },
  { id: 'c005', name: 'Kavya Nair', role: 'QA Engineer', stage: 'Interview', score: 4.0, appliedDate: '07 Apr', source: 'Indeed' },
];

const stageColor: Record<string, string> = {
  Applied: 'bg-gray-100 text-gray-700', Screening: 'bg-blue-50 text-blue-700',
  Practical: 'bg-violet-50 text-violet-700', Interview: 'bg-amber-50 text-amber-700',
  Offer: 'bg-green-50 text-green-700', Hired: 'bg-emerald-50 text-emerald-700',
};
const priorityColor: Record<string, string> = {
  High: 'bg-red-50 text-red-700', Medium: 'bg-amber-50 text-amber-700', Low: 'bg-green-50 text-green-700',
};
const statusColor: Record<string, string> = {
  Active: 'bg-green-50 text-green-700', Closed: 'bg-gray-100 text-gray-600', Paused: 'bg-amber-50 text-amber-700',
};

export default function RecruitmentOversightPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<'openings' | 'pipeline' | 'candidates'>('openings');

  const filtered = jobOpenings.filter(j => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.dept.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || j.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Recruitment Oversight</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recruitment Oversight</h1>
            <p className="text-sm text-gray-500 mt-0.5">6 open positions · 85 total applicants · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/recruitment/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Post Job</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Positions', value: '6', sub: '2 high priority', icon: Briefcase, color: 'bg-violet-50 text-violet-700' },
            { label: 'Total Applicants', value: '85', sub: 'This month', icon: Users, color: 'bg-blue-50 text-blue-700' },
            { label: 'Avg Time-to-Hire', value: '18 days', sub: '-3 days vs last month', icon: Clock, color: 'bg-amber-50 text-amber-700' },
            { label: 'Offer Acceptance', value: '83%', sub: '5 of 6 accepted', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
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
          {(['openings', 'pipeline', 'candidates'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'openings' ? 'Job Openings' : tab === 'pipeline' ? 'Hiring Pipeline' : 'Candidates'}
            </button>
          ))}
        </div>

        {activeTab === 'openings' && (
          <>
            {/* Filters */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search positions..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none">
                {['All', 'Active', 'Closed', 'Paused'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="card overflow-hidden p-0">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Job Title', 'Department', 'Type', 'Applicants', 'Shortlisted', 'Deadline', 'Priority', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(job => (
                    <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <Link href={`/hrms/recruitment`} className="text-sm font-medium text-blue-600 hover:underline">{job.title}</Link>
                        <p className="text-xs text-gray-400">{job.id} · {job.location}</p>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{job.dept}</td>
                      <td className="px-4 py-3"><span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{job.type}</span></td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{job.applicants}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{job.shortlisted}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{job.deadline}</td>
                      <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityColor[job.priority]}`}>{job.priority}</span></td>
                      <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[job.status]}`}>{job.status}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors" onClick={() => toast.success('Opening details')}><Eye size={14} /></button>
                          <button className="p-1.5 hover:bg-amber-50 rounded-lg text-gray-400 hover:text-amber-600 transition-colors" onClick={() => toast.success('Edit opening')}><Edit2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'pipeline' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Hiring Funnel</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={pipelineData} layout="vertical" barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="stage" type="category" tick={{ fontSize: 11 }} width={70} />
                  <Tooltip />
                  <Bar dataKey="count" name="Candidates" fill="#6366f1" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Source Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={sourceData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {sourceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {sourceData.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    <span className="text-gray-600">{s.name}</span>
                    <span className="font-semibold text-gray-800 ml-auto">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'candidates' && (
          <div className="card overflow-hidden p-0">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Candidate', 'Applied For', 'Stage', 'Score', 'Applied Date', 'Source', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentCandidates.map(c => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{c.name.split(' ').map(n => n[0]).join('')}</div>
                        <Link href={`/hrms/recruitment/${c.id}`} className="text-sm font-medium text-blue-600 hover:underline">{c.name}</Link>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{c.role}</td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${stageColor[c.stage] || 'bg-gray-100 text-gray-700'}`}>{c.stage}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-gray-800">{c.score || '—'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.appliedDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{c.source}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 hover:bg-green-50 rounded-lg text-gray-400 hover:text-green-600 transition-colors" onClick={() => toast.success(`Shortlisted ${c.name}`)}><CheckCircle2 size={14} /></button>
                        <button className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors" onClick={() => toast.error(`Rejected ${c.name}`)}><XCircle size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
