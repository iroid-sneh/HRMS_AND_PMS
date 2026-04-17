'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { DollarSign, Users, Star, Download, ChevronRight, Target, Building2, Shield, ArrowUpRight, ArrowDownRight, CheckCircle, XCircle, Clock } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Line, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart } from 'recharts';
import Icon from '@/components/ui/AppIcon';


// ─── Mock Data ────────────────────────────────────────────────────────────────

const quarterlyRevenue = [
  { quarter: 'Q1 FY25', revenue: 128, expenses: 94, profit: 34, target: 120 },
  { quarter: 'Q2 FY25', revenue: 142, expenses: 101, profit: 41, target: 135 },
  { quarter: 'Q3 FY25', revenue: 138, expenses: 98, profit: 40, target: 140 },
  { quarter: 'Q4 FY25', revenue: 156, expenses: 108, profit: 48, target: 150 },
  { quarter: 'Q1 FY26', revenue: 161, expenses: 112, profit: 49, target: 158 },
];

const revenueByClient = [
  { name: 'Axis Bank', value: 28.4, color: '#3b82f6' },
  { name: 'MedCare Ltd', value: 18.2, color: '#10b981' },
  { name: 'RetailX', value: 22.7, color: '#f59e0b' },
  { name: 'FastMove', value: 14.1, color: '#ef4444' },
  { name: 'LearnHub', value: 16.5, color: '#8b5cf6' },
  { name: 'Others', value: 8.3, color: '#6b7280' },
];

const hrSummary = [
  { month: 'Oct', headcount: 41, attrition: 2.1, newHires: 2, openRoles: 4 },
  { month: 'Nov', headcount: 43, attrition: 2.8, newHires: 3, openRoles: 5 },
  { month: 'Dec', headcount: 44, attrition: 3.1, newHires: 2, openRoles: 3 },
  { month: 'Jan', headcount: 45, attrition: 3.5, newHires: 3, openRoles: 6 },
  { month: 'Feb', headcount: 46, attrition: 4.2, newHires: 2, openRoles: 5 },
  { month: 'Mar', headcount: 47, attrition: 4.8, newHires: 3, openRoles: 7 },
  { month: 'Apr', headcount: 47, attrition: 4.8, newHires: 1, openRoles: 8 },
];

const deliveryMetrics = [
  { month: 'Oct', onTime: 88, delayed: 12, cancelled: 0 },
  { month: 'Nov', onTime: 82, delayed: 15, cancelled: 3 },
  { month: 'Dec', onTime: 79, delayed: 18, cancelled: 3 },
  { month: 'Jan', onTime: 85, delayed: 12, cancelled: 3 },
  { month: 'Feb', onTime: 80, delayed: 17, cancelled: 3 },
  { month: 'Mar', onTime: 76, delayed: 20, cancelled: 4 },
  { month: 'Apr', onTime: 74, delayed: 22, cancelled: 4 },
];

const clientSatisfaction = [
  { client: 'Axis Bank', csat: 4.5, nps: 72, renewalRisk: 'low', revenue: '₹28.4L', since: '2022' },
  { client: 'MedCare Ltd', csat: 3.8, nps: 45, renewalRisk: 'high', revenue: '₹18.2L', since: '2023' },
  { client: 'RetailX', csat: 4.6, nps: 78, renewalRisk: 'low', revenue: '₹22.7L', since: '2021' },
  { client: 'FastMove', csat: 3.2, nps: 28, renewalRisk: 'critical', revenue: '₹14.1L', since: '2024' },
  { client: 'LearnHub', csat: 4.3, nps: 65, renewalRisk: 'medium', revenue: '₹16.5L', since: '2023' },
];

const complianceItems = [
  { area: 'Payroll Compliance', status: 'partial', score: 78, issues: 6, lastAudit: 'Apr 01' },
  { area: 'Labour Law Compliance', status: 'compliant', score: 94, issues: 1, lastAudit: 'Mar 15' },
  { area: 'Data Privacy (DPDP)', status: 'compliant', score: 88, issues: 2, lastAudit: 'Mar 20' },
  { area: 'GST & Tax Filing', status: 'compliant', score: 96, issues: 0, lastAudit: 'Apr 05' },
  { area: 'ISO 27001 Controls', status: 'partial', score: 71, issues: 8, lastAudit: 'Feb 28' },
  { area: 'Client SLA Adherence', status: 'partial', score: 82, issues: 3, lastAudit: 'Apr 10' },
];

const performanceByDept = [
  { dept: 'Engineering', avgScore: 78, topPerformers: 8, pips: 2, reviewsDue: 4 },
  { dept: 'Design', avgScore: 84, topPerformers: 3, pips: 0, reviewsDue: 1 },
  { dept: 'Sales', avgScore: 71, topPerformers: 2, pips: 3, reviewsDue: 5 },
  { dept: 'HR', avgScore: 82, topPerformers: 2, pips: 0, reviewsDue: 2 },
  { dept: 'Finance', avgScore: 86, topPerformers: 2, pips: 0, reviewsDue: 1 },
  { dept: 'Operations', avgScore: 75, topPerformers: 3, pips: 1, reviewsDue: 3 },
];

const budgetByProject = [
  { project: 'FinTech Portal v3', allocated: 42, spent: 39.5, remaining: 2.5, status: 'healthy' },
  { project: 'Healthcare CRM', allocated: 28, spent: 30.2, remaining: -2.2, status: 'overrun' },
  { project: 'E-Commerce Platform', allocated: 35, spent: 30.5, remaining: 4.5, status: 'healthy' },
  { project: 'Logistics Dashboard', allocated: 18, spent: 21.8, remaining: -3.8, status: 'overrun' },
  { project: 'EdTech Mobile App', allocated: 22, spent: 21.1, remaining: 0.9, status: 'healthy' },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];

const tabs = [
  { id: 'financial', label: 'Financial', icon: DollarSign },
  { id: 'hr', label: 'People & HR', icon: Users },
  { id: 'delivery', label: 'Delivery', icon: Target },
  { id: 'clients', label: 'Clients', icon: Building2 },
  { id: 'performance', label: 'Performance', icon: Star },
  { id: 'compliance', label: 'Compliance', icon: Shield },
];

const riskRenewalConfig: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
};

const complianceStatusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  compliant: { color: 'text-green-600', icon: CheckCircle },
  partial: { color: 'text-amber-600', icon: Clock },
  non_compliant: { color: 'text-red-600', icon: XCircle },
};

export default function CEOReportsPage() {
  const [activeTab, setActiveTab] = useState('financial');
  const [period, setPeriod] = useState('This Quarter');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">

        {/* ── Header ── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-semibold text-purple-600 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full uppercase tracking-wider">CEO Reports</span>
            </div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Strategic Reports & Analytics
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Company-wide executive reporting · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option>This Month</option>
              <option>This Quarter</option>
              <option>This Half-Year</option>
              <option>This Year</option>
            </select>
            <button className="flex items-center gap-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg px-3 py-1.5 transition-colors">
              <Download size={14} /> Export PDF
            </button>
          </div>
        </div>

        {/* ── Summary KPI Strip ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: 'Quarterly Revenue', value: '₹161L', trend: 'up', sub: '↑ 3.2% vs Q4' },
            { label: 'Net Profit Margin', value: '30.4%', trend: 'up', sub: '↑ 1.1% vs Q4' },
            { label: 'Total Headcount', value: '47', trend: 'neutral', sub: 'Net +1 this month' },
            { label: 'Attrition Rate', value: '4.8%', trend: 'down', sub: '↑ 0.6% vs last' },
            { label: 'Delivery Health', value: '74%', trend: 'down', sub: '↓ 2% vs last month' },
            { label: 'Avg CSAT', value: '4.1/5', trend: 'up', sub: '↑ 0.2 vs last qtr' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{s.label}</p>
              <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{s.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {s.trend === 'up' ? <ArrowUpRight size={11} className="text-green-500" /> : s.trend === 'down' ? <ArrowDownRight size={11} className="text-red-500" /> : <span className="w-3" />}
                <span className="text-[10px] text-gray-400">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex overflow-x-auto border-b border-gray-100">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600 bg-blue-50/50' :'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-6">

            {/* ── Financial Tab ── */}
            {activeTab === 'financial' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Quarterly P&L */}
                  <div className="lg:col-span-2">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Quarterly P&L Overview (₹L)</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <ComposedChart data={quarterlyRevenue}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis dataKey="quarter" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip formatter={(v, n) => [`₹${v}L`, n]} />
                        <Legend />
                        <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={18} />
                        <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={18} />
                        <Bar dataKey="profit" name="Profit" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} />
                        <Line type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Revenue by Client */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Revenue by Client</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <RechartsPie>
                        <Pie data={revenueByClient} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                          {revenueByClient.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => [`₹${v}L`, 'Revenue']} />
                      </RechartsPie>
                    </ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">
                      {revenueByClient.map((c) => (
                        <div key={c.name} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                            <span className="text-gray-600">{c.name}</span>
                          </div>
                          <span className="font-semibold text-gray-800">₹{c.value}L</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Budget by Project */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-4">Project Budget Utilization</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-100">
                          {['Project', 'Allocated (₹L)', 'Spent (₹L)', 'Remaining (₹L)', 'Utilization', 'Status'].map((h) => (
                            <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2 pr-4">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {budgetByProject.map((b) => (
                          <tr key={b.project} className="hover:bg-gray-50/50">
                            <td className="py-3 font-medium text-gray-800 text-xs pr-4">{b.project}</td>
                            <td className="py-3 text-xs text-gray-600 pr-4">₹{b.allocated}L</td>
                            <td className="py-3 text-xs text-gray-600 pr-4">₹{b.spent}L</td>
                            <td className={`py-3 text-xs font-semibold pr-4 ${b.remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                              {b.remaining < 0 ? `-₹${Math.abs(b.remaining)}L` : `₹${b.remaining}L`}
                            </td>
                            <td className="py-3 pr-4">
                              <div className="flex items-center gap-2">
                                <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${b.status === 'overrun' ? 'bg-red-500' : 'bg-green-500'}`}
                                    style={{ width: `${Math.min((b.spent / b.allocated) * 100, 100)}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-600">{Math.round((b.spent / b.allocated) * 100)}%</span>
                              </div>
                            </td>
                            <td className="py-3">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${b.status === 'overrun' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                {b.status === 'overrun' ? 'Over Budget' : 'Healthy'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── HR / People Tab ── */}
            {activeTab === 'hr' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Headcount & Attrition */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Headcount & Attrition Trend</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <ComposedChart data={hrSummary}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend />
                        <Bar yAxisId="left" dataKey="headcount" name="Headcount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={14} />
                        <Bar yAxisId="left" dataKey="newHires" name="New Hires" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                        <Line yAxisId="right" type="monotone" dataKey="attrition" name="Attrition %" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Open Roles */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Open Roles Pipeline</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <AreaChart data={hrSummary}>
                        <defs>
                          <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="openRoles" name="Open Roles" stroke="#8b5cf6" fill="url(#openGrad)" strokeWidth={2} dot={{ r: 3 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* HR KPI Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Avg Time to Hire', value: '28 days', sub: '↑ 3d vs last qtr', color: 'amber' },
                    { label: 'Training Hours/Employee', value: '14.2h', sub: '↑ 2.1h vs last qtr', color: 'green' },
                    { label: 'Engagement Score', value: '72%', sub: '↓ 2% vs last survey', color: 'red' },
                    { label: 'Payroll Accuracy', value: '98.4%', sub: '2 corrections this month', color: 'blue' },
                  ].map((k) => {
                    const c = { amber: 'bg-amber-50 text-amber-700 border-amber-100', green: 'bg-green-50 text-green-700 border-green-100', red: 'bg-red-50 text-red-700 border-red-100', blue: 'bg-blue-50 text-blue-700 border-blue-100' }[k.color];
                    return (
                      <div key={k.label} className={`rounded-xl border p-4 ${c}`}>
                        <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70 mb-1">{k.label}</p>
                        <p className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>{k.value}</p>
                        <p className="text-[11px] opacity-70 mt-1">{k.sub}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Delivery Tab ── */}
            {activeTab === 'delivery' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Delivery Performance (%)</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={deliveryMetrics} barSize={14}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="onTime" name="On Time %" fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="delayed" name="Delayed %" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="cancelled" name="Cancelled %" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Delivery KPI Summary</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'Milestone Completion Rate', value: '74%', target: '85%', status: 'below' },
                        { label: 'Sprint Velocity (avg)', value: '42 pts', target: '45 pts', status: 'near' },
                        { label: 'Bug Resolution Time', value: '2.4 days', target: '2 days', status: 'below' },
                        { label: 'Code Review Coverage', value: '91%', target: '90%', status: 'above' },
                        { label: 'Deployment Frequency', value: '3.2/wk', target: '4/wk', status: 'near' },
                        { label: 'Change Failure Rate', value: '4.1%', target: '< 5%', status: 'above' },
                      ].map((m) => (
                        <div key={m.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-xs font-medium text-gray-800">{m.label}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">Target: {m.target}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-gray-900">{m.value}</span>
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${m.status === 'above' ? 'bg-green-100 text-green-700' : m.status === 'near' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                              {m.status === 'above' ? '✓ Met' : m.status === 'near' ? '~ Near' : '✗ Below'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Clients Tab ── */}
            {activeTab === 'clients' && (
              <div className="space-y-6">
                <h3 className="text-sm font-semibold text-gray-800">Client Health & Renewal Risk</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        {['Client', 'Revenue', 'CSAT', 'NPS', 'Renewal Risk', 'Client Since', 'Action'].map((h) => (
                          <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2 pr-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {clientSatisfaction.map((c) => (
                        <tr key={c.client} className="hover:bg-gray-50/50">
                          <td className="py-3 font-semibold text-gray-800 text-xs pr-4">{c.client}</td>
                          <td className="py-3 text-xs text-gray-600 pr-4">{c.revenue}</td>
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-1.5">
                              <div className="flex">
                                {[1,2,3,4,5].map((s) => (
                                  <Star key={s} size={11} className={s <= Math.round(c.csat) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                                ))}
                              </div>
                              <span className="text-xs font-semibold text-gray-700">{c.csat}</span>
                            </div>
                          </td>
                          <td className="py-3 pr-4">
                            <span className={`text-xs font-bold ${c.nps >= 60 ? 'text-green-600' : c.nps >= 30 ? 'text-amber-600' : 'text-red-600'}`}>{c.nps}</span>
                          </td>
                          <td className="py-3 pr-4">
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${riskRenewalConfig[c.renewalRisk]}`}>{c.renewalRisk}</span>
                          </td>
                          <td className="py-3 text-xs text-gray-500 pr-4">{c.since}</td>
                          <td className="py-3">
                            <button className="text-xs text-blue-600 hover:underline flex items-center gap-0.5">
                              View <ChevronRight size={11} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {[
                    { label: 'Total ARR', value: '₹108.2L', color: 'blue' },
                    { label: 'Avg NPS', value: '57.6', color: 'green' },
                    { label: 'At-Risk Revenue', value: '₹32.3L', color: 'red' },
                    { label: 'Renewals Due (90d)', value: '2', color: 'amber' },
                  ].map((k) => {
                    const c = { blue: 'bg-blue-50 text-blue-700 border-blue-100', green: 'bg-green-50 text-green-700 border-green-100', red: 'bg-red-50 text-red-700 border-red-100', amber: 'bg-amber-50 text-amber-700 border-amber-100' }[k.color];
                    return (
                      <div key={k.label} className={`rounded-xl border p-4 ${c}`}>
                        <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70 mb-1">{k.label}</p>
                        <p className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>{k.value}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Performance Tab ── */}
            {activeTab === 'performance' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Performance by Department</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={performanceByDept} layout="vertical" barSize={12}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                        <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} width={80} />
                        <Tooltip />
                        <Bar dataKey="avgScore" name="Avg Score" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Department Performance Details</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-100">
                            {['Dept', 'Avg Score', 'Top Performers', 'PIPs', 'Reviews Due'].map((h) => (
                              <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-2 pr-3">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {performanceByDept.map((d) => (
                            <tr key={d.dept} className="hover:bg-gray-50/50">
                              <td className="py-2.5 font-medium text-gray-800 text-xs pr-3">{d.dept}</td>
                              <td className="py-2.5 pr-3">
                                <span className={`text-xs font-bold ${d.avgScore >= 80 ? 'text-green-600' : d.avgScore >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{d.avgScore}%</span>
                              </td>
                              <td className="py-2.5 text-xs text-gray-600 pr-3">{d.topPerformers}</td>
                              <td className="py-2.5 pr-3">
                                <span className={`text-xs font-semibold ${d.pips > 0 ? 'text-red-600' : 'text-gray-400'}`}>{d.pips}</span>
                              </td>
                              <td className="py-2.5">
                                <span className={`text-xs font-semibold ${d.reviewsDue > 3 ? 'text-amber-600' : 'text-gray-600'}`}>{d.reviewsDue}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Compliance Tab ── */}
            {activeTab === 'compliance' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Compliance Score by Area</h3>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={complianceItems} layout="vertical" barSize={12}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
                        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                        <YAxis dataKey="area" type="category" tick={{ fontSize: 10 }} width={130} />
                        <Tooltip formatter={(v) => [`${v}%`, 'Score']} />
                        <Bar dataKey="score" name="Score" radius={[0, 4, 4, 0]}>
                          {complianceItems.map((entry, i) => (
                            <Cell key={i} fill={entry.score >= 90 ? '#10b981' : entry.score >= 80 ? '#f59e0b' : '#ef4444'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Compliance Status Details</h3>
                    <div className="space-y-3">
                      {complianceItems.map((c) => {
                        const sc = complianceStatusConfig[c.status] || complianceStatusConfig['partial'];
                        const StatusIcon = sc.icon;
                        return (
                          <div key={c.area} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2.5">
                              <StatusIcon size={15} className={sc.color} />
                              <div>
                                <p className="text-xs font-medium text-gray-800">{c.area}</p>
                                <p className="text-[10px] text-gray-400">Last audit: {c.lastAudit} · {c.issues} open issues</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`text-sm font-bold ${sc.color}`}>{c.score}%</p>
                              <p className={`text-[10px] font-semibold capitalize ${sc.color}`}>{c.status.replace('_', ' ')}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
