'use client';
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, LineChart, Line
} from 'recharts';

// Backend integration point: GET /api/analytics/portfolio-effort-burn
const effortData = [
  { month: 'Nov', planned: 3200, spent: 2980, remaining: 220 },
  { month: 'Dec', planned: 3600, spent: 3450, remaining: 150 },
  { month: 'Jan', planned: 4100, spent: 3820, remaining: 280 },
  { month: 'Feb', planned: 4400, spent: 4100, remaining: 300 },
  { month: 'Mar', planned: 4800, spent: 4350, remaining: 450 },
  { month: 'Apr', planned: 5100, spent: 2900, remaining: 2200 },
];

// Backend integration point: GET /api/analytics/project-health-trend
const healthTrendData = [
  { week: 'Mar W1', onTrack: 14, atRisk: 2, delayed: 1 },
  { week: 'Mar W2', onTrack: 13, atRisk: 3, delayed: 1 },
  { week: 'Mar W3', onTrack: 12, atRisk: 4, delayed: 2 },
  { week: 'Mar W4', onTrack: 14, atRisk: 3, delayed: 1 },
  { week: 'Apr W1', onTrack: 12, atRisk: 4, delayed: 2 },
  { week: 'Apr W2', onTrack: 11, atRisk: 4, delayed: 3 },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={`ctt-${p.name}`} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-gray-500 capitalize">{p.name}:</span>
          <span className="font-semibold text-gray-800">{typeof p.value === 'number' && p.value > 100 ? `${p.value}h` : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function PortfolioCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-6">
      {/* Effort Burn Chart */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Portfolio Effort Burn
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Planned vs spent hours across all projects</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={effortData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
            <Bar dataKey="planned" name="planned" fill="#bfdbfe" radius={[3, 3, 0, 0]} />
            <Bar dataKey="spent" name="spent" fill="#3b82f6" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Health Trend */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Project Health Trend
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">On track vs at-risk vs delayed — weekly</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={healthTrendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
            <Line type="monotone" dataKey="onTrack" name="onTrack" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="atRisk" name="atRisk" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="delayed" name="delayed" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}