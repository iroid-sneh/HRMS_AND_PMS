'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Search, Filter, LayoutList, Columns, Calendar, Paperclip, MessageSquare, Clock, CheckCircle2, Circle, ArrowUpCircle, Minus, MoreHorizontal, User, Tag, X } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  type: 'Feature' | 'Bug' | 'Change' | 'Task' | 'Meeting' | 'Support';
  status: 'To Do' | 'In Progress' | 'Review' | 'QA' | 'Done' | 'On Hold';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  assignee: string;
  avatar: string;
  project: string;
  platform: string;
  dueDate: string;
  estimatedHours: number;
  spentHours: number;
  comments: number;
  attachments: number;
  subtasks: { total: number; done: number };
  tags: string[];
}

const tasks: Task[] = [
  { id: 'TSK-001', title: 'Implement checkout flow with Razorpay payment gateway', type: 'Feature', status: 'In Progress', priority: 'High', assignee: 'Amit Shah', avatar: 'AS', project: 'StyleNest', platform: 'Backend', dueDate: '18 Apr', estimatedHours: 16, spentHours: 10, comments: 5, attachments: 2, subtasks: { total: 4, done: 2 }, tags: ['payment', 'checkout'] },
  { id: 'TSK-002', title: 'Cart item quantity update not reflecting total price', type: 'Bug', status: 'In Progress', priority: 'Critical', assignee: 'Divya Singh', avatar: 'DS', project: 'StyleNest', platform: 'Frontend', dueDate: '14 Apr', estimatedHours: 4, spentHours: 2, comments: 3, attachments: 1, subtasks: { total: 1, done: 0 }, tags: ['cart', 'bug'] },
  { id: 'TSK-003', title: 'Add biometric login (Face ID & Fingerprint) for mobile app', type: 'Feature', status: 'To Do', priority: 'Medium', assignee: 'Priya Desai', avatar: 'PD', project: 'HealthSync', platform: 'iOS', dueDate: '22 Apr', estimatedHours: 12, spentHours: 0, comments: 1, attachments: 0, subtasks: { total: 3, done: 0 }, tags: ['auth', 'mobile'] },
  { id: 'TSK-004', title: 'GPS tracking real-time location updates for drivers', type: 'Feature', status: 'Review', priority: 'High', assignee: 'Priya Desai', avatar: 'PD', project: 'TruckNow', platform: 'Flutter', dueDate: '16 Apr', estimatedHours: 20, spentHours: 18, comments: 7, attachments: 3, subtasks: { total: 5, done: 4 }, tags: ['gps', 'realtime'] },
  { id: 'TSK-005', title: 'Dashboard chart performance optimization for large datasets', type: 'Task', status: 'To Do', priority: 'Medium', assignee: 'Amit Shah', avatar: 'AS', project: 'FinEdge', platform: 'Frontend', dueDate: '25 Apr', estimatedHours: 8, spentHours: 0, comments: 2, attachments: 0, subtasks: { total: 2, done: 0 }, tags: ['performance', 'charts'] },
  { id: 'TSK-006', title: 'Push notification system for order status updates', type: 'Feature', status: 'To Do', priority: 'Medium', assignee: 'Suresh Kumar', avatar: 'SK', project: 'StyleNest', platform: 'Backend', dueDate: '28 Apr', estimatedHours: 10, spentHours: 0, comments: 0, attachments: 0, subtasks: { total: 3, done: 0 }, tags: ['notifications'] },
  { id: 'TSK-007', title: 'Fix date picker timezone issue in appointment booking', type: 'Bug', status: 'QA', priority: 'Low', assignee: 'Suresh Kumar', avatar: 'SK', project: 'HealthSync', platform: 'Frontend', dueDate: '15 Apr', estimatedHours: 3, spentHours: 3, comments: 4, attachments: 2, subtasks: { total: 1, done: 1 }, tags: ['datepicker', 'timezone'] },
  { id: 'TSK-008', title: 'Admin panel user role management and permissions', type: 'Feature', status: 'In Progress', priority: 'High', assignee: 'Amit Shah', avatar: 'AS', project: 'StyleNest', platform: 'Admin Panel', dueDate: '20 Apr', estimatedHours: 14, spentHours: 6, comments: 2, attachments: 1, subtasks: { total: 4, done: 1 }, tags: ['admin', 'rbac'] },
  { id: 'TSK-009', title: 'Product image lazy loading and CDN optimization', type: 'Task', status: 'Done', priority: 'Low', assignee: 'Divya Singh', avatar: 'DS', project: 'StyleNest', platform: 'Frontend', dueDate: '10 Apr', estimatedHours: 6, spentHours: 5, comments: 1, attachments: 0, subtasks: { total: 2, done: 2 }, tags: ['performance', 'cdn'] },
  { id: 'TSK-010', title: 'Sprint planning meeting - Q2 roadmap review', type: 'Meeting', status: 'Done', priority: 'Medium', assignee: 'Rahul Kapoor', avatar: 'RK', project: 'StyleNest', platform: 'General', dueDate: '08 Apr', estimatedHours: 2, spentHours: 2, comments: 3, attachments: 1, subtasks: { total: 0, done: 0 }, tags: ['meeting', 'planning'] },
  { id: 'TSK-011', title: 'Integrate Stripe webhook for payment confirmation', type: 'Change', status: 'On Hold', priority: 'High', assignee: 'Amit Shah', avatar: 'AS', project: 'StyleNest', platform: 'Backend', dueDate: '30 Apr', estimatedHours: 8, spentHours: 2, comments: 6, attachments: 0, subtasks: { total: 2, done: 0 }, tags: ['payment', 'webhook'] },
  { id: 'TSK-012', title: 'QA regression testing for Sprint 12 release', type: 'Task', status: 'In Progress', priority: 'High', assignee: 'Suresh Kumar', avatar: 'SK', project: 'StyleNest', platform: 'QA', dueDate: '19 Apr', estimatedHours: 12, spentHours: 5, comments: 2, attachments: 4, subtasks: { total: 8, done: 3 }, tags: ['qa', 'regression'] },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'To Do':      { bg: 'bg-gray-100',   text: 'text-gray-600',   icon: Circle },
  'In Progress':{ bg: 'bg-blue-50',    text: 'text-blue-700',   icon: ArrowUpCircle },
  'Review':     { bg: 'bg-violet-50',  text: 'text-violet-700', icon: Clock },
  'QA':         { bg: 'bg-amber-50',   text: 'text-amber-700',  icon: CheckCircle2 },
  'Done':       { bg: 'bg-green-50',   text: 'text-green-700',  icon: CheckCircle2 },
  'On Hold':    { bg: 'bg-orange-50',  text: 'text-orange-700', icon: Minus },
};

const priorityConfig: Record<string, { bg: string; text: string }> = {
  Critical: { bg: 'bg-red-100',    text: 'text-red-700' },
  High:     { bg: 'bg-orange-100', text: 'text-orange-700' },
  Medium:   { bg: 'bg-amber-100',  text: 'text-amber-700' },
  Low:      { bg: 'bg-gray-100',   text: 'text-gray-500' },
};

const typeConfig: Record<string, { bg: string; text: string }> = {
  Feature:  { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Bug:      { bg: 'bg-red-50',     text: 'text-red-700' },
  Change:   { bg: 'bg-amber-50',   text: 'text-amber-700' },
  Task:     { bg: 'bg-gray-100',   text: 'text-gray-600' },
  Meeting:  { bg: 'bg-violet-50',  text: 'text-violet-700' },
  Support:  { bg: 'bg-green-50',   text: 'text-green-700' },
};

const kanbanColumns = ['To Do', 'In Progress', 'Review', 'QA', 'Done'] as const;

export default function TaskManagementPage() {
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterProject, setFilterProject] = useState<string>('All');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskStatuses, setTaskStatuses] = useState<Record<string, Task['status']>>({});

  const getStatus = (task: Task): Task['status'] => taskStatuses[task.id] || task.status;

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || getStatus(t) === filterStatus;
    const matchProject = filterProject === 'All' || t.project === filterProject;
    return matchSearch && matchStatus && matchProject;
  });

  const projects = ['All', ...Array.from(new Set(tasks.map(t => t.project)))];
  const statuses = ['All', 'To Do', 'In Progress', 'Review', 'QA', 'Done', 'On Hold'];

  const updateStatus = (taskId: string, newStatus: Task['status']) => {
    setTaskStatuses(prev => ({ ...prev, [taskId]: newStatus }));
    toast.success(`Task status updated to "${newStatus}"`);
  };

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Task Management
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Work items, bugs, features & change requests · All Projects</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Filter panel opened')}>
              <Filter size={14} /> Filters
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New task form opened')}>
              <Plus size={14} /> New Task
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Total Tasks', value: tasks.length, color: 'gray' },
            { label: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, color: 'blue' },
            { label: 'In Review / QA', value: tasks.filter(t => t.status === 'Review' || t.status === 'QA').length, color: 'violet' },
            { label: 'Completed', value: tasks.filter(t => t.status === 'Done').length, color: 'green' },
            { label: 'Critical Bugs', value: tasks.filter(t => t.type === 'Bug' && t.priority === 'Critical').length, color: 'red' },
          ].map((kpi, i) => {
            const colorMap: Record<string, string> = {
              gray: 'text-gray-700 bg-gray-50', blue: 'text-blue-700 bg-blue-50',
              violet: 'text-violet-700 bg-violet-50', green: 'text-green-700 bg-green-50', red: 'text-red-700 bg-red-50',
            };
            return (
              <div key={i} className={`rounded-xl border border-gray-100 p-4 shadow-sm ${colorMap[kpi.color].split(' ')[1]} bg-white`}>
                <p className={`text-2xl font-bold tabular-nums ${colorMap[kpi.color].split(' ')[0]}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
              </div>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks, IDs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>

          <select
            value={filterProject}
            onChange={e => setFilterProject(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white text-gray-700"
          >
            {projects.map(p => <option key={p} value={p}>{p === 'All' ? 'All Projects' : p}</option>)}
          </select>

          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white text-gray-700"
          >
            {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 ml-auto">
            <button onClick={() => setView('list')} className={`p-1.5 rounded-md transition-all ${view === 'list' ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}>
              <LayoutList size={16} />
            </button>
            <button onClick={() => setView('kanban')} className={`p-1.5 rounded-md transition-all ${view === 'kanban' ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}>
              <Columns size={16} />
            </button>
          </div>
        </div>

        {/* List View */}
        {view === 'list' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  {['Task', 'Type', 'Status', 'Priority', 'Assignee', 'Project', 'Due', 'Progress', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(task => {
                  const sc = statusConfig[getStatus(task)] || statusConfig['To Do'];
                  const pc = priorityConfig[task.priority] || priorityConfig['Medium'];
                  const tc = typeConfig[task.type] || typeConfig['Task'];
                  const pct = task.estimatedHours > 0 ? Math.round((task.spentHours / task.estimatedHours) * 100) : 0;
                  return (
                    <tr key={task.id} className="data-table-row cursor-pointer" onClick={() => setSelectedTask(task)}>
                      <td className="px-4 py-3 max-w-xs">
                        <div>
                          <p className="font-medium text-gray-800 truncate">{task.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] text-gray-400 font-mono">{task.id}</span>
                            {task.subtasks.total > 0 && (
                              <span className="text-[10px] text-gray-400">{task.subtasks.done}/{task.subtasks.total} subtasks</span>
                            )}
                            {task.comments > 0 && (
                              <span className="flex items-center gap-0.5 text-[10px] text-gray-400">
                                <MessageSquare size={9} />{task.comments}
                              </span>
                            )}
                            {task.attachments > 0 && (
                              <span className="flex items-center gap-0.5 text-[10px] text-gray-400">
                                <Paperclip size={9} />{task.attachments}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`status-badge text-[10px] ${tc.bg} ${tc.text}`}>{task.type}</span>
                      </td>
                      <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                        <select
                          value={getStatus(task)}
                          onChange={e => updateStatus(task.id, e.target.value as Task['status'])}
                          className={`text-xs font-medium rounded-full px-2.5 py-0.5 border-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-400 ${sc.bg} ${sc.text}`}
                        >
                          {Object.keys(statusConfig).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`status-badge text-[10px] ${pc.bg} ${pc.text}`}>{task.priority}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-[9px] font-semibold">{task.avatar}</span>
                          </div>
                          <span className="text-xs text-gray-600 whitespace-nowrap">{task.assignee.split(' ')[0]}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-gray-500">{task.project}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-medium ${new Date() > new Date('2026-' + task.dueDate) && getStatus(task) !== 'Done' ? 'text-red-600' : 'text-gray-600'}`}>
                          {task.dueDate}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-14 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${pct > 100 ? 'bg-red-500' : pct > 70 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-400 tabular-nums">{task.spentHours}h/{task.estimatedHours}h</span>
                        </div>
                      </td>
                      <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                        <button className="p-1 rounded hover:bg-gray-100 text-gray-400" onClick={() => toast.success('Task options opened')}>
                          <MoreHorizontal size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-gray-400 text-sm">No tasks match your filters</div>
            )}
          </div>
        )}

        {/* Kanban View */}
        {view === 'kanban' && (
          <div className="flex gap-4 overflow-x-auto pb-4">
            {kanbanColumns.map(col => {
              const colTasks = filtered.filter(t => getStatus(t) === col);
              const sc = statusConfig[col];
              return (
                <div key={col} className="flex-shrink-0 w-72">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{col}</span>
                      <span className="text-xs text-gray-400 font-medium">{colTasks.length}</span>
                    </div>
                    <button className="p-1 rounded hover:bg-gray-100 text-gray-400" onClick={() => toast.success(`New task in ${col}`)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {colTasks.map(task => {
                      const pc = priorityConfig[task.priority];
                      const tc = typeConfig[task.type];
                      return (
                        <div key={task.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedTask(task)}>
                          <div className="flex items-start justify-between mb-2">
                            <span className={`status-badge text-[10px] ${tc.bg} ${tc.text}`}>{task.type}</span>
                            <span className={`status-badge text-[10px] ${pc.bg} ${pc.text}`}>{task.priority}</span>
                          </div>
                          <p className="text-sm font-medium text-gray-800 mb-2 leading-snug">{task.title}</p>
                          <div className="flex items-center gap-1.5 flex-wrap mb-3">
                            {task.tags.slice(0, 2).map(tag => (
                              <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded-md">{tag}</span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                                <span className="text-white text-[9px] font-semibold">{task.avatar}</span>
                              </div>
                              <span className="text-[10px] text-gray-400">{task.dueDate}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                              {task.comments > 0 && <span className="flex items-center gap-0.5 text-[10px]"><MessageSquare size={9} />{task.comments}</span>}
                              {task.subtasks.total > 0 && <span className="text-[10px]">{task.subtasks.done}/{task.subtasks.total}</span>}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {colTasks.length === 0 && (
                      <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center text-xs text-gray-400">
                        No tasks
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Task Detail Drawer */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/20" onClick={() => setSelectedTask(null)} />
          <div className="w-full max-w-lg bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className={`status-badge text-[10px] ${typeConfig[selectedTask.type]?.bg} ${typeConfig[selectedTask.type]?.text}`}>{selectedTask.type}</span>
                <span className="text-xs text-gray-400 font-mono">{selectedTask.id}</span>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400" onClick={() => setSelectedTask(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 leading-snug" style={{ fontFamily: 'Plus Jakarta Sans' }}>{selectedTask.title}</h2>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className={`status-badge text-[10px] ${statusConfig[getStatus(selectedTask)]?.bg} ${statusConfig[getStatus(selectedTask)]?.text}`}>{getStatus(selectedTask)}</span>
                  <span className={`status-badge text-[10px] ${priorityConfig[selectedTask.priority]?.bg} ${priorityConfig[selectedTask.priority]?.text}`}>{selectedTask.priority}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Assignee', value: selectedTask.assignee, icon: User },
                  { label: 'Project', value: selectedTask.project, icon: Tag },
                  { label: 'Platform', value: selectedTask.platform, icon: Columns },
                  { label: 'Due Date', value: selectedTask.dueDate, icon: Calendar },
                  { label: 'Est. Hours', value: `${selectedTask.estimatedHours}h`, icon: Clock },
                  { label: 'Spent Hours', value: `${selectedTask.spentHours}h`, icon: Clock },
                ].map((field, i) => {
                  const FieldIcon = field.icon;
                  return (
                    <div key={i} className="flex items-center gap-2">
                      <FieldIcon size={13} className="text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] text-gray-400">{field.label}</p>
                        <p className="text-sm font-medium text-gray-700">{field.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedTask.subtasks.total > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Subtasks</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.round((selectedTask.subtasks.done / selectedTask.subtasks.total) * 100)}%` }} />
                    </div>
                    <span className="text-xs text-gray-500 tabular-nums">{selectedTask.subtasks.done}/{selectedTask.subtasks.total} done</span>
                  </div>
                  <button className="mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success('Subtask list expanded')}>
                    + Add Subtask
                  </button>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTask.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">{tag}</span>
                  ))}
                  <button className="px-2 py-0.5 border border-dashed border-gray-300 text-gray-400 text-xs rounded-md hover:border-blue-400 hover:text-blue-500" onClick={() => toast.success('Add tag')}>
                    + Tag
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Comments ({selectedTask.comments})</p>
                <div className="space-y-3">
                  {Array.from({ length: Math.min(selectedTask.comments, 2) }).map((_, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[9px] font-semibold">{selectedTask.avatar}</span>
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-lg p-3">
                        <p className="text-xs font-medium text-gray-700">{selectedTask.assignee}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{i === 0 ? 'Working on this. Will update by EOD.' : 'Please review the latest changes in the staging environment.'}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{i === 0 ? '2h ago' : '1d ago'}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                    onKeyDown={e => { if (e.key === 'Enter') toast.success('Comment added'); }}
                  />
                  <button className="btn-primary text-xs px-3" onClick={() => toast.success('Comment added')}>Send</button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                <button className="btn-primary text-sm flex-1" onClick={() => { toast.success('Task updated'); setSelectedTask(null); }}>
                  Save Changes
                </button>
                <button className="btn-secondary text-sm" onClick={() => toast.success('Task deleted')}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
