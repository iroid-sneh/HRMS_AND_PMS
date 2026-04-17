'use client';
import React from 'react';
import { Building2, Users, TrendingUp, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Grid plan: 6 cards → grid-cols-3 → 2 rows of 3
const kpis = [
  { id: 'sa-kpi-1', label: 'Total Companies', value: '24', sub: '3 onboarded this month', color: 'blue', icon: Building2, trend: 'up' },
  { id: 'sa-kpi-2', label: 'Active Trials', value: '7', sub: '2 expiring in 3 days', color: 'amber', icon: Clock, trend: 'warn' },
  { id: 'sa-kpi-3', label: 'Total Active Users', value: '1,284', sub: '↑ 87 from last month', color: 'green', icon: Users, trend: 'up' },
  { id: 'sa-kpi-4', label: 'Premium Plan Companies', value: '9', sub: '37.5% of total', color: 'blue', icon: TrendingUp, trend: 'up' },
  { id: 'sa-kpi-5', label: 'Inactive / Churned', value: '3', sub: 'Last active 30+ days ago', color: 'red', icon: AlertTriangle, trend: 'bad' },
  { id: 'sa-kpi-6', label: 'Healthy Tenants', value: '18', sub: 'All modules active', color: 'green', icon: CheckCircle2, trend: 'up' },
];

const colorMap: Record<string, { bg: string; text: string; badge: string; icon: string }> = {
  red:   { bg: 'bg-red-50',   text: 'text-red-700',   badge: 'bg-red-100 text-red-600',   icon: 'text-red-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600', icon: 'text-amber-500' },
  green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600', icon: 'text-green-500' },
  blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600',  icon: 'text-blue-500' },
};

export default function TenantKPIBento() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-4">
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