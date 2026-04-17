'use client';
import React from 'react';
import { FolderKanban, TrendingUp, Clock, AlertTriangle, DollarSign } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const kpis = [
  { id: 'port-kpi-1', label: 'Active Projects', value: '18', sub: '7 on track · 4 at risk · 3 delayed', color: 'blue', icon: FolderKanban, hero: true },
  { id: 'port-kpi-2', label: 'Total Effort Remaining', value: '4,820h', sub: 'Across all active projects', color: 'blue', icon: Clock, hero: false },
  { id: 'port-kpi-3', label: 'Avg Delivery Health', value: '74%', sub: '↓ 6% from last week', color: 'amber', icon: TrendingUp, hero: false },
  { id: 'port-kpi-4', label: 'At-Risk / Delayed', value: '7', sub: '4 at risk · 3 delayed', color: 'red', icon: AlertTriangle, hero: false },
  { id: 'port-kpi-5', label: 'Pending Payments', value: '₹18.4L', sub: 'Across 6 projects', color: 'amber', icon: DollarSign, hero: false },
];

const colorMap: Record<string, { bg: string; text: string; badge: string; icon: string; border: string }> = {
  red:   { bg: 'bg-red-50',   text: 'text-red-700',   badge: 'bg-red-100 text-red-600',   icon: 'text-red-500',   border: 'border-red-100' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600', icon: 'text-amber-500', border: 'border-amber-100' },
  blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600',  icon: 'text-blue-500',  border: 'border-blue-100' },
  green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600', icon: 'text-green-500', border: 'border-green-100' },
};

export default function PortfolioKPIs() {
  const hero = kpis.find((k) => k.hero);
  const rest = kpis.filter((k) => !k.hero);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {hero && (() => {
        const c = colorMap[hero.color];
        const Icon = hero.icon;
        return (
          <div key={hero.id} className={`col-span-2 rounded-xl border ${c.border} ${c.bg} p-6`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">{hero.label}</p>
                <p className="text-5xl font-bold tabular-nums text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  {hero.value}
                </p>
                <p className="text-sm text-gray-600 mt-2">{hero.sub}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${c.badge} flex items-center justify-center`}>
                <Icon size={20} className={c.icon} />
              </div>
            </div>
          </div>
        );
      })()}
      {rest.map((kpi) => {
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
            <p className={`text-2xl font-bold tabular-nums ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
              {kpi.value}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">{kpi.sub}</p>
          </div>
        );
      })}
    </div>
  );
}