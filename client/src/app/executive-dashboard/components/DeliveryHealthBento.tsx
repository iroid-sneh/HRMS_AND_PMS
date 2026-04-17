'use client';
import React from 'react';
import { TrendingUp, TrendingDown, Users, AlertTriangle, Clock, Star, ShieldAlert, Activity, Minus } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Grid plan: 8 cards → grid-cols-4 → row 1: hero spans 2 cols + 3 regular, row 2: 4 regular
const kpiData = [
  {
    id: 'kpi-delivery-health',
    label: 'Delivery Health Index',
    value: '74%',
    subtext: '↓ 6% from last week',
    trend: 'down',
    color: 'amber',
    icon: Activity,
    hero: true,
    description: '22 of 30 milestones on track',
  },
  {
    id: 'kpi-at-risk',
    label: 'At-Risk Projects',
    value: '4',
    subtext: '2 delayed · 2 no activity',
    trend: 'bad',
    color: 'red',
    icon: AlertTriangle,
    hero: false,
  },
  {
    id: 'kpi-timesheet',
    label: 'Timesheet Compliance',
    value: '81%',
    subtext: '7 employees missing yesterday',
    trend: 'neutral',
    color: 'blue',
    icon: Clock,
    hero: false,
  },
  {
    id: 'kpi-headcount',
    label: 'Active Headcount',
    value: '47',
    subtext: '3 joining this month',
    trend: 'up',
    color: 'green',
    icon: Users,
    hero: false,
  },
  {
    id: 'kpi-utilization',
    label: 'Team Utilization',
    value: '83%',
    subtext: '5 members underutilized',
    trend: 'up',
    color: 'green',
    icon: TrendingUp,
    hero: false,
  },
  {
    id: 'kpi-milestones',
    label: 'Milestones Due (7d)',
    value: '9',
    subtext: '3 at risk · 1 overdue',
    trend: 'bad',
    color: 'red',
    icon: AlertTriangle,
    hero: false,
  },
  {
    id: 'kpi-feedback',
    label: 'Avg Client Satisfaction',
    value: '4.2',
    subtext: '↑ 0.3 vs last month',
    trend: 'up',
    color: 'green',
    icon: Star,
    hero: false,
  },
  {
    id: 'kpi-payroll',
    label: 'Payroll Blockers',
    value: '6',
    subtext: 'Missing PAN · Bank details',
    trend: 'bad',
    color: 'red',
    icon: ShieldAlert,
    hero: false,
  },
];

const colorMap: Record<string, { bg: string; text: string; icon: string; border: string; badge: string }> = {
  red:    { bg: 'bg-red-50',    text: 'text-red-700',    icon: 'text-red-500',   border: 'border-red-100',   badge: 'bg-red-100 text-red-700' },
  amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: 'text-amber-500', border: 'border-amber-100', badge: 'bg-amber-100 text-amber-700' },
  green:  { bg: 'bg-green-50',  text: 'text-green-700',  icon: 'text-green-500', border: 'border-green-100', badge: 'bg-green-100 text-green-700' },
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: 'text-blue-500',  border: 'border-blue-100',  badge: 'bg-blue-100 text-blue-700' },
};

function TrendIcon({ trend }: { trend: string }) {
  if (trend === 'up') return <TrendingUp size={12} className="text-green-500" />;
  if (trend === 'down') return <TrendingDown size={12} className="text-amber-500" />;
  if (trend === 'bad') return <TrendingDown size={12} className="text-red-500" />;
  return <Minus size={12} className="text-gray-400" />;
}

export default function DeliveryHealthBento() {
  const hero = kpiData.find((k) => k.hero);
  const rest = kpiData.filter((k) => !k.hero);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero Card — spans 2 cols */}
      {hero && (() => {
        const c = colorMap[hero.color];
        const Icon = hero.icon;
        return (
          <div key={hero.id} className={`col-span-2 md:col-span-2 rounded-xl border ${c.border} ${c.bg} p-6 flex flex-col justify-between min-h-[140px]`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">{hero.label}</p>
                <p className="text-5xl font-bold tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans', color: 'hsl(var(--foreground))' }}>
                  {hero.value}
                </p>
                <p className="text-sm text-gray-600 mt-1">{hero.description}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${c.badge} flex items-center justify-center`}>
                <Icon size={22} className={c.icon} />
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-4">
              <TrendIcon trend={hero.trend} />
              <span className="text-xs text-gray-500">{hero.subtext}</span>
            </div>
          </div>
        );
      })()}

      {/* Regular Cards */}
      {rest.map((kpi) => {
        const c = colorMap[kpi.color];
        const Icon = kpi.icon;
        return (
          <div key={kpi.id} className="metric-card flex flex-col justify-between min-h-[120px]">
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider leading-tight max-w-[120px]">
                {kpi.label}
              </p>
              <div className={`w-8 h-8 rounded-lg ${c.badge} flex items-center justify-center flex-shrink-0`}>
                <Icon size={15} className={c.icon} />
              </div>
            </div>
            <div>
              <p className={`text-3xl font-bold tabular-nums mt-2 ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {kpi.value}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <TrendIcon trend={kpi.trend} />
                <span className="text-[11px] text-gray-400">{kpi.subtext}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}