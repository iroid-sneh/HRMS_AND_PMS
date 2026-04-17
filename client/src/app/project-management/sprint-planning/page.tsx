'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Edit2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, ReferenceLine } from 'recharts';

const activeSprint = {
  id: 'sprint-8',
  name: 'Sprint 8',
  project: 'TruckNow – Flutter App',
  goal: 'Complete GPS tracking module and integrate with backend APIs',
  startDate: '07 Apr 2026',
  endDate: '20 Apr 2026',
  totalDays: 14,
  daysElapsed: 5,
  daysRemaining: 9,
  totalPoints: 42,
  completedPoints: 18,
  inProgressPoints: 12,
  remainingPoints: 12,
  teamCapacity: 160,
  plannedEffort: 140,
  actualEffort: 58,
};

const burndownData = [
  { day: 'Day 1', ideal: 42, actual: 42 },
  { day: 'Day 2', ideal: 39, actual: 40 },
  { day: 'Day 3', ideal: 36, actual: 37 },
  { day: 'Day 4', ideal: 33, actual: 32 },
  { day: 'Day 5', ideal: 30, actual: 28 },
  { day: 'Day 6', ideal: 27, actual: null },
  { day: 'Day 7', ideal: 24, actual: null },
  { day: 'Day 8', ideal: 21, actual: null },
  { day: 'Day 9', ideal: 18, actual: null },
  { day: 'Day 10', ideal: 15, actual: null },
  { day: 'Day 11', ideal: 12, actual: null },
  { day: 'Day 12', ideal: 9, actual: null },
  { day: 'Day 13', ideal: 6, actual: null },
  { day: 'Day 14', ideal: 0, actual: null },
];

const velocityData = [
  { sprint: 'S1', planned: 34, completed: 32, velocity: 32 },
  { sprint: 'S2', planned: 38, completed: 35, velocity: 35 },
  { sprint: 'S3', planned: 40, completed: 42, velocity: 42 },
  { sprint: 'S4', planned: 42, completed: 38, velocity: 38 },
  { sprint: 'S5', planned: 45, completed: 44, velocity: 44 },
  { sprint: 'S6', planned: 40, completed: 41, velocity: 41 },
  { sprint: 'S7', planned: 44, completed: 40, velocity: 40 },
  { sprint: 'S8', planned: 42, completed: null, velocity: null },
];

const sprintTasks = [
  { id: 'T-101', title: 'GPS location tracking service', assignee: 'Sneha Patil', points: 8, status: 'Done', priority: 'High' },
  { id: 'T-102', title: 'Map integration with Google Maps SDK', assignee: 'Sneha Patil', points: 5, status: 'Done', priority: 'High' },
  { id: 'T-103', title: 'Real-time location update API', assignee: 'Priya Mehta', points: 5, status: 'Done', priority: 'High' },
  { id: 'T-104', title: 'Driver profile screen', assignee: 'Karan Joshi', points: 3, status: 'In Progress', priority: 'Medium' },
  { id: 'T-105', title: 'Route optimization algorithm', assignee: 'Priya Mehta', points: 8, status: 'In Progress', priority: 'High' },
  { id: 'T-106', title: 'Geofencing alerts', assignee: 'Sneha Patil', points: 5, status: 'In Progress', priority: 'Medium' },
  { id: 'T-107', title: 'Push notification service', assignee: 'Rohan Verma', points: 3, status: 'To Do', priority: 'Medium' },
  { id: 'T-108', title: 'Offline mode support', assignee: 'Sneha Patil', points: 5, status: 'To Do', priority: 'Low' },
  { id: 'T-109', title: 'Unit tests for GPS module', assignee: 'Divya Nair', points: 3, status: 'To Do', priority: 'Medium' },
  { id: 'T-110', title: 'Performance optimization', assignee: 'Priya Mehta', points: 4, status: 'To Do', priority: 'Low' },
];

const allSprints = [
  { id: 'sprint-1', name: 'Sprint 1', project: 'TruckNow', dates: '06 Jan – 19 Jan', points: 32, status: 'Completed', velocity: 32 },
  { id: 'sprint-2', name: 'Sprint 2', project: 'TruckNow', dates: '20 Jan – 02 Feb', points: 35, status: 'Completed', velocity: 35 },
  { id: 'sprint-3', name: 'Sprint 3', project: 'TruckNow', dates: '03 Feb – 16 Feb', points: 42, status: 'Completed', velocity: 42 },
  { id: 'sprint-4', name: 'Sprint 4', project: 'TruckNow', dates: '17 Feb – 02 Mar', points: 38, status: 'Completed', velocity: 38 },
  { id: 'sprint-5', name: 'Sprint 5', project: 'TruckNow', dates: '03 Mar – 16 Mar', points: 44, status: 'Completed', velocity: 44 },
  { id: 'sprint-6', name: 'Sprint 6', project: 'TruckNow', dates: '17 Mar – 30 Mar', points: 41, status: 'Completed', velocity: 41 },
  { id: 'sprint-7', name: 'Sprint 7', project: 'TruckNow', dates: '31 Mar – 06 Apr', points: 40, status: 'Completed', velocity: 40 },
  { id: 'sprint-8', name: 'Sprint 8', project: 'TruckNow', dates: '07 Apr – 20 Apr', points: 42, status: 'Active', velocity: null },
];

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Done': { bg: 'bg-green-50', text: 'text-green-700' },
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'To Do': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'Blocked': { bg: 'bg-red-50', text: 'text-red-700' },
};

const priorityConfig: Record<string, { bg: string; text: string }> = {
  'High': { bg: 'bg-red-50', text: 'text-red-700' },
  'Medium': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Low': { bg: 'bg-gray-100', text: 'text-gray-500' },
};

export default function SprintPlanningPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'velocity' | 'history'>('active');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredTasks = sprintTasks.filter(t => filterStatus === 'All' || t.status === filterStatus);
  const avgVelocity = Math.round(allSprints.filter(s => s.velocity !== null).reduce((s, sp) => s + (sp.velocity || 0), 0) / allSprints.filter(s => s.velocity !== null).length);
  const completionPct = Math.round((activeSprint.completedPoints / activeSprint.totalPoints) * 100);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Sprint Planning & Velocity
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Active sprint tracking, burndown, and velocity analytics</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.success('Opening sprint planning...')} className="btn-secondary text-sm">Plan Sprint</button>
            <button onClick={() => toast.success('Creating new sprint...')} className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={15} /> New Sprint
            </button>
          </div>
        </div>

        {/* Active Sprint Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-medium">ACTIVE SPRINT</span>
                <span className="text-xs bg-green-400/30 text-green-200 px-2 py-0.5 rounded-full">Day {activeSprint.daysElapsed} of {activeSprint.totalDays}</span>
              </div>
              <h2 className="text-xl font-bold">{activeSprint.name} · {activeSprint.project}</h2>
              <p className="text-blue-200 text-sm mt-1">{activeSprint.goal}</p>
              <p className="text-blue-300 text-xs mt-2">{activeSprint.startDate} → {activeSprint.endDate} · {activeSprint.daysRemaining} days remaining</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{completionPct}%</p>
              <p className="text-blue-200 text-xs">Sprint Complete</p>
              <p className="text-white text-sm font-semibold mt-1">{activeSprint.completedPoints} / {activeSprint.totalPoints} pts</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-4">
            {[
              { label: 'Completed', value: activeSprint.completedPoints, unit: 'pts', color: 'text-green-300' },
              { label: 'In Progress', value: activeSprint.inProgressPoints, unit: 'pts', color: 'text-amber-300' },
              { label: 'Remaining', value: activeSprint.remainingPoints, unit: 'pts', color: 'text-red-300' },
              { label: 'Avg Velocity', value: avgVelocity, unit: 'pts/sprint', color: 'text-cyan-300' },
            ].map((m) => (
              <div key={m.label} className="bg-white/10 rounded-xl p-3">
                <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
                <p className="text-blue-200 text-xs">{m.label}</p>
                <p className="text-blue-300 text-[10px]">{m.unit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {(['active', 'velocity', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'active' ? 'Sprint Board' : tab === 'velocity' ? 'Velocity & Burndown' : 'Sprint History'}
            </button>
          ))}
        </div>

        {activeTab === 'active' && (
          <div className="space-y-5">
            {/* Task Filter */}
            <div className="flex items-center gap-2">
              {['All', 'To Do', 'In Progress', 'Done', 'Blocked'].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${filterStatus === s ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  {s} {s === 'All' ? `(${sprintTasks.length})` : `(${sprintTasks.filter(t => t.status === s).length})`}
                </button>
              ))}
            </div>

            {/* Tasks Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Task</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Assignee</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Points</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Priority</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredTasks.map((task) => {
                    const sCfg = statusConfig[task.status];
                    const pCfg = priorityConfig[task.priority];
                    return (
                      <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-mono">{task.id}</span>
                            <span className="text-sm text-gray-800">{task.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-blue-700 text-[10px] font-semibold">{task.assignee.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            <span className="text-xs text-gray-600">{task.assignee}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-sm font-semibold text-gray-700">{task.points}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${pCfg.bg} ${pCfg.text}`}>{task.priority}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${sCfg.bg} ${sCfg.text}`}>{task.status}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <button onClick={() => toast.success(`Updating ${task.id}...`)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit2 size={13} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'velocity' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Burndown Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Sprint 8 Burndown Chart</h3>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={burndownData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={1} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="ideal" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={2} name="Ideal" dot={false} />
                  <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2.5} name="Actual" dot={{ r: 3 }} connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Velocity Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700">Sprint Velocity</h3>
                <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">Avg: {avgVelocity} pts</span>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={velocityData} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <ReferenceLine y={avgVelocity} stroke="#94a3b8" strokeDasharray="4 4" label={{ value: 'Avg', position: 'right', fontSize: 10 }} />
                  <Bar dataKey="planned" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Planned" />
                  <Bar dataKey="completed" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Completed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Sprint</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Project</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Dates</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Points</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Velocity</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {allSprints.map((sprint) => (
                  <tr key={sprint.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-800">{sprint.name}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{sprint.project}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-500">{sprint.dates}</td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-gray-700">{sprint.points} pts</td>
                    <td className="px-4 py-3.5">
                      {sprint.velocity !== null ? (
                        <span className="text-sm font-semibold text-blue-600">{sprint.velocity} pts</span>
                      ) : (
                        <span className="text-xs text-gray-400">In Progress</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${sprint.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                        {sprint.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
