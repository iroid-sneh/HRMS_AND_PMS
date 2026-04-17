'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Plus, Search, CheckCircle2, Flag, X, Check } from 'lucide-react';
import { toast } from 'sonner';

interface KanbanTask {
  id: string; title: string; project: string; projectId: string; milestone: string;
  assignee: string; avatar: string; priority: 'High' | 'Medium' | 'Low';
  type: string; estimatedHours: number; loggedHours: number; dueDate: string;
  tags: string[]; isOverdue: boolean;
}

type ColumnKey = 'Todo' | 'In Progress' | 'Review' | 'Done' | 'Blocked';

const initialColumns: Record<ColumnKey, KanbanTask[]> = {
  'Todo': [
    { id: 'task-005', title: 'Push notification setup (FCM)', project: 'TruckNow', projectId: 'proj-001', milestone: 'Driver Management', assignee: 'Sneha Patil', avatar: 'SP', priority: 'Medium', type: 'Feature', estimatedHours: 8, loggedHours: 0, dueDate: '18 Apr 2026', tags: ['flutter', 'notifications'], isOverdue: false },
    { id: 'task-009', title: 'Health records API integration', project: 'HealthSync', projectId: 'proj-003', milestone: 'Patient Dashboard', assignee: 'Priya Mehta', avatar: 'PM', priority: 'High', type: 'Feature', estimatedHours: 16, loggedHours: 0, dueDate: '20 Apr 2026', tags: ['api', 'backend'], isOverdue: false },
    { id: 'task-011', title: 'Write unit tests for API layer', project: 'TruckNow', projectId: 'proj-001', milestone: 'Testing & QA', assignee: 'Divya Nair', avatar: 'DN', priority: 'Medium', type: 'Testing', estimatedHours: 24, loggedHours: 0, dueDate: '22 Apr 2026', tags: ['testing'], isOverdue: false },
    { id: 'task-013', title: 'Deploy to AWS EC2 + S3', project: 'TruckNow', projectId: 'proj-001', milestone: 'Deployment', assignee: 'Rohan Verma', avatar: 'RV', priority: 'High', type: 'DevOps', estimatedHours: 8, loggedHours: 0, dueDate: '28 Apr 2026', tags: ['devops', 'aws'], isOverdue: false },
    { id: 'task-co-2', title: 'Order confirmation screen', project: 'StyleNest', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Priya Desai', avatar: 'PD', priority: 'Medium', type: 'Feature', estimatedHours: 6, loggedHours: 0, dueDate: '16 Apr 2026', tags: ['ui', 'mobile'], isOverdue: false },
  ],
  'In Progress': [
    { id: 'task-002', title: 'Implement Google Maps integration', project: 'TruckNow', projectId: 'proj-001', milestone: 'GPS Tracking', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'High', type: 'Feature', estimatedHours: 16, loggedHours: 8, dueDate: '12 Apr 2026', tags: ['maps', 'flutter'], isOverdue: true },
    { id: 'task-003', title: 'Build real-time location WebSocket', project: 'TruckNow', projectId: 'proj-001', milestone: 'GPS Tracking', assignee: 'Priya Mehta', avatar: 'PM', priority: 'High', type: 'Feature', estimatedHours: 20, loggedHours: 10, dueDate: '14 Apr 2026', tags: ['websocket', 'backend'], isOverdue: false },
    { id: 'task-004', title: 'Driver profile CRUD APIs', project: 'TruckNow', projectId: 'proj-001', milestone: 'Driver Management', assignee: 'Priya Mehta', avatar: 'PM', priority: 'Medium', type: 'Feature', estimatedHours: 12, loggedHours: 4, dueDate: '16 Apr 2026', tags: ['api', 'backend'], isOverdue: false },
    { id: 'task-007', title: 'Implement checkout payment gateway', project: 'StyleNest', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'High', type: 'Feature', estimatedHours: 20, loggedHours: 8, dueDate: '15 Apr 2026', tags: ['payment', 'razorpay'], isOverdue: false },
    { id: 'task-008', title: 'Patient appointment booking UI', project: 'HealthSync', projectId: 'proj-003', milestone: 'Patient Dashboard', assignee: 'Sneha Patil', avatar: 'SP', priority: 'High', type: 'Feature', estimatedHours: 14, loggedHours: 9, dueDate: '18 Apr 2026', tags: ['ui', 'flutter'], isOverdue: false },
    { id: 'task-010', title: 'Analytics chart components', project: 'FinEdge', projectId: 'proj-005', milestone: 'Analytics Dashboard', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'Medium', type: 'Feature', estimatedHours: 12, loggedHours: 5, dueDate: '22 Apr 2026', tags: ['charts', 'frontend'], isOverdue: false },
  ],
  'Review': [
    { id: 'task-006', title: 'Fix cart item quantity update bug', project: 'StyleNest', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Amit Shah', avatar: 'AS', priority: 'High', type: 'Bug', estimatedHours: 3, loggedHours: 3, dueDate: '11 Apr 2026', tags: ['bug', 'cart'], isOverdue: false },
    { id: 'task-gps-3', title: 'Route polyline rendering', project: 'TruckNow', projectId: 'proj-001', milestone: 'GPS Tracking', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'High', type: 'Feature', estimatedHours: 8, loggedHours: 8, dueDate: '11 Apr 2026', tags: ['maps', 'flutter'], isOverdue: false },
  ],
  'Done': [
    { id: 'task-001', title: 'Set up Flutter project structure', project: 'TruckNow', projectId: 'proj-001', milestone: 'Core Features', assignee: 'Sneha Patil', avatar: 'SP', priority: 'High', type: 'Feature', estimatedHours: 4, loggedHours: 4, dueDate: '10 Mar 2026', tags: ['setup', 'flutter'], isOverdue: false },
    { id: 'task-gps-4', title: 'iOS/Android location permissions', project: 'TruckNow', projectId: 'proj-001', milestone: 'GPS Tracking', assignee: 'Sneha Patil', avatar: 'SP', priority: 'High', type: 'Feature', estimatedHours: 4, loggedHours: 4, dueDate: '05 Apr 2026', tags: ['permissions', 'mobile'], isOverdue: false },
    { id: 'task-co-1', title: 'Address selection UI', project: 'StyleNest', projectId: 'proj-004', milestone: 'Checkout Flow', assignee: 'Priya Desai', avatar: 'PD', priority: 'High', type: 'Feature', estimatedHours: 8, loggedHours: 8, dueDate: '28 Mar 2026', tags: ['ui', 'mobile'], isOverdue: false },
  ],
  'Blocked': [
    { id: 'task-012', title: 'Admin panel user management', project: 'LogiTrack', projectId: 'proj-002', milestone: 'Admin Panel v1', assignee: 'Rohan Verma', avatar: 'RV', priority: 'High', type: 'Feature', estimatedHours: 18, loggedHours: 6, dueDate: '10 Apr 2026', tags: ['admin', 'backend'], isOverdue: true },
  ],
};

const columnConfig: Record<ColumnKey, { label: string; bg: string; headerBg: string; headerText: string; dot: string }> = {
  'Todo':        { label: 'To Do',      bg: 'bg-gray-50',    headerBg: 'bg-gray-100',   headerText: 'text-gray-700',   dot: 'bg-gray-400' },
  'In Progress': { label: 'In Progress', bg: 'bg-blue-50/40', headerBg: 'bg-blue-100',   headerText: 'text-blue-700',   dot: 'bg-blue-500' },
  'Review':      { label: 'In Review',  bg: 'bg-violet-50/40', headerBg: 'bg-violet-100', headerText: 'text-violet-700', dot: 'bg-violet-500' },
  'Done':        { label: 'Done',       bg: 'bg-green-50/40', headerBg: 'bg-green-100',  headerText: 'text-green-700',  dot: 'bg-green-500' },
  'Blocked':     { label: 'Blocked',    bg: 'bg-red-50/40',   headerBg: 'bg-red-100',    headerText: 'text-red-700',    dot: 'bg-red-500' },
};

const priorityConfig: Record<string, string> = {
  'High': 'text-red-600', 'Medium': 'text-amber-600', 'Low': 'text-gray-400',
};

const typeColors: Record<string, string> = {
  'Feature': 'bg-blue-100 text-blue-700', 'Bug': 'bg-red-100 text-red-700',
  'Testing': 'bg-violet-100 text-violet-700', 'DevOps': 'bg-cyan-100 text-cyan-700',
};

export default function KanbanBoardPage() {
  const [columns, setColumns] = useState(initialColumns);
  const [search, setSearch] = useState('');
  const [filterProject, setFilterProject] = useState('All');
  const [filterAssignee, setFilterAssignee] = useState('All');
  const [draggedTask, setDraggedTask] = useState<{ task: KanbanTask; fromCol: ColumnKey } | null>(null);
  const [dragOverCol, setDragOverCol] = useState<ColumnKey | null>(null);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [addToColumn, setAddToColumn] = useState<ColumnKey>('Todo');
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);
  const [taskForm, setTaskForm] = useState({ title: '', project: '', assignee: '', priority: 'Medium', type: 'Feature', estimatedHours: '', dueDate: '', tags: '' });

  const allTasks = Object.values(columns).flat();
  const projects = Array.from(new Set(allTasks.map(t => t.project)));
  const assignees = Array.from(new Set(allTasks.map(t => t.assignee)));

  const filterTask = (task: KanbanTask) => {
    const matchSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.assignee.toLowerCase().includes(search.toLowerCase());
    const matchProject = filterProject === 'All' || task.project === filterProject;
    const matchAssignee = filterAssignee === 'All' || task.assignee === filterAssignee;
    return matchSearch && matchProject && matchAssignee;
  };

  const handleDragStart = (task: KanbanTask, fromCol: ColumnKey) => {
    setDraggedTask({ task, fromCol });
  };

  const handleDrop = (toCol: ColumnKey) => {
    if (!draggedTask || draggedTask.fromCol === toCol) { setDraggedTask(null); setDragOverCol(null); return; }
    setColumns(prev => {
      const next = { ...prev };
      next[draggedTask.fromCol] = next[draggedTask.fromCol].filter(t => t.id !== draggedTask.task.id);
      next[toCol] = [...next[toCol], { ...draggedTask.task }];
      return next;
    });
    toast.success(`"${draggedTask.task.title}" moved to ${columnConfig[toCol].label}`);
    setDraggedTask(null);
    setDragOverCol(null);
  };

  const handleAddTask = () => {
    if (!taskForm.title || !taskForm.project || !taskForm.assignee) {
      toast.error('Please fill required fields');
      return;
    }
    const newTask: KanbanTask = {
      id: `task-new-${Date.now()}`,
      title: taskForm.title,
      project: taskForm.project,
      projectId: 'proj-001',
      milestone: 'General',
      assignee: taskForm.assignee,
      avatar: taskForm.assignee.split(' ').map(n => n[0]).join('').slice(0, 2),
      priority: taskForm.priority as 'High' | 'Medium' | 'Low',
      type: taskForm.type,
      estimatedHours: Number(taskForm.estimatedHours) || 0,
      loggedHours: 0,
      dueDate: taskForm.dueDate,
      tags: taskForm.tags ? taskForm.tags.split(',').map(t => t.trim()) : [],
      isOverdue: false,
    };
    setColumns(prev => ({ ...prev, [addToColumn]: [...prev[addToColumn], newTask] }));
    toast.success(`Task added to ${columnConfig[addToColumn].label}`);
    setShowAddTaskModal(false);
    setTaskForm({ title: '', project: '', assignee: '', priority: 'Medium', type: 'Feature', estimatedHours: '', dueDate: '', tags: '' });
  };

  const totalTasks = allTasks.length;
  const doneTasks = columns['Done'].length;
  const blockedTasks = columns['Blocked'].length;
  const overdueTasks = allTasks.filter(t => t.isOverdue).length;

  return (
    <AppLayout>
      <div className="px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Kanban Board</h1>
            <p className="text-sm text-gray-500 mt-0.5">Visual task management across all projects</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/project-management/tasks" className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">List View</Link>
            <button onClick={() => { setAddToColumn('Todo'); setShowAddTaskModal(true); }} className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Plus size={15} /> Add Task
            </button>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Total Tasks', value: totalTasks, color: 'text-gray-700', bg: 'bg-gray-50' },
            { label: 'Completed', value: doneTasks, color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Blocked', value: blockedTasks, color: 'text-red-700', bg: 'bg-red-50' },
            { label: 'Overdue', value: overdueTasks, color: 'text-amber-700', bg: 'bg-amber-50' },
          ].map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-3 text-center`}>
              <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
              <p className="text-xs text-gray-500">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="All">All Projects</option>
            {projects.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="All">All Assignees</option>
            {assignees.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>

        {/* Kanban Columns */}
        <div className="flex gap-4 overflow-x-auto pb-4" style={{ minHeight: '600px' }}>
          {(Object.keys(columnConfig) as ColumnKey[]).map(colKey => {
            const cfg = columnConfig[colKey];
            const colTasks = columns[colKey].filter(filterTask);
            const isOver = dragOverCol === colKey;
            return (
              <div
                key={colKey}
                className={`flex-shrink-0 w-72 rounded-xl border-2 transition-all ${isOver ? 'border-blue-400 bg-blue-50/50' : 'border-transparent'}`}
                onDragOver={e => { e.preventDefault(); setDragOverCol(colKey); }}
                onDragLeave={() => setDragOverCol(null)}
                onDrop={() => handleDrop(colKey)}
              >
                {/* Column Header */}
                <div className={`flex items-center justify-between px-3 py-2.5 rounded-t-xl ${cfg.headerBg}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                    <span className={`text-sm font-semibold ${cfg.headerText}`}>{cfg.label}</span>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full bg-white/70 ${cfg.headerText}`}>{colTasks.length}</span>
                  </div>
                  <button onClick={() => { setAddToColumn(colKey); setShowAddTaskModal(true); }} className={`${cfg.headerText} hover:opacity-70 transition-opacity`}>
                    <Plus size={15} />
                  </button>
                </div>

                {/* Cards */}
                <div className={`${cfg.bg} rounded-b-xl p-2 space-y-2 min-h-96`}>
                  {colTasks.map(task => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => handleDragStart(task, colKey)}
                      className="bg-white rounded-lg border border-gray-100 p-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing hover:border-blue-200 group"
                    >
                      {/* Task type + priority */}
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${typeColors[task.type] || 'bg-gray-100 text-gray-600'}`}>{task.type}</span>
                        <Flag size={12} className={priorityConfig[task.priority]} />
                      </div>

                      {/* Title */}
                      <button onClick={() => setSelectedTask(task)} className="text-sm font-medium text-gray-800 hover:text-blue-700 transition-colors line-clamp-2 block mb-2 text-left w-full">{task.title}</button>

                      {/* Project */}
                      <p className="text-xs text-gray-400 mb-2 truncate">{task.project}</p>

                      {/* Tags */}
                      {task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {task.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-xs px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500">#{tag}</span>
                          ))}
                          {task.tags.length > 2 && <span className="text-xs text-gray-400">+{task.tags.length - 2}</span>}
                        </div>
                      )}

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{task.avatar}</div>
                          <span className="text-xs text-gray-500 truncate max-w-20">{task.assignee.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {task.isOverdue && <span className="text-xs text-red-600 font-medium">Overdue</span>}
                          <span className="text-xs text-gray-400">{task.loggedHours}h/{task.estimatedHours}h</span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      {task.estimatedHours > 0 && (
                        <div className="h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-blue-400 rounded-full" style={{ width: `${Math.min((task.loggedHours / task.estimatedHours) * 100, 100)}%` }} />
                        </div>
                      )}
                    </div>
                  ))}

                  {colTasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-2">
                        <CheckCircle2 size={18} className="text-gray-300" />
                      </div>
                      <p className="text-xs">No tasks here</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-400 mt-2 text-center">💡 Drag and drop cards between columns to update task status</p>
      </div>

      {/* Add Task Modal */}
      {showAddTaskModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add Task</h2>
                <p className="text-xs text-gray-500 mt-0.5">Adding to: <span className="font-medium text-blue-600">{columnConfig[addToColumn].label}</span></p>
              </div>
              <button onClick={() => setShowAddTaskModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Task Title *</label>
                  <input type="text" placeholder="Brief description of the task"
                    value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project *</label>
                  <select value={taskForm.project} onChange={e => setTaskForm({ ...taskForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select project...</option>
                    {projects.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Assignee *</label>
                  <select value={taskForm.assignee} onChange={e => setTaskForm({ ...taskForm, assignee: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select assignee...</option>
                    {assignees.map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Type</label>
                  <select value={taskForm.type} onChange={e => setTaskForm({ ...taskForm, type: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Feature', 'Bug', 'Testing', 'DevOps', 'Task'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
                  <select value={taskForm.priority} onChange={e => setTaskForm({ ...taskForm, priority: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Estimated Hours</label>
                  <input type="number" placeholder="e.g. 8"
                    value={taskForm.estimatedHours} onChange={e => setTaskForm({ ...taskForm, estimatedHours: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Due Date</label>
                  <input type="date" value={taskForm.dueDate} onChange={e => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Tags (comma-separated)</label>
                  <input type="text" placeholder="e.g. api, backend, flutter"
                    value={taskForm.tags} onChange={e => setTaskForm({ ...taskForm, tags: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAddTask} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Add Task
              </button>
              <button onClick={() => setShowAddTaskModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Task Detail Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[selectedTask.type] || 'bg-gray-100 text-gray-600'}`}>{selectedTask.type}</span>
                <span className="text-xs text-gray-400">{selectedTask.id}</span>
              </div>
              <button onClick={() => setSelectedTask(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{selectedTask.title}</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Project', value: selectedTask.project },
                  { label: 'Assignee', value: selectedTask.assignee },
                  { label: 'Priority', value: selectedTask.priority },
                  { label: 'Due Date', value: selectedTask.dueDate },
                  { label: 'Estimated', value: `${selectedTask.estimatedHours}h` },
                  { label: 'Logged', value: `${selectedTask.loggedHours}h` },
                ].map(row => (
                  <div key={row.label} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-0.5">{row.label}</p>
                    <p className="text-sm font-medium text-gray-800">{row.value}</p>
                  </div>
                ))}
              </div>
              {selectedTask.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedTask.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">#{tag}</span>
                  ))}
                </div>
              )}
              {selectedTask.isOverdue && (
                <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                  <p className="text-xs text-red-700 font-medium">⚠️ This task is overdue</p>
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-gray-500 mb-2">Progress</p>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${selectedTask.estimatedHours > 0 ? Math.min((selectedTask.loggedHours / selectedTask.estimatedHours) * 100, 100) : 0}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-1">{selectedTask.loggedHours}h logged of {selectedTask.estimatedHours}h estimated</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <Link href={`/project-management/tasks/${selectedTask.id}`} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                View Full Details
              </Link>
              <button onClick={() => setSelectedTask(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
