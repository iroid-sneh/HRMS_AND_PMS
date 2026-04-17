'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Eye, Edit2, CheckCircle2, Clock, AlertTriangle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const milestones = [
  { id: 'ms-001', title: 'Project Kickoff & Requirements', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'Completed', dueDate: '15 Jan 2026', completedDate: '14 Jan 2026', value: '₹1.2L', tasks: 8, doneTasks: 8, priority: 'High' },
  { id: 'ms-002', title: 'UI/UX Design & Prototyping', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'Completed', dueDate: '05 Feb 2026', completedDate: '07 Feb 2026', value: '₹1.0L', tasks: 12, doneTasks: 12, priority: 'High' },
  { id: 'ms-003', title: 'Backend API Development', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'Completed', dueDate: '01 Mar 2026', completedDate: '28 Feb 2026', value: '₹1.8L', tasks: 20, doneTasks: 20, priority: 'High' },
  { id: 'ms-004', title: 'GPS Tracking Module', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'In Progress', dueDate: '15 Apr 2026', completedDate: null, value: '₹1.2L', tasks: 14, doneTasks: 7, priority: 'High' },
  { id: 'ms-005', title: 'Phase 1 – Core Features', project: 'HealthSync Mobile', projectId: 'proj-003', pm: 'Sneha Patil', status: 'Completed', dueDate: '20 Jan 2026', completedDate: '19 Jan 2026', value: '₹2.0L', tasks: 18, doneTasks: 18, priority: 'High' },
  { id: 'ms-006', title: 'Patient Dashboard Module', project: 'HealthSync Mobile', projectId: 'proj-003', pm: 'Sneha Patil', status: 'In Progress', dueDate: '20 Apr 2026', completedDate: null, value: '₹1.5L', tasks: 16, doneTasks: 10, priority: 'Medium' },
  { id: 'ms-007', title: 'Checkout Flow Implementation', project: 'StyleNest E-commerce', projectId: 'proj-004', pm: 'Karan Joshi', status: 'Delayed', dueDate: '01 Apr 2026', completedDate: null, value: '₹2.5L', tasks: 22, doneTasks: 8, priority: 'High' },
  { id: 'ms-008', title: 'Admin Panel v1', project: 'LogiTrack Admin Panel', projectId: 'proj-002', pm: 'Priya Mehta', status: 'Delayed', dueDate: '25 Mar 2026', completedDate: null, value: '₹1.5L', tasks: 15, doneTasks: 5, priority: 'High' },
  { id: 'ms-009', title: 'Analytics Dashboard', project: 'FinEdge Analytics', projectId: 'proj-005', pm: 'Divya Nair', status: 'In Progress', dueDate: '25 Apr 2026', completedDate: null, value: '₹1.2L', tasks: 12, doneTasks: 5, priority: 'Medium' },
  { id: 'ms-010', title: 'CRM Pipeline Module', project: 'SalesForge CRM', projectId: 'proj-006', pm: 'Rohan Verma', status: 'Completed', dueDate: '28 Feb 2026', completedDate: '27 Feb 2026', value: '₹0.9L', tasks: 10, doneTasks: 10, priority: 'Medium' },
  { id: 'ms-011', title: 'Testing & QA Phase', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'Pending', dueDate: '25 Apr 2026', completedDate: null, value: '₹0.5L', tasks: 15, doneTasks: 0, priority: 'Medium' },
  { id: 'ms-012', title: 'Deployment & Go-Live', project: 'TruckNow – Flutter App', projectId: 'proj-001', pm: 'Arjun Sharma', status: 'Pending', dueDate: '30 Apr 2026', completedDate: null, value: '₹0.4L', tasks: 6, doneTasks: 0, priority: 'Low' },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'Completed':   { bg: 'bg-green-50',  text: 'text-green-700',  icon: CheckCircle2 },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: Clock },
  'Delayed':     { bg: 'bg-red-50',    text: 'text-red-700',    icon: XCircle },
  'Pending':     { bg: 'bg-gray-100',  text: 'text-gray-600',   icon: Clock },
  'At Risk':     { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: AlertTriangle },
};

const priorityConfig: Record<string, string> = {
  'High': 'bg-red-100 text-red-700', 'Medium': 'bg-amber-100 text-amber-700', 'Low': 'bg-gray-100 text-gray-600',
};

export default function MilestonesPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterProject, setFilterProject] = useState('All');

  const projects = Array.from(new Set(milestones.map(m => m.project)));

  const filtered = milestones.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) || m.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
    const matchProject = filterProject === 'All' || m.project === filterProject;
    return matchSearch && matchStatus && matchProject;
  });

  const kpis = [
    { label: 'Total', value: milestones.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: milestones.filter(m => m.status === 'Completed').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'In Progress', value: milestones.filter(m => m.status === 'In Progress').length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Delayed', value: milestones.filter(m => m.status === 'Delayed').length, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Milestones</h1>
            <p className="text-sm text-gray-500 mt-0.5">Track all project milestones and delivery checkpoints</p>
          </div>
          <Link href="/project-management/milestones/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> Add Milestone</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-3xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search milestones..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'Completed', 'In Progress', 'Delayed', 'Pending'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={filterProject} onChange={e => setFilterProject(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Projects</option>
              {projects.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Milestone', 'Project', 'PM', 'Priority', 'Status', 'Tasks', 'Due Date', 'Value', 'Actions'].map(h => (
                    <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(ms => {
                  const sc = statusConfig[ms.status] || statusConfig['Pending'];
                  const SIcon = sc.icon;
                  return (
                    <tr key={ms.id} className="hover:bg-gray-50/50 group">
                      <td className="px-4 py-3">
                        <Link href={`/project-management/milestones/${ms.id}`} className="font-medium text-gray-900 text-xs hover:text-blue-700 transition-colors">{ms.title}</Link>
                        {ms.completedDate && <p className="text-[10px] text-green-600 mt-0.5">Done: {ms.completedDate}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/project-management/projects/${ms.projectId}`} className="text-xs text-blue-600 hover:text-blue-700">{ms.project}</Link>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600">{ms.pm}</td>
                      <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityConfig[ms.priority]}`}>{ms.priority}</span></td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>
                          <SIcon size={10} />{ms.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full">
                            <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(ms.doneTasks / ms.tasks) * 100}%` }} />
                          </div>
                          <span className="text-xs text-gray-500">{ms.doneTasks}/{ms.tasks}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600">{ms.dueDate}</td>
                      <td className="px-4 py-3 text-xs font-medium text-gray-800">{ms.value}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/project-management/milestones/${ms.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Eye size={13} /></Link>
                          <button onClick={() => toast.success(`Editing ${ms.title}`)} className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600"><Edit2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing {filtered.length} of {milestones.length} milestones</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
