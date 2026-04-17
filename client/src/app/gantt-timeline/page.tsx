'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface GanttTask {
  id: string;
  name: string;
  project: string;
  type: 'milestone' | 'task' | 'phase';
  assignee: string;
  avatar: string;
  startWeek: number;
  durationWeeks: number;
  progress: number;
  status: 'Completed' | 'On Track' | 'At Risk' | 'Delayed' | 'Pending';
  dependencies?: string[];
}

const ganttData: GanttTask[] = [
  { id: 'G-001', name: 'UI/UX Design & Prototype', project: 'StyleNest', type: 'phase', assignee: 'Meera Joshi', avatar: 'MJ', startWeek: 0, durationWeeks: 6, progress: 100, status: 'Completed' },
  { id: 'G-002', name: 'Backend API Development', project: 'StyleNest', type: 'phase', assignee: 'Amit Shah', avatar: 'AS', startWeek: 4, durationWeeks: 8, progress: 100, status: 'Completed', dependencies: ['G-001'] },
  { id: 'G-003', name: 'Mobile App (iOS & Android)', project: 'StyleNest', type: 'phase', assignee: 'Priya Desai', avatar: 'PD', startWeek: 8, durationWeeks: 10, progress: 72, status: 'On Track', dependencies: ['G-002'] },
  { id: 'G-004', name: 'Frontend Web Application', project: 'StyleNest', type: 'phase', assignee: 'Divya Singh', avatar: 'DS', startWeek: 10, durationWeeks: 9, progress: 58, status: 'On Track', dependencies: ['G-002'] },
  { id: 'G-005', name: 'Admin Panel & Analytics', project: 'StyleNest', type: 'phase', assignee: 'Amit Shah', avatar: 'AS', startWeek: 14, durationWeeks: 7, progress: 35, status: 'At Risk', dependencies: ['G-002'] },
  { id: 'G-006', name: 'QA, UAT & Go-Live', project: 'StyleNest', type: 'milestone', assignee: 'Suresh Kumar', avatar: 'SK', startWeek: 20, durationWeeks: 4, progress: 0, status: 'Pending', dependencies: ['G-003', 'G-004', 'G-005'] },
  { id: 'G-007', name: 'HealthSync - Backend APIs', project: 'HealthSync', type: 'phase', assignee: 'Amit Shah', avatar: 'AS', startWeek: 2, durationWeeks: 7, progress: 100, status: 'Completed' },
  { id: 'G-008', name: 'HealthSync - Mobile App', project: 'HealthSync', type: 'phase', assignee: 'Priya Desai', avatar: 'PD', startWeek: 7, durationWeeks: 9, progress: 85, status: 'On Track', dependencies: ['G-007'] },
  { id: 'G-009', name: 'TruckNow - Flutter App', project: 'TruckNow', type: 'phase', assignee: 'Priya Desai', avatar: 'PD', startWeek: 5, durationWeeks: 12, progress: 60, status: 'On Track' },
  { id: 'G-010', name: 'TruckNow - GPS Module', project: 'TruckNow', type: 'task', assignee: 'Priya Desai', avatar: 'PD', startWeek: 12, durationWeeks: 4, progress: 45, status: 'At Risk', dependencies: ['G-009'] },
  { id: 'G-011', name: 'FinEdge - Dashboard v2', project: 'FinEdge', type: 'phase', assignee: 'Divya Singh', avatar: 'DS', startWeek: 0, durationWeeks: 14, progress: 100, status: 'Completed' },
  { id: 'G-012', name: 'FinEdge - Analytics Engine', project: 'FinEdge', type: 'phase', assignee: 'Amit Shah', avatar: 'AS', startWeek: 10, durationWeeks: 8, progress: 70, status: 'On Track', dependencies: ['G-011'] },
];

const TOTAL_WEEKS = 26;
const WEEK_LABELS = Array.from({ length: TOTAL_WEEKS }, (_, i) => {
  const date = new Date('2026-01-05');
  date.setDate(date.getDate() + i * 7);
  return `W${i + 1} ${date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}`;
});

const statusColors: Record<string, { bar: string; text: string; badge: string; badgeText: string }> = {
  'Completed': { bar: 'bg-green-500',  text: 'text-green-700',  badge: 'bg-green-50',  badgeText: 'text-green-700' },
  'On Track':  { bar: 'bg-blue-500',   text: 'text-blue-700',   badge: 'bg-blue-50',   badgeText: 'text-blue-700' },
  'At Risk':   { bar: 'bg-amber-500',  text: 'text-amber-700',  badge: 'bg-amber-50',  badgeText: 'text-amber-700' },
  'Delayed':   { bar: 'bg-red-500',    text: 'text-red-700',    badge: 'bg-red-50',    badgeText: 'text-red-700' },
  'Pending':   { bar: 'bg-gray-300',   text: 'text-gray-500',   badge: 'bg-gray-100',  badgeText: 'text-gray-600' },
};

const projectColors: Record<string, string> = {
  StyleNest: 'bg-blue-600',
  HealthSync: 'bg-green-600',
  TruckNow: 'bg-amber-600',
  FinEdge: 'bg-violet-600',
};

export default function GanttTimelinePage() {
  const [zoom, setZoom] = useState(1);
  const [filterProject, setFilterProject] = useState('All');
  const [currentOffset, setCurrentOffset] = useState(0);

  const VISIBLE_WEEKS = Math.round(16 / zoom);
  const cellWidth = Math.round((zoom * 52));

  const filtered = ganttData.filter(t => filterProject === 'All' || t.project === filterProject);
  const projects = ['All', ...Array.from(new Set(ganttData.map(t => t.project)))];

  const visibleStart = currentOffset;
  const visibleEnd = Math.min(currentOffset + VISIBLE_WEEKS, TOTAL_WEEKS);
  const visibleWeeks = WEEK_LABELS.slice(visibleStart, visibleEnd);

  const today = 14; // current week index (simulated)

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Gantt & Timeline
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Project timeline, milestones & delivery schedule · Jan – Jun 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exporting Gantt chart as PDF')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New task added to timeline')}>
              <Plus size={14} /> Add Task
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Items', value: ganttData.length, sub: 'across 4 projects', color: 'bg-blue-50 text-blue-700' },
            { label: 'On Track', value: ganttData.filter(t => t.status === 'On Track').length, sub: 'progressing well', color: 'bg-green-50 text-green-700' },
            { label: 'At Risk', value: ganttData.filter(t => t.status === 'At Risk').length, sub: 'needs attention', color: 'bg-amber-50 text-amber-700' },
            { label: 'Completed', value: ganttData.filter(t => t.status === 'Completed').length, sub: 'delivered', color: 'bg-violet-50 text-violet-700' },
          ].map((kpi, i) => (
            <div key={i} className="metric-card">
              <p className={`text-2xl font-bold tabular-nums ${kpi.color.split(' ')[1]}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
              <p className="text-[10px] text-gray-400">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={filterProject}
            onChange={e => setFilterProject(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white text-gray-700"
          >
            {projects.map(p => <option key={p} value={p}>{p === 'All' ? 'All Projects' : p}</option>)}
          </select>

          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button onClick={() => setZoom(z => Math.max(0.5, z - 0.25))} className="p-1.5 rounded-md hover:bg-white hover:shadow-sm text-gray-500 transition-all">
              <ZoomOut size={14} />
            </button>
            <span className="text-xs text-gray-500 px-2 font-medium">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(2, z + 0.25))} className="p-1.5 rounded-md hover:bg-white hover:shadow-sm text-gray-500 transition-all">
              <ZoomIn size={14} />
            </button>
          </div>

          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => setCurrentOffset(o => Math.max(0, o - 4))}
              disabled={currentOffset === 0}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-gray-600"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs text-gray-500 px-2">Weeks {visibleStart + 1}–{visibleEnd}</span>
            <button
              onClick={() => setCurrentOffset(o => Math.min(TOTAL_WEEKS - VISIBLE_WEEKS, o + 4))}
              disabled={currentOffset + VISIBLE_WEEKS >= TOTAL_WEEKS}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-gray-600"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Gantt Chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex">
            {/* Left: Task Names */}
            <div className="flex-shrink-0 w-64 border-r border-gray-100">
              <div className="h-12 border-b border-gray-100 px-4 flex items-center bg-gray-50/50">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Task / Phase</span>
              </div>
              {filtered.map((task, i) => (
                <div
                  key={task.id}
                  className={`h-12 border-b border-gray-50 px-4 flex items-center gap-2 hover:bg-blue-50/30 cursor-pointer transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/20'}`}
                  onClick={() => toast.success(`Opening: ${task.name}`)}
                >
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColors[task.status]?.bar || 'bg-gray-300'}`} />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate">{task.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${projectColors[task.project] || 'bg-gray-400'}`} />
                      <span className="text-[10px] text-gray-400">{task.project}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Gantt Bars */}
            <div className="flex-1 overflow-x-auto">
              {/* Week Headers */}
              <div className="flex h-12 border-b border-gray-100 bg-gray-50/50">
                {visibleWeeks.map((week, i) => (
                  <div
                    key={i}
                    style={{ minWidth: cellWidth, width: cellWidth }}
                    className={`flex-shrink-0 border-r border-gray-100 flex items-center justify-center ${visibleStart + i === today ? 'bg-blue-50' : ''}`}
                  >
                    <span className={`text-[10px] font-medium ${visibleStart + i === today ? 'text-blue-600' : 'text-gray-400'}`}>
                      {week.split(' ').slice(0, 2).join(' ')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Rows */}
              {filtered.map((task, rowIdx) => (
                <div
                  key={task.id}
                  className={`flex h-12 border-b border-gray-50 relative ${rowIdx % 2 === 0 ? '' : 'bg-gray-50/20'}`}
                >
                  {visibleWeeks.map((_, colIdx) => {
                    const weekIdx = visibleStart + colIdx;
                    const isToday = weekIdx === today;
                    return (
                      <div
                        key={colIdx}
                        style={{ minWidth: cellWidth, width: cellWidth }}
                        className={`flex-shrink-0 border-r border-gray-50 relative ${isToday ? 'bg-blue-50/40' : ''}`}
                      />
                    );
                  })}

                  {/* Task Bar */}
                  {(() => {
                    const barStart = task.startWeek - visibleStart;
                    const barEnd = barStart + task.durationWeeks;
                    if (barEnd <= 0 || barStart >= VISIBLE_WEEKS) return null;

                    const clampedStart = Math.max(0, barStart);
                    const clampedEnd = Math.min(VISIBLE_WEEKS, barEnd);
                    const barWidth = (clampedEnd - clampedStart) * cellWidth - 4;
                    const barLeft = clampedStart * cellWidth + 2;
                    const progressWidth = Math.round((task.progress / 100) * barWidth);
                    const sc = statusColors[task.status];

                    return (
                      <div
                        className="absolute top-1/2 -translate-y-1/2 rounded-md overflow-hidden cursor-pointer group"
                        style={{ left: barLeft, width: barWidth, height: 28 }}
                        onClick={() => toast.success(`${task.name}: ${task.progress}% complete`)}
                      >
                        <div className={`w-full h-full ${sc.bar} opacity-20 rounded-md`} />
                        <div
                          className={`absolute top-0 left-0 h-full ${sc.bar} rounded-md transition-all`}
                          style={{ width: progressWidth }}
                        />
                        <div className="absolute inset-0 flex items-center px-2">
                          <span className="text-[10px] font-semibold text-white truncate drop-shadow-sm">
                            {task.progress > 0 ? `${task.progress}%` : task.name.split(' ').slice(0, 2).join(' ')}
                          </span>
                        </div>
                        {task.status === 'At Risk' && (
                          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center">
                            <AlertTriangle size={8} className="text-white" />
                          </div>
                        )}
                        {task.status === 'Completed' && (
                          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle2 size={8} className="text-white" />
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 flex-wrap">
          <p className="text-xs text-gray-400 font-medium">Legend:</p>
          {Object.entries(statusColors).map(([status, colors]) => (
            <div key={status} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-sm ${colors.bar}`} />
              <span className="text-xs text-gray-500">{status}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-blue-50 border border-blue-200" />
            <span className="text-xs text-gray-500">Current Week</span>
          </div>
        </div>

        {/* Summary Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50">
            <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Timeline Summary</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                {['Phase / Task', 'Project', 'Assignee', 'Start', 'Duration', 'Progress', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(task => {
                const sc = statusColors[task.status];
                const startDate = new Date('2026-01-05');
                startDate.setDate(startDate.getDate() + task.startWeek * 7);
                const endDate = new Date(startDate);
                endDate.setDate(endDate.getDate() + task.durationWeeks * 7);
                return (
                  <tr key={task.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Opening: ${task.name}`)}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${sc.bar}`} />
                        <span className="font-medium text-gray-800">{task.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium text-white ${projectColors[task.project] || 'bg-gray-400'}`}>{task.project}</span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                          <span className="text-white text-[9px] font-semibold">{task.avatar}</span>
                        </div>
                        <span className="text-xs text-gray-600">{task.assignee}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-xs text-gray-600">{startDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                    <td className="px-5 py-3 text-xs text-gray-600">{task.durationWeeks}w</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${sc.bar}`} style={{ width: `${task.progress}%` }} />
                        </div>
                        <span className="text-xs text-gray-500 tabular-nums">{task.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${sc.badge} ${sc.badgeText}`}>{task.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
