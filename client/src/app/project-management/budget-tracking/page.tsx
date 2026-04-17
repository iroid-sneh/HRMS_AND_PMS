'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, DollarSign, TrendingUp, AlertTriangle, Download } from 'lucide-react';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const budgets = [
  { id: 'proj-001', project: 'TruckNow – Flutter App', client: 'TruckNow Logistics', totalBudget: 840000, spentBudget: 620000, invoiced: 630000, received: 420000, pendingInvoice: 210000, categories: { development: 480000, design: 80000, qa: 60000 }, status: 'At Risk', burnRate: 74 },
  { id: 'proj-002', project: 'LogiTrack Admin Panel', client: 'LogiTrack Inc.', totalBudget: 520000, spentBudget: 380000, invoiced: 220000, received: 220000, pendingInvoice: 300000, categories: { development: 300000, design: 50000, qa: 30000 }, status: 'Over Budget', burnRate: 73 },
  { id: 'proj-003', project: 'HealthSync Mobile', client: 'TechMed Inc.', totalBudget: 1100000, spentBudget: 780000, invoiced: 950000, received: 800000, pendingInvoice: 150000, categories: { development: 600000, design: 100000, qa: 80000 }, status: 'On Track', burnRate: 71 },
  { id: 'proj-004', project: 'StyleNest E-commerce', client: 'StyleNest Pvt Ltd', totalBudget: 1450000, spentBudget: 540000, invoiced: 800000, received: 180000, pendingInvoice: 620000, categories: { development: 400000, design: 90000, qa: 50000 }, status: 'On Track', burnRate: 37 },
  { id: 'proj-005', project: 'FinEdge Analytics', client: 'FinEdge Capital', totalBudget: 480000, spentBudget: 260000, invoiced: 240000, received: 240000, pendingInvoice: 240000, categories: { development: 200000, design: 40000, qa: 20000 }, status: 'At Risk', burnRate: 54 },
  { id: 'proj-006', project: 'SalesForge CRM', client: 'SalesForge Ltd', totalBudget: 360000, spentBudget: 220000, invoiced: 300000, received: 240000, pendingInvoice: 60000, categories: { development: 170000, design: 30000, qa: 20000 }, status: 'On Track', burnRate: 61 },
  { id: 'proj-008', project: 'NexaShop Marketplace', client: 'NexaShop Pvt Ltd', totalBudget: 900000, spentBudget: 340000, invoiced: 450000, received: 0, pendingInvoice: 450000, categories: { development: 260000, design: 50000, qa: 30000 }, status: 'On Hold', burnRate: 38 },
];

const statusConfig: Record<string, { bg: string; text: string }> = {
  'On Track':    { bg: 'bg-green-50',  text: 'text-green-700' },
  'At Risk':     { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Over Budget': { bg: 'bg-red-50',    text: 'text-red-700' },
  'On Hold':     { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const pieData = [
  { name: 'Development', value: budgets.reduce((s, b) => s + b.categories.development, 0) },
  { name: 'Design', value: budgets.reduce((s, b) => s + b.categories.design, 0) },
  { name: 'QA', value: budgets.reduce((s, b) => s + b.categories.qa, 0) },
];

export default function BudgetTrackingPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = budgets.filter(b => {
    const matchSearch = b.project.toLowerCase().includes(search.toLowerCase()) || b.client.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalBudget = budgets.reduce((s, b) => s + b.totalBudget, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spentBudget, 0);
  const totalReceived = budgets.reduce((s, b) => s + b.received, 0);
  const totalPending = budgets.reduce((s, b) => s + b.pendingInvoice, 0);

  const barData = budgets.map(b => ({ name: b.project.split(' ')[0], budget: b.totalBudget / 100000, spent: b.spentBudget / 100000 }));

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Budget Tracking</h1>
            <p className="text-sm text-gray-500 mt-0.5">Monitor project budgets, invoicing, and payments</p>
          </div>
          <button onClick={() => toast.success('Exported budget report')} className="btn-secondary text-sm flex items-center gap-1.5"><Download size={14} /> Export</button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Budget', value: `₹${(totalBudget / 100000).toFixed(1)}L`, color: 'text-blue-600', bg: 'bg-blue-50', icon: DollarSign },
            { label: 'Total Spent', value: `₹${(totalSpent / 100000).toFixed(1)}L`, color: 'text-amber-600', bg: 'bg-amber-50', icon: TrendingUp },
            { label: 'Received', value: `₹${(totalReceived / 100000).toFixed(1)}L`, color: 'text-green-600', bg: 'bg-green-50', icon: DollarSign },
            { label: 'Pending', value: `₹${(totalPending / 100000).toFixed(1)}L`, color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle },
          ].map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-1">
                <k.icon size={14} className={k.color} />
                <p className="text-xs text-gray-500">{k.label}</p>
              </div>
              <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Budget vs Spent by Project (₹L)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => `₹${v}L`} />
                <Bar dataKey="budget" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Budget" />
                <Bar dataKey="spent" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Spent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Spend by Category</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => `₹${(v / 100000).toFixed(1)}L`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'On Track', 'At Risk', 'Over Budget', 'On Hold'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Project', 'Client', 'Total Budget', 'Spent', 'Invoiced', 'Received', 'Pending', 'Burn Rate', 'Status'].map(h => (
                    <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(b => {
                  const sc = statusConfig[b.status] || statusConfig['On Track'];
                  return (
                    <tr key={b.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <Link href={`/project-management/projects/${b.id}`} className="text-xs font-medium text-blue-600 hover:text-blue-700">{b.project}</Link>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600">{b.client}</td>
                      <td className="px-4 py-3 text-xs font-medium text-gray-800">₹{(b.totalBudget / 100000).toFixed(1)}L</td>
                      <td className="px-4 py-3">
                        <div>
                          <span className="text-xs font-medium text-gray-800">₹{(b.spentBudget / 100000).toFixed(1)}L</span>
                          <div className="mt-1 h-1 bg-gray-100 rounded-full w-20">
                            <div className={`h-1 rounded-full ${b.burnRate > 90 ? 'bg-red-500' : b.burnRate > 70 ? 'bg-amber-500' : 'bg-blue-500'}`}
                              style={{ width: `${Math.min(b.burnRate, 100)}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹{(b.invoiced / 100000).toFixed(1)}L</td>
                      <td className="px-4 py-3 text-xs text-green-700 font-medium">₹{(b.received / 100000).toFixed(1)}L</td>
                      <td className="px-4 py-3 text-xs text-amber-700 font-medium">₹{(b.pendingInvoice / 100000).toFixed(1)}L</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${b.burnRate > 90 ? 'text-red-600' : b.burnRate > 70 ? 'text-amber-600' : 'text-green-600'}`}>{b.burnRate}%</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{b.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
