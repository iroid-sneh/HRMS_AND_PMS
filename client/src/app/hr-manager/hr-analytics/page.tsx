'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Download, TrendingUp, TrendingDown, Users, DollarSign, Star, UserMinus } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const headcountByMonth = [
  { month: 'Oct', total: 82, joined: 4, left: 1 }, { month: 'Nov', total: 85, joined: 3, left: 2 },
  { month: 'Dec', total: 87, joined: 5, left: 1 }, { month: 'Jan', total: 90, joined: 6, left: 2 },
  { month: 'Feb', total: 91, joined: 4, left: 3 }, { month: 'Mar', total: 93, joined: 7, left: 1 },
  { month: 'Apr', total: 92, joined: 3, left: 2 },
];

const deptDistribution = [
  { name: 'Engineering', value: 42, color: '#6366f1' }, { name: 'Design', value: 12, color: '#f59e0b' },
  { name: 'QA', value: 10, color: '#22c55e' }, { name: 'Delivery', value: 8, color: '#3b82f6' },
  { name: 'HR', value: 6, color: '#ec4899' }, { name: 'Sales', value: 9, color: '#8b5cf6' },
  { name: 'Finance', value: 5, color: '#94a3b8' },
];

const payrollTrend = [
  { month: 'Oct', gross: 26.4, net: 23.2 }, { month: 'Nov', gross: 26.8, net: 23.5 },
  { month: 'Dec', gross: 27.5, net: 24.1 }, { month: 'Jan', gross: 27.2, net: 23.9 },
  { month: 'Feb', gross: 28.0, net: 24.6 }, { month: 'Mar', gross: 28.4, net: 24.9 },
  { month: 'Apr', gross: 29.0, net: 25.4 },
];

const performanceDist = [
  { range: '4.5–5.0', count: 8 }, { range: '4.0–4.5', count: 18 },
  { range: '3.5–4.0', count: 12 }, { range: '3.0–3.5', count: 6 }, { range: '<3.0', count: 2 },
];

const attritionByDept = [
  { dept: 'Engineering', rate: 2.1 }, { dept: 'Design', rate: 1.5 },
  { dept: 'QA', rate: 3.2 }, { dept: 'Delivery', rate: 1.8 },
  { dept: 'HR', rate: 0.8 }, { dept: 'Sales', rate: 4.1 },
];

const leaveUtilization = [
  { type: 'Casual', allocated: 12, used: 7.2 }, { type: 'Sick', allocated: 8, used: 3.8 },
  { type: 'Earned', allocated: 18, used: 11.4 }, { type: 'Maternity', allocated: 90, used: 90 },
];

const hrRadar = [
  { subject: 'Recruitment', A: 78, fullMark: 100 }, { subject: 'Retention', A: 85, fullMark: 100 },
  { subject: 'Engagement', A: 82, fullMark: 100 }, { subject: 'Performance', A: 87, fullMark: 100 },
  { subject: 'L&D', A: 74, fullMark: 100 }, { subject: 'Compliance', A: 92, fullMark: 100 },
];

const tabs = ['Overview', 'Headcount', 'Payroll', 'Performance', 'Attrition', 'Leave'];

export default function HRAnalyticsPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [period, setPeriod] = useState('This Quarter');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / HR Analytics</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>HR Analytics & Reports</h1>
            <p className="text-sm text-gray-500 mt-0.5">Comprehensive HR metrics · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={period} onChange={e => setPeriod(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none">
              {['This Month', 'This Quarter', 'This Year'].map(p => <option key={p}>{p}</option>)}
            </select>
            <button className="btn-secondary text-sm" onClick={() => toast.success('Analytics report exported')}><Download size={14} /> Export</button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Headcount', value: '92', change: '+3', up: true, icon: Users, color: 'bg-blue-50 text-blue-700' },
            { label: 'Monthly Payroll', value: '₹29L', change: '+₹0.6L', up: false, icon: DollarSign, color: 'bg-green-50 text-green-700' },
            { label: 'Avg Performance', value: '4.37', change: '+0.12', up: true, icon: Star, color: 'bg-amber-50 text-amber-700' },
            { label: 'Attrition Rate', value: '1.9%', change: '-0.6%', up: true, icon: UserMinus, color: 'bg-red-50 text-red-700' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center flex-shrink-0`}><Icon size={18} /></div>
                <div>
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {kpi.up ? <TrendingUp size={11} className="text-green-500" /> : <TrendingDown size={11} className="text-red-500" />}
                    <span className={`text-[10px] font-semibold ${kpi.up ? 'text-green-600' : 'text-red-600'}`}>{kpi.change}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit flex-wrap">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">HR Health Radar</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={hrRadar}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <Radar name="HR Score" dataKey="A" stroke="#ec4899" fill="#ec4899" fillOpacity={0.25} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Department Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={deptDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                    {deptDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'Headcount' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Headcount Movement (7 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={headcountByMonth} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="total" name="Total Headcount" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="joined" name="Joined" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="left" name="Left" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'Payroll' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Payroll Trend (₹ in Lakhs)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={payrollTrend}>
                <defs>
                  <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="L" />
                <Tooltip formatter={(v: number) => `₹${v}L`} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="gross" name="Gross" stroke="#6366f1" fill="url(#grossGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="net" name="Net Pay" stroke="#22c55e" fill="url(#netGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'Performance' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Performance Score Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={performanceDist} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="Employees" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'Attrition' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Attrition Rate by Department (%)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={attritionByDept} layout="vertical" barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} unit="%" />
                <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Bar dataKey="rate" name="Attrition Rate" fill="#ef4444" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'Leave' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Leave Utilization by Type (Avg Days)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={leaveUtilization} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="type" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="allocated" name="Allocated" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="used" name="Used" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
