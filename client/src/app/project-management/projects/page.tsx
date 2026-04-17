'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Eye, Edit2, Trash2, AlertTriangle, CheckCircle2, PauseCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

const projects = [
  { id: 'proj-001', name: 'TruckNow – Flutter App', client: 'TruckNow Logistics', pm: 'Arjun Sharma', type: 'Fixed Price', health: 'At Risk', progress: 58, startDate: '01 Jan 2026', dueDate: '30 Apr 2026', teamSize: 5, totalValue: '₹8.4L', pendingPayment: '₹2.1L', milestonesTotal: 8, milesDone: 4, platforms: ['Flutter', 'Backend'], description: 'Fleet management and GPS tracking mobile application for TruckNow Logistics.' },
  { id: 'proj-002', name: 'LogiTrack Admin Panel', client: 'LogiTrack Inc.', pm: 'Priya Mehta', type: 'Fixed Price', health: 'Delayed', progress: 34, startDate: '15 Feb 2026', dueDate: '15 Apr 2026', teamSize: 4, totalValue: '₹5.2L', pendingPayment: '₹3.0L', milestonesTotal: 6, milesDone: 2, platforms: ['Backend', 'Frontend'], description: 'Admin panel for logistics tracking and management.' },
  { id: 'proj-003', name: 'HealthSync Mobile', client: 'TechMed Inc.', pm: 'Sneha Patil', type: 'Fixed Price', health: 'On Track', progress: 72, startDate: '10 Dec 2025', dueDate: '20 May 2026', teamSize: 6, totalValue: '₹11.0L', pendingPayment: '₹1.5L', milestonesTotal: 10, milesDone: 7, platforms: ['iOS', 'Android', 'Backend'], description: 'Cross-platform health monitoring and patient management app.' },
  { id: 'proj-004', name: 'StyleNest E-commerce', client: 'StyleNest Pvt Ltd', pm: 'Karan Joshi', type: 'Fixed Price', health: 'Delayed', progress: 21, startDate: '01 Mar 2026', dueDate: '10 Apr 2026', teamSize: 7, totalValue: '₹14.5L', pendingPayment: '₹6.2L', milestonesTotal: 12, milesDone: 2, platforms: ['iOS', 'Android', 'Frontend', 'Backend'], description: 'Full-stack e-commerce platform with mobile apps and admin dashboard.' },
  { id: 'proj-005', name: 'FinEdge Analytics Dashboard', client: 'FinEdge Capital', pm: 'Divya Nair', type: 'Fixed Price', health: 'At Risk', progress: 44, startDate: '20 Feb 2026', dueDate: '05 May 2026', teamSize: 3, totalValue: '₹4.8L', pendingPayment: '₹2.4L', milestonesTotal: 5, milesDone: 2, platforms: ['Frontend', 'Backend'], description: 'Financial analytics and reporting dashboard for capital management.' },
  { id: 'proj-006', name: 'SalesForge CRM', client: 'SalesForge Ltd', pm: 'Rohan Verma', type: 'Retainer', health: 'On Track', progress: 61, startDate: '01 Jan 2026', dueDate: '30 Jun 2026', teamSize: 3, totalValue: '₹3.6L', pendingPayment: '₹0.6L', milestonesTotal: 4, milesDone: 2, platforms: ['Android', 'Backend'], description: 'CRM system with pipeline management and sales analytics.' },
  { id: 'proj-007', name: 'iRoid Internal HRMS', client: 'Internal', pm: 'Arjun Sharma', type: 'Internal', health: 'On Track', progress: 85, startDate: '01 Jul 2025', dueDate: '30 Jun 2026', teamSize: 8, totalValue: '—', pendingPayment: '—', milestonesTotal: 16, milesDone: 13, platforms: ['Frontend', 'Backend', 'Flutter'], description: 'Internal HR management system for iRoid Solutions.' },
  { id: 'proj-008', name: 'NexaShop Marketplace', client: 'NexaShop Pvt Ltd', pm: 'Sneha Patil', type: 'Fixed Price', health: 'On Hold', progress: 38, startDate: '15 Jan 2026', dueDate: '15 Jun 2026', teamSize: 5, totalValue: '₹9.0L', pendingPayment: '₹4.5L', milestonesTotal: 10, milesDone: 3, platforms: ['iOS', 'Android', 'Backend'], description: 'Multi-vendor marketplace with buyer and seller apps.' },
  { id: 'proj-009', name: 'EduTrack LMS Portal', client: 'EduTrack Systems', pm: 'Karan Joshi', type: 'Fixed Price', health: 'On Track', progress: 90, startDate: '01 Feb 2026', dueDate: '18 Apr 2026', teamSize: 3, totalValue: '₹3.2L', pendingPayment: '₹0.8L', milestonesTotal: 6, milesDone: 5, platforms: ['Frontend', 'Backend'], description: 'Learning management system with course creation and student tracking.' },
  { id: 'proj-010', name: 'CareLink Patient App', client: 'CareLink Health', pm: 'Divya Nair', type: 'Fixed Price', health: 'At Risk', progress: 52, startDate: '10 Feb 2026', dueDate: '28 Apr 2026', teamSize: 4, totalValue: '₹6.8L', pendingPayment: '₹2.0L', milestonesTotal: 8, milesDone: 4, platforms: ['iOS', 'Android'], description: 'Patient appointment and health record management app.' },
  { id: 'proj-011', name: 'RetailPro Inventory', client: 'RetailPro Corp', pm: 'Rohan Verma', type: 'Hourly', health: 'On Track', progress: 67, startDate: '01 Mar 2026', dueDate: '10 May 2026', teamSize: 2, totalValue: '₹2.4L', pendingPayment: '₹0.4L', milestonesTotal: 4, milesDone: 2, platforms: ['Frontend'], description: 'Inventory management and POS system for retail chain.' },
  { id: 'proj-012', name: 'BizFlow Automation', client: 'BizFlow Inc.', pm: 'Arjun Sharma', type: 'Fixed Price', health: 'Completed', progress: 100, startDate: '01 Jan 2026', dueDate: '05 Apr 2026', teamSize: 3, totalValue: '₹3.8L', pendingPayment: '₹0.0L', milestonesTotal: 5, milesDone: 5, platforms: ['Backend'], description: 'Business process automation and workflow management platform.' },
];

const healthConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'On Track':  { bg: 'bg-green-50',  text: 'text-green-700',  icon: CheckCircle2 },
  'At Risk':   { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: AlertTriangle },
  'Delayed':   { bg: 'bg-red-50',    text: 'text-red-700',    icon: XCircle },
  'On Hold':   { bg: 'bg-gray-100',  text: 'text-gray-600',   icon: PauseCircle },
  'Completed': { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: CheckCircle2 },
};

const typeBadge: Record<string, string> = {
  'Fixed Price': 'bg-blue-100 text-blue-700',
  'Retainer':    'bg-violet-100 text-violet-700',
  'Internal':    'bg-gray-100 text-gray-600',
  'Hourly':      'bg-cyan-100 text-cyan-700',
};

const platformColors: Record<string, string> = {
  Flutter:  'bg-cyan-100 text-cyan-700',
  Backend:  'bg-violet-100 text-violet-700',
  iOS:      'bg-blue-100 text-blue-700',
  Android:  'bg-green-100 text-green-700',
  Frontend: 'bg-orange-100 text-orange-700',
};

export default function ProjectsListPage() {
  const [search, setSearch] = useState('');
  const [filterHealth, setFilterHealth] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    const matchHealth = filterHealth === 'All' || p.health === filterHealth;
    const matchType = filterType === 'All' || p.type === filterType;
    return matchSearch && matchHealth && matchType;
  });

  const kpis = [
    { label: 'Total Projects', value: projects.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'On Track', value: projects.filter(p => p.health === 'On Track').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'At Risk / Delayed', value: projects.filter(p => ['At Risk', 'Delayed'].includes(p.health)).length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Completed', value: projects.filter(p => p.health === 'Completed').length, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Projects</h1>
            <p className="text-sm text-gray-500 mt-0.5">All active and recent delivery projects · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exported to CSV')}>Export</button>
            <Link href="/project-management/projects/new" className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={15} /> New Project
            </Link>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500 font-medium">{k.label}</p>
              <p className={`text-3xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search projects or clients..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-full" />
            </div>
            <select value={filterHealth} onChange={(e) => setFilterHealth(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'On Track', 'At Risk', 'Delayed', 'On Hold', 'Completed'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'Fixed Price', 'Retainer', 'Hourly', 'Internal'].map(s => <option key={s}>{s}</option>)}
            </select>
            <div className="flex items-center gap-1 ml-auto">
              <button onClick={() => setViewMode('table')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Table</button>
              <button onClick={() => setViewMode('card')} className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${viewMode === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>Cards</button>
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[1000px]">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Project', 'Client', 'PM', 'Type', 'Health', 'Progress', 'Milestones', 'Due Date', 'Value', 'Actions'].map(h => (
                      <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((p) => {
                    const hc = healthConfig[p.health] || healthConfig['On Track'];
                    const HIcon = hc.icon;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-4 py-3">
                          <Link href={`/project-management/projects/${p.id}`} className="font-medium text-gray-900 hover:text-blue-600 transition-colors">{p.name}</Link>
                          <div className="flex gap-1 mt-1 flex-wrap">
                            {p.platforms.map(pl => <span key={pl} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${platformColors[pl] || 'bg-gray-100 text-gray-600'}`}>{pl}</span>)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600 text-xs">{p.client}</td>
                        <td className="px-4 py-3 text-gray-600 text-xs">{p.pm}</td>
                        <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadge[p.type]}`}>{p.type}</span></td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${hc.bg} ${hc.text}`}>
                            <HIcon size={10} />{p.health}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full w-20">
                              <div className={`h-1.5 rounded-full ${p.progress >= 80 ? 'bg-green-500' : p.progress >= 50 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${p.progress}%` }} />
                            </div>
                            <span className="text-xs text-gray-500 w-8">{p.progress}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">{p.milesDone}/{p.milestonesTotal}</td>
                        <td className="px-4 py-3 text-xs text-gray-600">{p.dueDate}</td>
                        <td className="px-4 py-3 text-xs font-medium text-gray-800">{p.totalValue}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link href={`/project-management/projects/${p.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"><Eye size={14} /></Link>
                            <Link href={`/project-management/projects/${p.id}/edit`} className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600 transition-colors"><Edit2 size={14} /></Link>
                            <button onClick={() => toast.error(`Deleted ${p.name}`)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {filtered.map((p) => {
                const hc = healthConfig[p.health] || healthConfig['On Track'];
                const HIcon = hc.icon;
                return (
                  <div key={p.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <Link href={`/project-management/projects/${p.id}`} className="font-semibold text-gray-900 hover:text-blue-600 text-sm">{p.name}</Link>
                        <p className="text-xs text-gray-500 mt-0.5">{p.client}</p>
                      </div>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${hc.bg} ${hc.text}`}><HIcon size={10} />{p.health}</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Progress</span><span>{p.progress}%</span></div>
                      <div className="h-1.5 bg-gray-100 rounded-full">
                        <div className={`h-1.5 rounded-full ${p.progress >= 80 ? 'bg-green-500' : p.progress >= 50 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>PM: {p.pm}</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{p.dueDate}</span>
                    </div>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {p.platforms.map(pl => <span key={pl} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${platformColors[pl] || 'bg-gray-100 text-gray-600'}`}>{pl}</span>)}
                    </div>
                    <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                      <Link href={`/project-management/projects/${p.id}`} className="flex-1 text-center text-xs font-medium text-blue-600 hover:text-blue-700 py-1.5 bg-blue-50 rounded-lg">View Details</Link>
                      <Link href={`/project-management/projects/${p.id}/edit`} className="flex-1 text-center text-xs font-medium text-gray-600 hover:text-gray-700 py-1.5 bg-gray-50 rounded-lg">Edit</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">Showing {filtered.length} of {projects.length} projects</p>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1 text-xs border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">Previous</button>
              <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-3 py-1 text-xs border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
