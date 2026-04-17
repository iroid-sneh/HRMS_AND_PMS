'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Download, Award, Star } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { toast } from 'sonner';

const leaderboard = [
  { rank: 1, emp: 'Priya Desai', dept: 'Flutter', avatar: 'PD', color: 'from-violet-500 to-violet-700', score: 948, delivery: 95, quality: 92, client: 98, discipline: 94, trend: '+12', badge: '🏆 Star Performer' },
  { rank: 2, emp: 'Suresh Kumar', dept: 'Backend', avatar: 'SK', color: 'from-blue-500 to-blue-700', score: 912, delivery: 90, quality: 88, client: 95, discipline: 91, trend: '+8', badge: '⭐ Tech Champion' },
  { rank: 3, emp: 'Anita Rao', dept: 'PM', avatar: 'AR', color: 'from-teal-500 to-teal-700', score: 895, delivery: 88, quality: 90, client: 92, discipline: 89, trend: '+5', badge: '💼 Delivery Leader' },
  { rank: 4, emp: 'Meera Joshi', dept: 'HR', avatar: 'MJ', color: 'from-pink-500 to-pink-700', score: 872, delivery: 82, quality: 88, client: 90, discipline: 95, trend: '+3', badge: null },
  { rank: 5, emp: 'Amit Shah', dept: 'React', avatar: 'AS', color: 'from-green-500 to-green-700', score: 845, delivery: 85, quality: 82, client: 85, discipline: 88, trend: '-2', badge: null },
  { rank: 6, emp: 'Ravi Patel', dept: 'QA', avatar: 'RP', color: 'from-amber-500 to-amber-700', score: 820, delivery: 80, quality: 85, client: 82, discipline: 85, trend: '+1', badge: null },
  { rank: 7, emp: 'Neha Gupta', dept: 'Design', avatar: 'NG', color: 'from-rose-500 to-rose-700', score: 798, delivery: 78, quality: 80, client: 82, discipline: 80, trend: '-5', badge: null },
];

const scoreTrend = [
  { month: 'Nov', Priya: 820, Suresh: 880, Anita: 860 },
  { month: 'Dec', Priya: 855, Suresh: 890, Anita: 870 },
  { month: 'Jan', Priya: 880, Suresh: 895, Anita: 875 },
  { month: 'Feb', Priya: 905, Suresh: 900, Anita: 880 },
  { month: 'Mar', Priya: 930, Suresh: 908, Anita: 888 },
  { month: 'Apr', Priya: 948, Suresh: 912, Anita: 895 },
];

const awards = [
  { title: 'Employee of the Month', winner: 'Priya Desai', month: 'April 2026', reason: 'Exceptional delivery on Flutter migration project', icon: '🏆' },
  { title: 'Tech Champion', winner: 'Suresh Kumar', month: 'March 2026', reason: 'Outstanding technical leadership and mentoring', icon: '⭐' },
  { title: 'Client Delight Award', winner: 'Anita Rao', month: 'March 2026', reason: 'Achieved 4.9/5 client satisfaction score', icon: '💼' },
  { title: 'Rising Star', winner: 'Amit Shah', month: 'February 2026', reason: 'Fastest skill growth in React ecosystem', icon: '🌟' },
];

export default function AwardsLeaderboardPage() {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'awards' | 'trend'>('leaderboard');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/performance" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Performance / Awards & Leaderboard</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Awards & Leaderboard</h1>
              <p className="text-sm text-gray-500 mt-0.5">Top performers · Monthly awards · Score trends</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Leaderboard exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Award nomination submitted')}><Award size={14} /> Nominate</button>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4">
          {leaderboard.slice(0, 3).map((emp, i) => (
            <div key={emp.rank} className={`bg-white rounded-xl border p-5 shadow-sm text-center ${i === 0 ? 'border-amber-200 bg-amber-50/30' : 'border-gray-100'}`}>
              <div className="text-2xl mb-2">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</div>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center mx-auto mb-2`}>
                <span className="text-white text-sm font-bold">{emp.avatar}</span>
              </div>
              <p className="font-semibold text-gray-900 text-sm">{emp.emp}</p>
              <p className="text-xs text-gray-500 mb-2">{emp.dept}</p>
              <p className="text-2xl font-bold text-gray-900">{emp.score}</p>
              <p className="text-xs text-gray-400">points</p>
              {emp.badge && <div className="mt-2 text-xs font-medium text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">{emp.badge}</div>}
              <p className={`text-xs font-semibold mt-1 ${emp.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{emp.trend} this month</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['leaderboard', 'awards', 'trend'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'leaderboard' ? 'Full Leaderboard' : tab === 'awards' ? 'Awards History' : 'Score Trends'}
              </button>
            ))}
          </div>

          {activeTab === 'leaderboard' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Rank', 'Employee', 'Delivery', 'Quality', 'Client', 'Discipline', 'Total Score', 'Trend'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leaderboard.map(row => (
                    <tr key={row.rank} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${row.rank === 1 ? 'bg-amber-100 text-amber-700' : row.rank === 2 ? 'bg-gray-100 text-gray-600' : row.rank === 3 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-500'}`}>
                          {row.rank}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${row.color} flex items-center justify-center`}>
                            <span className="text-white text-xs font-bold">{row.avatar}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{row.emp}</p>
                            <p className="text-xs text-gray-400">{row.dept}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.delivery}</td>
                      <td className="px-4 py-3 text-gray-700">{row.quality}</td>
                      <td className="px-4 py-3 text-gray-700">{row.client}</td>
                      <td className="px-4 py-3 text-gray-700">{row.discipline}</td>
                      <td className="px-4 py-3 font-bold text-gray-900">{row.score}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${row.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{row.trend}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'awards' && (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {awards.map((award, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50/50">
                  <div className="text-3xl">{award.icon}</div>
                  <div>
                    <p className="font-semibold text-gray-900">{award.title}</p>
                    <p className="text-sm text-blue-600 font-medium">{award.winner}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{award.month}</p>
                    <p className="text-xs text-gray-600 mt-1">{award.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'trend' && (
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Top 3 Score Trend (6 Months)</h3>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={scoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis domain={[800, 960]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="Priya" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="Suresh" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="Anita" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
