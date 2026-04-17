'use client';
import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';

// Backend integration point: GET /api/analytics/utilization?range=weekly
const utilizationData = [
  { week: 'Mar W1', billable: 78, nonBillable: 14, bench: 8 },
  { week: 'Mar W2', billable: 82, nonBillable: 11, bench: 7 },
  { week: 'Mar W3', billable: 75, nonBillable: 16, bench: 9 },
  { week: 'Mar W4', billable: 88, nonBillable: 8, bench: 4 },
  { week: 'Apr W1', billable: 83, nonBillable: 12, bench: 5 },
  { week: 'Apr W2', billable: 79, nonBillable: 15, bench: 6 },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={`tooltip-${entry.name}`} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-500 capitalize">{entry.name}:</span>
          <span className="font-semibold text-gray-800">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
};

export default function UtilizationChart() {
  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Team Utilization Trend
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Billable vs non-billable vs bench capacity</p>
        </div>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {(['weekly', 'monthly'] as const).map((v) => (
            <button
              key={`view-${v}`}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                view === v ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={utilizationData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradBillable" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gradNonBillable" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gradBench" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e5e7eb" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#e5e7eb" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" domain={[0, 100]} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }}
          />
          <Area type="monotone" dataKey="billable" name="Billable" stroke="#3b82f6" strokeWidth={2} fill="url(#gradBillable)" />
          <Area type="monotone" dataKey="nonBillable" name="Non-Billable" stroke="#f59e0b" strokeWidth={2} fill="url(#gradNonBillable)" />
          <Area type="monotone" dataKey="bench" name="Bench" stroke="#d1d5db" strokeWidth={2} fill="url(#gradBench)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}