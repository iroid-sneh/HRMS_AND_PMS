'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Target, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const kraData = [
  { kra: 'Code Quality', weight: 20, selfScore: 4, reviewerScore: 4.2, target: 4.5 },
  { kra: 'Delivery Speed', weight: 20, selfScore: 3.5, reviewerScore: 3.8, target: 4.0 },
  { kra: 'Collaboration', weight: 15, selfScore: 4.5, reviewerScore: 4.3, target: 4.5 },
  { kra: 'Problem Solving', weight: 20, selfScore: 4, reviewerScore: 4.1, target: 4.5 },
  { kra: 'Documentation', weight: 10, selfScore: 3, reviewerScore: 3.2, target: 4.0 },
  { kra: 'Learning & Growth', weight: 15, selfScore: 4.5, reviewerScore: 4.4, target: 4.5 },
];

const radarData = kraData.map(k => ({ subject: k.kra, Self: k.selfScore * 20, Target: k.target * 20 }));

const goals = [
  { id: 1, title: 'Complete AWS Solutions Architect certification', due: 'Jun 30', progress: 65, status: 'On Track' },
  { id: 2, title: 'Contribute to 3 open-source PRs', due: 'Mar 31', progress: 100, status: 'Completed' },
  { id: 3, title: 'Lead at least 2 sprint demos', due: 'Jun 30', progress: 50, status: 'On Track' },
  { id: 4, title: 'Reduce bug reopen rate to < 5%', due: 'Jun 30', progress: 30, status: 'At Risk' },
];

const reviewCycles = [
  { cycle: 'Q1 2025', status: 'Open', due: 'Apr 30', selfDone: false },
  { cycle: 'Q4 2024', status: 'Completed', due: 'Jan 15', selfDone: true, selfScore: 3.9, finalScore: 4.1 },
  { cycle: 'Q3 2024', status: 'Completed', due: 'Oct 15', selfDone: true, selfScore: 3.7, finalScore: 3.9 },
];

const scoreHistory = [
  { cycle: 'Q1 24', score: 3.5 },
  { cycle: 'Q2 24', score: 3.7 },
  { cycle: 'Q3 24', score: 3.9 },
  { cycle: 'Q4 24', score: 4.1 },
];

const statusColor: Record<string, string> = {
  'On Track': 'bg-green-100 text-green-700',
  Completed: 'bg-blue-100 text-blue-700',
  'At Risk': 'bg-red-100 text-red-700',
};

export default function PerformancePage() {
  const [activeTab, setActiveTab] = useState<'review' | 'goals' | 'history'>('review');
  const [selfReview, setSelfReview] = useState<Record<string, { score: number; comment: string }>>(
    Object.fromEntries(kraData.map(k => [k.kra, { score: 0, comment: '' }]))
  );
  const [submitted, setSubmitted] = useState(false);

  const overallSelf = kraData.reduce((s, k) => s + (selfReview[k.kra]?.score || k.selfScore) * (k.weight / 100), 0);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Performance & Self-Review</h1>
            <p className="text-sm text-gray-500 mt-0.5">Q1 2025 Review Cycle · Due Apr 30, 2025</p>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
            <AlertCircle size={16} className="text-amber-600" />
            <span className="text-sm text-amber-700 font-medium">Self-review pending · 18 days left</span>
          </div>
        </div>

        {submitted && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
            <CheckCircle2 size={18} />
            <span>Self-review submitted successfully! Your manager will review and provide feedback.</span>
          </div>
        )}

        {/* Score Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Overall Self Score', value: overallSelf.toFixed(1), sub: 'out of 5.0', color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'Last Cycle Score', value: '4.1', sub: 'Q4 2024', color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Goals Completed', value: '1/4', sub: 'this cycle', color: 'text-violet-700', bg: 'bg-violet-50' },
            { label: 'Score Trend', value: '+0.2', sub: 'vs last cycle', color: 'text-amber-700', bg: 'bg-amber-50' },
          ].map(c => (
            <div key={c.label} className={`rounded-xl p-4 ${c.bg}`}>
              <p className="text-xs text-gray-500">{c.label}</p>
              <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['review', 'goals', 'history'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'review' ? 'Self Review' : tab === 'goals' ? 'Goals' : 'History'}
            </button>
          ))}
        </div>

        {activeTab === 'review' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* KRA Self-Rating Form */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">KRA Self-Assessment · Q1 2025</h3>
              <div className="space-y-5">
                {kraData.map(kra => (
                  <div key={kra.kra} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{kra.kra}</p>
                        <p className="text-xs text-gray-400 mt-0.5">Weight: {kra.weight}% · Target: {kra.target}/5</p>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(s => (
                          <button
                            key={s}
                            onClick={() => setSelfReview(prev => ({ ...prev, [kra.kra]: { ...prev[kra.kra], score: s } }))}
                            className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${(selfReview[kra.kra]?.score || kra.selfScore) >= s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      defaultValue={`Delivered solid results in ${kra.kra.toLowerCase()} this quarter. Focused on improving processes and team collaboration.`}
                      className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-600"
                      placeholder={`Describe your achievements in ${kra.kra}...`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-gray-100">
                <label className="block text-xs font-medium text-gray-600 mb-2">Overall Comments & Highlights</label>
                <textarea
                  rows={3}
                  defaultValue="This quarter I focused on improving code quality and delivery speed. Successfully led the OAuth2 integration and contributed to CI/CD setup. Looking forward to taking on more ownership in Q2."
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
                <button
                  onClick={handleSubmit}
                  className="mt-3 flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Send size={14} /> Submit Self-Review
                </button>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Performance Radar</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                  <Radar name="Self" dataKey="Self" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                  <Radar name="Target" dataKey="Target" stroke="#d1d5db" fill="none" strokeDasharray="4 4" />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2">
                {kraData.map(k => (
                  <div key={k.kra} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-28 truncate">{k.kra}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(k.selfScore / 5) * 100}%` }} />
                    </div>
                    <span className="text-xs font-bold text-gray-700 w-6 text-right">{k.selfScore}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'goals' && (
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">My Goals · Q1 2025</h3>
            <div className="space-y-4">
              {goals.map(g => (
                <div key={g.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{g.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Due: {g.due}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${statusColor[g.status]}`}>{g.status}</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">Progress</span>
                      <span className="text-xs font-bold text-gray-700">{g.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${g.progress === 100 ? 'bg-green-500' : g.status === 'At Risk' ? 'bg-red-400' : 'bg-blue-500'}`}
                        style={{ width: `${g.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Score Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={scoreHistory} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="cycle" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#3b82f6" name="Final Score" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Review Cycles</h3>
              <div className="space-y-3">
                {reviewCycles.map((rc, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{rc.cycle}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Due: {rc.due}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {rc.finalScore && <span className="text-sm font-bold text-blue-700">{rc.finalScore}/5</span>}
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${rc.status === 'Open' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {rc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
