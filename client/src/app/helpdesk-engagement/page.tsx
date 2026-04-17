'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Plus, Search, CheckCircle2, Clock, AlertCircle, MessageSquare, Megaphone, Heart, Send } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const tickets = [
  { id: 'HD-001', title: 'Laptop keyboard not working', emp: 'Priya Desai', category: 'IT', priority: 'High', status: 'Open', created: '11 Apr', sla: '4h', assignee: 'IT Team' },
  { id: 'HD-002', title: 'Salary slip not received for March', emp: 'Amit Shah', category: 'HR', priority: 'Medium', status: 'In Progress', created: '10 Apr', sla: '24h', assignee: 'Meera Joshi' },
  { id: 'HD-003', title: 'Office chair replacement needed', emp: 'Ravi Patel', category: 'Admin', priority: 'Low', status: 'Resolved', created: '08 Apr', sla: '48h', assignee: 'Admin Team' },
  { id: 'HD-004', title: 'VPN access not working from home', emp: 'Kiran Mehta', category: 'IT', priority: 'High', status: 'Open', created: '12 Apr', sla: '2h', assignee: 'IT Team' },
  { id: 'HD-005', title: 'Reimbursement form submission issue', emp: 'Neha Gupta', category: 'Finance', priority: 'Medium', status: 'In Progress', created: '09 Apr', sla: '24h', assignee: 'Finance Team' },
  { id: 'HD-006', title: 'Leave policy clarification needed', emp: 'Sanjay Verma', category: 'HR', priority: 'Low', status: 'Resolved', created: '07 Apr', sla: '48h', assignee: 'Meera Joshi' },
];

const announcements = [
  { id: 'ann-001', title: 'Q1 Performance Reviews Due by April 20', body: 'All managers must complete Q1 performance reviews for their team members by April 20, 2026. Please log in to the Performance module to submit scores.', author: 'Meera Joshi', role: 'HR Manager', date: '12 Apr', pinned: true, likes: 14 },
  { id: 'ann-002', title: 'Office Closed on April 14 — Dr. Ambedkar Jayanti', body: 'The office will remain closed on Monday, April 14, 2026 on account of Dr. B.R. Ambedkar Jayanti. Enjoy the long weekend!', author: 'Rahul Kapoor', role: 'CEO', date: '10 Apr', pinned: false, likes: 28 },
  { id: 'ann-003', title: 'New Cafeteria Menu Starting April 15', body: 'We\'re introducing a new lunch menu at the office cafeteria starting April 15. The menu includes healthier options and regional cuisines.', author: 'Admin Team', role: 'Administration', date: '09 Apr', pinned: false, likes: 22 },
];

const socialPosts = [
  { id: 'sp-001', author: 'Anita Rao', role: 'Project Manager', avatar: 'AR', color: 'from-teal-400 to-teal-600', content: 'Just wrapped up the StyleNest project milestone! 🎉 Huge shoutout to the entire team for their dedication. Client feedback was outstanding!', date: '2h ago', likes: 18, comments: 5, liked: false },
  { id: 'sp-002', author: 'Priya Desai', role: 'Flutter Developer', avatar: 'PD', color: 'from-cyan-400 to-cyan-600', content: 'Completed my Flutter certification today! 🚀 Excited to apply these new skills to our upcoming HealthSync project.', date: '5h ago', likes: 24, comments: 8, liked: true },
  { id: 'sp-003', author: 'Suresh Kumar', role: 'Tech Lead', avatar: 'SK', color: 'from-blue-400 to-blue-600', content: 'Great team standup today! We\'re on track for the TruckNow delivery. Keep up the momentum everyone! 💪', date: '1d ago', likes: 31, comments: 12, liked: false },
];

const birthdays = [
  { name: 'Ravi Patel', date: 'Today', dept: 'Quality', avatar: 'RP' },
  { name: 'Divya Singh', date: 'Apr 15', dept: 'Engineering', avatar: 'DS' },
  { name: 'Pooja Nair', date: 'Apr 18', dept: 'HR', avatar: 'PN' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Open:        { bg: 'bg-red-50',    text: 'text-red-700' },
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700' },
  Resolved:    { bg: 'bg-green-50',  text: 'text-green-700' },
  Closed:      { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

export default function HelpdeskEngagementPage() {
  const [activeTab, setActiveTab] = useState<'helpdesk' | 'announcements' | 'social'>('helpdesk');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set(['sp-002']));
  const [newPost, setNewPost] = useState('');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Helpdesk & Engagement
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Internal support, announcements & team engagement</p>
          </div>
          <div className="flex items-center gap-2">
            {activeTab === 'helpdesk' && (
              <button className="btn-primary text-sm" onClick={() => toast.success('New ticket form opened')}>
                <Plus size={14} /> New Ticket
              </button>
            )}
            {activeTab === 'announcements' && (
              <button className="btn-primary text-sm" onClick={() => toast.success('New announcement form opened')}>
                <Megaphone size={14} /> New Announcement
              </button>
            )}
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Tickets', value: '2', sub: 'need attention', color: 'red', icon: AlertCircle },
            { label: 'In Progress', value: '2', sub: 'being resolved', color: 'blue', icon: Clock },
            { label: 'Resolved Today', value: '5', sub: 'avg 3.2h SLA', color: 'green', icon: CheckCircle2 },
            { label: 'Engagement Score', value: '87%', sub: 'this month', color: 'violet', icon: Heart },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              red:    { bg: 'bg-red-50',    text: 'text-red-700',    badge: 'bg-red-100 text-red-600' },
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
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
          {(['helpdesk', 'announcements', 'social'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'helpdesk' ? '🎫 Helpdesk' : tab === 'announcements' ? '📢 Announcements' : '💬 Social Wall'}
            </button>
          ))}
        </div>

        {activeTab === 'helpdesk' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Support Tickets</h3>
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search tickets..." className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-44" />
                </div>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ticket</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Assignee</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {tickets.map(t => {
                    const sc = statusColors[t.status] || statusColors['Open'];
                    return (
                      <tr key={t.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Opening ticket ${t.id}`)}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-gray-400">{t.id}</span>
                          </div>
                          <p className="font-medium text-gray-800 text-sm mt-0.5">{t.title}</p>
                          <p className="text-[10px] text-gray-400">{t.emp} · {t.created}</p>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${t.category === 'IT' ? 'bg-blue-50 text-blue-700' : t.category === 'HR' ? 'bg-violet-50 text-violet-700' : t.category === 'Finance' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {t.category}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${t.priority === 'High' ? 'bg-red-50 text-red-700' : t.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                            {t.priority}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-600">{t.assignee}</td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{t.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Right Panel */}
            <div className="space-y-5">
              {/* Category Breakdown */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Tickets by Category</h3>
                <div className="space-y-3">
                  {[
                    { cat: 'IT', count: 2, total: 6, color: 'bg-blue-500' },
                    { cat: 'HR', count: 2, total: 6, color: 'bg-violet-500' },
                    { cat: 'Finance', count: 1, total: 6, color: 'bg-green-500' },
                    { cat: 'Admin', count: 1, total: 6, color: 'bg-amber-500' },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">{item.cat}</span>
                        <span className="text-xs font-semibold text-gray-700">{item.count}</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: `${(item.count / item.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Birthdays */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>🎂 Upcoming Birthdays</h3>
                <div className="space-y-3">
                  {birthdays.map((b, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-semibold">{b.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{b.name}</p>
                        <p className="text-[10px] text-gray-400">{b.dept}</p>
                      </div>
                      <span className={`text-xs font-medium ${b.date === 'Today' ? 'text-pink-600' : 'text-gray-500'}`}>{b.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="space-y-4">
            {announcements.map(ann => (
              <div key={ann.id} className={`bg-white rounded-xl border shadow-sm p-5 ${ann.pinned ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {ann.pinned && <span className="status-badge bg-blue-100 text-blue-700 text-[10px]">📌 Pinned</span>}
                      <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{ann.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{ann.body}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                          <span className="text-white text-[9px] font-semibold">{ann.author.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="text-xs text-gray-500">{ann.author} · {ann.role}</span>
                      </div>
                      <span className="text-xs text-gray-400">{ann.date}</span>
                    </div>
                  </div>
                  <button
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-500 transition-colors ml-4"
                    onClick={() => toast.success(`Liked announcement: ${ann.title}`)}
                  >
                    <Heart size={14} />
                    <span>{ann.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'social' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Post Composer */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-semibold">RK</span>
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newPost}
                      onChange={e => setNewPost(e.target.value)}
                      placeholder="Share an update with your team..."
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                      rows={2}
                    />
                    <div className="flex items-center justify-end mt-2">
                      <button
                        className="btn-primary text-xs"
                        onClick={() => { if (newPost.trim()) { toast.success('Post shared!'); setNewPost(''); } else { toast.error('Write something first'); } }}
                      >
                        <Send size={12} /> Post
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Posts */}
              {socialPosts.map(post => (
                <div key={post.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${post.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-semibold">{post.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-800">{post.author}</p>
                        <span className="text-xs text-gray-400">·</span>
                        <p className="text-xs text-gray-400">{post.role}</p>
                        <span className="text-xs text-gray-400 ml-auto">{post.date}</span>
                      </div>
                      <p className="text-sm text-gray-700 mt-2 leading-relaxed">{post.content}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <button
                          className={`flex items-center gap-1.5 text-xs transition-colors ${likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
                          onClick={() => {
                            const newLiked = new Set(likedPosts);
                            if (newLiked.has(post.id)) { newLiked.delete(post.id); } else { newLiked.add(post.id); }
                            setLikedPosts(newLiked);
                            toast.success(newLiked.has(post.id) ? 'Liked!' : 'Unliked');
                          }}
                        >
                          <Heart size={13} className={likedPosts.has(post.id) ? 'fill-red-500' : ''} />
                          {post.likes + (likedPosts.has(post.id) && !post.liked ? 1 : 0)}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-500 transition-colors" onClick={() => toast.info('Comments opened')}>
                          <MessageSquare size={13} />
                          {post.comments}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Panel */}
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>📊 Active Polls</h3>
                <div className="space-y-4">
                  {[
                    { question: 'Best day for team outing?', options: [{ label: 'Saturday', votes: 12 }, { label: 'Sunday', votes: 8 }, { label: 'Friday evening', votes: 6 }], total: 26 },
                    { question: 'Preferred work mode?', options: [{ label: 'Office', votes: 15 }, { label: 'Hybrid', votes: 10 }, { label: 'Remote', votes: 5 }], total: 30 },
                  ].map((poll, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-4">
                      <p className="text-sm font-medium text-gray-800 mb-3">{poll.question}</p>
                      <div className="space-y-2">
                        {poll.options.map((opt, j) => (
                          <button
                            key={j}
                            className="w-full text-left"
                            onClick={() => toast.success(`Voted: ${opt.label}`)}
                          >
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-xs text-gray-600">{opt.label}</span>
                              <span className="text-xs font-medium text-gray-500">{Math.round((opt.votes / poll.total) * 100)}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className="h-full rounded-full bg-blue-400 transition-all" style={{ width: `${(opt.votes / poll.total) * 100}%` }} />
                            </div>
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-2">{poll.total} votes</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
