'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface BoardTask {
  id: number;
  title: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  points: number;
  tags: string[];
  mine: boolean;
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: BoardTask[];
}

const burndown = [
  { day: 'D1', remaining: 32, ideal: 32 },
  { day: 'D2', remaining: 29, ideal: 28.8 },
  { day: 'D3', remaining: 26, ideal: 25.6 },
  { day: 'D4', remaining: 22, ideal: 22.4 },
  { day: 'D5', remaining: 20, ideal: 19.2 },
  { day: 'D6', remaining: 17, ideal: 16 },
  { day: 'D7', remaining: 14, ideal: 12.8 },
  { day: 'D8', remaining: 11, ideal: 9.6 },
  { day: 'D9', remaining: 8, ideal: 6.4 },
  { day: 'D10', remaining: 5, ideal: 3.2 },
];

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    color: 'border-gray-300',
    tasks: [
      { id: 1, title: 'Write unit tests for auth module', priority: 'Medium', points: 3, tags: ['testing'], mine: true },
      { id: 2, title: 'Code review: PR #142 – Dashboard', priority: 'Low', points: 2, tags: ['review'], mine: true },
      { id: 3, title: 'Update API documentation', priority: 'Low', points: 1, tags: ['docs'], mine: false },
    ],
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    color: 'border-blue-400',
    tasks: [
      { id: 4, title: 'Implement OAuth2 login flow', priority: 'High', points: 5, tags: ['auth', 'backend'], mine: true },
      { id: 5, title: 'Fix pagination bug on reports page', priority: 'Medium', points: 3, tags: ['bug', 'frontend'], mine: true },
      { id: 6, title: 'Setup CI/CD pipeline for staging', priority: 'Critical', points: 8, tags: ['devops'], mine: false },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    color: 'border-violet-400',
    tasks: [
      { id: 7, title: 'Integrate Recharts for analytics', priority: 'Medium', points: 4, tags: ['frontend'], mine: false },
      { id: 8, title: 'Employee list API optimization', priority: 'High', points: 5, tags: ['performance'], mine: true },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: 'border-green-400',
    tasks: [
      { id: 9, title: 'Design API for leave management', priority: 'Medium', points: 5, tags: ['api'], mine: true },
      { id: 10, title: 'Setup project scaffolding', priority: 'Low', points: 2, tags: ['setup'], mine: false },
      { id: 11, title: 'Configure ESLint and Prettier', priority: 'Low', points: 1, tags: ['tooling'], mine: false },
    ],
  },
];

const priorityColor: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

const priorityDot: Record<string, string> = {
  Critical: 'bg-red-500',
  High: 'bg-orange-500',
  Medium: 'bg-amber-400',
  Low: 'bg-green-500',
};

export default function TeamMemberSprintBoard() {
  const [showMineOnly, setShowMineOnly] = useState(false);
  const [columns] = useState<Column[]>(initialColumns);

  const displayColumns = columns.map(col => ({
    ...col,
    tasks: showMineOnly ? col.tasks.filter(t => t.mine) : col.tasks,
  }));

  const totalPoints = columns.flatMap(c => c.tasks).reduce((s, t) => s + t.points, 0);
  const donePoints = columns.find(c => c.id === 'done')?.tasks.reduce((s, t) => s + t.points, 0) ?? 0;
  const progress = Math.round((donePoints / totalPoints) * 100);

  return (
    <AppLayout>
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sprint Board</h1>
            <p className="text-sm text-gray-500 mt-0.5">Sprint 23 · Apr 7–18, 2025 · 10 days</p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={showMineOnly} onChange={e => setShowMineOnly(e.target.checked)} className="rounded" />
              My tasks only
            </label>
          </div>
        </div>

        {/* Sprint Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Points', value: `${totalPoints} pts`, color: 'text-gray-800', bg: 'bg-gray-50' },
            { label: 'Completed', value: `${donePoints} pts`, color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Progress', value: `${progress}%`, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'Days Left', value: '4 days', color: 'text-amber-700', bg: 'bg-amber-50' },
          ].map(s => (
            <div key={s.label} className={`rounded-xl p-4 ${s.bg}`}>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Burndown Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Sprint 23 Burndown</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={burndown}>
              <defs>
                <linearGradient id="burnGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="ideal" stroke="#d1d5db" strokeDasharray="4 4" fill="none" name="Ideal" />
              <Area type="monotone" dataKey="remaining" stroke="#3b82f6" fill="url(#burnGrad)" name="Remaining" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {displayColumns.map(col => (
            <div key={col.id} className="bg-gray-50 rounded-xl p-3">
              <div className={`flex items-center justify-between mb-3 pb-2 border-b-2 ${col.color}`}>
                <h3 className="text-sm font-semibold text-gray-700">{col.title}</h3>
                <span className="text-xs font-bold bg-white border border-gray-200 text-gray-600 rounded-full px-2 py-0.5">
                  {col.tasks.length}
                </span>
              </div>
              <div className="space-y-2">
                {col.tasks.map(task => (
                  <div key={task.id} className={`bg-white rounded-lg p-3 border shadow-sm hover:shadow-md transition-shadow cursor-pointer ${task.mine ? 'border-blue-200' : 'border-gray-100'}`}>
                    <div className="flex items-start gap-2 mb-2">
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${priorityDot[task.priority]}`} />
                      <p className="text-xs font-semibold text-gray-800 leading-snug">{task.title}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex gap-1 flex-wrap">
                        {task.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {task.mine && <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full font-medium">Mine</span>}
                        <span className="text-[10px] font-bold text-gray-500">{task.points}pt</span>
                      </div>
                    </div>
                  </div>
                ))}
                {col.tasks.length === 0 && (
                  <div className="text-center py-6 text-gray-300 text-xs">No tasks</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
