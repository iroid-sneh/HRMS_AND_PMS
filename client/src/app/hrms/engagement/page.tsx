'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Heart, MessageSquare, ThumbsUp, Plus, Send, Users, TrendingUp, Smile, BarChart2 } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const posts = [
  { id: 'p001', author: 'Rahul Kapoor', avatar: 'RK', color: 'from-blue-500 to-blue-700', time: '2h ago', content: '🎉 Congratulations to the entire team for delivering the iRoid HRMS v2.0 on time! This was a massive effort and every single person contributed. Proud of you all! #TeamWork #Delivery', likes: 18, comments: 5, type: 'announcement' },
  { id: 'p002', author: 'Meera Joshi', avatar: 'MJ', color: 'from-violet-500 to-violet-700', time: '4h ago', content: '📢 Reminder: Annual Performance Reviews are due by April 15th. Please complete your self-assessment in the Performance module. Reach out to HR if you need any help!', likes: 12, comments: 3, type: 'hr' },
  { id: 'p003', author: 'Anita Rao', avatar: 'AR', color: 'from-teal-500 to-teal-700', time: '1d ago', content: 'Shoutout to Priya Desai for going above and beyond on the Flutter migration project! Her dedication and technical skills made a huge difference. 🚀 #EmployeeSpotlight', likes: 24, comments: 8, type: 'recognition' },
  { id: 'p004', author: 'Suresh Kumar', avatar: 'SK', color: 'from-green-500 to-green-700', time: '2d ago', content: 'Team, I have shared a new internal course on Flutter Advanced State Management. Check it out in the Learning module. Let me know if you have any questions! 📚', likes: 9, comments: 2, type: 'learning' },
];

const polls = [
  {
    id: 'poll-001', question: 'What time works best for the monthly all-hands meeting?', author: 'Meera Joshi', votes: 28,
    options: [
      { text: '10:00 AM', votes: 12 },
      { text: '2:00 PM', votes: 10 },
      { text: '4:00 PM', votes: 6 },
    ],
  },
  {
    id: 'poll-002', question: 'Which team outing activity would you prefer?', author: 'Rahul Kapoor', votes: 32,
    options: [
      { text: 'Bowling Night', votes: 14 },
      { text: 'Escape Room', votes: 11 },
      { text: 'Dinner & Games', votes: 7 },
    ],
  },
];

const recognitions = [
  { from: 'Anita Rao', to: 'Priya Desai', badge: '⭐ Star Performer', message: 'Outstanding work on the Flutter migration!', date: '12 Apr' },
  { from: 'Rahul Kapoor', to: 'Suresh Kumar', badge: '🏆 Tech Champion', message: 'Excellent technical leadership this quarter.', date: '10 Apr' },
  { from: 'Meera Joshi', to: 'Pooja Nair', badge: '💪 Team Player', message: 'Always ready to help and support the team.', date: '08 Apr' },
];

export default function EngagementPage() {
  const [activeTab, setActiveTab] = useState<'feed' | 'polls' | 'recognition'>('feed');
  const [newPost, setNewPost] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [votedPolls, setVotedPolls] = useState<Record<string, number>>({});

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(postId)) { next.delete(postId); toast.info('Like removed'); }
      else { next.add(postId); toast.success('Post liked!'); }
      return next;
    });
  };

  const votePoll = (pollId: string, optionIdx: number) => {
    if (votedPolls[pollId] !== undefined) { toast.info('You have already voted'); return; }
    setVotedPolls(prev => ({ ...prev, [pollId]: optionIdx }));
    toast.success('Vote recorded!');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Engagement</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Employee Engagement</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team feed, polls, and recognition · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/hrms/engagement/survey" className="btn-secondary text-sm flex items-center gap-1.5"><BarChart2 size={14} /> Surveys</Link>
            <button className="btn-primary text-sm" onClick={() => toast.success('Create post dialog opened')}><Plus size={14} /> New Post</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Engagement Score', value: '87%', sub: 'This month', color: 'blue', icon: TrendingUp },
            { label: 'Active Employees', value: '30/32', sub: 'Participated', color: 'green', icon: Users },
            { label: 'Recognitions', value: '12', sub: 'This month', color: 'amber', icon: Heart },
            { label: 'eNPS Score', value: '+42', sub: 'Employee NPS', color: 'violet', icon: Smile },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100 text-amber-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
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
          {(['feed', 'polls', 'recognition'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'feed' ? 'Team Feed' : tab === 'polls' ? 'Polls & Surveys' : 'Recognition Wall'}
            </button>
          ))}
        </div>

        {/* Team Feed */}
        {activeTab === 'feed' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Post Composer */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-semibold">RK</span>
                  </div>
                  <div className="flex-1">
                    <textarea value={newPost} onChange={e => setNewPost(e.target.value)} rows={2}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                      placeholder="Share an update, announcement, or recognition..." />
                    <div className="flex items-center justify-end mt-2">
                      <button className="btn-primary text-xs" onClick={() => { toast.success('Post published!'); setNewPost(''); }}>
                        <Send size={12} /> Post
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Posts */}
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${post.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-semibold">{post.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-800">{post.author}</p>
                        <span className={`status-badge text-[9px] ${post.type === 'announcement' ? 'bg-blue-50 text-blue-700' : post.type === 'recognition' ? 'bg-amber-50 text-amber-700' : post.type === 'hr' ? 'bg-violet-50 text-violet-700' : 'bg-green-50 text-green-700'}`}>
                          {post.type}
                        </span>
                        <span className="text-[10px] text-gray-400 ml-auto">{post.time}</span>
                      </div>
                      <p className="text-sm text-gray-700 mt-2 leading-relaxed">{post.content}</p>
                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                        <button
                          className={`flex items-center gap-1.5 text-xs transition-colors ${likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                          onClick={() => toggleLike(post.id)}
                        >
                          <Heart size={13} className={likedPosts.has(post.id) ? 'fill-red-500' : ''} />
                          {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-500 transition-colors" onClick={() => toast.success('Comment dialog opened')}>
                          <MessageSquare size={13} /> {post.comments}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-green-500 transition-colors" onClick={() => toast.success('Post shared!')}>
                          <ThumbsUp size={13} /> Share
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Apply for Leave', href: '/hrms/attendance/apply' },
                    { label: 'View Payslip', href: '/hrms/payroll' },
                    { label: 'Submit Reimbursement', href: '/hrms/payroll' },
                    { label: 'Start Performance Review', href: '/hrms/performance' },
                    { label: 'Browse Courses', href: '/hrms/learning' },
                  ].map((link, i) => (
                    <Link key={i} href={link.href} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600 hover:text-blue-600">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Upcoming Events</h3>
                <div className="space-y-3">
                  {[
                    { event: 'All-Hands Meeting', date: '15 Apr, 10:00 AM', type: 'Meeting' },
                    { event: 'Team Outing', date: '20 Apr, 5:00 PM', type: 'Social' },
                    { event: 'Flutter Workshop', date: '22 Apr, 2:00 PM', type: 'Learning' },
                  ].map((ev, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-gray-700">{ev.event}</p>
                        <p className="text-[10px] text-gray-400">{ev.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Polls */}
        {activeTab === 'polls' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Active Polls</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Create poll dialog opened')}><Plus size={12} /> Create Poll</button>
            </div>
            {polls.map(poll => (
              <div key={poll.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h4 className="text-sm font-semibold text-gray-800">{poll.question}</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">by {poll.author} · {poll.votes} votes</p>
                <div className="space-y-2 mt-4">
                  {poll.options.map((option, i) => {
                    const pct = Math.round((option.votes / poll.votes) * 100);
                    const voted = votedPolls[poll.id] === i;
                    return (
                      <button key={i} onClick={() => votePoll(poll.id, i)}
                        className={`w-full text-left p-3 rounded-lg border transition-all ${voted ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:border-blue-200 hover:bg-blue-50/30'}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-700">{option.text}</span>
                          <span className="text-xs font-semibold text-gray-500">{pct}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${voted ? 'bg-blue-500' : 'bg-gray-300'}`} style={{ width: `${pct}%` }} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recognition Wall */}
        {activeTab === 'recognition' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Recognition Wall</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Give recognition dialog opened')}><Heart size={12} /> Give Recognition</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recognitions.map((r, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">
                  <div className="text-2xl mb-2">{r.badge.split(' ')[0]}</div>
                  <p className="text-sm font-semibold text-gray-800">{r.badge.split(' ').slice(1).join(' ')}</p>
                  <p className="text-xs text-gray-500 mt-1">To: <span className="font-medium text-gray-700">{r.to}</span></p>
                  <p className="text-xs text-gray-500">From: <span className="font-medium text-gray-700">{r.from}</span></p>
                  <p className="text-sm text-gray-600 mt-3 italic">"{r.message}"</p>
                  <p className="text-[10px] text-gray-400 mt-2">{r.date}</p>
                  <button className="flex items-center gap-1 text-xs text-red-400 hover:text-red-500 mt-3" onClick={() => toast.success('Liked recognition!')}>
                    <Heart size={12} /> Like
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
