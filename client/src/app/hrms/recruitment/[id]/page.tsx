'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Star, Calendar, CheckCircle2, XCircle, Clock, MessageSquare, Edit2 } from 'lucide-react';
import { toast } from 'sonner';

const candidate = {
  id: 'c001', name: 'Priya Sharma', role: 'Flutter Developer', exp: '3 years', salary: '₹8.5L', expectedSalary: '₹10L',
  notice: '30 days', stage: 'Interview', score: 4.2, email: 'priya.s@gmail.com', phone: '+91 98765 43210',
  location: 'Ahmedabad, Gujarat', appliedDate: '08 Apr 2026', source: 'LinkedIn',
  skills: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'GetX', 'BLoC'],
  education: 'B.Tech Computer Science, GTU (2020)',
  currentCompany: 'TechSoft Solutions Pvt Ltd',
  linkedIn: 'linkedin.com/in/priya-sharma',
};

const interviews = [
  { id: 'i1', type: 'HR Screening', date: '10 Apr 2026', time: '11:00 AM', interviewer: 'Meera Joshi', mode: 'Video', status: 'Completed', feedback: 'Good communication, confident', score: 4.0 },
  { id: 'i2', type: 'Technical Round 1', date: '12 Apr 2026', time: '2:00 PM', interviewer: 'Suresh Kumar', mode: 'Video', status: 'Scheduled', feedback: '', score: 0 },
  { id: 'i3', type: 'Technical Round 2', date: 'TBD', time: 'TBD', interviewer: 'Rahul Kapoor', mode: 'In-Person', status: 'Pending', feedback: '', score: 0 },
];

const timeline = [
  { date: '08 Apr', event: 'Application received via LinkedIn', type: 'applied' },
  { date: '09 Apr', event: 'Resume shortlisted by HR', type: 'shortlisted' },
  { date: '10 Apr', event: 'HR Screening completed — Score: 4.0', type: 'interview' },
  { date: '11 Apr', event: 'Moved to Technical Interview stage', type: 'stage' },
  { date: '12 Apr', event: 'Technical Round 1 scheduled', type: 'scheduled' },
];

const stageColors: Record<string, { bg: string; text: string }> = {
  Applied:   { bg: 'bg-gray-100',   text: 'text-gray-700' },
  Screening: { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Practical: { bg: 'bg-violet-50',  text: 'text-violet-700' },
  Interview: { bg: 'bg-amber-50',   text: 'text-amber-700' },
  Offer:     { bg: 'bg-green-50',   text: 'text-green-700' },
  Hired:     { bg: 'bg-emerald-50', text: 'text-emerald-700' },
};

export default function CandidateDetailPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'interviews' | 'timeline' | 'notes'>('profile');
  const [note, setNote] = useState('');
  const sc = stageColors[candidate.stage];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/recruitment" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Recruitment / Candidate Profile</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{candidate.name}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Edit candidate opened')}><Edit2 size={14} /> Edit</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Moving to next stage')}><CheckCircle2 size={14} /> Move to Next Stage</button>
            <button className="p-2 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors" onClick={() => toast.error('Candidate rejected')} title="Reject"><XCircle size={16} /></button>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl font-semibold">{candidate.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{candidate.name}</h2>
                  <p className="text-sm text-gray-500">{candidate.role} · {candidate.currentCompany}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Mail size={12} />{candidate.email}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Phone size={12} />{candidate.phone}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><MapPin size={12} />{candidate.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`status-badge ${sc.bg} ${sc.text}`}>{candidate.stage}</span>
                  <div className="flex items-center gap-1 mt-2 justify-end">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-gray-700">{candidate.score}</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-50">
                {[
                  { label: 'Experience', value: candidate.exp },
                  { label: 'Current CTC', value: candidate.salary },
                  { label: 'Expected CTC', value: candidate.expectedSalary },
                  { label: 'Notice Period', value: candidate.notice },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['profile', 'interviews', 'timeline', 'notes'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map(skill => (
                  <span key={skill} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Education & Source</h3>
              <div className="space-y-2">
                <div><p className="text-xs text-gray-400">Education</p><p className="text-sm text-gray-700 mt-0.5">{candidate.education}</p></div>
                <div><p className="text-xs text-gray-400">Source</p><p className="text-sm text-gray-700 mt-0.5">{candidate.source}</p></div>
                <div><p className="text-xs text-gray-400">Applied On</p><p className="text-sm text-gray-700 mt-0.5">{candidate.appliedDate}</p></div>
                <div><p className="text-xs text-gray-400">LinkedIn</p><p className="text-sm text-blue-600 mt-0.5">{candidate.linkedIn}</p></div>
              </div>
            </div>
          </div>
        )}

        {/* Interviews Tab */}
        {activeTab === 'interviews' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Interview Rounds</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Schedule interview dialog opened')}><Calendar size={12} /> Schedule Interview</button>
            </div>
            {interviews.map(iv => (
              <div key={iv.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{iv.type}</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={11} />{iv.date}</div>
                      <div className="flex items-center gap-1 text-xs text-gray-500"><Clock size={11} />{iv.time}</div>
                      <span className="text-xs text-gray-500">by {iv.interviewer}</span>
                      <span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{iv.mode}</span>
                    </div>
                  </div>
                  <span className={`status-badge text-[10px] ${iv.status === 'Completed' ? 'bg-green-50 text-green-700' : iv.status === 'Scheduled' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{iv.status}</span>
                </div>
                {iv.feedback && (
                  <div className="mt-3 pt-3 border-t border-gray-50">
                    <p className="text-xs text-gray-400">Feedback</p>
                    <p className="text-sm text-gray-700 mt-0.5">{iv.feedback}</p>
                    <div className="flex items-center gap-1 mt-1"><Star size={12} className="text-amber-400 fill-amber-400" /><span className="text-xs font-medium text-gray-600">{iv.score}</span></div>
                  </div>
                )}
                {iv.status === 'Scheduled' && (
                  <div className="flex items-center gap-2 mt-3">
                    <button className="btn-primary text-xs" onClick={() => toast.success('Joining link copied')}>Join Interview</button>
                    <button className="btn-secondary text-xs" onClick={() => toast.success('Reschedule dialog opened')}>Reschedule</button>
                    <button className="btn-ghost text-xs" onClick={() => toast.success('Feedback form opened')}>Add Feedback</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Application Timeline</h3>
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1 flex-shrink-0" />
                    {i < timeline.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-1" />}
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">{item.event}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Internal Notes</h3>
            <textarea value={note} onChange={e => setNote(e.target.value)} rows={4}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              placeholder="Add a note about this candidate..." />
            <button className="btn-primary text-sm mt-3" onClick={() => { toast.success('Note saved'); setNote(''); }}>
              <MessageSquare size={14} /> Save Note
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
