'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Zap, Plus, MoreHorizontal } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const sprintInfo = {
  name: 'Sprint 23', goal: 'Complete Auth module, Payment integration, and CI/CD pipeline setup',
  startDate: '7 Apr 2026', endDate: '20 Apr 2026', totalPoints: 48, completedPoints: 28,
  daysLeft: 8, team: 'iRoid Alpha',
};

const burndown = [
  { day: 'D1', remaining: 48, ideal: 48 }, { day: 'D2', remaining: 44, ideal: 43 },
  { day: 'D3', remaining: 40, ideal: 38 }, { day: 'D4', remaining: 35, ideal: 33 },
  { day: 'D5', remaining: 30, ideal: 28 }, { day: 'D6', remaining: 28, ideal: 24 },
  { day: 'D7', remaining: 22, ideal: 19 }, { day: 'D8', remaining: 18, ideal: 14 },
];

const columns = [
  {
    id: 'todo', label: 'To Do', color: 'bg-gray-100', headerColor: 'bg-gray-200 text-gray-700',
    tasks: [
      { id: 'TK-105', title: 'Regression Test Suite - Module 3', assignee: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', priority: 'Medium', points: 5, tags: ['QA'] },
      { id: 'TK-107', title: 'User Profile Screen', assignee: 'Meera Joshi', avatar: 'MJ', avatarColor: 'bg-rose-600', priority: 'Low', points: 3, tags: ['React Native'] },
      { id: 'TK-109', title: 'Offline Mode Support', assignee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', priority: 'Medium', points: 8, tags: ['Flutter'] },
    ],
  },
  {
    id: 'inprogress', label: 'In Progress', color: 'bg-blue-50', headerColor: 'bg-blue-100 text-blue-700',
    tasks: [
      { id: 'TK-101', title: 'Implement Auth Module - Login Screen', assignee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', priority: 'High', points: 5, tags: ['Flutter', 'Auth'] },
      { id: 'TK-102', title: 'Dashboard API Integration', assignee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', priority: 'High', points: 8, tags: ['React', 'API'] },
      { id: 'TK-106', title: 'Push Notification Service', assignee: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', priority: 'Medium', points: 8, tags: ['Flutter', 'FCM'] },
    ],
  },
  {
    id: 'review', label: 'In Review', color: 'bg-violet-50', headerColor: 'bg-violet-100 text-violet-700',
    tasks: [
      { id: 'TK-111', title: 'Map Integration - Driver Tracking', assignee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', priority: 'High', points: 8, tags: ['Flutter', 'Maps'] },
      { id: 'TK-112', title: 'Notification Center UI', assignee: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', priority: 'Medium', points: 5, tags: ['Design'] },
    ],
  },
  {
    id: 'blocked', label: 'Blocked', color: 'bg-red-50', headerColor: 'bg-red-100 text-red-700',
    tasks: [
      { id: 'TK-104', title: 'Payment Gateway Integration', assignee: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', priority: 'Critical', points: 13, tags: ['Node.js', 'Stripe'] },
    ],
  },
  {
    id: 'done', label: 'Done', color: 'bg-green-50', headerColor: 'bg-green-100 text-green-700',
    tasks: [
      { id: 'TK-103', title: 'Design System Component Library', assignee: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', priority: 'Medium', points: 13, tags: ['Design'] },
      { id: 'TK-108', title: 'CI/CD Pipeline Setup', assignee: 'Vikram Singh', avatar: 'VS', avatarColor: 'bg-indigo-600', priority: 'High', points: 8, tags: ['DevOps'] },
      { id: 'TK-110', title: 'Analytics Dashboard Charts', assignee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', priority: 'Low', points: 5, tags: ['React'] },
    ],
  },
];

const priorityConfig: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-gray-100 text-gray-600',
};

export default function SprintBoardPage() {
  const [activeTab, setActiveTab] = useState<'board' | 'burndown'>('board');
  const progress = Math.round((sprintInfo.completedPoints / sprintInfo.totalPoints) * 100);

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sprint Board</h1>
            <p className="text-sm text-gray-500 mt-0.5">{sprintInfo.name} · {sprintInfo.team} · {sprintInfo.daysLeft} days left</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Add Task
            </button>
          </div>
        </div>

        {/* Sprint Info Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl p-5 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={18} className="text-blue-200" />
                <span className="font-bold text-lg">{sprintInfo.name}</span>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{sprintInfo.daysLeft} days left</span>
              </div>
              <p className="text-sm text-blue-100 max-w-xl">🎯 {sprintInfo.goal}</p>
              <p className="text-xs text-blue-200 mt-1">{sprintInfo.startDate} → {sprintInfo.endDate}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold">{progress}%</div>
                <div className="text-xs text-blue-200">Complete</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{sprintInfo.completedPoints}</div>
                <div className="text-xs text-blue-200">pts done</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{sprintInfo.totalPoints - sprintInfo.completedPoints}</div>
                <div className="text-xs text-blue-200">pts left</div>
              </div>
            </div>
          </div>
          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['board', 'burndown'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors capitalize ${activeTab === tab ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'board' ? 'Sprint Board' : 'Burndown Chart'}
            </button>
          ))}
        </div>

        {/* Kanban Board */}
        {activeTab === 'board' && (
          <div className="flex gap-4 overflow-x-auto pb-4">
            {columns.map(col => (
              <div key={col.id} className="flex-shrink-0 w-72">
                <div className={`flex items-center justify-between px-3 py-2 rounded-xl mb-3 ${col.headerColor}`}>
                  <span className="text-sm font-semibold">{col.label}</span>
                  <span className="text-xs font-bold bg-white/60 px-2 py-0.5 rounded-full">{col.tasks.length}</span>
                </div>
                <div className="space-y-3">
                  {col.tasks.map(task => (
                    <div key={task.id} className={`${col.color} rounded-xl p-4 border border-white shadow-sm hover:shadow-md transition-shadow cursor-pointer`}>
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] font-mono text-gray-400">{task.id}</span>
                        <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={14} /></button>
                      </div>
                      <p className="text-sm font-medium text-gray-900 mb-2 leading-snug">{task.title}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {task.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-white text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full ${task.avatarColor} flex items-center justify-center text-white text-[10px] font-bold`}>{task.avatar}</div>
                          <span className="text-xs text-gray-600">{task.assignee.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${priorityConfig[task.priority]}`}>{task.priority}</span>
                          <span className="text-xs font-bold text-gray-500">{task.points}p</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full flex items-center justify-center gap-1 py-2 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors border-2 border-dashed border-gray-200">
                    <Plus size={14} /> Add task
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Burndown Chart */}
        {activeTab === 'burndown' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-1">Sprint 23 Burndown</h3>
            <p className="text-xs text-gray-500 mb-6">Remaining story points vs ideal burndown</p>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={burndown}>
                <defs>
                  <linearGradient id="remainGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="ideal" stroke="#94a3b8" strokeDasharray="6 3" fill="none" name="Ideal" strokeWidth={2} />
                <Area type="monotone" dataKey="remaining" stroke="#3b82f6" fill="url(#remainGrad2)" name="Remaining" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {[
                { label: 'Total Points', value: `${sprintInfo.totalPoints}`, color: 'text-gray-700' },
                { label: 'Completed', value: `${sprintInfo.completedPoints}`, color: 'text-green-600' },
                { label: 'Remaining', value: `${sprintInfo.totalPoints - sprintInfo.completedPoints}`, color: 'text-blue-600' },
              ].map(s => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
