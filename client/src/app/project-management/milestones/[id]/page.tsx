'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Edit2, CheckCircle2, Clock, AlertTriangle, XCircle, Plus, Calendar, Users, DollarSign, TrendingUp, Flag, BarChart2 } from 'lucide-react';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '@/components/ui/AppIcon';


interface MilestoneTask {
  id: string; title: string; assignee: string; avatar: string;
  status: 'Todo' | 'In Progress' | 'Done' | 'Blocked';
  priority: 'High' | 'Medium' | 'Low'; estimatedHours: number; loggedHours: number; dueDate: string; type: string;
}

interface StatusHistory {
  id: string; status: string; date: string; updatedBy: string; reason: string;
}

const milestoneData: Record<string, {
  id: string; title: string; project: string; projectId: string; pm: string;
  status: string; priority: string; dueDate: string; initialDate: string; completedDate: string | null;
  value: string; platform: string; description: string; progress: number;
  totalHours: number; loggedHours: number; remainingHours: number;
  tasks: MilestoneTask[]; statusHistory: StatusHistory[];
  deliverables: string[]; notes: string;
}> = {
  'ms-004': {
    id: 'ms-004', title: 'GPS Tracking Module', project: 'TruckNow – Flutter App', projectId: 'proj-001',
    pm: 'Arjun Sharma', status: 'In Progress', priority: 'High',
    dueDate: '15 Apr 2026', initialDate: '10 Apr 2026', completedDate: null,
    value: '₹1.2L', platform: 'Flutter + Backend',
    description: 'Implement real-time GPS tracking for trucks including live location updates, route visualization on Google Maps, geofencing alerts, and driver location history. This milestone covers both the Flutter mobile app and the backend WebSocket service.',
    progress: 50, totalHours: 140, loggedHours: 72, remainingHours: 68,
    deliverables: [
      'Google Maps integration with custom truck markers',
      'Real-time WebSocket location updates',
      'Route polyline rendering and history',
      'Geofencing alert system',
      'Driver location history view',
      'iOS/Android location permission handling',
    ],
    notes: 'Due date extended by 5 days due to Razorpay API changes affecting backend timeline. Client notified on 08 Apr.',
    tasks: [
      { id: 'task-002', title: 'Implement Google Maps integration', assignee: 'Karan Joshi', avatar: 'KJ', status: 'In Progress', priority: 'High', estimatedHours: 16, loggedHours: 8, dueDate: '12 Apr 2026', type: 'Feature' },
      { id: 'task-003', title: 'Build real-time location WebSocket', assignee: 'Priya Mehta', avatar: 'PM', status: 'In Progress', priority: 'High', estimatedHours: 20, loggedHours: 10, dueDate: '14 Apr 2026', type: 'Feature' },
      { id: 'task-gps-1', title: 'Geofencing alert system', assignee: 'Karan Joshi', avatar: 'KJ', status: 'Todo', priority: 'Medium', estimatedHours: 12, loggedHours: 0, dueDate: '13 Apr 2026', type: 'Feature' },
      { id: 'task-gps-2', title: 'Driver location history API', assignee: 'Priya Mehta', avatar: 'PM', status: 'Todo', priority: 'Medium', estimatedHours: 10, loggedHours: 0, dueDate: '14 Apr 2026', type: 'Feature' },
      { id: 'task-gps-3', title: 'Route polyline rendering', assignee: 'Karan Joshi', avatar: 'KJ', status: 'In Progress', priority: 'High', estimatedHours: 8, loggedHours: 4, dueDate: '11 Apr 2026', type: 'Feature' },
      { id: 'task-gps-4', title: 'iOS/Android location permissions', assignee: 'Sneha Patil', avatar: 'SP', status: 'Done', priority: 'High', estimatedHours: 4, loggedHours: 4, dueDate: '05 Apr 2026', type: 'Feature' },
      { id: 'task-gps-5', title: 'Unit tests for GPS service', assignee: 'Divya Nair', avatar: 'DN', status: 'Todo', priority: 'Medium', estimatedHours: 8, loggedHours: 0, dueDate: '15 Apr 2026', type: 'Testing' },
    ],
    statusHistory: [
      { id: 'sh-001', status: 'Pending', date: '01 Jan 2026', updatedBy: 'Arjun Sharma', reason: 'Milestone created' },
      { id: 'sh-002', status: 'In Progress', date: '01 Apr 2026', updatedBy: 'Arjun Sharma', reason: 'Development started after backend APIs ready' },
      { id: 'sh-003', status: 'At Risk', date: '08 Apr 2026', updatedBy: 'Arjun Sharma', reason: 'Razorpay API changes causing backend delays; due date extended by 5 days' },
      { id: 'sh-004', status: 'In Progress', date: '10 Apr 2026', updatedBy: 'Arjun Sharma', reason: 'Risk mitigated; back on track with extended timeline' },
    ],
  },
  'ms-007': {
    id: 'ms-007', title: 'Checkout Flow Implementation', project: 'StyleNest E-commerce', projectId: 'proj-004',
    pm: 'Karan Joshi', status: 'Delayed', priority: 'High',
    dueDate: '01 Apr 2026', initialDate: '25 Mar 2026', completedDate: null,
    value: '₹2.5L', platform: 'iOS + Android + Backend',
    description: 'Complete checkout flow including cart management, address selection, payment gateway integration (Razorpay), order confirmation, and email/SMS notifications. This is a critical milestone tied to the first payment from the client.',
    progress: 36, totalHours: 220, loggedHours: 80, remainingHours: 140,
    deliverables: [
      'Cart management with quantity updates',
      'Address selection and management',
      'Razorpay payment gateway integration',
      'Order confirmation flow',
      'Email/SMS notification on order',
      'Admin order management panel',
    ],
    notes: 'Delayed due to Razorpay API changes. Client has been informed. New target date: 20 Apr 2026.',
    tasks: [
      { id: 'task-006', title: 'Fix cart item quantity update bug', assignee: 'Amit Shah', avatar: 'AS', status: 'In Progress', priority: 'High', estimatedHours: 3, loggedHours: 2, dueDate: '11 Apr 2026', type: 'Bug' },
      { id: 'task-007', title: 'Implement checkout payment gateway', assignee: 'Karan Joshi', avatar: 'KJ', status: 'In Progress', priority: 'High', estimatedHours: 20, loggedHours: 8, dueDate: '15 Apr 2026', type: 'Feature' },
      { id: 'task-co-1', title: 'Address selection UI', assignee: 'Priya Desai', avatar: 'PD', status: 'Done', priority: 'High', estimatedHours: 8, loggedHours: 8, dueDate: '28 Mar 2026', type: 'Feature' },
      { id: 'task-co-2', title: 'Order confirmation screen', assignee: 'Priya Desai', avatar: 'PD', status: 'Todo', priority: 'Medium', estimatedHours: 6, loggedHours: 0, dueDate: '16 Apr 2026', type: 'Feature' },
      { id: 'task-co-3', title: 'Email/SMS notification service', assignee: 'Amit Shah', avatar: 'AS', status: 'Todo', priority: 'Medium', estimatedHours: 12, loggedHours: 0, dueDate: '18 Apr 2026', type: 'Feature' },
    ],
    statusHistory: [
      { id: 'sh-005', status: 'Pending', date: '01 Mar 2026', updatedBy: 'Karan Joshi', reason: 'Milestone created' },
      { id: 'sh-006', status: 'In Progress', date: '15 Mar 2026', updatedBy: 'Karan Joshi', reason: 'Development started' },
      { id: 'sh-007', status: 'Delayed', date: '01 Apr 2026', updatedBy: 'Karan Joshi', reason: 'Razorpay API v3 breaking changes require rework of payment integration. Due date moved to 20 Apr.' },
    ],
  },
};

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'Completed':   { bg: 'bg-green-50',  text: 'text-green-700',  icon: CheckCircle2 },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: Clock },
  'Delayed':     { bg: 'bg-red-50',    text: 'text-red-700',    icon: XCircle },
  'Pending':     { bg: 'bg-gray-100',  text: 'text-gray-600',   icon: Clock },
  'At Risk':     { bg: 'bg-amber-50',  text: 'text-amber-700',  icon: AlertTriangle },
};

const taskStatusConfig: Record<string, { bg: string; text: string }> = {
  'Done':        { bg: 'bg-green-50',  text: 'text-green-700' },
  'In Progress': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Todo':        { bg: 'bg-gray-100',  text: 'text-gray-600' },
  'Blocked':     { bg: 'bg-red-50',    text: 'text-red-700' },
};

const priorityConfig: Record<string, string> = {
  'High': 'bg-red-100 text-red-700', 'Medium': 'bg-amber-100 text-amber-700', 'Low': 'bg-gray-100 text-gray-600',
};

export default function MilestoneDetailPage() {
  const params = useParams();
  const id = (params?.id as string) || 'ms-004';
  const ms = milestoneData[id] || milestoneData['ms-004'];

  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'history' | 'deliverables'>('overview');
  const [showStatusUpdate, setShowStatusUpdate] = useState(false);
  const [newStatus, setNewStatus] = useState(ms.status);
  const [statusReason, setStatusReason] = useState('');

  const statusCfg = statusConfig[ms.status] || statusConfig['In Progress'];
  const StatusIcon = statusCfg.icon;

  const doneTasks = ms.tasks.filter(t => t.status === 'Done').length;
  const inProgressTasks = ms.tasks.filter(t => t.status === 'In Progress').length;
  const blockedTasks = ms.tasks.filter(t => t.status === 'Blocked').length;

  const effortData = [
    { name: 'Estimated', hours: ms.totalHours, fill: '#e2e8f0' },
    { name: 'Logged', hours: ms.loggedHours, fill: '#3b82f6' },
    { name: 'Remaining', hours: ms.remainingHours, fill: '#10b981' },
  ];

  const handleStatusUpdate = () => {
    if (!statusReason.trim()) { toast.error('Please provide a reason for status change'); return; }
    toast.success(`Milestone status updated to "${newStatus}"`);
    setShowStatusUpdate(false);
    setStatusReason('');
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link href="/project-management/projects" className="hover:text-blue-600 transition-colors">Projects</Link>
          <span>/</span>
          <Link href={`/project-management/projects/${ms.projectId}`} className="hover:text-blue-600 transition-colors">{ms.project}</Link>
          <span>/</span>
          <Link href="/project-management/milestones" className="hover:text-blue-600 transition-colors">Milestones</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{ms.id.toUpperCase()}</span>
        </div>

        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${statusCfg.bg} ${statusCfg.text}`}>
                  <StatusIcon size={12} /> {ms.status}
                </span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityConfig[ms.priority]}`}>
                  <Flag size={10} className="inline mr-1" />{ms.priority}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-700">{ms.platform}</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{ms.title}</h1>
              <p className="text-sm text-gray-500">{ms.project} · PM: {ms.pm}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowStatusUpdate(true)} className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                <TrendingUp size={14} /> Update Status
              </button>
              <button onClick={() => toast.success('Edit mode')} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors">
                <Edit2 size={15} />
              </button>
            </div>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {[
              { label: 'Progress', value: `${ms.progress}%`, sub: 'completion', color: 'text-blue-700', bg: 'bg-blue-50' },
              { label: 'Value', value: ms.value, sub: 'milestone value', color: 'text-green-700', bg: 'bg-green-50' },
              { label: 'Due Date', value: ms.dueDate, sub: `Initial: ${ms.initialDate}`, color: 'text-amber-700', bg: 'bg-amber-50' },
              { label: 'Tasks', value: `${doneTasks}/${ms.tasks.length}`, sub: `${inProgressTasks} in progress`, color: 'text-violet-700', bg: 'bg-violet-50' },
            ].map(k => (
              <div key={k.label} className={`${k.bg} rounded-lg p-3`}>
                <p className={`text-lg font-bold ${k.color}`}>{k.value}</p>
                <p className="text-xs text-gray-500 font-medium">{k.label}</p>
                <p className="text-xs text-gray-400">{k.sub}</p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Overall Progress</span>
              <span>{ms.progress}%</span>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all ${ms.progress >= 80 ? 'bg-green-500' : ms.status === 'Delayed' ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${ms.progress}%` }} />
            </div>
          </div>
        </div>

        {/* Status Update Modal */}
        {showStatusUpdate && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
              <h3 className="text-base font-bold text-gray-900 mb-4">Update Milestone Status</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">New Status</label>
                  <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {Object.keys(statusConfig).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Updated Due Date (if changed)</label>
                  <input type="date" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Reason / Notes *</label>
                  <textarea value={statusReason} onChange={e => setStatusReason(e.target.value)} rows={3} placeholder="Explain the reason for this status change..." className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={handleStatusUpdate} className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">Update Status</button>
                <button onClick={() => setShowStatusUpdate(false)} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex border-b border-gray-100 overflow-x-auto">
                {(['overview', 'tasks', 'deliverables', 'history'] as const).map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                    {tab === 'history' ? 'Status History' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {tab === 'tasks' && <span className="ml-1.5 text-xs bg-gray-100 text-gray-600 rounded-full px-1.5 py-0.5">{ms.tasks.length}</span>}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {/* Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">Description</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{ms.description}</p>
                    </div>
                    {ms.notes && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <p className="text-xs font-semibold text-amber-700 mb-1">📌 Notes</p>
                        <p className="text-sm text-amber-800">{ms.notes}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">Effort Breakdown</p>
                      <ResponsiveContainer width="100%" height={160}>
                        <BarChart data={effortData} barSize={40}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(v: number) => [`${v}h`, 'Hours']} />
                          <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                            {effortData.map((entry, index) => (
                              <rect key={index} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Total Hours', value: `${ms.totalHours}h`, color: 'text-gray-700' },
                        { label: 'Logged', value: `${ms.loggedHours}h`, color: 'text-blue-700' },
                        { label: 'Remaining', value: `${ms.remainingHours}h`, color: 'text-green-700' },
                      ].map(s => (
                        <div key={s.label} className="bg-gray-50 rounded-lg p-3 text-center">
                          <p className={`text-base font-bold ${s.color}`}>{s.value}</p>
                          <p className="text-xs text-gray-500">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tasks */}
                {activeTab === 'tasks' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex gap-3 text-xs">
                        <span className="text-green-700 font-medium">{doneTasks} Done</span>
                        <span className="text-blue-700 font-medium">{inProgressTasks} In Progress</span>
                        {blockedTasks > 0 && <span className="text-red-700 font-medium">{blockedTasks} Blocked</span>}
                      </div>
                      <Link href="/project-management/tasks/new" className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 transition-colors">
                        <Plus size={12} /> Add Task
                      </Link>
                    </div>
                    {ms.tasks.map(t => {
                      const tCfg = taskStatusConfig[t.status] || taskStatusConfig['Todo'];
                      const pct = t.estimatedHours > 0 ? Math.round((t.loggedHours / t.estimatedHours) * 100) : 0;
                      return (
                        <Link key={t.id} href={`/project-management/tasks/${t.id}`} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 group-hover:text-blue-700 truncate">{t.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-1.5 py-0.5 rounded-full ${tCfg.bg} ${tCfg.text}`}>{t.status}</span>
                              <span className={`text-xs px-1.5 py-0.5 rounded-full ${priorityConfig[t.priority]}`}>{t.priority}</span>
                              <span className="text-xs text-gray-400">{t.dueDate}</span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{t.avatar}</div>
                            <p className="text-xs text-gray-400 mt-1">{t.loggedHours}h/{t.estimatedHours}h</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {/* Deliverables */}
                {activeTab === 'deliverables' && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 mb-3">Deliverables defined for this milestone:</p>
                    {ms.deliverables.map((d, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                        <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700 flex-shrink-0">{i + 1}</div>
                        <span className="text-sm text-gray-700">{d}</span>
                        <button onClick={() => toast.success('Marked complete')} className="ml-auto text-gray-400 hover:text-green-600 transition-colors">
                          <CheckCircle2 size={16} />
                        </button>
                      </div>
                    ))}
                    <button onClick={() => toast.success('Add deliverable')} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2 transition-colors">
                      <Plus size={14} /> Add deliverable
                    </button>
                  </div>
                )}

                {/* Status History */}
                {activeTab === 'history' && (
                  <div className="space-y-3">
                    {ms.statusHistory.map((h, i) => {
                      const hCfg = statusConfig[h.status] || statusConfig['Pending'];
                      const HIcon = hCfg.icon;
                      return (
                        <div key={h.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full ${hCfg.bg} flex items-center justify-center flex-shrink-0`}>
                              <HIcon size={14} className={hCfg.text} />
                            </div>
                            {i < ms.statusHistory.length - 1 && <div className="w-0.5 h-full bg-gray-100 mt-1" />}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${hCfg.bg} ${hCfg.text}`}>{h.status}</span>
                              <span className="text-xs text-gray-400">{h.date}</span>
                              <span className="text-xs text-gray-500">by {h.updatedBy}</span>
                            </div>
                            <p className="text-sm text-gray-600">{h.reason}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Details</p>
              {[
                { label: 'Project', value: ms.project, icon: BarChart2 },
                { label: 'Project Manager', value: ms.pm, icon: Users },
                { label: 'Platform', value: ms.platform, icon: Flag },
                { label: 'Initial Date', value: ms.initialDate, icon: Calendar },
                { label: 'Due Date', value: ms.dueDate, icon: Calendar },
                { label: 'Value', value: ms.value, icon: DollarSign },
              ].map(d => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="flex items-start gap-2">
                    <Icon size={13} className="text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">{d.label}</p>
                      <p className="text-sm font-medium text-gray-700">{d.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Task Summary</p>
              {[
                { label: 'Done', count: doneTasks, color: 'bg-green-500' },
                { label: 'In Progress', count: inProgressTasks, color: 'bg-blue-500' },
                { label: 'Todo', count: ms.tasks.filter(t => t.status === 'Todo').length, color: 'bg-gray-300' },
                { label: 'Blocked', count: blockedTasks, color: 'bg-red-500' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${s.color}`} />
                  <span className="text-sm text-gray-600 flex-1">{s.label}</span>
                  <span className="text-sm font-semibold text-gray-800">{s.count}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quick Actions</p>
              <div className="space-y-2">
                <button onClick={() => setShowStatusUpdate(true)} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-700 transition-colors flex items-center gap-2">
                  <TrendingUp size={13} className="text-gray-400" /> Update Status
                </button>
                <Link href="/project-management/tasks/new" className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors flex items-center gap-2">
                  <Plus size={13} className="text-gray-400" /> Add Task
                </Link>
                <Link href="/project-management/milestones" className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors flex items-center gap-2">
                  <ArrowLeft size={13} className="text-gray-400" /> Back to Milestones
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
