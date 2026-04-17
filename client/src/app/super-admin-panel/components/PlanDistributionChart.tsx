'use client';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Backend integration point: GET /api/super-admin/plan-distribution
const planData = [
  { month: 'Nov', core: 8, growth: 5, premium: 4 },
  { month: 'Dec', core: 9, growth: 6, premium: 5 },
  { month: 'Jan', core: 10, growth: 7, premium: 6 },
  { month: 'Feb', core: 11, growth: 8, premium: 7 },
  { month: 'Mar', core: 12, growth: 9, premium: 8 },
  { month: 'Apr', core: 13, growth: 10, premium: 9 },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: TooltipPayloadItem[]; label?: string }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={`tip-${p.name}`} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="capitalize text-gray-500">{p.name}:</span>
          <span className="font-semibold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function PlanDistributionChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Plan Growth Over Time
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">Company count by subscription plan — last 6 months</p>
      </div>
      <div className="flex items-center gap-6 mb-4">
        {[
          { label: 'Core', color: '#93c5fd' },
          { label: 'Growth', color: '#3b82f6' },
          { label: 'Premium', color: '#1d4ed8' },
        ].map((l) => (
          <div key={`legend-${l.label}`} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
            <span className="text-xs text-gray-500">{l.label}</span>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={planData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="core" name="core" fill="#93c5fd" radius={[3, 3, 0, 0]} />
          <Bar dataKey="growth" name="growth" fill="#3b82f6" radius={[3, 3, 0, 0]} />
          <Bar dataKey="premium" name="premium" fill="#1d4ed8" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}