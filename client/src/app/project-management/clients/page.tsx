'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Eye, Edit2, Building2, Phone, Mail, Globe } from 'lucide-react';
import { toast } from 'sonner';

const clients = [
  { id: 'cli-001', name: 'TruckNow Logistics', contact: 'Vikram Nair', email: 'vikram@trucknow.in', phone: '+91 98765 43210', website: 'trucknow.in', industry: 'Logistics', activeProjects: 1, totalProjects: 2, totalValue: '₹12.4L', pendingPayment: '₹2.1L', status: 'Active', since: 'Mar 2025', location: 'Mumbai' },
  { id: 'cli-002', name: 'LogiTrack Inc.', contact: 'Sanjay Gupta', email: 'sanjay@logitrack.com', phone: '+91 87654 32109', website: 'logitrack.com', industry: 'Logistics', activeProjects: 1, totalProjects: 1, totalValue: '₹5.2L', pendingPayment: '₹3.0L', status: 'Active', since: 'Jan 2026', location: 'Delhi' },
  { id: 'cli-003', name: 'TechMed Inc.', contact: 'Dr. Anita Rao', email: 'anita@techmed.in', phone: '+91 76543 21098', website: 'techmed.in', industry: 'Healthcare', activeProjects: 1, totalProjects: 3, totalValue: '₹28.5L', pendingPayment: '₹1.5L', status: 'Active', since: 'Jun 2024', location: 'Bangalore' },
  { id: 'cli-004', name: 'StyleNest Pvt Ltd', contact: 'Meera Kapoor', email: 'meera@stylenest.com', phone: '+91 65432 10987', website: 'stylenest.com', industry: 'E-commerce', activeProjects: 1, totalProjects: 1, totalValue: '₹14.5L', pendingPayment: '₹6.2L', status: 'Active', since: 'Feb 2026', location: 'Pune' },
  { id: 'cli-005', name: 'FinEdge Capital', contact: 'Rahul Bajaj', email: 'rahul@finedge.in', phone: '+91 54321 09876', website: 'finedge.in', industry: 'Finance', activeProjects: 1, totalProjects: 2, totalValue: '₹9.6L', pendingPayment: '₹2.4L', status: 'Active', since: 'Sep 2025', location: 'Mumbai' },
  { id: 'cli-006', name: 'SalesForge Ltd', contact: 'Priya Sharma', email: 'priya@salesforge.com', phone: '+91 43210 98765', website: 'salesforge.com', industry: 'SaaS', activeProjects: 1, totalProjects: 1, totalValue: '₹3.6L', pendingPayment: '₹0.6L', status: 'Active', since: 'Jan 2026', location: 'Hyderabad' },
  { id: 'cli-007', name: 'NexaShop Pvt Ltd', contact: 'Arjun Mehta', email: 'arjun@nexashop.com', phone: '+91 32109 87654', website: 'nexashop.com', industry: 'E-commerce', activeProjects: 1, totalProjects: 1, totalValue: '₹9.0L', pendingPayment: '₹4.5L', status: 'On Hold', since: 'Jan 2026', location: 'Chennai' },
  { id: 'cli-008', name: 'EduTrack Systems', contact: 'Kavita Joshi', email: 'kavita@edutrack.in', phone: '+91 21098 76543', website: 'edutrack.in', industry: 'EdTech', activeProjects: 1, totalProjects: 1, totalValue: '₹3.2L', pendingPayment: '₹0.8L', status: 'Active', since: 'Feb 2026', location: 'Jaipur' },
  { id: 'cli-009', name: 'CareLink Health', contact: 'Dr. Suresh Patel', email: 'suresh@carelink.in', phone: '+91 10987 65432', website: 'carelink.in', industry: 'Healthcare', activeProjects: 1, totalProjects: 1, totalValue: '₹6.8L', pendingPayment: '₹2.0L', status: 'Active', since: 'Feb 2026', location: 'Ahmedabad' },
  { id: 'cli-010', name: 'RetailPro Corp', contact: 'Neha Singh', email: 'neha@retailpro.com', phone: '+91 09876 54321', website: 'retailpro.com', industry: 'Retail', activeProjects: 1, totalProjects: 2, totalValue: '₹5.8L', pendingPayment: '₹0.4L', status: 'Active', since: 'Nov 2025', location: 'Kolkata' },
  { id: 'cli-011', name: 'BizFlow Inc.', contact: 'Rajesh Kumar', email: 'rajesh@bizflow.com', phone: '+91 98765 12345', website: 'bizflow.com', industry: 'SaaS', activeProjects: 0, totalProjects: 1, totalValue: '₹3.8L', pendingPayment: '₹0.0L', status: 'Completed', since: 'Jan 2026', location: 'Bangalore' },
];

const industryColors: Record<string, string> = {
  'Logistics': 'bg-blue-100 text-blue-700', 'Healthcare': 'bg-green-100 text-green-700',
  'E-commerce': 'bg-orange-100 text-orange-700', 'Finance': 'bg-violet-100 text-violet-700',
  'SaaS': 'bg-cyan-100 text-cyan-700', 'EdTech': 'bg-amber-100 text-amber-700',
  'Retail': 'bg-pink-100 text-pink-700',
};

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Active':    { bg: 'bg-green-50',  text: 'text-green-700' },
  'On Hold':   { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Completed': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Inactive':  { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

export default function ClientManagementPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterIndustry, setFilterIndustry] = useState('All');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');

  const industries = Array.from(new Set(clients.map(c => c.industry)));

  const filtered = clients.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.contact.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
    const matchIndustry = filterIndustry === 'All' || c.industry === filterIndustry;
    return matchSearch && matchStatus && matchIndustry;
  });

  const kpis = [
    { label: 'Total Clients', value: clients.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active', value: clients.filter(c => c.status === 'Active').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Revenue', value: '₹102.4L', color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Pending Payments', value: '₹23.5L', color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Client Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage client accounts and project relationships</p>
          </div>
          <Link href="/project-management/clients/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> Add Client</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-2xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search clients..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'Active', 'On Hold', 'Completed', 'Inactive'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={filterIndustry} onChange={e => setFilterIndustry(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Industries</option>
              {industries.map(i => <option key={i}>{i}</option>)}
            </select>
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={() => setViewMode('card')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${viewMode === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Cards</button>
              <button onClick={() => setViewMode('table')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Table</button>
            </div>
          </div>

          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {filtered.map(c => {
                const sc = statusConfig[c.status] || statusConfig['Active'];
                return (
                  <div key={c.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Building2 size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                          <p className="text-xs text-gray-500">{c.location}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{c.status}</span>
                    </div>
                    <div className="space-y-1.5 mb-3">
                      <div className="flex items-center gap-2 text-xs text-gray-600"><Mail size={11} className="text-gray-400" />{c.email}</div>
                      <div className="flex items-center gap-2 text-xs text-gray-600"><Phone size={11} className="text-gray-400" />{c.phone}</div>
                      <div className="flex items-center gap-2 text-xs text-gray-600"><Globe size={11} className="text-gray-400" />{c.website}</div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <div>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${industryColors[c.industry] || 'bg-gray-100 text-gray-600'}`}>{c.industry}</span>
                        <p className="text-[10px] text-gray-400 mt-1">{c.activeProjects} active project{c.activeProjects !== 1 ? 's' : ''}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-800">{c.totalValue}</p>
                        <p className="text-[10px] text-amber-600">{c.pendingPayment} pending</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Link href={`/project-management/clients/${c.id}`} className="flex-1 text-center text-xs font-medium text-blue-600 py-1.5 bg-blue-50 rounded-lg hover:bg-blue-100">View</Link>
                      <button onClick={() => toast.success(`Editing ${c.name}`)} className="flex-1 text-center text-xs font-medium text-gray-600 py-1.5 bg-gray-50 rounded-lg hover:bg-gray-100">Edit</button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[900px]">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Client', 'Contact', 'Industry', 'Projects', 'Total Value', 'Pending', 'Status', 'Since', 'Actions'].map(h => (
                      <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(c => {
                    const sc = statusConfig[c.status] || statusConfig['Active'];
                    return (
                      <tr key={c.id} className="hover:bg-gray-50/50 group">
                        <td className="px-4 py-3">
                          <Link href={`/project-management/clients/${c.id}`} className="font-medium text-gray-900 hover:text-blue-600 text-xs">{c.name}</Link>
                          <p className="text-[10px] text-gray-400">{c.location}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">{c.contact}</td>
                        <td className="px-4 py-3"><span className={`text-[10px] font-medium px-2 py-0.5 rounded ${industryColors[c.industry] || 'bg-gray-100 text-gray-600'}`}>{c.industry}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-600">{c.activeProjects}/{c.totalProjects}</td>
                        <td className="px-4 py-3 text-xs font-medium text-gray-800">{c.totalValue}</td>
                        <td className="px-4 py-3 text-xs text-amber-700 font-medium">{c.pendingPayment}</td>
                        <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{c.status}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-500">{c.since}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link href={`/project-management/clients/${c.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Eye size={13} /></Link>
                            <button onClick={() => toast.success(`Editing ${c.name}`)} className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600"><Edit2 size={13} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <div className="px-5 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing {filtered.length} of {clients.length} clients</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
