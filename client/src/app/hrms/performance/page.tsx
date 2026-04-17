'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Star, Trophy, TrendingUp, Target, BarChart2, Plus, ChevronRight } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const leaderboard = [
  { rank: 1, name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', score: 4.82, avatar: 'AR', color: 'from-amber-400 to-amber-600', trend: '+0.12' },
  { rank: 2, name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', score: 4.71, avatar: 'SK', color: 'from-blue-400 to-blue-600', trend: '+0.08' },
  { rank: 3, name: 'Priya Desai', role: 'Flutter Dev', dept: 'Engineering', score: 4.55, avatar: 'PD', color: 'from-green-400 to-green-600', trend: '+0.15' },
  { rank: 4, name: 'Neha Gupta', role: 'UI/UX Designer', dept: 'Design', score: 4.42, avatar: 'NG', color: 'from-pink-400 to-pink-600', trend: '+0.05' },
  { rank: 5, name: 'Amit Shah', role: 'React Dev', dept: 'Engineering', score: 4.31, avatar: 'AS', color: 'from-indigo-400 to-indigo-600', trend: '-0.03' },
  { rank: 6, name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', score: 4.18, avatar: 'RP', color: 'from-orange-400 to-orange-600', trend: '+0.10' },
];

const radarData = [
  { subject: 'Delivery', A: 4.4, fullMark: 5 },
  { subject: 'Quality', A: 4.5, fullMark: 5 },
  { subject: 'Client', A: 4.3, fullMark: 5 },
  { subject: 'Collab', A: 4.4, fullMark: 5 },
  { subject: 'Learning', A: 4.2, fullMark: 5 },
];

const pendingReviews = [
  { emp: 'Amit Shah', cycle: 'April 2026', type: 'Monthly Review', due: '15 Apr', status: 'Self Pending' },
  { emp: 'Ravi Patel', cycle: 'April 2026', type: 'Monthly Review', due: '15 Apr', status: 'Reviewer Pending' },
  { emp: 'Kiran Mehta', cycle: 'Q1 2026', type: 'Quarterly Review', due: '20 Apr', status: 'Self Pending' },
];

export default function HRMSPerformancePage() {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'reviews' | 'goals'>('leaderboard');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Performance</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Performance & KRA</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 Review Cycle · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Starting new review cycle')}><Target size={14} /> New Review Cycle</button>
            <Link href="/hrms/performance/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Add Review</Link>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Avg Team Score', value: '4.37', sub: 'April 2026', color: 'blue', icon: Star },
            { label: 'Reviews Completed', value: '24/32', sub: '75% completion', color: 'green', icon: TrendingUp },
            { label: 'Pending Reviews', value: '8', sub: 'due by 15 Apr', color: 'amber', icon: Target },
            { label: 'Top Performer', value: 'Anita Rao', sub: 'Score: 4.82', color: 'violet', icon: Trophy },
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
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['leaderboard', 'reviews', 'goals'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'leaderboard' ? 'Leaderboard' : tab === 'reviews' ? 'Pending Reviews' : 'Goals & KRAs'}
            </button>
          ))}
        </div>

        {/* Leaderboard */}
        {activeTab === 'leaderboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Performance Leaderboard</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {leaderboard.map(emp => (
                  <div key={emp.rank} className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${emp.rank === 1 ? 'bg-amber-100 text-amber-700' : emp.rank === 2 ? 'bg-gray-100 text-gray-600' : emp.rank === 3 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-500'}`}>
                      {emp.rank}
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-semibold">{emp.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <Link href={`/hrms/performance/${emp.rank}`} className="text-sm font-medium text-gray-800 hover:text-blue-600">{emp.name}</Link>
                      <p className="text-[10px] text-gray-400">{emp.role} · {emp.dept}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={13} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-bold text-gray-800">{emp.score}</span>
                    </div>
                    <span className={`text-xs font-medium ${emp.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{emp.trend}</span>
                    <Link href={`/hrms/performance/${emp.rank}`} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"><ChevronRight size={14} /></Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team KRA Radar</h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <Radar name="Team Avg" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Pending Reviews */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Pending Reviews</h3>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Cycle', 'Type', 'Due Date', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {pendingReviews.map((r, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 font-medium text-gray-800">{r.emp}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{r.cycle}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{r.type}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{r.due}</td>
                    <td className="px-5 py-3"><span className="status-badge bg-amber-50 text-amber-700 text-[10px]">{r.status}</span></td>
                    <td className="px-5 py-3">
                      <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Opening review for ${r.emp}`)}>Start Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Goals & KRAs */}
        {activeTab === 'goals' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">KRA Framework — April 2026</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('KRA setup opened')}><BarChart2 size={12} /> Setup KRAs</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { category: 'Delivery', weight: 30, avg: 4.4, description: 'On-time delivery of tasks and milestones' },
                { category: 'Quality', weight: 25, avg: 4.5, description: 'Code quality, bug rate, review scores' },
                { category: 'Client Satisfaction', weight: 20, avg: 4.3, description: 'Client feedback and CSAT scores' },
                { category: 'Collaboration', weight: 15, avg: 4.4, description: 'Team participation and peer feedback' },
                { category: 'Learning & Growth', weight: 10, avg: 4.2, description: 'Certifications, courses, skill upgrades' },
              ].map((kra, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-800">{kra.category}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{kra.description}</p>
                    </div>
                    <span className="status-badge bg-blue-50 text-blue-700 text-[10px]">{kra.weight}%</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(kra.avg / 5) * 100}%` }} />
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-semibold text-gray-700">{kra.avg}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
