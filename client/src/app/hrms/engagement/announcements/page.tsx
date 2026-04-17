'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Send, Users, BarChart2, Lightbulb, Bell } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const announcements = [
  { id: 'ann-001', title: 'Annual Performance Reviews — April 2026', body: 'All employees must complete their self-assessment by April 15th. Managers should submit reviews by April 20th. Please log in to the Performance module to get started.', author: 'Meera Joshi', role: 'HR Manager', date: '10 Apr 2026', priority: 'High', category: 'HR' },
  { id: 'ann-002', title: 'Office Closure — Good Friday (3 Apr)', body: 'The office will remain closed on Friday, April 3rd, 2026 on account of Good Friday. All employees are requested to plan their work accordingly.', author: 'Rahul Kapoor', role: 'CEO', date: '01 Apr 2026', priority: 'Medium', category: 'General' },
  { id: 'ann-003', title: 'New Leave Policy — Effective May 2026', body: 'We are updating our leave policy effective May 1st, 2026. Key changes include: 2 additional casual leaves, revised sick leave carry-forward rules, and new comp-off policy. Full details in the HR portal.', author: 'Meera Joshi', role: 'HR Manager', date: '08 Apr 2026', priority: 'High', category: 'Policy' },
  { id: 'ann-004', title: 'Team Outing — April 25th, 2026', body: 'We are organizing a team outing on April 25th. Venue: Imagica Theme Park, Khopoli. Buses will depart from office at 8:00 AM. Please confirm your attendance by April 18th.', author: 'Rahul Kapoor', role: 'CEO', date: '11 Apr 2026', priority: 'Low', category: 'Events' },
];

const polls = [
  {
    id: 'poll-001', question: 'What time works best for the monthly all-hands meeting?', author: 'Meera Joshi', totalVotes: 28, endDate: '20 Apr 2026', status: 'Active',
    options: [{ text: '10:00 AM', votes: 12 }, { text: '2:00 PM', votes: 10 }, { text: '4:00 PM', votes: 6 }],
  },
  {
    id: 'poll-002', question: 'Which team outing activity would you prefer?', author: 'Rahul Kapoor', totalVotes: 32, endDate: '18 Apr 2026', status: 'Active',
    options: [{ text: 'Bowling Night', votes: 14 }, { text: 'Escape Room', votes: 11 }, { text: 'Dinner & Games', votes: 7 }],
  },
  {
    id: 'poll-003', question: 'How satisfied are you with the current WFH policy?', author: 'Meera Joshi', totalVotes: 24, endDate: '05 Apr 2026', status: 'Closed',
    options: [{ text: 'Very Satisfied', votes: 10 }, { text: 'Satisfied', votes: 8 }, { text: 'Neutral', votes: 4 }, { text: 'Dissatisfied', votes: 2 }],
  },
];

const suggestions = [
  { id: 'sug-001', title: 'Add standing desks to the office', submittedBy: 'Anonymous', date: '09 Apr 2026', category: 'Facilities', votes: 12, status: 'Under Review' },
  { id: 'sug-002', title: 'Monthly tech talk sessions by team members', submittedBy: 'Suresh Kumar', date: '07 Apr 2026', category: 'Learning', votes: 18, status: 'Approved' },
  { id: 'sug-003', title: 'Flexible Friday — work from anywhere', submittedBy: 'Anonymous', date: '05 Apr 2026', category: 'Policy', votes: 22, status: 'Under Review' },
  { id: 'sug-004', title: 'Better coffee machine in the pantry', submittedBy: 'Anonymous', date: '03 Apr 2026', category: 'Facilities', votes: 15, status: 'Implemented' },
];

const engagementData = [
  { month: 'Nov', score: 72 },
  { month: 'Dec', score: 75 },
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 74 },
  { month: 'Mar', score: 80 },
  { month: 'Apr', score: 82 },
];

const priorityColors: Record<string, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

const categoryColors: Record<string, string> = {
  HR: 'bg-violet-100 text-violet-700',
  General: 'bg-blue-100 text-blue-700',
  Policy: 'bg-orange-100 text-orange-700',
  Events: 'bg-green-100 text-green-700',
  Facilities: 'bg-cyan-100 text-cyan-700',
  Learning: 'bg-indigo-100 text-indigo-700',
};

const suggestionStatusColors: Record<string, string> = {
  'Under Review': 'bg-amber-50 text-amber-700',
  Approved: 'bg-blue-50 text-blue-700',
  Implemented: 'bg-green-50 text-green-700',
  Rejected: 'bg-red-50 text-red-700',
};

export default function AnnouncementsPage() {
  const [activeTab, setActiveTab] = useState<'announcements' | 'polls' | 'suggestions'>('announcements');
  const [votedPolls, setVotedPolls] = useState<Record<string, number>>({});
  const [showAnnForm, setShowAnnForm] = useState(false);
  const [annForm, setAnnForm] = useState({ title: '', body: '', priority: 'Medium', category: 'General' });

  const handleVote = (pollId: string, optionIdx: number) => {
    if (votedPolls[pollId] !== undefined) { toast.error('You have already voted'); return; }
    setVotedPolls(prev => ({ ...prev, [pollId]: optionIdx }));
    toast.success('Vote recorded!');
  };

  const handlePublish = () => {
    if (!annForm.title || !annForm.body) { toast.error('Please fill required fields'); return; }
    toast.success('Announcement published successfully');
    setShowAnnForm(false);
    setAnnForm({ title: '', body: '', priority: 'Medium', category: 'General' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/engagement" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Engagement / Announcements</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Announcements, Polls & Suggestions</h1>
              <p className="text-sm text-gray-500 mt-0.5">Company communications · Pulse checks · Feedback</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-primary text-sm" onClick={() => setShowAnnForm(true)}><Plus size={14} /> New Announcement</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Announcements', value: '4', sub: 'This month', icon: Bell, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Polls', value: '2', sub: '60 total votes', icon: BarChart2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Suggestions', value: '4', sub: '2 under review', icon: Lightbulb, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Engagement Score', value: '82%', sub: '+2% from last month', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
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

        {/* Engagement Trend */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Engagement Score Trend</h3>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => `${v}%`} />
              <Bar dataKey="score" name="Engagement" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* New Announcement Form */}
        {showAnnForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Create Announcement</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
                <input className="input-field text-sm" placeholder="Announcement title" value={annForm.title} onChange={e => setAnnForm({ ...annForm, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Message *</label>
                <textarea className="input-field text-sm h-24 resize-none" placeholder="Write your announcement..." value={annForm.body} onChange={e => setAnnForm({ ...annForm, body: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Priority</label>
                  <select className="input-field text-sm" value={annForm.priority} onChange={e => setAnnForm({ ...annForm, priority: e.target.value })}>
                    {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
                  <select className="input-field text-sm" value={annForm.category} onChange={e => setAnnForm({ ...annForm, category: e.target.value })}>
                    {['General', 'HR', 'Policy', 'Events', 'IT'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handlePublish}><Send size={14} /> Publish</button>
              <button className="btn-secondary text-sm" onClick={() => setShowAnnForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['announcements', 'polls', 'suggestions'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'announcements' && (
            <div className="divide-y divide-gray-50">
              {announcements.map(ann => (
                <div key={ann.id} className="p-4 hover:bg-gray-50/50">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[ann.priority]}`}>{ann.priority}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[ann.category] || 'bg-gray-100 text-gray-600'}`}>{ann.category}</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm">{ann.title}</h4>
                      <p className="text-sm text-gray-600 mt-1 leading-relaxed">{ann.body}</p>
                      <p className="text-xs text-gray-400 mt-2">{ann.author} · {ann.role} · {ann.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'polls' && (
            <div className="p-4 space-y-4">
              {polls.map(poll => (
                <div key={poll.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{poll.question}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">By {poll.author} · {poll.totalVotes} votes · Ends {poll.endDate}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${poll.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{poll.status}</span>
                  </div>
                  <div className="space-y-2">
                    {poll.options.map((opt, i) => {
                      const pct = Math.round((opt.votes / poll.totalVotes) * 100);
                      const voted = votedPolls[poll.id] === i;
                      return (
                        <button key={i} onClick={() => poll.status === 'Active' && handleVote(poll.id, i)}
                          className={`w-full text-left p-2 rounded-lg border transition-colors ${voted ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:bg-gray-50'}`}>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className={voted ? 'text-blue-700 font-medium' : 'text-gray-700'}>{opt.text}</span>
                            <span className="text-xs text-gray-500">{pct}%</span>
                          </div>
                          <div className="bg-gray-100 rounded-full h-1.5">
                            <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${pct}%` }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'suggestions' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Suggestion', 'Submitted By', 'Category', 'Votes', 'Date', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {suggestions.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.title}</td>
                      <td className="px-4 py-3 text-gray-500">{row.submittedBy}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[row.category] || 'bg-gray-100 text-gray-600'}`}>{row.category}</span></td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.votes} 👍</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.date}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${suggestionStatusColors[row.status]}`}>{row.status}</span></td>
                      <td className="px-4 py-3">
                        {row.status === 'Under Review' && (
                          <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success('Suggestion approved')}>Approve</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
