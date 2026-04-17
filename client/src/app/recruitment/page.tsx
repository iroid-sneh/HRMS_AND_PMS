'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Search, Plus, Filter, Calendar, Star, Clock, CheckCircle2, XCircle, User, Download } from 'lucide-react';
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
  { id: 'c001', name: 'Priya Sharma', role: 'Flutter Developer', exp: '3 yrs', salary: '₹8.5L', notice: '30 days', stage: 'Interview', score: 4.2, email: 'priya.s@gmail.com', phone: '+91 98765 43210', appliedDate: '08 Apr', source: 'LinkedIn', tags: ['Flutter', 'Dart', 'Firebase'] },
  { id: 'c002', name: 'Arjun Mehta', role: 'React Developer', exp: '4 yrs', salary: '₹10L', notice: '45 days', stage: 'Practical', score: 3.8, email: 'arjun.m@gmail.com', phone: '+91 87654 32109', appliedDate: '06 Apr', source: 'Naukri', tags: ['React', 'TypeScript', 'Node.js'] },
  { id: 'c003', name: 'Sneha Patel', role: 'UI/UX Designer', exp: '2 yrs', salary: '₹6L', notice: '15 days', stage: 'Offer', score: 4.5, email: 'sneha.p@gmail.com', phone: '+91 76543 21098', appliedDate: '05 Apr', source: 'Referral', tags: ['Figma', 'Prototyping', 'User Research'] },
  { id: 'c004', name: 'Rahul Verma', role: 'Backend Developer', exp: '5 yrs', salary: '₹14L', notice: '60 days', stage: 'Screening', score: 3.5, email: 'rahul.v@gmail.com', phone: '+91 65432 10987', appliedDate: '10 Apr', source: 'LinkedIn', tags: ['Node.js', 'PostgreSQL', 'AWS'] },
  { id: 'c005', name: 'Kavya Nair', role: 'QA Engineer', exp: '3 yrs', salary: '₹7L', notice: '30 days', stage: 'Interview', score: 4.0, email: 'kavya.n@gmail.com', phone: '+91 54321 09876', appliedDate: '07 Apr', source: 'Indeed', tags: ['Selenium', 'Cypress', 'API Testing'] },
  { id: 'c006', name: 'Vikram Singh', role: 'iOS Developer', exp: '4 yrs', salary: '₹12L', notice: '45 days', stage: 'Applied', score: 0, email: 'vikram.s@gmail.com', phone: '+91 43210 98765', appliedDate: '11 Apr', source: 'Naukri', tags: ['Swift', 'Xcode', 'CoreData'] },
  { id: 'c007', name: 'Ananya Roy', role: 'Project Manager', exp: '6 yrs', salary: '₹16L', notice: '60 days', stage: 'Hired', score: 4.7, email: 'ananya.r@gmail.com', phone: '+91 32109 87654', appliedDate: '01 Apr', source: 'Referral', tags: ['Agile', 'Scrum', 'JIRA'] },
  { id: 'c008', name: 'Dev Kapoor', role: 'DevOps Engineer', exp: '3 yrs', salary: '₹11L', notice: '30 days', stage: 'Screening', score: 3.9, email: 'dev.k@gmail.com', phone: '+91 21098 76543', appliedDate: '09 Apr', source: 'LinkedIn', tags: ['Docker', 'Kubernetes', 'CI/CD'] },
];

const upcomingInterviews = [
  { id: 'int-001', candidate: 'Priya Sharma', role: 'Flutter Developer', time: 'Today, 2:00 PM', interviewer: 'Rahul Kapoor', type: 'Technical', mode: 'Video' },
  { id: 'int-002', candidate: 'Kavya Nair', time: 'Today, 4:30 PM', role: 'QA Engineer', interviewer: 'Meera Joshi', type: 'HR', mode: 'In-Person' },
  { id: 'int-003', candidate: 'Arjun Mehta', time: 'Tomorrow, 11:00 AM', role: 'React Developer', interviewer: 'Suresh Kumar', type: 'Technical', mode: 'Video' },
];

const stageColors: Record<string, { bg: string; text: string }> = {
  Applied:    { bg: 'bg-gray-100',    text: 'text-gray-700' },
  Screening:  { bg: 'bg-blue-50',     text: 'text-blue-700' },
  Practical:  { bg: 'bg-violet-50',   text: 'text-violet-700' },
  Interview:  { bg: 'bg-amber-50',    text: 'text-amber-700' },
  Offer:      { bg: 'bg-green-50',    text: 'text-green-700' },
  Hired:      { bg: 'bg-emerald-50',  text: 'text-emerald-700' },
  Rejected:   { bg: 'bg-red-50',      text: 'text-red-700' },
};

export default function RecruitmentPage() {
  const [activeStage, setActiveStage] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);

  const filtered = candidates.filter(c => {
    const matchStage = activeStage === 'All' || c.stage === activeStage;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase());
    return matchStage && matchSearch;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Recruitment Pipeline
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">55 total candidates · 6 open positions · FY 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Export initiated')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Add candidate form opened')}>
              <Plus size={14} /> Add Candidate
            </button>
          </div>
        </div>

        {/* Pipeline Stage KPIs */}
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Candidate Table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Candidates</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search candidates..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-48"
                  />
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
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(c => {
                    const sc = stageColors[c.stage] || stageColors['Applied'];
                    return (
                      <tr
                        key={c.id}
                        className={`data-table-row cursor-pointer ${selectedCandidate === c.id ? 'bg-blue-50/40' : ''}`}
                        onClick={() => setSelectedCandidate(selectedCandidate === c.id ? null : c.id)}
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-semibold">{c.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-800 text-sm">{c.name}</p>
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
                              <span className="text-sm font-medium text-gray-700 tabular-nums">{c.score}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">—</span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <span className="text-xs text-gray-600">{c.notice}</span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1">
                            <button
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
                              onClick={e => { e.stopPropagation(); toast.success(`Scheduling interview for ${c.name}`); }}
                              title="Schedule Interview"
                            >
                              <Calendar size={13} />
                            </button>
                            <button
                              className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600 transition-colors"
                              onClick={e => { e.stopPropagation(); toast.success(`Moving ${c.name} to next stage`); }}
                              title="Move to Next Stage"
                            >
                              <CheckCircle2 size={13} />
                            </button>
                            <button
                              className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                              onClick={e => { e.stopPropagation(); toast.error(`${c.name} marked as rejected`); }}
                              title="Reject"
                            >
                              <XCircle size={13} />
                            </button>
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

          {/* Right Panel */}
          <div className="space-y-5">
            {/* Upcoming Interviews */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Upcoming Interviews</h3>
                <button className="text-xs text-blue-600 font-medium hover:text-blue-700" onClick={() => toast.success('Schedule new interview')}>+ Schedule</button>
              </div>
              <div className="divide-y divide-gray-50">
                {upcomingInterviews.map(iv => (
                  <div key={iv.id} className="px-5 py-3 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{iv.candidate}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{iv.role}</p>
                      </div>
                      <span className={`status-badge text-[10px] ${iv.type === 'Technical' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700'}`}>{iv.type}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1 text-[10px] text-gray-500">
                        <Clock size={10} />
                        {iv.time}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-gray-500">
                        <User size={10} />
                        {iv.interviewer}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button className="text-[10px] text-blue-600 font-medium hover:underline" onClick={() => toast.success('Joining interview link copied')}>Join Link</button>
                      <span className="text-gray-300">·</span>
                      <button className="text-[10px] text-gray-500 hover:text-gray-700" onClick={() => toast.success('Reschedule dialog opened')}>Reschedule</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Positions */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Open Positions</h3>
              <div className="space-y-3">
                {[
                  { role: 'Flutter Developer', dept: 'Engineering', openings: 2, urgent: true },
                  { role: 'React Developer', dept: 'Engineering', openings: 1, urgent: false },
                  { role: 'UI/UX Designer', dept: 'Design', openings: 1, urgent: true },
                  { role: 'QA Engineer', dept: 'Quality', openings: 1, urgent: false },
                  { role: 'DevOps Engineer', dept: 'Infrastructure', openings: 1, urgent: false },
                  { role: 'Project Manager', dept: 'Delivery', openings: 1, urgent: false },
                ].map((pos, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-medium text-gray-800">{pos.role}</p>
                        {pos.urgent && <span className="status-badge bg-red-50 text-red-600 text-[9px]">Urgent</span>}
                      </div>
                      <p className="text-[10px] text-gray-400">{pos.dept}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-700">{pos.openings}</p>
                      <p className="text-[10px] text-gray-400">opening{pos.openings > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
