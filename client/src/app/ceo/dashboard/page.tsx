'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { TrendingDown, Users, DollarSign, AlertTriangle, Star, Activity, Target, Briefcase, ShieldAlert, ArrowUpRight, ArrowDownRight, Minus, ChevronRight, BarChart2, RefreshCw } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import Icon from '@/components/ui/AppIcon';


// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: 'Oct', revenue: 38.2, target: 40, expenses: 28.1 },
  { month: 'Nov', revenue: 42.5, target: 42, expenses: 30.4 },
  { month: 'Dec', revenue: 39.8, target: 44, expenses: 27.9 },
  { month: 'Jan', revenue: 45.1, target: 46, expenses: 31.2 },
  { month: 'Feb', revenue: 48.3, target: 48, expenses: 33.5 },
  { month: 'Mar', revenue: 52.7, target: 50, expenses: 35.8 },
  { month: 'Apr', revenue: 54.2, target: 52, expenses: 36.1 },
];

const headcountTrend = [
  { month: 'Oct', total: 41, joined: 2, left: 1 },
  { month: 'Nov', total: 43, joined: 3, left: 1 },
  { month: 'Dec', total: 44, joined: 2, left: 1 },
  { month: 'Jan', total: 45, joined: 3, left: 2 },
  { month: 'Feb', total: 46, joined: 2, left: 1 },
  { month: 'Mar', total: 47, joined: 3, left: 2 },
  { month: 'Apr', total: 47, joined: 1, left: 1 },
];

const departmentHealth = [
  { dept: 'Engineering', health: 82, utilization: 88, attrition: 4.2 },
  { dept: 'Design', health: 91, utilization: 79, attrition: 2.1 },
  { dept: 'Sales', health: 74, utilization: 95, attrition: 8.5 },
  { dept: 'HR', health: 88, utilization: 72, attrition: 3.0 },
  { dept: 'Finance', health: 85, utilization: 68, attrition: 1.5 },
  { dept: 'Operations', health: 77, utilization: 84, attrition: 5.2 },
];

const projectPortfolio = [
  { name: 'FinTech Portal v3', status: 'on-track', health: 88, budget: 94, deadline: 'May 30', client: 'Axis Bank' },
  { name: 'Healthcare CRM', status: 'at-risk', health: 62, budget: 108, deadline: 'Apr 28', client: 'MedCare Ltd' },
  { name: 'E-Commerce Platform', status: 'on-track', health: 91, budget: 87, deadline: 'Jun 15', client: 'RetailX' },
  { name: 'Logistics Dashboard', status: 'delayed', health: 45, budget: 121, deadline: 'Apr 10', client: 'FastMove' },
  { name: 'EdTech Mobile App', status: 'on-track', health: 79, budget: 96, deadline: 'Jul 01', client: 'LearnHub' },
];

const radarData = [
  { subject: 'Delivery', A: 74, fullMark: 100 },
  { subject: 'Revenue', A: 88, fullMark: 100 },
  { subject: 'People', A: 82, fullMark: 100 },
  { subject: 'Quality', A: 79, fullMark: 100 },
  { subject: 'Client Sat.', A: 84, fullMark: 100 },
  { subject: 'Compliance', A: 91, fullMark: 100 },
];

const cashflowData = [
  { month: 'Oct', inflow: 42, outflow: 31 },
  { month: 'Nov', inflow: 46, outflow: 33 },
  { month: 'Dec', inflow: 44, outflow: 30 },
  { month: 'Jan', inflow: 49, outflow: 34 },
  { month: 'Feb', inflow: 52, outflow: 36 },
  { month: 'Mar', inflow: 57, outflow: 38 },
  { month: 'Apr', inflow: 59, outflow: 39 },
];

const riskItems = [
  { id: 'R-01', title: 'Healthcare CRM budget overrun', severity: 'high', owner: 'Priya Sharma', due: 'Apr 20' },
  { id: 'R-02', title: 'Sales team attrition spike (8.5%)', severity: 'high', owner: 'Neha Gupta', due: 'Apr 25' },
  { id: 'R-03', title: 'Logistics project delivery delay', severity: 'critical', owner: 'Amit Verma', due: 'Apr 15' },
  { id: 'R-04', title: 'Payroll compliance gap — 6 blockers', severity: 'medium', owner: 'Ravi Mehta', due: 'Apr 30' },
  { id: 'R-05', title: 'Client contract renewal — FastMove', severity: 'medium', owner: 'Sanjay Patel', due: 'May 05' },
];

const kpiCards = [
  { id: 'k1', label: 'Company Health Score', value: '81%', sub: '↑ 3% vs last quarter', trend: 'up', color: 'green', icon: Activity, hero: true, desc: 'Composite: Delivery + People + Finance + Quality' },
  { id: 'k2', label: 'Monthly Revenue', value: '₹54.2L', sub: '↑ 2.8% vs target', trend: 'up', color: 'green', icon: DollarSign },
  { id: 'k3', label: 'Active Projects', value: '12', sub: '4 at-risk · 1 delayed', trend: 'bad', color: 'amber', icon: Briefcase },
  { id: 'k4', label: 'Total Headcount', value: '47', sub: '+1 net this month', trend: 'up', color: 'blue', icon: Users },
  { id: 'k5', label: 'Attrition Rate', value: '4.8%', sub: '↑ 0.6% vs last month', trend: 'down', color: 'red', icon: TrendingDown },
  { id: 'k6', label: 'Avg Delivery Health', value: '74%', sub: '22/30 milestones on track', trend: 'neutral', color: 'amber', icon: Target },
  { id: 'k7', label: 'Client Satisfaction', value: '4.2/5', sub: '↑ 0.3 vs last month', trend: 'up', color: 'green', icon: Star },
  { id: 'k8', label: 'Budget Utilization', value: '91%', sub: '2 projects over budget', trend: 'bad', color: 'red', icon: ShieldAlert },
];

const colorMap: Record<string, { bg: string; text: string; icon: string; border: string; badge: string }> = {
  red:    { bg: 'bg-red-50',    text: 'text-red-700',    icon: 'text-red-500',   border: 'border-red-100',   badge: 'bg-red-100 text-red-700' },
  amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: 'text-amber-500', border: 'border-amber-100', badge: 'bg-amber-100 text-amber-700' },
  green:  { bg: 'bg-green-50',  text: 'text-green-700',  icon: 'text-green-500', border: 'border-green-100', badge: 'bg-green-100 text-green-700' },
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: 'text-blue-500',  border: 'border-blue-100',  badge: 'bg-blue-100 text-blue-700' },
};

function TrendBadge({ trend }: { trend: string }) {
  if (trend === 'up') return <ArrowUpRight size={12} className="text-green-500" />;
  if (trend === 'down') return <ArrowDownRight size={12} className="text-amber-500" />;
  if (trend === 'bad') return <ArrowDownRight size={12} className="text-red-500" />;
  return <Minus size={12} className="text-gray-400" />;
}

const statusConfig: Record<string, { label: string; color: string; dot: string }> = {
  'on-track': { label: 'On Track', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  'at-risk':  { label: 'At Risk',  color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  'delayed':  { label: 'Delayed',  color: 'bg-red-100 text-red-700',     dot: 'bg-red-500' },
};

const severityConfig: Record<string, string> = {
  critical: 'bg-red-100 text-red-700 border border-red-200',
  high:     'bg-orange-100 text-orange-700 border border-orange-200',
  medium:   'bg-amber-100 text-amber-700 border border-amber-200',
};

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function CEODashboardPage() {
  const [period, setPeriod] = useState('This Month');
  const hero = kpiCards.find((k) => (k as any).hero);
  const rest = kpiCards.filter((k) => !(k as any).hero);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full uppercase tracking-wider">CEO View</span>
            </div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              CEO Command Centre
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">iRoid Solutions · Apr 12, 2026 · Full company overview</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Live
            </div>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option>This Week</option>
              <option>This Month</option>
              <option>This Quarter</option>
              <option>This Year</option>
            </select>
            <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        {/* ── KPI Bento ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Hero */}
          {hero && (() => {
            const c = colorMap[hero.color];
            const Icon = hero.icon;
            return (
              <div className={`col-span-2 rounded-xl border ${c.border} ${c.bg} p-6 flex flex-col justify-between min-h-[140px]`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">{hero.label}</p>
                    <p className="text-5xl font-bold tabular-nums text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{hero.value}</p>
                    <p className="text-sm text-gray-600 mt-1">{(hero as any).desc}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${c.badge} flex items-center justify-center`}>
                    <Icon size={22} className={c.icon} />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-4">
                  <TrendBadge trend={hero.trend} />
                  <span className="text-xs text-gray-500">{hero.sub}</span>
                </div>
              </div>
            );
          })()}
          {/* Rest */}
          {rest.map((kpi) => {
            const c = colorMap[kpi.color];
            const Icon = kpi.icon;
            return (
              <div key={kpi.id} className="metric-card flex flex-col justify-between min-h-[120px]">
                <div className="flex items-start justify-between">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider leading-tight max-w-[120px]">{kpi.label}</p>
                  <div className={`w-8 h-8 rounded-lg ${c.badge} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={15} className={c.icon} />
                  </div>
                </div>
                <div>
                  <p className={`text-3xl font-bold tabular-nums mt-2 ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendBadge trend={kpi.trend} />
                    <span className="text-[11px] text-gray-400">{kpi.sub}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Company Health Radar + Revenue Trend ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Radar */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Company Health Radar</h3>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#f0f0f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.18} strokeWidth={2} />
                <Tooltip formatter={(v) => [`${v}%`, 'Score']} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue vs Target */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Revenue vs Target vs Expenses (₹L)</h3>
              <span className="text-xs text-gray-400">Last 7 months</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v, n) => [`₹${v}L`, n]} />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" fill="url(#revGrad)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="target" name="Target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 3" dot={false} />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" fill="url(#expGrad)" strokeWidth={2} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Project Portfolio + Department Health ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Project Portfolio */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Active Project Portfolio</h3>
              <a href="/project-portfolio-dashboard" className="text-xs text-blue-600 hover:underline flex items-center gap-1">View All <ChevronRight size={12} /></a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Project</th>
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Client</th>
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Status</th>
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Health</th>
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Budget%</th>
                    <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2">Deadline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {projectPortfolio.map((p) => {
                    const sc = statusConfig[p.status];
                    return (
                      <tr key={p.name} className="hover:bg-gray-50/50">
                        <td className="py-2.5 font-medium text-gray-800 text-xs">{p.name}</td>
                        <td className="py-2.5 text-xs text-gray-500">{p.client}</td>
                        <td className="py-2.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />{sc.label}
                          </span>
                        </td>
                        <td className="py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${p.health >= 80 ? 'bg-green-500' : p.health >= 60 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${p.health}%` }} />
                            </div>
                            <span className="text-xs text-gray-600">{p.health}%</span>
                          </div>
                        </td>
                        <td className="py-2.5">
                          <span className={`text-xs font-semibold ${p.budget > 100 ? 'text-red-600' : 'text-gray-700'}`}>{p.budget}%</span>
                        </td>
                        <td className="py-2.5 text-xs text-gray-500">{p.deadline}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Department Health */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Department Health</h3>
            <div className="space-y-3">
              {departmentHealth.map((d) => (
                <div key={d.dept}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{d.dept}</span>
                    <span className={`text-xs font-semibold ${d.health >= 85 ? 'text-green-600' : d.health >= 75 ? 'text-amber-600' : 'text-red-600'}`}>{d.health}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${d.health >= 85 ? 'bg-green-500' : d.health >= 75 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${d.health}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] text-gray-400">Util: {d.utilization}%</span>
                    <span className="text-[10px] text-gray-400">Attrition: {d.attrition}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Headcount Trend + Cashflow + Risk Register ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Headcount */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Headcount Movement</h3>
              <span className="text-xs text-gray-400">7 months</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={headcountTrend} barSize={10}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="joined" name="Joined" fill="#10b981" radius={[3, 3, 0, 0]} />
                <Bar dataKey="left" name="Left" fill="#ef4444" radius={[3, 3, 0, 0]} />
                <Line type="monotone" dataKey="total" name="Total" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Cashflow */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Cash Flow (₹L)</h3>
              <span className="text-xs text-gray-400">Inflow vs Outflow</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={cashflowData}>
                <defs>
                  <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v, n) => [`₹${v}L`, n]} />
                <Area type="monotone" dataKey="inflow" name="Inflow" stroke="#10b981" fill="url(#inGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="outflow" name="Outflow" stroke="#ef4444" fill="url(#outGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Top Risks */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Top Risks & Blockers</h3>
              <a href="/ceo/reports" className="text-xs text-blue-600 hover:underline flex items-center gap-1">Full Report <ChevronRight size={12} /></a>
            </div>
            <div className="space-y-2.5">
              {riskItems.map((r) => (
                <div key={r.id} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-gray-50/70 hover:bg-gray-100/60 transition-colors">
                  <AlertTriangle size={14} className={r.severity === 'critical' ? 'text-red-500 mt-0.5' : r.severity === 'high' ? 'text-orange-500 mt-0.5' : 'text-amber-500 mt-0.5'} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 leading-snug">{r.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${severityConfig[r.severity]}`}>{r.severity}</span>
                      <span className="text-[10px] text-gray-400">Due {r.due}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Quick Actions ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'View Full Reports', icon: BarChart2, href: '/ceo/reports', color: 'blue' },
            { label: 'Project Portfolio', icon: Briefcase, href: '/project-portfolio-dashboard', color: 'green' },
            { label: 'HR Analytics', icon: Users, href: '/hr-manager/hr-analytics', color: 'purple' },
            { label: 'Executive Dashboard', icon: Activity, href: '/executive-dashboard', color: 'amber' },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all group"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                action.color === 'blue' ? 'bg-blue-50' :
                action.color === 'green' ? 'bg-green-50' :
                action.color === 'purple' ? 'bg-purple-50' : 'bg-amber-50'
              }`}>
                <action.icon size={16} className={
                  action.color === 'blue' ? 'text-blue-600' :
                  action.color === 'green' ? 'text-green-600' :
                  action.color === 'purple' ? 'text-purple-600' : 'text-amber-600'
                } />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{action.label}</span>
              <ChevronRight size={14} className="text-gray-300 ml-auto group-hover:text-gray-500" />
            </a>
          ))}
        </div>

      </div>
    </AppLayout>
  );
}
