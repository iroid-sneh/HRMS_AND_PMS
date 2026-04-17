'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Star, TrendingUp, Target, Award, MessageSquare, Edit2, CheckCircle2 } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const reviewee = {
  id: 'emp-002', name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery',
  grade: 'L5', avatar: 'AR', color: 'from-teal-500 to-teal-700',
  reviewCycle: 'April 2026', reviewType: 'Monthly Review',
  reviewer: 'Rahul Kapoor', status: 'Completed',
  overallScore: 4.82, rank: 1,
};

const kraScores = [
  { kra: 'Delivery', weight: 30, selfScore: 4.8, reviewerScore: 4.9, finalScore: 4.87, description: 'On-time delivery of tasks and milestones' },
  { kra: 'Quality', weight: 25, selfScore: 4.7, reviewerScore: 4.8, finalScore: 4.77, description: 'Code quality, bug rate, review scores' },
  { kra: 'Client Satisfaction', weight: 20, selfScore: 4.9, reviewerScore: 4.8, finalScore: 4.84, description: 'Client feedback and CSAT scores' },
  { kra: 'Collaboration', weight: 15, selfScore: 4.7, reviewerScore: 4.9, finalScore: 4.82, description: 'Team participation and peer feedback' },
  { kra: 'Learning & Growth', weight: 10, selfScore: 4.6, reviewerScore: 4.7, finalScore: 4.67, description: 'Certifications, courses, skill upgrades' },
];

const radarData = kraScores.map(k => ({ subject: k.kra.split(' ')[0], score: k.finalScore, fullMark: 5 }));

const scoreHistory = [
  { month: 'Nov', score: 4.55 },
  { month: 'Dec', score: 4.62 },
  { month: 'Jan', score: 4.70 },
  { month: 'Feb', score: 4.75 },
  { month: 'Mar', score: 4.78 },
  { month: 'Apr', score: 4.82 },
];

const comments = [
  { author: 'Rahul Kapoor', role: 'CEO', time: '12 Apr 2026', text: 'Anita has consistently delivered projects on time and maintained excellent client relationships. Her leadership on the iRoid HRMS project was exemplary.', type: 'reviewer' },
  { author: 'Anita Rao', role: 'Self', time: '10 Apr 2026', text: 'I focused on improving client communication this month and successfully delivered 3 milestones ahead of schedule. Looking to improve on documentation quality.', type: 'self' },
  { author: 'Suresh Kumar', role: 'Peer', time: '11 Apr 2026', text: 'Great team player. Always available to help and provides clear technical direction.', type: 'peer' },
];

const awards = [
  { award: 'Employee of the Month', date: 'April 2026', icon: '🏆' },
  { award: 'Best Project Manager', date: 'Q1 2026', icon: '⭐' },
  { award: 'Client Champion', date: 'Q4 2025', icon: '🎯' },
];

export default function PerformanceReviewDetailPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'kra' | 'history' | 'comments'>('overview');
  const [newComment, setNewComment] = useState('');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/performance" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Performance / Review Detail</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {reviewee.name} — {reviewee.reviewCycle}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Review exported')}><Edit2 size={14} /> Edit Review</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Review finalized!')}><CheckCircle2 size={14} /> Finalize</button>
          </div>
        </div>

        {/* Profile + Score Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${reviewee.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xl font-semibold">{reviewee.avatar}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{reviewee.name}</h2>
                  <p className="text-sm text-gray-500">{reviewee.role} · {reviewee.dept} · Grade {reviewee.grade}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-500">Reviewer: <span className="font-medium text-gray-700">{reviewee.reviewer}</span></span>
                    <span className="text-xs text-gray-500">Cycle: <span className="font-medium text-gray-700">{reviewee.reviewCycle}</span></span>
                    <span className="text-xs text-gray-500">Type: <span className="font-medium text-gray-700">{reviewee.reviewType}</span></span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="status-badge bg-green-50 text-green-700 mb-2 block">{reviewee.status}</span>
                  <div className="flex items-center gap-1 justify-end">
                    <Star size={18} className="text-amber-400 fill-amber-400" />
                    <span className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{reviewee.overallScore}</span>
                    <span className="text-sm text-gray-400">/5</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Rank #{reviewee.rank} this cycle</p>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-3 mt-4 pt-4 border-t border-gray-50">
                {kraScores.map((k, i) => (
                  <div key={i} className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{k.kra.split(' ')[0]}</p>
                    <div className="flex items-center justify-center gap-0.5 mt-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-bold text-gray-800">{k.finalScore}</span>
                    </div>
                    <p className="text-[9px] text-gray-400">{k.weight}% weight</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['overview', 'kra', 'history', 'comments'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'kra' ? 'KRA Breakdown' : tab === 'history' ? 'Score History' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* KPI Bento */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Overall Score', value: reviewee.overallScore.toString(), icon: Star, color: 'amber' },
                  { label: 'Team Rank', value: `#${reviewee.rank}`, icon: Award, color: 'blue' },
                  { label: 'Reviews Done', value: '5/5', icon: CheckCircle2, color: 'green' },
                  { label: 'Trend', value: '+0.12', icon: TrendingUp, color: 'violet' },
                ].map((kpi, i) => {
                  const Icon = kpi.icon;
                  const colorMap: Record<string, { badge: string; text: string }> = {
                    amber:  { badge: 'bg-amber-100 text-amber-600',  text: 'text-amber-700' },
                    blue:   { badge: 'bg-blue-100 text-blue-600',    text: 'text-blue-700' },
                    green:  { badge: 'bg-green-100 text-green-600',  text: 'text-green-700' },
                    violet: { badge: 'bg-violet-100 text-violet-600', text: 'text-violet-700' },
                  };
                  const c = colorMap[kpi.color];
                  return (
                    <div key={i} className="metric-card flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={16} className={c.text} /></div>
                      <div>
                        <p className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                        <p className="text-xs text-gray-500">{kpi.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Awards */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Awards & Recognition</h3>
                <div className="space-y-2">
                  {awards.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                      <span className="text-xl">{a.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-700">{a.award}</p>
                        <p className="text-[10px] text-gray-400">{a.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-700">Goals for Next Cycle</h3>
                  <button className="btn-primary text-xs" onClick={() => toast.success('Goal added')}><Target size={11} /> Add Goal</button>
                </div>
                <div className="space-y-2">
                  {[
                    { goal: 'Achieve 95% on-time delivery rate', status: 'In Progress', progress: 78 },
                    { goal: 'Complete PMP certification', status: 'Pending', progress: 30 },
                    { goal: 'Mentor 2 junior team members', status: 'In Progress', progress: 50 },
                  ].map((g, i) => (
                    <div key={i} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-sm text-gray-700">{g.goal}</p>
                        <span className={`status-badge text-[10px] ${g.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{g.status}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${g.progress}%` }} />
                        </div>
                        <span className="text-[10px] text-gray-500">{g.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">KRA Radar</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Strengths & Improvements</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] text-green-600 font-semibold uppercase tracking-wider mb-1.5">Strengths</p>
                    {['Excellent client communication', 'Strong project delivery track record', 'Great team leadership'].map((s, i) => (
                      <div key={i} className="flex items-start gap-1.5 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                        <p className="text-xs text-gray-600">{s}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-wider mb-1.5">Areas to Improve</p>
                    {['Technical documentation', 'Delegation to junior members'].map((s, i) => (
                      <div key={i} className="flex items-start gap-1.5 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                        <p className="text-xs text-gray-600">{s}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* KRA Breakdown Tab */}
        {activeTab === 'kra' && (
          <div className="space-y-4">
            {kraScores.map((k, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">{k.kra}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{k.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="status-badge bg-blue-50 text-blue-700 text-[10px]">{k.weight}% weight</span>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span className="text-base font-bold text-gray-800">{k.finalScore}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Self Score', value: k.selfScore, color: 'bg-violet-500' },
                    { label: 'Reviewer Score', value: k.reviewerScore, color: 'bg-blue-500' },
                    { label: 'Final Score', value: k.finalScore, color: 'bg-green-500' },
                  ].map((s, j) => (
                    <div key={j}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500">{s.label}</span>
                        <span className="text-xs font-semibold text-gray-700">{s.value}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className={`h-2 rounded-full ${s.color}`} style={{ width: `${(s.value / 5) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Score History Tab */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Performance Score Trend</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={scoreHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis domain={[4, 5]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Score" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 md:grid-cols-6 gap-3">
              {scoreHistory.map((s, i) => (
                <div key={i} className="text-center p-3 border border-gray-100 rounded-lg">
                  <p className="text-xs text-gray-400">{s.month}</p>
                  <div className="flex items-center justify-center gap-0.5 mt-1">
                    <Star size={11} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-gray-800">{s.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comments Tab */}
        {activeTab === 'comments' && (
          <div className="space-y-4">
            {comments.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${c.type === 'reviewer' ? 'bg-blue-100' : c.type === 'self' ? 'bg-violet-100' : 'bg-green-100'}`}>
                    <span className={`text-xs font-semibold ${c.type === 'reviewer' ? 'text-blue-700' : c.type === 'self' ? 'text-violet-700' : 'text-green-700'}`}>
                      {c.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{c.author}</p>
                      <span className={`status-badge text-[9px] ${c.type === 'reviewer' ? 'bg-blue-50 text-blue-700' : c.type === 'self' ? 'bg-violet-50 text-violet-700' : 'bg-green-50 text-green-700'}`}>{c.type}</span>
                      <span className="text-[10px] text-gray-400 ml-auto">{c.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{c.role}</p>
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Add Comment</h3>
              <textarea value={newComment} onChange={e => setNewComment(e.target.value)} rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                placeholder="Add your review comment..." />
              <button className="btn-primary text-sm mt-3" onClick={() => { toast.success('Comment added'); setNewComment(''); }}>
                <MessageSquare size={14} /> Add Comment
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
