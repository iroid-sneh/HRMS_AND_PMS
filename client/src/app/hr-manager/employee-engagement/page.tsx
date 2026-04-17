'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Heart, ThumbsUp, Gift, Ticket, Plus, Download, Star, Eye, Send, BarChart2, Award } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const announcements = [
  { id: 'AN-001', title: 'Q1 2026 Results: Record Revenue Quarter!', author: 'Rahul Kapoor', date: '10 Apr', category: 'Company', views: 88, likes: 42, pinned: true },
  { id: 'AN-002', title: 'New Work From Home Policy Effective May 2026', author: 'HR Team', date: '08 Apr', category: 'Policy', views: 76, likes: 28, pinned: false },
  { id: 'AN-003', title: 'Annual Team Outing – Vote for Destination!', author: 'HR Team', date: '06 Apr', category: 'Event', views: 92, likes: 65, pinned: false },
  { id: 'AN-004', title: 'Mandatory Security Training – Complete by 20 Apr', author: 'IT Team', date: '05 Apr', category: 'Training', views: 54, likes: 12, pinned: true },
];

const polls = [
  { id: 'P-001', question: 'Preferred team outing destination?', options: [{ text: 'Goa', votes: 28 }, { text: 'Manali', votes: 22 }, { text: 'Coorg', votes: 18 }, { text: 'Pondicherry', votes: 12 }], total: 80, status: 'Active', deadline: '18 Apr' },
  { id: 'P-002', question: 'Best day for monthly team lunch?', options: [{ text: 'Friday', votes: 42 }, { text: 'Thursday', votes: 24 }, { text: 'Wednesday', votes: 14 }], total: 80, status: 'Active', deadline: '15 Apr' },
];

const recognitions = [
  { id: 'R-001', from: 'Rahul Kapoor', to: 'Anita Rao', message: 'Outstanding project delivery on TruckNow!', badge: '⭐ Star Performer', date: '10 Apr', likes: 18 },
  { id: 'R-002', from: 'Anita Rao', to: 'Suresh Kumar', message: 'Brilliant technical leadership this quarter', badge: '🚀 Innovator', date: '09 Apr', likes: 14 },
  { id: 'R-003', from: 'Priya Desai', to: 'Arjun Mehta', message: 'Always goes above and beyond for the team', badge: '💪 Team Player', date: '08 Apr', likes: 22 },
  { id: 'R-004', from: 'HR Team', to: 'Sneha Patel', message: 'Best UI designs delivered this month!', badge: '🎨 Creative Genius', date: '07 Apr', likes: 16 },
];

const helpdeskTickets = [
  { id: 'HD-001', subject: 'Laptop not charging', category: 'IT', employee: 'Ravi Kumar', priority: 'High', status: 'Open', created: '11 Apr' },
  { id: 'HD-002', subject: 'Salary slip not received', category: 'Payroll', employee: 'Neha Gupta', priority: 'Medium', status: 'In Progress', created: '10 Apr' },
  { id: 'HD-003', subject: 'Leave balance incorrect', category: 'HR', employee: 'Amit Shah', priority: 'Medium', status: 'Open', created: '09 Apr' },
  { id: 'HD-004', subject: 'Access card not working', category: 'Admin', employee: 'Kiran Mehta', priority: 'Low', status: 'Resolved', created: '08 Apr' },
];

const engagementTrend = [
  { month: 'Oct', score: 72 }, { month: 'Nov', score: 74 }, { month: 'Dec', score: 70 },
  { month: 'Jan', score: 76 }, { month: 'Feb', score: 78 }, { month: 'Mar', score: 80 }, { month: 'Apr', score: 82 },
];

const categoryColor: Record<string, string> = {
  Company: 'bg-blue-50 text-blue-700', Policy: 'bg-violet-50 text-violet-700',
  Event: 'bg-green-50 text-green-700', Training: 'bg-amber-50 text-amber-700',
};
const priorityColor: Record<string, string> = {
  High: 'bg-red-50 text-red-700', Medium: 'bg-amber-50 text-amber-700', Low: 'bg-gray-100 text-gray-600',
};
const ticketStatusColor: Record<string, string> = {
  Open: 'bg-red-50 text-red-700', 'In Progress': 'bg-blue-50 text-blue-700', Resolved: 'bg-green-50 text-green-700',
};

export default function EmployeeEngagementPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'announcements' | 'recognition' | 'helpdesk'>('overview');
  const [newAnnouncement, setNewAnnouncement] = useState('');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Employee Engagement</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Employee Engagement</h1>
            <p className="text-sm text-gray-500 mt-0.5">Engagement Score: 82% · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/engagement/announcements" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> New Announcement</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Engagement Score', value: '82%', sub: '+2% vs last month', icon: Heart, color: 'bg-rose-50 text-rose-700' },
            { label: 'Active Polls', value: '2', sub: '80 total responses', icon: BarChart2, color: 'bg-blue-50 text-blue-700' },
            { label: 'Recognitions Given', value: '24', sub: 'This month', icon: Award, color: 'bg-amber-50 text-amber-700' },
            { label: 'Open Helpdesk Tickets', value: '4', sub: '1 high priority', icon: Ticket, color: 'bg-red-50 text-red-700' },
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
          {(['overview', 'announcements', 'recognition', 'helpdesk'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'overview' ? 'Overview' : tab === 'announcements' ? 'Announcements' : tab === 'recognition' ? 'Recognition' : 'Helpdesk'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Engagement Score Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={engagementTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip formatter={(v: number) => `${v}%`} />
                  <Line type="monotone" dataKey="score" name="Engagement" stroke="#ec4899" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Active Polls</h3>
              {polls.map(poll => {
                const maxVotes = Math.max(...poll.options.map(o => o.votes));
                return (
                  <div key={poll.id} className="mb-4 last:mb-0">
                    <p className="text-sm font-medium text-gray-800 mb-2">{poll.question}</p>
                    <div className="space-y-1.5">
                      {poll.options.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-xs text-gray-600 w-24 truncate">{opt.text}</span>
                          <div className="flex-1 bg-gray-100 rounded-full h-2">
                            <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(opt.votes / poll.total) * 100}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700 w-8 text-right">{opt.votes}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{poll.total} responses · Closes {poll.deadline}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="space-y-3">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Post New Announcement</h3>
              <textarea value={newAnnouncement} onChange={e => setNewAnnouncement(e.target.value)} placeholder="Write your announcement here..." className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows={3} />
              <div className="flex justify-end mt-2">
                <button className="btn-primary text-sm" onClick={() => { toast.success('Announcement published!'); setNewAnnouncement(''); }}>
                  <Send size={14} /> Publish
                </button>
              </div>
            </div>
            {announcements.map(ann => (
              <div key={ann.id} className={`card ${ann.pinned ? 'border-l-4 border-blue-500' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {ann.pinned && <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold">📌 Pinned</span>}
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${categoryColor[ann.category]}`}>{ann.category}</span>
                    </div>
                    <p className="font-semibold text-gray-800">{ann.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">By {ann.author} · {ann.date}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 ml-4">
                    <span className="flex items-center gap-1"><Eye size={12} /> {ann.views}</span>
                    <span className="flex items-center gap-1"><ThumbsUp size={12} /> {ann.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'recognition' && (
          <div className="space-y-3">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Give Recognition</h3>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Recipient name..." className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none">
                  {['⭐ Star Performer', '🚀 Innovator', '💪 Team Player', '🎨 Creative Genius', '🏆 Champion'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <textarea placeholder="Write a recognition message..." className="w-full mt-3 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows={2} />
              <div className="flex justify-end mt-2">
                <button className="btn-primary text-sm" onClick={() => toast.success('Recognition posted! 🎉')}><Gift size={14} /> Give Recognition</button>
              </div>
            </div>
            {recognitions.map(rec => (
              <div key={rec.id} className="card">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {rec.to.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-800">{rec.to}</span>
                      <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium">{rec.badge}</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{rec.message}"</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span>From {rec.from}</span>
                      <span>·</span>
                      <span>{rec.date}</span>
                      <button className="flex items-center gap-1 hover:text-rose-500 transition-colors" onClick={() => toast.success('Liked!')}><ThumbsUp size={11} /> {rec.likes}</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'helpdesk' && (
          <div className="space-y-4">
            <div className="card overflow-hidden p-0">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Ticket ID', 'Subject', 'Category', 'Employee', 'Priority', 'Status', 'Created', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {helpdeskTickets.map(ticket => (
                    <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-xs font-mono text-gray-500">{ticket.id}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-800">{ticket.subject}</td>
                      <td className="px-4 py-3"><span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{ticket.category}</span></td>
                      <td className="px-4 py-3 text-sm text-gray-700">{ticket.employee}</td>
                      <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityColor[ticket.priority]}`}>{ticket.priority}</span></td>
                      <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ticketStatusColor[ticket.status]}`}>{ticket.status}</span></td>
                      <td className="px-4 py-3 text-sm text-gray-500">{ticket.created}</td>
                      <td className="px-4 py-3">
                        <Link href="/hrms/engagement/helpdesk" className="text-xs text-blue-600 hover:underline">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
