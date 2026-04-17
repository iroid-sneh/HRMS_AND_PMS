'use client';
import React from 'react';
import { Milestone, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Grid plan: 4 cards → 2×2 or 4-col single row
const kpis = [
  { id: 'ms-kpi-1', label: 'Total Active Milestones', value: '38', sub: 'Across 18 projects', color: 'blue', icon: Milestone },
  { id: 'ms-kpi-2', label: 'Overdue Milestones', value: '5', sub: '3 projects affected', color: 'red', icon: AlertTriangle },
  { id: 'ms-kpi-3', label: 'Due This Week', value: '9', sub: '3 at risk · 1 overdue', color: 'amber', icon: Clock },
  { id: 'ms-kpi-4', label: 'Completed (Apr)', value: '12', sub: '↑ 3 vs last month', color: 'green', icon: CheckCircle2 },
];

const colorMap: Record<string, { text: string; badge: string; icon: string }> = {
  red:   { text: 'text-red-700',   badge: 'bg-red-100 text-red-600',   icon: 'text-red-500' },
  amber: { text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600', icon: 'text-amber-500' },
  blue:  { text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600',  icon: 'text-blue-500' },
  green: { text: 'text-green-700', badge: 'bg-green-100 text-green-600', icon: 'text-green-500' },
};

export default function MilestoneKPIs() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {kpis.map((kpi) => {
        const c = colorMap[kpi.color];
        const Icon = kpi.icon;
        return (
          <div key={kpi.id} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider leading-tight">{kpi.label}</p>
              <div className={`w-7 h-7 rounded-lg ${c.badge} flex items-center justify-center flex-shrink-0`}>
                <Icon size={14} className={c.icon} />
              </div>
            </div>
            <p className={`text-3xl font-bold tabular-nums ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
              {kpi.value}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">{kpi.sub}</p>
          </div>
        );
      })}
    </div>
  );
}