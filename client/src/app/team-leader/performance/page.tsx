'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Star, TrendingUp, TrendingDown, Target, Award, ChevronRight, Plus, BarChart2 } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const teamPerformance = [
  { id: 1, name: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', role: 'Sr. Flutter Dev', score: 88, kra: 90, quality: 85, delivery: 92, collaboration: 88, growth: 84, trend: 'up', change: '+3', reviewStatus: 'Completed', goals: 4, goalsCompleted: 3 },
  { id: 2, name: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', role: 'React Developer', score: 82, kra: 80, quality: 88, delivery: 78, collaboration: 85, growth: 80, trend: 'up', change: '+5', reviewStatus: 'Pending', goals: 3, goalsCompleted: 2 },
  { id: 3, name: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', role: 'UI/UX Designer', score: 91, kra: 95, quality: 92, delivery: 88, collaboration: 90, growth: 92, trend: 'up', change: '+7', reviewStatus: 'Completed', goals: 5, goalsCompleted: 5 },
  { id: 4, name: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', role: 'Backend Dev', score: 79, kra: 75, quality: 80, delivery: 76, collaboration: 82, growth: 78, trend: 'down', change: '-2', reviewStatus: 'Pending', goals: 4, goalsCompleted: 2 },
  { id: 5, name: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', role: 'QA Engineer', score: 85, kra: 88, quality: 90, delivery: 82, collaboration: 84, growth: 80, trend: 'up', change: '+4', reviewStatus: 'In Review', goals: 3, goalsCompleted: 3 },
  { id: 6, name: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', role: 'Flutter Developer', score: 80, kra: 78, quality: 82, delivery: 80, collaboration: 80, growth: 78, trend: 'up', change: '+2', reviewStatus: 'Pending', goals: 3, goalsCompleted: 2 },
];

const teamRadar = [
  { subject: 'KRA', score: 84 }, { subject: 'Quality', score: 86 },
  { subject: 'Delivery', score: 83 }, { subject: 'Collaboration', score: 85 },
  { subject: 'Growth', score: 82 },
];

const scoreTrend = [
  { month: 'Nov', avg: 78 }, { month: 'Dec', avg: 80 }, { month: 'Jan', avg: 79 },
  { month: 'Feb', avg: 82 }, { month: 'Mar', avg: 84 }, { month: 'Apr', avg: 85 },
];

const reviewStatusConfig: Record<string, string> = {
  Completed: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  'In Review': 'bg-blue-100 text-blue-700',
};

export default function TeamLeaderPerformancePage() {
  const [selectedMember, setSelectedMember] = useState<typeof teamPerformance[0] | null>(null);

  const avgScore = Math.round(teamPerformance.reduce((sum, m) => sum + m.score, 0) / teamPerformance.length);

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Performance Tracking</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team iRoid Alpha · Q1 2026 Review Cycle</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Start Review
            </button>
          </div>
        </div>

        {/* KPI Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Team Avg Score', value: `${avgScore}%`, icon: Star, color: 'bg-amber-50 text-amber-700' },
            { label: 'Reviews Completed', value: `${teamPerformance.filter(m => m.reviewStatus === 'Completed').length}/${teamPerformance.length}`, icon: Target, color: 'bg-green-50 text-green-700' },
            { label: 'Pending Reviews', value: `${teamPerformance.filter(m => m.reviewStatus === 'Pending').length}`, icon: BarChart2, color: 'bg-amber-50 text-amber-700' },
            { label: 'Top Performer', value: 'Priya S.', icon: Award, color: 'bg-violet-50 text-violet-700' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${kpi.color} flex items-center justify-center flex-shrink-0`}>
                <kpi.icon size={18} />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-5 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Team Performance Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={teamRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <Radar name="Team" dataKey="score" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="col-span-12 md:col-span-7 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Score Trend (6 Months)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={scoreTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="avg" stroke="#7c3aed" strokeWidth={2.5} dot={{ fill: '#7c3aed', r: 4 }} name="Avg Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Performance Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Individual Performance</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Member', 'Overall Score', 'KRA', 'Quality', 'Delivery', 'Goals', 'Review Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {teamPerformance.map(member => (
                <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${member.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>{member.avatar}</div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{member.name}</p>
                        <p className="text-xs text-gray-400">{member.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${member.score >= 85 ? 'bg-green-500' : member.score >= 75 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${member.score}%` }} />
                      </div>
                      <span className="text-sm font-bold text-gray-800">{member.score}%</span>
                      <span className={`text-xs font-medium ${member.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                        {member.trend === 'up' ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />} {member.change}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-gray-700">{member.kra}%</td>
                  <td className="px-4 py-3 text-xs font-semibold text-gray-700">{member.quality}%</td>
                  <td className="px-4 py-3 text-xs font-semibold text-gray-700">{member.delivery}%</td>
                  <td className="px-4 py-3 text-xs text-gray-700">{member.goalsCompleted}/{member.goals}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${reviewStatusConfig[member.reviewStatus]}`}>{member.reviewStatus}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelectedMember(member)} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                      View <ChevronRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Member Detail Panel */}
        {selectedMember && (
          <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-end" onClick={() => setSelectedMember(null)}>
            <div className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl p-6 space-y-5" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Performance Detail</h3>
                <button onClick={() => setSelectedMember(null)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <div className={`w-12 h-12 rounded-full ${selectedMember.avatarColor} flex items-center justify-center text-white font-bold`}>{selectedMember.avatar}</div>
                <div>
                  <p className="font-bold text-gray-900">{selectedMember.name}</p>
                  <p className="text-xs text-gray-500">{selectedMember.role}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${reviewStatusConfig[selectedMember.reviewStatus]}`}>{selectedMember.reviewStatus}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Overall Score', value: `${selectedMember.score}%` },
                  { label: 'KRA Score', value: `${selectedMember.kra}%` },
                  { label: 'Quality', value: `${selectedMember.quality}%` },
                  { label: 'Delivery', value: `${selectedMember.delivery}%` },
                  { label: 'Collaboration', value: `${selectedMember.collaboration}%` },
                  { label: 'Growth', value: `${selectedMember.growth}%` },
                  { label: 'Goals', value: `${selectedMember.goalsCompleted}/${selectedMember.goals} completed` },
                  { label: 'Trend', value: `${selectedMember.change} this cycle` },
                ].map(f => (
                  <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                    <div className="text-xs text-gray-400">{f.label}</div>
                    <div className="text-sm font-bold text-gray-800 mt-0.5">{f.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button className="flex-1 bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors">Start Review</button>
                <button className="flex-1 border border-gray-200 text-gray-700 text-sm font-semibold py-2 rounded-lg hover:bg-gray-50 transition-colors">Add Feedback</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
