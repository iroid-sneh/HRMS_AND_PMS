'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Search, Plus, Clock, AlertCircle, CheckCircle2, Circle, Pause, Tag, Calendar, MessageSquare, Paperclip, X } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  project: string;
  sprint: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done' | 'Blocked';
  due: string;
  points: number;
  tags: string[];
  comments: number;
  attachments: number;
  assignedBy: string;
}

const tasks: Task[] = [
  { id: 1, title: 'Implement OAuth2 login flow', description: 'Integrate Google and GitHub OAuth2 providers using NextAuth.js. Handle callback URLs, session management, and error states.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'High', status: 'In Progress', due: 'Apr 14', points: 5, tags: ['auth', 'backend'], comments: 4, attachments: 2, assignedBy: 'Rahul Kapoor' },
  { id: 2, title: 'Fix pagination bug on reports page', description: 'Page jumps to top on every page change. Investigate scroll behavior and fix the pagination component.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'Medium', status: 'In Progress', due: 'Apr 15', points: 3, tags: ['bug', 'frontend'], comments: 2, attachments: 0, assignedBy: 'Rahul Kapoor' },
  { id: 3, title: 'Write unit tests for auth module', description: 'Achieve 80% code coverage for the authentication module. Use Jest and React Testing Library.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'Medium', status: 'To Do', due: 'Apr 16', points: 3, tags: ['testing'], comments: 1, attachments: 1, assignedBy: 'Rahul Kapoor' },
  { id: 4, title: 'Code review: PR #142 – Dashboard', description: 'Review the dashboard refactor PR. Check for performance issues, accessibility, and code quality.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'Low', status: 'To Do', due: 'Apr 16', points: 2, tags: ['review'], comments: 0, attachments: 0, assignedBy: 'Priya Sharma' },
  { id: 5, title: 'Optimize database queries for employee list', description: 'Current query takes 2.3s. Add proper indexes and optimize the JOIN operations.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'High', status: 'Blocked', due: 'Apr 17', points: 5, tags: ['performance', 'backend'], comments: 6, attachments: 1, assignedBy: 'Rahul Kapoor' },
  { id: 6, title: 'Design API for leave management', description: 'Create RESTful API endpoints for leave application, approval, and balance tracking.', project: 'iRoid HRMS', sprint: 'Sprint 22', priority: 'Medium', status: 'Done', due: 'Apr 10', points: 5, tags: ['api', 'backend'], comments: 3, attachments: 2, assignedBy: 'Rahul Kapoor' },
  { id: 7, title: 'Integrate Recharts for analytics dashboard', description: 'Replace static charts with dynamic Recharts components. Ensure responsiveness.', project: 'iRoid HRMS', sprint: 'Sprint 22', priority: 'Medium', status: 'Done', due: 'Apr 9', points: 4, tags: ['frontend', 'charts'], comments: 2, attachments: 0, assignedBy: 'Priya Sharma' },
  { id: 8, title: 'Setup CI/CD pipeline for staging', description: 'Configure GitHub Actions workflow for automated testing and deployment to staging environment.', project: 'iRoid HRMS', sprint: 'Sprint 23', priority: 'Critical', status: 'In Review', due: 'Apr 13', points: 8, tags: ['devops', 'ci-cd'], comments: 5, attachments: 3, assignedBy: 'Rahul Kapoor' },
];

const priorityColor: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  'To Do': { color: 'bg-gray-100 text-gray-600', icon: Circle },
  'In Progress': { color: 'bg-blue-100 text-blue-700', icon: Clock },
  'In Review': { color: 'bg-violet-100 text-violet-700', icon: Pause },
  Done: { color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  Blocked: { color: 'bg-red-100 text-red-700', icon: AlertCircle },
};

export default function MyTasksPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selected, setSelected] = useState<Task | null>(null);

  const statuses = ['All', 'To Do', 'In Progress', 'In Review', 'Done', 'Blocked'];
  const priorities = ['All', 'Critical', 'High', 'Medium', 'Low'];

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  const counts = {
    total: tasks.length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    done: tasks.filter(t => t.status === 'Done').length,
    blocked: tasks.filter(t => t.status === 'Blocked').length,
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-sm text-gray-500 mt-0.5">Sprint 23 · Apr 7–18, 2025</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Plus size={16} /> Log New Task
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Tasks', value: counts.total, color: 'text-gray-800', bg: 'bg-gray-50' },
            { label: 'In Progress', value: counts.inProgress, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'Completed', value: counts.done, color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Blocked', value: counts.blocked, color: 'text-red-700', bg: 'bg-red-50' },
          ].map(c => (
            <div key={c.label} className={`rounded-xl p-4 ${c.bg}`}>
              <p className="text-xs text-gray-500">{c.label}</p>
              <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${statusFilter === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <select
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {priorities.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        {/* Task List + Detail Panel */}
        <div className={`flex gap-4 ${selected ? 'items-start' : ''}`}>
          <div className={`flex-1 space-y-2 ${selected ? 'max-w-[60%]' : ''}`}>
            {filtered.map(task => {
              const StatusIcon = statusConfig[task.status].icon;
              return (
                <div
                  key={task.id}
                  onClick={() => setSelected(task)}
                  className={`bg-white border rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all ${selected?.id === task.id ? 'border-blue-400 shadow-sm' : 'border-gray-100'}`}
                >
                  <div className="flex items-start gap-3">
                    <StatusIcon size={16} className={`mt-0.5 flex-shrink-0 ${task.status === 'Done' ? 'text-green-500' : task.status === 'Blocked' ? 'text-red-500' : task.status === 'In Progress' ? 'text-blue-500' : 'text-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-800">{task.title}</p>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>{task.priority}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[task.status].color}`}>{task.status}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500 flex-wrap">
                        <span className="flex items-center gap-1"><Tag size={11} />{task.project}</span>
                        <span className="flex items-center gap-1"><Pause size={11} />{task.sprint}</span>
                        <span className="flex items-center gap-1"><Calendar size={11} />Due {task.due}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{task.points} pts</span>
                        {task.comments > 0 && <span className="flex items-center gap-1"><MessageSquare size={11} />{task.comments}</span>}
                        {task.attachments > 0 && <span className="flex items-center gap-1"><Paperclip size={11} />{task.attachments}</span>}
                      </div>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {task.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <CheckCircle2 size={40} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">No tasks match your filters</p>
              </div>
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="w-[40%] bg-white border border-gray-100 rounded-xl p-5 sticky top-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900 leading-snug pr-4">{selected.title}</h3>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3 text-sm">
                <p className="text-gray-600 text-xs leading-relaxed">{selected.description}</p>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {[
                    { label: 'Status', value: selected.status },
                    { label: 'Priority', value: selected.priority },
                    { label: 'Sprint', value: selected.sprint },
                    { label: 'Story Points', value: `${selected.points} pts` },
                    { label: 'Due Date', value: selected.due },
                    { label: 'Assigned By', value: selected.assignedBy },
                  ].map(f => (
                    <div key={f.label}>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide">{f.label}</p>
                      <p className="text-xs font-semibold text-gray-800 mt-0.5">{f.value}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1.5">Tags</p>
                  <div className="flex gap-1 flex-wrap">
                    {selected.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-3">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">Update Status</button>
                  <button className="flex-1 border border-gray-200 text-gray-700 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">Add Comment</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
