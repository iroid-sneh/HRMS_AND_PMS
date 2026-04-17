'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Plus, Search, Clock, AlertTriangle, Circle, User, MoreHorizontal, Flag, X } from 'lucide-react';

const tasks = [
  { id: 'TK-101', title: 'Implement Auth Module - Login Screen', assignee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', priority: 'High', status: 'In Progress', sprint: 'Sprint 23', dueDate: '14 Apr', storyPoints: 5, tags: ['Flutter', 'Auth'], project: 'TruckNow App', description: 'Build login screen with email/password and Google OAuth.' },
  { id: 'TK-102', title: 'Dashboard API Integration', assignee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', priority: 'High', status: 'In Progress', sprint: 'Sprint 23', dueDate: '15 Apr', storyPoints: 8, tags: ['React', 'API'], project: 'LogiTrack Admin', description: 'Connect dashboard widgets to backend REST APIs.' },
  { id: 'TK-103', title: 'Design System Component Library', assignee: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', priority: 'Medium', status: 'Done', sprint: 'Sprint 23', dueDate: '13 Apr', storyPoints: 13, tags: ['Design', 'Figma'], project: 'HealthSync Mobile', description: 'Create reusable component library in Figma.' },
  { id: 'TK-104', title: 'Payment Gateway Integration', assignee: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', priority: 'Critical', status: 'Blocked', sprint: 'Sprint 23', dueDate: '16 Apr', storyPoints: 13, tags: ['Node.js', 'Stripe'], project: 'StyleNest Backend', description: 'Integrate Stripe payment gateway with webhook handling.' },
  { id: 'TK-105', title: 'Regression Test Suite - Module 3', assignee: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', priority: 'Medium', status: 'To Do', sprint: 'Sprint 23', dueDate: '18 Apr', storyPoints: 5, tags: ['QA', 'Testing'], project: 'TruckNow QA', description: 'Write and execute regression tests for module 3.' },
  { id: 'TK-106', title: 'Push Notification Service', assignee: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', priority: 'Medium', status: 'In Progress', sprint: 'Sprint 23', dueDate: '17 Apr', storyPoints: 8, tags: ['Flutter', 'FCM'], project: 'HealthSync Mobile', description: 'Implement Firebase Cloud Messaging for push notifications.' },
  { id: 'TK-107', title: 'User Profile Screen', assignee: 'Meera Joshi', avatar: 'MJ', avatarColor: 'bg-rose-600', priority: 'Low', status: 'To Do', sprint: 'Sprint 23', dueDate: '20 Apr', storyPoints: 3, tags: ['React Native'], project: 'StyleNest App', description: 'Build user profile screen with edit functionality.' },
  { id: 'TK-108', title: 'CI/CD Pipeline Setup', assignee: 'Vikram Singh', avatar: 'VS', avatarColor: 'bg-indigo-600', priority: 'High', status: 'Done', sprint: 'Sprint 23', dueDate: '12 Apr', storyPoints: 8, tags: ['DevOps', 'CI/CD'], project: 'Infrastructure', description: 'Set up GitHub Actions CI/CD pipeline for all projects.' },
  { id: 'TK-109', title: 'Offline Mode Support', assignee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', priority: 'Medium', status: 'To Do', sprint: 'Sprint 23', dueDate: '21 Apr', storyPoints: 8, tags: ['Flutter', 'Hive'], project: 'TruckNow App', description: 'Implement offline data caching using Hive.' },
  { id: 'TK-110', title: 'Analytics Dashboard Charts', assignee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', priority: 'Low', status: 'Done', sprint: 'Sprint 23', dueDate: '11 Apr', storyPoints: 5, tags: ['React', 'Recharts'], project: 'LogiTrack Admin', description: 'Build analytics charts using Recharts library.' },
];

const priorityConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Critical: { color: 'bg-red-100 text-red-700', icon: AlertTriangle },
  High: { color: 'bg-orange-100 text-orange-700', icon: Flag },
  Medium: { color: 'bg-amber-100 text-amber-700', icon: Clock },
  Low: { color: 'bg-gray-100 text-gray-600', icon: Circle },
};

const statusConfig: Record<string, string> = {
  'To Do': 'bg-gray-100 text-gray-600',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Done': 'bg-green-100 text-green-700',
  'Blocked': 'bg-red-100 text-red-700',
  'In Review': 'bg-violet-100 text-violet-700',
};

const members = ['All', 'Arjun Mehta', 'Sneha Patel', 'Priya Sharma', 'Karan Verma', 'Divya Rao', 'Rohit Nair', 'Meera Joshi', 'Vikram Singh'];

export default function TeamLeaderTasksPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [memberFilter, setMemberFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedTask, setSelectedTask] = useState<typeof tasks[0] | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', assignee: '', priority: 'Medium', dueDate: '' });

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchMember = memberFilter === 'All' || t.assignee === memberFilter;
    const matchPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    return matchSearch && matchStatus && matchMember && matchPriority;
  });

  const statusCounts = {
    'To Do': tasks.filter(t => t.status === 'To Do').length,
    'In Progress': tasks.filter(t => t.status === 'In Progress').length,
    'Done': tasks.filter(t => t.status === 'Done').length,
    'Blocked': tasks.filter(t => t.status === 'Blocked').length,
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Sprint 23 · {tasks.length} tasks</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button onClick={() => setShowAddForm(true)} className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Assign Task
            </button>
          </div>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? 'All' : status)}
              className={`bg-white rounded-xl border p-4 text-left hover:shadow-md transition-all ${statusFilter === status ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-100'}`}
            >
              <div className="text-2xl font-bold text-gray-900">{count}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[status]}`}>{status}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select value={memberFilter} onChange={e => setMemberFilter(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            {members.map(m => <option key={m}>{m}</option>)}
          </select>
          <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        {/* Task Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Task', 'Assignee', 'Priority', 'Status', 'Sprint', 'Due Date', 'Points', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(task => {
                const PriorityIcon = priorityConfig[task.priority].icon;
                return (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedTask(task)}>
                    <td className="px-4 py-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400 font-mono">{task.id}</span>
                          <span className="font-medium text-gray-900 text-sm">{task.title}</span>
                        </div>
                        <div className="flex gap-1 mt-1">
                          {task.tags.map(tag => (
                            <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${task.avatarColor} flex items-center justify-center text-white text-[10px] font-bold`}>{task.avatar}</div>
                        <span className="text-xs text-gray-700">{task.assignee.split(' ')[0]}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityConfig[task.priority].color}`}>
                        <PriorityIcon size={10} /> {task.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[task.status]}`}>{task.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{task.sprint}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{task.dueDate}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-gray-700">{task.storyPoints} pts</td>
                    <td className="px-4 py-3">
                      <button className="text-gray-400 hover:text-gray-600" onClick={e => { e.stopPropagation(); setSelectedTask(task); }}>
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Task Detail Panel */}
        {selectedTask && (
          <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-end" onClick={() => setSelectedTask(null)}>
            <div className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl p-6 space-y-5" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400">{selectedTask.id}</span>
                <button onClick={() => setSelectedTask(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <h2 className="text-lg font-bold text-gray-900">{selectedTask.title}</h2>
              <p className="text-sm text-gray-600">{selectedTask.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Assignee', value: selectedTask.assignee },
                  { label: 'Priority', value: selectedTask.priority },
                  { label: 'Status', value: selectedTask.status },
                  { label: 'Due Date', value: selectedTask.dueDate },
                  { label: 'Sprint', value: selectedTask.sprint },
                  { label: 'Story Points', value: `${selectedTask.storyPoints} pts` },
                  { label: 'Project', value: selectedTask.project },
                ].map(f => (
                  <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                    <div className="text-xs text-gray-400">{f.label}</div>
                    <div className="text-sm font-semibold text-gray-800 mt-0.5">{f.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button className="flex-1 bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors">Edit Task</button>
                <button className="flex-1 bg-green-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-700 transition-colors">Mark Done</button>
              </div>
            </div>
          </div>
        )}

        {/* Add Task Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center" onClick={() => setShowAddForm(false)}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md space-y-4" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Assign New Task</h3>
                <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Task title"
                  value={newTask.title}
                  onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select value={newTask.assignee} onChange={e => setNewTask({ ...newTask, assignee: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select Assignee</option>
                  {members.slice(1).map(m => <option key={m}>{m}</option>)}
                </select>
                <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {['Critical', 'High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                </select>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowAddForm(false)} className="flex-1 border border-gray-200 text-gray-700 text-sm font-semibold py-2 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
                <button onClick={() => setShowAddForm(false)} className="flex-1 bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors">Assign Task</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
