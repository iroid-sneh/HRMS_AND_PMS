'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Star, Trophy, TrendingUp, ChevronRight, Target, BarChart2 } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const leaderboard = [
  { rank: 1, name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', score: 4.82, delivery: 4.9, quality: 4.8, client: 4.9, collab: 4.7, learning: 4.8, trend: '+0.12', avatar: 'AR', color: 'from-amber-400 to-amber-600' },
  { rank: 2, name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', score: 4.71, delivery: 4.8, quality: 4.7, client: 4.6, collab: 4.8, learning: 4.7, trend: '+0.08', avatar: 'SK', color: 'from-blue-400 to-blue-600' },
  { rank: 3, name: 'Priya Desai', role: 'Flutter Dev', dept: 'Engineering', score: 4.55, delivery: 4.6, quality: 4.5, client: 4.5, collab: 4.6, learning: 4.5, trend: '+0.15', avatar: 'PD', color: 'from-green-400 to-green-600' },
  { rank: 4, name: 'Neha Gupta', role: 'UI/UX Designer', dept: 'Design', score: 4.42, delivery: 4.3, quality: 4.6, client: 4.5, collab: 4.4, learning: 4.3, trend: '+0.05', avatar: 'NG', color: 'from-pink-400 to-pink-600' },
  { rank: 5, name: 'Amit Shah', role: 'React Dev', dept: 'Engineering', score: 4.31, delivery: 4.2, quality: 4.4, client: 4.3, collab: 4.4, learning: 4.3, trend: '-0.03', avatar: 'AS', color: 'from-indigo-400 to-indigo-600' },
  { rank: 6, name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', score: 4.18, delivery: 4.1, quality: 4.3, client: 4.2, collab: 4.1, learning: 4.2, trend: '+0.10', avatar: 'RP', color: 'from-orange-400 to-orange-600' },
  { rank: 7, name: 'Kiran Mehta', role: 'Backend Dev', dept: 'Engineering', score: 4.05, delivery: 4.0, quality: 4.1, client: 4.0, collab: 4.1, learning: 4.0, trend: '+0.02', avatar: 'KM', color: 'from-teal-400 to-teal-600' },
  { rank: 8, name: 'Sanjay Verma', role: 'DevOps', dept: 'Infrastructure', score: 3.95, delivery: 3.9, quality: 4.0, client: 3.9, collab: 4.0, learning: 3.9, trend: '+0.07', avatar: 'SV', color: 'from-lime-400 to-lime-600' },
];

const krasData = [
  { category: 'Delivery', weight: 30, avg: 4.4 },
  { category: 'Quality', weight: 25, avg: 4.5 },
  { category: 'Client Sat.', weight: 20, avg: 4.3 },
  { category: 'Collaboration', weight: 15, avg: 4.4 },
  { category: 'Learning', weight: 10, avg: 4.2 },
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

export default function PerformancePage() {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'reviews' | 'awards'>('leaderboard');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Performance & KRA
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 Review Cycle · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Starting new review cycle')}>
              <Target size={14} /> New Review Cycle
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('KRA setup opened')}>
              <BarChart2 size={14} /> Setup KRAs
            </button>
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
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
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
          {(['leaderboard', 'reviews', 'awards'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'leaderboard' ? '🏆 Leaderboard' : tab === 'reviews' ? '📋 Reviews' : '🎖️ Awards'}
            </button>
          ))}
        </div>

        {activeTab === 'leaderboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Leaderboard Table */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Leaderboard — April 2026</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {leaderboard.map(emp => (
                  <div
                    key={emp.rank}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-blue-50/20 transition-colors cursor-pointer"
                    onClick={() => toast.success(`Opening ${emp.name}'s performance details`)}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${emp.rank <= 3 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                      {emp.rank <= 3 ? ['🥇', '🥈', '🥉'][emp.rank - 1] : emp.rank}
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-semibold">{emp.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800">{emp.name}</p>
                      <p className="text-[10px] text-gray-400">{emp.role} · {emp.dept}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-3">
                      {['delivery', 'quality', 'client', 'collab', 'learning'].map(key => (
                        <div key={key} className="text-center">
                          <p className="text-xs font-semibold text-gray-700 tabular-nums">{emp[key as keyof typeof emp]}</p>
                          <p className="text-[9px] text-gray-400 capitalize">{key.slice(0, 3)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-base font-bold text-blue-700 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{emp.score}</p>
                      <p className={`text-[10px] font-medium ${emp.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{emp.trend}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel */}
            <div className="space-y-5">
              {/* Radar Chart */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team KRA Avg</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#6b7280' }} />
                    <Radar name="Team" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* KRA Weights */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>KRA Categories</h3>
                <div className="space-y-3">
                  {krasData.map((kra, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">{kra.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400">{kra.weight}%</span>
                          <span className="text-xs font-semibold text-gray-700 tabular-nums">{kra.avg}</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${(kra.avg / 5) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Pending Reviews</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Starting review')}>Start Review</button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Cycle</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {pendingReviews.map((r, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 font-medium text-gray-800">{r.emp}</td>
                    <td className="px-3 py-3 text-gray-600">{r.cycle}</td>
                    <td className="px-3 py-3 text-gray-600">{r.type}</td>
                    <td className="px-3 py-3 text-gray-600">{r.due}</td>
                    <td className="px-3 py-3">
                      <span className="status-badge bg-amber-50 text-amber-700 text-[10px]">{r.status}</span>
                    </td>
                    <td className="px-3 py-3">
                      <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Opening review for ${r.emp}`)}>
                        Review <ChevronRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'awards' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Employee of the Month', winner: 'Anita Rao', score: '4.82', month: 'April 2026', reason: 'Exceptional project delivery and client satisfaction scores', icon: '🏆', color: 'from-amber-400 to-amber-600' },
              { title: 'Most Improved', winner: 'Priya Desai', score: '+0.15', month: 'April 2026', reason: 'Highest score improvement from previous month', icon: '📈', color: 'from-green-400 to-green-600' },
              { title: 'Team Player', winner: 'Suresh Kumar', score: '4.8', month: 'April 2026', reason: 'Highest collaboration score across all KRAs', icon: '🤝', color: 'from-blue-400 to-blue-600' },
            ].map((award, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-md transition-shadow cursor-pointer" onClick={() => toast.success(`${award.winner} awarded ${award.title}`)}>
                <div className="text-4xl mb-3">{award.icon}</div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">{award.title}</h3>
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${award.color} flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-white text-xl font-bold">{award.winner.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <p className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{award.winner}</p>
                <p className="text-2xl font-bold text-blue-600 mt-1 tabular-nums">{award.score}</p>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{award.reason}</p>
                <p className="text-[10px] text-gray-400 mt-2">{award.month}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
