'use client';
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

// Backend integration point: GET /api/analytics/project-health-distribution
const healthData = [
  { name: 'On Track', value: 12, color: '#22c55e' },
  { name: 'At Risk', value: 4, color: '#f59e0b' },
  { name: 'Delayed', value: 3, color: '#ef4444' },
  { name: 'On Hold', value: 2, color: '#94a3b8' },
  { name: 'Completed', value: 7, color: '#3b82f6' },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: { color: string };
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) => {
  if (!active || !payload || !payload[0]) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-xs">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: payload[0].payload.color }} />
        <span className="font-semibold text-gray-700">{payload[0].name}</span>
        <span className="text-gray-500">{payload[0].value} projects</span>
      </div>
    </div>
  );
};

export default function ProjectHealthChart() {
  const total = healthData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 h-full">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Project Health
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">{total} total projects</p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={healthData}
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={78}
            paddingAngle={3}
            dataKey="value"
          >
            {healthData.map((entry) => (
              <Cell key={`cell-${entry.name}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-2 mt-2">
        {healthData.map((item) => (
          <div key={`legend-${item.name}`} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-gray-600">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(item.value / total) * 100}%`, backgroundColor: item.color }} />
              </div>
              <span className="text-xs font-semibold text-gray-700 tabular-nums w-4 text-right">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}