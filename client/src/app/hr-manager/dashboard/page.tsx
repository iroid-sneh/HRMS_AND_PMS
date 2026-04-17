'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Users, UserPlus, UserCheck, UserMinus, CalendarDays, DollarSign, Star, BookOpen, Heart, CheckCircle2, Clock, TrendingUp, TrendingDown, ArrowRight, Plus, Download, Bell, Briefcase, Activity, ChevronRight } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '@/components/ui/AppIcon';


const headcountTrend = [
  { month: 'Oct', joined: 4, left: 1 }, { month: 'Nov', joined: 3, left: 2 },
  { month: 'Dec', joined: 5, left: 1 }, { month: 'Jan', joined: 6, left: 2 },
  { month: 'Feb', joined: 4, left: 3 }, { month: 'Mar', joined: 7, left: 1 },
  { month: 'Apr', joined: 3, left: 2 },
];

const deptHeadcount = [
  { dept: 'Engineering', count: 42 }, { dept: 'Design', count: 12 },
  { dept: 'QA', count: 10 }, { dept: 'Delivery', count: 8 },
  { dept: 'HR', count: 6 }, { dept: 'Sales', count: 9 },
  { dept: 'Finance', count: 5 },
];

const attritionData = [
  { month: 'Oct', rate: 2.1 }, { month: 'Nov', rate: 1.8 }, { month: 'Dec', rate: 2.4 },
  { month: 'Jan', rate: 1.5 }, { month: 'Feb', rate: 2.8 }, { month: 'Mar', rate: 1.2 }, { month: 'Apr', rate: 1.9 },
];

const leaveStatusPie = [
  { name: 'Approved', value: 18, color: '#22c55e' },
  { name: 'Pending', value: 7, color: '#f59e0b' },
  { name: 'Rejected', value: 3, color: '#ef4444' },
];

const pendingApprovals = [
  { id: 1, type: 'Leave', employee: 'Arjun Mehta', detail: 'Casual Leave · 3 days', date: '14–16 Apr', urgency: 'Today' },
  { id: 2, type: 'Reimbursement', employee: 'Sneha Patel', detail: 'Travel Expense · ₹4,200', date: '12 Apr', urgency: 'Today' },
  { id: 3, type: 'Onboarding', employee: 'Vikram Singh', detail: 'Day 1 Checklist Pending', date: '15 Apr', urgency: 'Tomorrow' },
  { id: 4, type: 'Exit', employee: 'Kavya Nair', detail: 'F&F Settlement Review', date: '18 Apr', urgency: '6 days' },
  { id: 5, type: 'Leave', employee: 'Ravi Kumar', detail: 'Sick Leave · 2 days', date: '13–14 Apr', urgency: 'Today' },
];

const recentActivity = [
  { id: 1, text: 'Priya Sharma joined as Flutter Developer', time: '2h ago', color: 'bg-green-100 text-green-700', icon: UserPlus },
  { id: 2, text: 'Leave approved for Arjun Mehta (3 days)', time: '3h ago', color: 'bg-blue-100 text-blue-700', icon: CheckCircle2 },
  { id: 3, text: 'Performance review cycle started for April', time: '5h ago', color: 'bg-violet-100 text-violet-700', icon: Star },
  { id: 4, text: 'Payroll processed for March 2026 · ₹28.4L', time: '1d ago', color: 'bg-amber-100 text-amber-700', icon: DollarSign },
  { id: 5, text: 'Exit interview completed for Kavya Nair', time: '1d ago', color: 'bg-red-100 text-red-700', icon: UserMinus },
  { id: 6, text: 'New training "React 19 Fundamentals" published', time: '2d ago', color: 'bg-cyan-100 text-cyan-700', icon: BookOpen },
];

const quickActions = [
  { label: 'Add Employee', icon: UserPlus, href: '/hrms/employees/new', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { label: 'Approve Leaves', icon: CalendarDays, href: '/hr-manager/leave-approvals', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
  { label: 'Run Payroll', icon: DollarSign, href: '/hr-manager/payroll-processing', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { label: 'New Job Opening', icon: Briefcase, href: '/hr-manager/recruitment-oversight', color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
  { label: 'Start Onboarding', icon: UserCheck, href: '/hr-manager/onboarding-management', color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
  { label: 'View Reports', icon: Activity, href: '/hr-manager/hr-analytics', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
];

const urgencyColor: Record<string, string> = {
  Today: 'bg-red-50 text-red-700',
  Tomorrow: 'bg-amber-50 text-amber-700',
};

const typeColor: Record<string, string> = {
  Leave: 'bg-blue-100 text-blue-700',
  Reimbursement: 'bg-amber-100 text-amber-700',
  Onboarding: 'bg-green-100 text-green-700',
  Exit: 'bg-red-100 text-red-700',
};

export default function HRManagerDashboard() {
  const [period, setPeriod] = useState('This Month');

  const kpis = [
    { label: 'HR Health Score', value: '82%', sub: 'Overall HR effectiveness', change: '+3%', up: true, icon: Heart, color: 'text-rose-600', bg: 'bg-rose-600', hero: true },
    { label: 'Total Headcount', value: '92', change: '+3', up: true, icon: Users, color: 'text-blue-700', bg: 'bg-blue-50' },
    { label: 'Open Positions', value: '6', change: '+2', up: false, icon: Briefcase, color: 'text-violet-700', bg: 'bg-violet-50' },
    { label: 'Pending Approvals', value: '12', change: '+4', up: false, icon: Clock, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Attrition Rate', value: '1.9%', change: '-0.6%', up: true, icon: TrendingDown, color: 'text-green-700', bg: 'bg-green-50' },
    { label: 'Avg Performance', value: '4.37', change: '+0.12', up: true, icon: Star, color: 'text-cyan-700', bg: 'bg-cyan-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>HR Manager Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 · iRoid Solutions · 92 employees</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={e => setPeriod(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {['This Month', 'This Quarter', 'This Year'].map(p => <option key={p}>{p}</option>)}
            </select>
            <button className="btn-secondary text-sm"><Download size={14} /> Export</button>
            <Link href="/hrms/employees/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Add Employee</Link>
          </div>
        </div>

        {/* KPI Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            if (kpi.hero) {
              return (
                <div key={i} className="md:col-span-2 rounded-2xl bg-gradient-to-br from-rose-600 to-pink-700 text-white p-6 flex flex-col justify-between shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-rose-200 text-sm font-medium">{kpi.label}</span>
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-5xl font-bold mt-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                    <p className="text-rose-200 text-sm mt-1">{kpi.sub}</p>
                    <div className="flex items-center gap-1 mt-3">
                      {kpi.up ? <TrendingUp size={14} className="text-green-300" /> : <TrendingDown size={14} className="text-red-300" />}
                      <span className={`text-sm font-semibold ${kpi.up ? 'text-green-300' : 'text-red-300'}`}>{kpi.change}</span>
                      <span className="text-rose-200 text-xs">vs last month</span>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <div key={i} className="metric-card md:col-span-1 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{kpi.label}</span>
                  <div className={`w-8 h-8 ${kpi.bg} rounded-lg flex items-center justify-center`}>
                    <Icon size={15} className={kpi.color} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                <div className="flex items-center gap-1">
                  {kpi.up ? <TrendingUp size={12} className="text-green-500" /> : <TrendingDown size={12} className="text-red-500" />}
                  <span className={`text-xs font-semibold ${kpi.up ? 'text-green-600' : 'text-red-600'}`}>{kpi.change}</span>
                  <span className="text-xs text-gray-400">vs last month</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {quickActions.map((a, i) => {
              const Icon = a.icon;
              return (
                <Link key={i} href={a.href} className={`flex flex-col items-center gap-2 p-3 rounded-xl ${a.color} transition-all text-center`}>
                  <Icon size={20} />
                  <span className="text-xs font-medium">{a.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Headcount Trend */}
          <div className="card md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Headcount Movement</h2>
              <span className="text-xs text-gray-400">Last 7 months</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={headcountTrend} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="joined" name="Joined" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="left" name="Left" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Leave Status Pie */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Leave Requests</h2>
              <span className="text-xs text-gray-400">This month</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={leaveStatusPie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {leaveStatusPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1 mt-2">
              {leaveStatusPie.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-semibold text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attrition & Dept Headcount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Attrition Rate Trend</h2>
              <span className="text-xs text-gray-400">Monthly %</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={attritionData}>
                <defs>
                  <linearGradient id="attrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="%" />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Area type="monotone" dataKey="rate" name="Attrition" stroke="#ef4444" fill="url(#attrGrad)" strokeWidth={2} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Headcount by Department</h2>
              <span className="text-xs text-gray-400">Current</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={deptHeadcount} layout="vertical" barSize={12}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} width={70} />
                <Tooltip />
                <Bar dataKey="count" name="Employees" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Approvals + Activity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pending Approvals */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Bell size={15} className="text-amber-500" /> Pending Approvals
                <span className="text-[10px] bg-red-100 text-red-700 rounded-full px-1.5 py-0.5 font-semibold">12</span>
              </h2>
              <Link href="/hr-manager/leave-approvals" className="text-xs text-blue-600 hover:underline flex items-center gap-0.5">View All <ChevronRight size={12} /></Link>
            </div>
            <div className="space-y-2">
              {pendingApprovals.map(item => (
                <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeColor[item.type] || 'bg-gray-100 text-gray-700'}`}>{item.type}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{item.employee}</p>
                    <p className="text-xs text-gray-500 truncate">{item.detail} · {item.date}</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${urgencyColor[item.urgency] || 'bg-gray-100 text-gray-600'}`}>{item.urgency}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-700">Recent Activity</h2>
              <span className="text-xs text-gray-400">Last 48 hours</span>
            </div>
            <div className="space-y-3">
              {recentActivity.map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className={`w-7 h-7 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon size={13} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Nav Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Recruitment Oversight', sub: '6 open positions · 55 candidates', href: '/hr-manager/recruitment-oversight', icon: Briefcase, color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: 'Onboarding Management', sub: '3 employees onboarding', href: '/hr-manager/onboarding-management', icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Payroll Processing', sub: 'March 2026 · ₹28.4L processed', href: '/hr-manager/payroll-processing', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Performance Management', sub: '8 reviews pending', href: '/hr-manager/performance-management', icon: Star, color: 'text-blue-600', bg: 'bg-blue-50' },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <Link key={i} href={card.href} className="card hover:shadow-md transition-all group">
                <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={18} className={card.color} />
                </div>
                <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{card.label}</p>
                <p className="text-xs text-gray-500 mt-1">{card.sub}</p>
                <div className="flex items-center gap-1 mt-3 text-xs text-blue-600">
                  <span>View</span><ArrowRight size={12} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
