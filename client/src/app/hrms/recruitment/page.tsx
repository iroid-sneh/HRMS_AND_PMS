'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Filter, Calendar, Star, CheckCircle2, XCircle, User, Download, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const pipelineStages = [
  { id: 'applied', label: 'Applied', count: 24, color: 'bg-gray-100 text-gray-700' },
  { id: 'screening', label: 'Screening', count: 12, color: 'bg-blue-100 text-blue-700' },
  { id: 'practical', label: 'Practical', count: 8, color: 'bg-violet-100 text-violet-700' },
  { id: 'interview', label: 'Interview', count: 6, color: 'bg-amber-100 text-amber-700' },
  { id: 'offer', label: 'Offer', count: 3, color: 'bg-green-100 text-green-700' },
  { id: 'hired', label: 'Hired', count: 2, color: 'bg-emerald-100 text-emerald-700' },
];

const candidates = [
  { id: 'c001', name: 'Priya Sharma', role: 'Flutter Developer', exp: '3 yrs', salary: '₹8.5L', notice: '30 days', stage: 'Interview', score: 4.2, appliedDate: '08 Apr', source: 'LinkedIn', tags: ['Flutter', 'Dart', 'Firebase'] },
  { id: 'c002', name: 'Arjun Mehta', role: 'React Developer', exp: '4 yrs', salary: '₹10L', notice: '45 days', stage: 'Practical', score: 3.8, appliedDate: '06 Apr', source: 'Naukri', tags: ['React', 'TypeScript', 'Node.js'] },
  { id: 'c003', name: 'Sneha Patel', role: 'UI/UX Designer', exp: '2 yrs', salary: '₹6L', notice: '15 days', stage: 'Offer', score: 4.5, appliedDate: '05 Apr', source: 'Referral', tags: ['Figma', 'Prototyping'] },
  { id: 'c004', name: 'Rahul Verma', role: 'Backend Developer', exp: '5 yrs', salary: '₹14L', notice: '60 days', stage: 'Screening', score: 3.5, appliedDate: '10 Apr', source: 'LinkedIn', tags: ['Node.js', 'PostgreSQL'] },
  { id: 'c005', name: 'Kavya Nair', role: 'QA Engineer', exp: '3 yrs', salary: '₹7L', notice: '30 days', stage: 'Interview', score: 4.0, appliedDate: '07 Apr', source: 'Indeed', tags: ['Selenium', 'Cypress'] },
  { id: 'c006', name: 'Vikram Singh', role: 'iOS Developer', exp: '4 yrs', salary: '₹12L', notice: '45 days', stage: 'Applied', score: 0, appliedDate: '11 Apr', source: 'Naukri', tags: ['Swift', 'Xcode'] },
  { id: 'c007', name: 'Ananya Roy', role: 'Project Manager', exp: '6 yrs', salary: '₹16L', notice: '60 days', stage: 'Hired', score: 4.7, appliedDate: '01 Apr', source: 'Referral', tags: ['Agile', 'Scrum'] },
  { id: 'c008', name: 'Dev Kapoor', role: 'DevOps Engineer', exp: '3 yrs', salary: '₹11L', notice: '30 days', stage: 'Screening', score: 3.9, appliedDate: '09 Apr', source: 'LinkedIn', tags: ['Docker', 'Kubernetes'] },
];

const stageColors: Record<string, { bg: string; text: string }> = {
  Applied:   { bg: 'bg-gray-100',   text: 'text-gray-700' },
  Screening: { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Practical: { bg: 'bg-violet-50',  text: 'text-violet-700' },
  Interview: { bg: 'bg-amber-50',   text: 'text-amber-700' },
  Offer:     { bg: 'bg-green-50',   text: 'text-green-700' },
  Hired:     { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  Rejected:  { bg: 'bg-red-50',     text: 'text-red-700' },
};

export default function HRMSRecruitmentPage() {
  const [activeStage, setActiveStage] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = candidates.filter(c => {
    const matchStage = activeStage === 'All' || c.stage === activeStage;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase());
    return matchStage && matchSearch;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Recruitment</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Recruitment Pipeline</h1>
            <p className="text-sm text-gray-500 mt-0.5">55 total candidates · 6 open positions · FY 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Export initiated')}>
              <Download size={14} /> Export
            </button>
            <Link href="/hrms/recruitment/new" className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={14} /> Add Candidate
            </Link>
          </div>
        </div>

        {/* Pipeline KPIs */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {pipelineStages.map(stage => (
            <button
              key={stage.id}
              onClick={() => setActiveStage(activeStage === stage.label ? 'All' : stage.label)}
              className={`metric-card text-center cursor-pointer transition-all hover:shadow-md ${activeStage === stage.label ? 'ring-2 ring-blue-500' : ''}`}
            >
              <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{stage.count}</p>
              <span className={`status-badge mt-1 ${stage.color}`}>{stage.label}</span>
            </button>
          ))}
        </div>

        {/* Candidate Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Candidates</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search candidates..." value={search} onChange={e => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-48" />
              </div>
              <button className="btn-ghost text-xs gap-1" onClick={() => toast.info('Filters panel')}>
                <Filter size={13} /> Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidate</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stage</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Notice</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applied</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(c => {
                  const sc = stageColors[c.stage] || stageColors['Applied'];
                  return (
                    <tr key={c.id} className="data-table-row">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-semibold">{c.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div>
                            <Link href={`/hrms/recruitment/${c.id}`} className="font-medium text-gray-800 text-sm hover:text-blue-600">{c.name}</Link>
                            <p className="text-[10px] text-gray-400">{c.exp} · {c.salary}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <p className="text-sm text-gray-700">{c.role}</p>
                        <p className="text-[10px] text-gray-400">{c.source}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`status-badge ${sc.bg} ${sc.text}`}>{c.stage}</span>
                      </td>
                      <td className="px-3 py-3">
                        {c.score > 0 ? (
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-sm font-medium text-gray-700">{c.score}</span>
                          </div>
                        ) : <span className="text-xs text-gray-400">—</span>}
                      </td>
                      <td className="px-3 py-3"><span className="text-xs text-gray-600">{c.notice}</span></td>
                      <td className="px-3 py-3"><span className="text-xs text-gray-500">{c.appliedDate}</span></td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600" onClick={() => toast.success(`Scheduling interview for ${c.name}`)} title="Schedule Interview"><Calendar size={13} /></button>
                          <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600" onClick={() => toast.success(`Moving ${c.name} to next stage`)} title="Move Forward"><CheckCircle2 size={13} /></button>
                          <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500" onClick={() => toast.error(`${c.name} marked as rejected`)} title="Reject"><XCircle size={13} /></button>
                          <Link href={`/hrms/recruitment/${c.id}`} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600" title="View Profile"><ChevronRight size={13} /></Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <User size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No candidates found</p>
            </div>
          )}
        </div>

        {/* Open Positions */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Open Positions</h3>
            <button className="text-xs text-blue-600 font-medium hover:text-blue-700" onClick={() => toast.success('Add position form opened')}>+ Add Position</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { role: 'Flutter Developer', dept: 'Engineering', openings: 2, urgent: true },
              { role: 'React Developer', dept: 'Engineering', openings: 1, urgent: false },
              { role: 'UI/UX Designer', dept: 'Design', openings: 1, urgent: true },
              { role: 'QA Engineer', dept: 'Quality', openings: 1, urgent: false },
              { role: 'DevOps Engineer', dept: 'Infrastructure', openings: 1, urgent: false },
              { role: 'Project Manager', dept: 'Delivery', openings: 1, urgent: false },
            ].map((pos, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-3 hover:border-blue-200 hover:bg-blue-50/30 transition-colors cursor-pointer" onClick={() => toast.success(`Viewing ${pos.role} position`)}>
                <div className="flex items-start justify-between mb-2">
                  <p className="text-xs font-semibold text-gray-800 leading-tight">{pos.role}</p>
                  {pos.urgent && <span className="status-badge bg-red-50 text-red-600 text-[9px]">Urgent</span>}
                </div>
                <p className="text-[10px] text-gray-500">{pos.dept}</p>
                <p className="text-[10px] text-blue-600 font-medium mt-1">{pos.openings} opening{pos.openings > 1 ? 's' : ''}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
