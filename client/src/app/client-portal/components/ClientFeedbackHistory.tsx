'use client';
import React from 'react';
import { Star } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

// Backend integration point: GET /api/client-portal/feedback-history?clientId=client-trucknow&projectId=proj-001
const feedbackHistory = [
  { id: 'fb-001', milestone: 'Project Kickoff', score: 4.5, date: '15 Mar 2026', comment: 'Great start! Very professional team.' },
  { id: 'fb-002', milestone: 'Core Feature – Phase 1', score: 4.2, date: '28 Mar 2026', comment: 'Delivery was on time. Minor issues with map accuracy.' },
  { id: 'fb-003', milestone: 'Build v2.3.0', score: 4.0, date: '01 Apr 2026', comment: 'Booking flow works well. Awaiting payment integration.' },
  { id: 'fb-004', milestone: 'Build v2.3.2', score: 4.3, date: '07 Apr 2026', comment: 'iOS build feels much smoother now.' },
];

const trendData = feedbackHistory.map((f) => ({
  date: f.date.split(' ').slice(0, 2).join(' '),
  score: f.score,
}));

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload || !payload[0]) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-2 text-xs">
      <p className="text-gray-500">{label}</p>
      <p className="font-semibold text-amber-600">{payload[0].value}/5</p>
    </div>
  );
};

export default function ClientFeedbackHistory() {
  const avg = (feedbackHistory.reduce((s, f) => s + f.score, 0) / feedbackHistory.length).toFixed(1);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Feedback History
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">{feedbackHistory.length} submissions</p>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1.5 rounded-lg">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-amber-600 tabular-nums">{avg}</span>
          <span className="text-[10px] text-amber-500">avg</span>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="px-4 pt-3 pb-1">
        <ResponsiveContainer width="100%" height={80}>
          <LineChart data={trendData} margin={{ top: 4, right: 4, left: -30, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis domain={[3, 5]} tick={{ fontSize: 9, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Feedback Items */}
      <div className="divide-y divide-gray-50">
        {feedbackHistory.slice().reverse().map((fb) => (
          <div key={fb.id} className="px-5 py-3 hover:bg-gray-50/40 transition-colors">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-semibold text-gray-700 truncate max-w-[160px]">{fb.milestone}</p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={`hist-star-${fb.id}-${s}`}
                    size={10}
                    className={s <= Math.round(fb.score) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'}
                  />
                ))}
                <span className="text-xs font-bold text-amber-600 ml-1 tabular-nums">{fb.score}</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mb-1">{fb.date}</p>
            {fb.comment && (
              <p className="text-xs text-gray-500 leading-snug line-clamp-2">{fb.comment}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}