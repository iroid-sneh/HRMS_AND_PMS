'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Edit2, CheckCircle2, Clock, AlertTriangle, XCircle, Eye } from 'lucide-react';
import { toast } from 'sonner';

const tasks = [
  { id: 'task-001', title: 'Set up Flutter project structure', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Flutter App – Core Features', assignee: 'Sneha Patil', priority: 'High', status: 'Done', estimatedHours: 4, loggedHours: 4, dueDate: '10 Mar 2026', type: 'Feature' },
  { id: 'task-002', title: 'Implement Google Maps integration', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'GPS Tracking Module', assignee: 'Karan Joshi', priority: 'High', status: 'In Progress', estimatedHours: 16, loggedHours: 8, dueDate: '12 Apr 2026', type: 'Feature' },
  { id: 'task-003', title: 'Build real-time location WebSocket', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'GPS Tracking Module', assignee: 'Priya Mehta', priority: 'High', status: 'In Progress', estimatedHours: 20, loggedHours: 10, dueDate: '14 Apr 2026', type: 'Feature' },
  { id: 'task-004', title: 'Driver profile CRUD APIs', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Driver Management Module', assignee: 'Priya Mehta', priority: 'Medium', status: 'In Progress', estimatedHours: 12, loggedHours: 4, dueDate: '16 Apr 2026', type: 'Feature' },
  { id: 'task-005', title: 'Push notification setup (FCM)', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Driver Management Module', assignee: 'Sneha Patil', priority: 'Medium', status: 'Todo', estimatedHours: 8, loggedHours: 0, dueDate: '18 Apr 2026', type: 'Feature' },
  { id: 'task-006', title: 'Fix cart item quantity update bug', project: 'StyleNest E-commerce', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Amit Shah', priority: 'High', status: 'In Progress', estimatedHours: 3, loggedHours: 2, dueDate: '11 Apr 2026', type: 'Bug' },
  { id: 'task-007', title: 'Implement checkout payment gateway', project: 'StyleNest E-commerce', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Karan Joshi', priority: 'High', status: 'In Progress', estimatedHours: 20, loggedHours: 8, dueDate: '15 Apr 2026', type: 'Feature' },
  { id: 'task-008', title: 'Patient appointment booking UI', project: 'HealthSync Mobile', projectId: 'proj-003', milestone: 'Patient Dashboard', assignee: 'Sneha Patil', priority: 'High', status: 'In Progress', estimatedHours: 14, loggedHours: 9, dueDate: '18 Apr 2026', type: 'Feature' },
  { id: 'task-009', title: 'Health records API integration', project: 'HealthSync Mobile', projectId: 'proj-003', milestone: 'Patient Dashboard', assignee: 'Priya Mehta', priority: 'High', status: 'Todo', estimatedHours: 16, loggedHours: 0, dueDate: '20 Apr 2026', type: 'Feature' },
  { id: 'task-010', title: 'Analytics chart components', project: 'FinEdge Analytics', projectId: 'proj-005', milestone: 'Analytics Dashboard', assignee: 'Karan Joshi', priority: 'Medium', status: 'In Progress', estimatedHours: 12, loggedHours: 5, dueDate: '22 Apr 2026', type: 'Feature' },
  { id: 'task-011', title: 'Write unit tests for API layer', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Testing & QA', assignee: 'Divya Nair', priority: 'Medium', status: 'Todo', estimatedHours: 24, loggedHours: 0, dueDate: '22 Apr 2026', type: 'Testing' },
  { id: 'task-012', title: 'Admin panel user management', project: 'LogiTrack Admin Panel', projectId: 'proj-002', milestone: 'Admin Panel v1', assignee: 'Rohan Verma', priority: 'High', status: 'Blocked', estimatedHours: 18, loggedHours: 6, dueDate: '10 Apr 2026', type: 'Feature' },
  { id: 'task-013', title: 'Deploy to AWS EC2 + S3', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Deployment', assignee: 'Rohan Verma', priority: 'High', status: 'Todo', estimatedHours: 8, loggedHours: 0, dueDate: '28 Apr 2026', type: 'DevOps' },
  { id: 'task-014', title: 'Performance testing & optimization', project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Testing & QA', assignee: 'Divya Nair', priority: 'High', status: 'Todo', estimatedHours: 16, loggedHours: 0, dueDate: '24 Apr 2026', type: 'Testing' },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'Done':        { bg: 'bg-green-50',  text: 'text-green-700',  icon: CheckCircle2 },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: Clock },
  'Todo':        { bg: 'bg-gray-100',  text: 'text-gray-600',   icon: Clock },
  'Blocked':     { bg: 'bg-red-50',    text: 'text-red-700',    icon: XCircle },
  'Review':      { bg: 'bg-violet-50', text: 'text-violet-700', icon: AlertTriangle },
};

const priorityConfig: Record<string, string> = {
  'High': 'bg-red-100 text-red-700', 'Medium': 'bg-amber-100 text-amber-700', 'Low': 'bg-gray-100 text-gray-600',
};

const typeConfig: Record<string, string> = {
  'Feature': 'bg-blue-100 text-blue-700', 'Bug': 'bg-red-100 text-red-700',
  'Testing': 'bg-violet-100 text-violet-700', 'DevOps': 'bg-cyan-100 text-cyan-700',
};

export default function TasksPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterAssignee, setFilterAssignee] = useState('All');
  const [filterProject, setFilterProject] = useState('All');

  const assignees = Array.from(new Set(tasks.map(t => t.assignee)));
  const projects = Array.from(new Set(tasks.map(t => t.project)));

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || t.status === filterStatus;
    const matchAssignee = filterAssignee === 'All' || t.assignee === filterAssignee;
    const matchProject = filterProject === 'All' || t.project === filterProject;
    return matchSearch && matchStatus && matchAssignee && matchProject;
  });

  const kpis = [
    { label: 'Total Tasks', value: tasks.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'Done').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Blocked', value: tasks.filter(t => t.status === 'Blocked').length, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Tasks</h1>
            <p className="text-sm text-gray-500 mt-0.5">All tasks across projects and milestones</p>
          </div>
          <Link href="/project-management/tasks/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> Add Task</Link>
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
              <input type="text" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'Todo', 'In Progress', 'Done', 'Blocked', 'Review'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Assignees</option>
              {assignees.map(a => <option key={a}>{a}</option>)}
            </select>
            <select value={filterProject} onChange={e => setFilterProject(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Projects</option>
              {projects.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[1000px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Task', 'Project', 'Milestone', 'Assignee', 'Type', 'Priority', 'Status', 'Hours', 'Due Date', ''].map(h => (
                    <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(t => {
                  const sc = statusConfig[t.status] || statusConfig['Todo'];
                  const SIcon = sc.icon;
                  return (
                    <tr key={t.id} className="hover:bg-gray-50/50 group">
                      <td className="px-3 py-3 font-medium text-gray-900 text-xs max-w-[200px]">
                        <Link href={`/project-management/tasks/${t.id}`} className="hover:text-blue-700 transition-colors">{t.title}</Link>
                      </td>
                      <td className="px-3 py-3">
                        <Link href={`/project-management/projects/${t.projectId}`} className="text-xs text-blue-600 hover:text-blue-700 truncate block max-w-[120px]">{t.project}</Link>
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-500 max-w-[120px] truncate">{t.milestone}</td>
                      <td className="px-3 py-3 text-xs text-gray-600">{t.assignee}</td>
                      <td className="px-3 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeConfig[t.type] || 'bg-gray-100 text-gray-600'}`}>{t.type}</span></td>
                      <td className="px-3 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityConfig[t.priority]}`}>{t.priority}</span></td>
                      <td className="px-3 py-3">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>
                          <SIcon size={10} />{t.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-600">{t.loggedHours}/{t.estimatedHours}h</td>
                      <td className="px-3 py-3 text-xs text-gray-600">{t.dueDate}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/project-management/tasks/${t.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600">
                            <Eye size={13} />
                          </Link>
                          <button onClick={() => toast.success(`Editing task: ${t.title}`)} className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600">
                            <Edit2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing {filtered.length} of {tasks.length} tasks</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
