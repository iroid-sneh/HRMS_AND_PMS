'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Edit2, Users, CheckSquare, Clock, DollarSign, AlertTriangle, CheckCircle2, XCircle, PauseCircle, Calendar, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const projectData: Record<string, {
  id: string; name: string; client: string; pm: string; type: string; health: string; progress: number;
  startDate: string; dueDate: string; teamSize: number; totalValue: string; pendingPayment: string;
  milestonesTotal: number; milesDone: number; platforms: string[]; description: string;
  totalHours: number; spentHours: number; budget: number; spentBudget: number;
}> = {
  'proj-001': { id: 'proj-001', name: 'TruckNow – Flutter App', client: 'TruckNow Logistics', pm: 'Arjun Sharma', type: 'Fixed Price', health: 'At Risk', progress: 58, startDate: '01 Jan 2026', dueDate: '30 Apr 2026', teamSize: 5, totalValue: '₹8.4L', pendingPayment: '₹2.1L', milestonesTotal: 8, milesDone: 4, platforms: ['Flutter', 'Backend'], description: 'Fleet management and GPS tracking mobile application for TruckNow Logistics. Includes real-time vehicle tracking, driver management, route optimization, and delivery status updates.', totalHours: 1200, spentHours: 820, budget: 840000, spentBudget: 620000 },
  'proj-003': { id: 'proj-003', name: 'HealthSync Mobile', client: 'TechMed Inc.', pm: 'Sneha Patil', type: 'Fixed Price', health: 'On Track', progress: 72, startDate: '10 Dec 2025', dueDate: '20 May 2026', teamSize: 6, totalValue: '₹11.0L', pendingPayment: '₹1.5L', milestonesTotal: 10, milesDone: 7, platforms: ['iOS', 'Android', 'Backend'], description: 'Cross-platform health monitoring and patient management app.', totalHours: 1440, spentHours: 1040, budget: 1100000, spentBudget: 780000 },
};

const milestones = [
  { id: 'ms-001', title: 'Project Kickoff & Requirements', status: 'Completed', dueDate: '15 Jan 2026', completedDate: '14 Jan 2026', value: '₹1.2L', tasks: 8, doneTasks: 8 },
  { id: 'ms-002', title: 'UI/UX Design & Prototyping', status: 'Completed', dueDate: '05 Feb 2026', completedDate: '07 Feb 2026', value: '₹1.0L', tasks: 12, doneTasks: 12 },
  { id: 'ms-003', title: 'Backend API Development', status: 'Completed', dueDate: '01 Mar 2026', completedDate: '28 Feb 2026', value: '₹1.8L', tasks: 20, doneTasks: 20 },
  { id: 'ms-004', title: 'Flutter App – Core Features', status: 'Completed', dueDate: '25 Mar 2026', completedDate: '27 Mar 2026', value: '₹1.5L', tasks: 18, doneTasks: 18 },
  { id: 'ms-005', title: 'GPS Tracking Module', status: 'In Progress', dueDate: '15 Apr 2026', completedDate: null, value: '₹1.2L', tasks: 14, doneTasks: 7 },
  { id: 'ms-006', title: 'Driver Management Module', status: 'In Progress', dueDate: '20 Apr 2026', completedDate: null, value: '₹0.8L', tasks: 10, doneTasks: 3 },
  { id: 'ms-007', title: 'Testing & QA', status: 'Pending', dueDate: '25 Apr 2026', completedDate: null, value: '₹0.5L', tasks: 15, doneTasks: 0 },
  { id: 'ms-008', title: 'Deployment & Go-Live', status: 'Pending', dueDate: '30 Apr 2026', completedDate: null, value: '₹0.4L', tasks: 6, doneTasks: 0 },
];

const tasks = [
  { id: 'task-001', title: 'Set up Flutter project structure', milestone: 'Flutter App – Core Features', assignee: 'Sneha Patil', priority: 'High', status: 'Done', hours: 4, dueDate: '10 Mar 2026' },
  { id: 'task-002', title: 'Implement Google Maps integration', milestone: 'GPS Tracking Module', assignee: 'Karan Joshi', priority: 'High', status: 'In Progress', hours: 16, dueDate: '12 Apr 2026' },
  { id: 'task-003', title: 'Build real-time location WebSocket', milestone: 'GPS Tracking Module', assignee: 'Priya Mehta', priority: 'High', status: 'In Progress', hours: 20, dueDate: '14 Apr 2026' },
  { id: 'task-004', title: 'Driver profile CRUD APIs', milestone: 'Driver Management Module', assignee: 'Priya Mehta', priority: 'Medium', status: 'In Progress', hours: 12, dueDate: '16 Apr 2026' },
  { id: 'task-005', title: 'Push notification setup (FCM)', milestone: 'Driver Management Module', assignee: 'Sneha Patil', priority: 'Medium', status: 'Todo', hours: 8, dueDate: '18 Apr 2026' },
  { id: 'task-006', title: 'Write unit tests for API layer', milestone: 'Testing & QA', assignee: 'Divya Nair', priority: 'Medium', status: 'Todo', hours: 24, dueDate: '22 Apr 2026' },
  { id: 'task-007', title: 'Performance testing & optimization', milestone: 'Testing & QA', assignee: 'Divya Nair', priority: 'High', status: 'Todo', hours: 16, dueDate: '24 Apr 2026' },
  { id: 'task-008', title: 'Deploy to AWS EC2 + S3', milestone: 'Deployment & Go-Live', assignee: 'Rohan Verma', priority: 'High', status: 'Todo', hours: 8, dueDate: '28 Apr 2026' },
];

const team = [
  { id: 'emp-001', name: 'Arjun Sharma', role: 'Project Manager', allocation: 50, hoursLogged: 120, avatar: 'AS' },
  { id: 'emp-003', name: 'Sneha Patil', role: 'Flutter Developer', allocation: 100, hoursLogged: 280, avatar: 'SP' },
  { id: 'emp-002', name: 'Priya Mehta', role: 'Backend Developer', allocation: 80, hoursLogged: 210, avatar: 'PM' },
  { id: 'emp-004', name: 'Karan Joshi', role: 'Frontend Developer', allocation: 60, hoursLogged: 140, avatar: 'KJ' },
  { id: 'emp-005', name: 'Divya Nair', role: 'QA Engineer', allocation: 40, hoursLogged: 70, avatar: 'DN' },
];

const burndownData = [
  { week: 'W1', planned: 150, actual: 148 }, { week: 'W2', planned: 130, actual: 135 },
  { week: 'W3', planned: 110, actual: 118 }, { week: 'W4', planned: 90, actual: 95 },
  { week: 'W5', planned: 70, actual: 80 }, { week: 'W6', planned: 50, actual: 62 },
  { week: 'W7', planned: 30, actual: 45 }, { week: 'W8', planned: 10, actual: null },
];

const weeklyHours = [
  { week: 'W1', hours: 42 }, { week: 'W2', hours: 38 }, { week: 'W3', hours: 45 },
  { week: 'W4', hours: 40 }, { week: 'W5', hours: 52 }, { week: 'W6', hours: 48 },
];

const healthConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'On Track':  { bg: 'bg-green-50',  text: 'text-green-700',  icon: CheckCircle2 },
  'At Risk':   { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: AlertTriangle },
  'Delayed':   { bg: 'bg-red-50',    text: 'text-red-700',    icon: XCircle },
  'On Hold':   { bg: 'bg-gray-100',  text: 'text-gray-600',   icon: PauseCircle },
  'Completed': { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: CheckCircle2 },
};

const msStatusConfig: Record<string, { bg: string; text: string }> = {
  'Completed':   { bg: 'bg-green-50',  text: 'text-green-700' },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Pending':     { bg: 'bg-gray-100',  text: 'text-gray-600' },
  'Delayed':     { bg: 'bg-red-50',    text: 'text-red-700' },
};

const taskStatusConfig: Record<string, { bg: string; text: string }> = {
  'Done':        { bg: 'bg-green-50',  text: 'text-green-700' },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Todo':        { bg: 'bg-gray-100',  text: 'text-gray-600' },
  'Blocked':     { bg: 'bg-red-50',    text: 'text-red-700' },
};

const priorityConfig: Record<string, { bg: string; text: string }> = {
  'High':   { bg: 'bg-red-50',    text: 'text-red-700' },
  'Medium': { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Low':    { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

const platformColors: Record<string, string> = {
  Flutter: 'bg-cyan-100 text-cyan-700', Backend: 'bg-violet-100 text-violet-700',
  iOS: 'bg-blue-100 text-blue-700', Android: 'bg-green-100 text-green-700',
  Frontend: 'bg-orange-100 text-orange-700',
};

export default function ProjectDetailPage() {
  const params = useParams();
  const id = (params?.id as string) || 'proj-001';
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'tasks' | 'team' | 'time' | 'budget'>('overview');
  const project = projectData[id] || projectData['proj-001'];
  const hc = healthConfig[project.health] || healthConfig['On Track'];
  const HIcon = hc.icon;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'milestones', label: 'Milestones', icon: CheckSquare },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'time', label: 'Time Tracking', icon: Clock },
    { id: 'budget', label: 'Budget', icon: DollarSign },
  ] as const;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Link href="/project-management/projects" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 mt-1 transition-colors"><ArrowLeft size={18} /></Link>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{project.name}</h1>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${hc.bg} ${hc.text}`}><HIcon size={12} />{project.health}</span>
            </div>
            <p className="text-sm text-gray-500 mt-0.5">{project.client} · {project.type} · PM: {project.pm}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/project-management/projects/${id}/edit`} className="btn-secondary text-sm flex items-center gap-1.5"><Edit2 size={14} /> Edit</Link>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: 'Progress', value: `${project.progress}%`, color: 'text-blue-600' },
            { label: 'Milestones', value: `${project.milesDone}/${project.milestonesTotal}`, color: 'text-green-600' },
            { label: 'Hours Spent', value: `${project.spentHours}h`, color: 'text-violet-600' },
            { label: 'Total Hours', value: `${project.totalHours}h`, color: 'text-gray-700' },
            { label: 'Total Value', value: project.totalValue, color: 'text-emerald-600' },
            { label: 'Pending', value: project.pendingPayment, color: 'text-amber-600' },
          ].map(k => (
            <div key={k.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-1 px-4 pt-4 border-b border-gray-100 overflow-x-auto">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${activeTab === t.id ? 'text-blue-600 border-b-2 border-blue-600 -mb-px bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}>
                <t.icon size={14} />{t.label}
              </button>
            ))}
          </div>

          <div className="p-5">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Project Description</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500">Start Date</p>
                        <p className="text-sm font-medium text-gray-800 mt-0.5 flex items-center gap-1"><Calendar size={12} className="text-gray-400" />{project.startDate}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500">Due Date</p>
                        <p className="text-sm font-medium text-gray-800 mt-0.5 flex items-center gap-1"><Calendar size={12} className="text-gray-400" />{project.dueDate}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-xs text-gray-500 mb-2">Platforms</p>
                      <div className="flex gap-1.5 flex-wrap">
                        {project.platforms.map(p => <span key={p} className={`text-xs px-2 py-0.5 rounded font-medium ${platformColors[p] || 'bg-gray-100 text-gray-600'}`}>{p}</span>)}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Burndown Chart</h3>
                    <ResponsiveContainer width="100%" height={180}>
                      <AreaChart data={burndownData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="planned" stroke="#94a3b8" fill="#f1f5f9" strokeDasharray="4 4" name="Planned" />
                        <Area type="monotone" dataKey="actual" stroke="#3b82f6" fill="#eff6ff" name="Actual" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Overall Progress</h3>
                  <div className="h-3 bg-gray-100 rounded-full">
                    <div className="h-3 rounded-full bg-blue-500 transition-all" style={{ width: `${project.progress}%` }} />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">{project.progress}% complete</span>
                    <span className="text-xs text-gray-500">{100 - project.progress}% remaining</span>
                  </div>
                </div>
              </div>
            )}

            {/* Milestones Tab */}
            {activeTab === 'milestones' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <Link href="/project-management/milestones/new" className="btn-primary text-sm flex items-center gap-1.5">+ Add Milestone</Link>
                </div>
                {milestones.map((ms) => {
                  const sc = msStatusConfig[ms.status] || msStatusConfig['Pending'];
                  return (
                    <div key={ms.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${ms.status === 'Completed' ? 'bg-green-500' : ms.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-300'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{ms.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-gray-500">Due: {ms.dueDate}</span>
                          {ms.completedDate && <span className="text-xs text-green-600">Completed: {ms.completedDate}</span>}
                          <span className="text-xs text-gray-500">Tasks: {ms.doneTasks}/{ms.tasks}</span>
                        </div>
                        <div className="mt-2 h-1 bg-gray-100 rounded-full w-48">
                          <div className="h-1 rounded-full bg-blue-500" style={{ width: `${(ms.doneTasks / ms.tasks) * 100}%` }} />
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{ms.status}</span>
                        <p className="text-xs font-medium text-gray-700 mt-1">{ms.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tasks Tab */}
            {activeTab === 'tasks' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <Link href="/project-management/tasks/new" className="btn-primary text-sm flex items-center gap-1.5">+ Add Task</Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[700px]">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        {['Task', 'Milestone', 'Assignee', 'Priority', 'Status', 'Hours', 'Due Date', ''].map(h => (
                          <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {tasks.map(t => {
                        const ts = taskStatusConfig[t.status] || taskStatusConfig['Todo'];
                        const tp = priorityConfig[t.priority] || priorityConfig['Medium'];
                        return (
                          <tr key={t.id} className="hover:bg-gray-50/50 group">
                            <td className="px-3 py-3 font-medium text-gray-800 text-xs">{t.title}</td>
                            <td className="px-3 py-3 text-xs text-gray-500">{t.milestone}</td>
                            <td className="px-3 py-3 text-xs text-gray-600">{t.assignee}</td>
                            <td className="px-3 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tp.bg} ${tp.text}`}>{t.priority}</span></td>
                            <td className="px-3 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${ts.bg} ${ts.text}`}>{t.status}</span></td>
                            <td className="px-3 py-3 text-xs text-gray-600">{t.hours}h</td>
                            <td className="px-3 py-3 text-xs text-gray-600">{t.dueDate}</td>
                            <td className="px-3 py-3">
                              <button onClick={() => toast.success(`Task "${t.title}" updated`)} className="text-xs text-blue-600 hover:text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === 'team' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <Link href="/project-management/team-allocation" className="btn-primary text-sm flex items-center gap-1.5">+ Manage Team</Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {team.map(m => (
                    <div key={m.id} className="flex items-center gap-3 p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-semibold">{m.avatar}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{m.name}</p>
                        <p className="text-xs text-gray-500">{m.role}</p>
                        <div className="mt-1.5">
                          <div className="flex justify-between text-[10px] text-gray-400 mb-0.5">
                            <span>Allocation</span><span>{m.allocation}%</span>
                          </div>
                          <div className="h-1 bg-gray-100 rounded-full">
                            <div className={`h-1 rounded-full ${m.allocation >= 80 ? 'bg-red-400' : m.allocation >= 60 ? 'bg-amber-400' : 'bg-green-400'}`} style={{ width: `${m.allocation}%` }} />
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-800">{m.hoursLogged}h</p>
                        <p className="text-[10px] text-gray-400">logged</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Time Tracking Tab */}
            {activeTab === 'time' && (
              <div className="space-y-5">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4"><p className="text-xs text-gray-500">Total Hours</p><p className="text-2xl font-bold text-blue-600 mt-1">{project.totalHours}h</p></div>
                  <div className="bg-green-50 rounded-xl p-4"><p className="text-xs text-gray-500">Hours Spent</p><p className="text-2xl font-bold text-green-600 mt-1">{project.spentHours}h</p></div>
                  <div className="bg-amber-50 rounded-xl p-4"><p className="text-xs text-gray-500">Remaining</p><p className="text-2xl font-bold text-amber-600 mt-1">{project.totalHours - project.spentHours}h</p></div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Weekly Hours Logged</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={weeklyHours}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Hours" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-end">
                  <Link href="/project-management/time-tracking" className="btn-primary text-sm">Log Time Entry</Link>
                </div>
              </div>
            )}

            {/* Budget Tab */}
            {activeTab === 'budget' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4"><p className="text-xs text-gray-500">Total Budget</p><p className="text-xl font-bold text-blue-600 mt-1">₹{(project.budget / 100000).toFixed(1)}L</p></div>
                  <div className="bg-green-50 rounded-xl p-4"><p className="text-xs text-gray-500">Spent</p><p className="text-xl font-bold text-green-600 mt-1">₹{(project.spentBudget / 100000).toFixed(1)}L</p></div>
                  <div className="bg-amber-50 rounded-xl p-4"><p className="text-xs text-gray-500">Remaining</p><p className="text-xl font-bold text-amber-600 mt-1">₹{((project.budget - project.spentBudget) / 100000).toFixed(1)}L</p></div>
                  <div className="bg-violet-50 rounded-xl p-4"><p className="text-xs text-gray-500">Burn Rate</p><p className="text-xl font-bold text-violet-600 mt-1">{Math.round((project.spentBudget / project.budget) * 100)}%</p></div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Budget Utilization</h3>
                  <div className="h-3 bg-gray-100 rounded-full">
                    <div className="h-3 rounded-full bg-blue-500" style={{ width: `${(project.spentBudget / project.budget) * 100}%` }} />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">₹{(project.spentBudget / 100000).toFixed(1)}L spent</span>
                    <span className="text-xs text-gray-500">₹{(project.budget / 100000).toFixed(1)}L total</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link href="/project-management/budget-tracking" className="btn-primary text-sm">View Full Budget</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
