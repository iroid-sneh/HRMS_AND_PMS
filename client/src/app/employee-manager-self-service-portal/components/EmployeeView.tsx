'use client';
import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, Star, Calendar, ChevronRight, Play, Pause } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


// Backend integration point: GET /api/employee/self-service/dashboard?employeeId=emp-042
const myTasks = [
  { id: 'task-ss-001', title: 'Design Checkout Flow – StyleNest', project: 'StyleNest E-commerce', status: 'In Progress', priority: 'High', due: '14 Apr', est: '6h', spent: '3.5h', platform: 'Design' },
  { id: 'task-ss-002', title: 'Wireframes – HealthSync Onboarding', project: 'HealthSync Mobile', status: 'To Do', priority: 'Medium', due: '16 Apr', est: '4h', spent: '0h', platform: 'Design' },
  { id: 'task-ss-003', title: 'Review UI Components – TruckNow', project: 'TruckNow Flutter', status: 'Review', priority: 'High', due: '13 Apr', est: '2h', spent: '2h', platform: 'Design' },
  { id: 'task-ss-004', title: 'Update Style Guide – iRoid Internal', project: 'Internal', status: 'In Progress', priority: 'Low', due: '18 Apr', est: '3h', spent: '1h', platform: 'Design' },
  { id: 'task-ss-005', title: 'Icon Set – FinEdge Dashboard', project: 'FinEdge Analytics', status: 'To Do', priority: 'Medium', due: '20 Apr', est: '5h', spent: '0h', platform: 'Design' },
];

const leaveBalance = [
  { id: 'leave-casual', type: 'Casual Leave', allocated: 12, taken: 4, pending: 1, available: 7, color: 'bg-blue-500' },
  { id: 'leave-sick', type: 'Sick Leave', allocated: 8, taken: 2, pending: 0, available: 6, color: 'bg-red-400' },
  { id: 'leave-earned', type: 'Earned Leave', allocated: 15, taken: 6, pending: 0, available: 9, color: 'bg-green-500' },
  { id: 'leave-comp', type: 'Comp Off', allocated: 2, taken: 0, pending: 1, available: 1, color: 'bg-violet-400' },
];

const kras = [
  { id: 'kra-001', name: 'Design Quality', weight: 30, selfScore: 4.2, reviewerScore: 4.0, final: 4.1 },
  { id: 'kra-002', name: 'On-Time Delivery', weight: 25, selfScore: 3.8, reviewerScore: 3.5, final: 3.65 },
  { id: 'kra-003', name: 'Client Satisfaction', weight: 20, selfScore: 4.5, reviewerScore: 4.3, final: 4.4 },
  { id: 'kra-004', name: 'Collaboration', weight: 15, selfScore: 4.0, reviewerScore: 4.2, final: 4.1 },
  { id: 'kra-005', name: 'Learning & Growth', weight: 10, selfScore: 3.5, reviewerScore: 3.8, final: 3.65 },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'To Do':       { bg: 'bg-gray-100', text: 'text-gray-600' },
  'Review':      { bg: 'bg-violet-50', text: 'text-violet-700' },
  'Done':        { bg: 'bg-green-50', text: 'text-green-700' },
};

const priorityColors: Record<string, string> = {
  High:   'text-red-500',
  Medium: 'text-amber-500',
  Low:    'text-gray-400',
};

export default function EmployeeView() {
  const [timerRunning, setTimerRunning] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top KPI Row — 5 cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 gap-4">
        {[
          { id: 'emp-kpi-1', label: 'Today\'s Attendance', value: 'Checked In', sub: '09:14 AM · Office', color: 'green', icon: CheckCircle2 },
          { id: 'emp-kpi-2', label: 'Hours Logged Today', value: '4h 22m', sub: 'Expected: 8h', color: 'blue', icon: Clock },
          { id: 'emp-kpi-3', label: 'Pending Tasks', value: '5', sub: '2 due this week', color: 'amber', icon: AlertCircle },
          { id: 'emp-kpi-4', label: 'KRA Score (Apr)', value: '4.0 / 5', sub: 'Reviewer: 3.9', color: 'blue', icon: Star },
          { id: 'emp-kpi-5', label: 'Leave Balance', value: '23 days', sub: 'Casual: 7 · Earned: 9', color: 'green', icon: Calendar },
        ].map((kpi) => {
          const Icon = kpi.icon;
          const colorMap: Record<string, { bg: string; text: string; badge: string; icon: string }> = {
            green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600', icon: 'text-green-500' },
            blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600',  icon: 'text-blue-500' },
            amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600', icon: 'text-amber-500' },
          };
          const c = colorMap[kpi.color];
          return (
            <div key={kpi.id} className="metric-card">
              <div className="flex items-start justify-between mb-2">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-tight">{kpi.label}</p>
                <div className={`w-7 h-7 rounded-lg ${c.badge} flex items-center justify-center`}>
                  <Icon size={13} className={c.icon} />
                </div>
              </div>
              <p className={`text-xl font-bold ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
              <p className="text-[10px] text-gray-400 mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
        {/* My Tasks */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              My Active Tasks
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setTimerRunning(!timerRunning); toast.success(timerRunning ? 'Timer paused' : 'Timer started'); }}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                  timerRunning
                    ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' :'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                }`}
              >
                {timerRunning ? <><Pause size={12} /> Stop Timer</> : <><Play size={12} /> Start Timer</>}
              </button>
              <button className="btn-ghost text-xs">+ Log Time</button>
            </div>
          </div>
          <div className="divide-y divide-gray-50">
            {myTasks.map((task) => {
              const sc = statusColors[task.status] || statusColors['To Do'];
              const pc = priorityColors[task.priority] || priorityColors['Low'];
              return (
                <div key={task.id} className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50/20 transition-colors group">
                  <div className="w-1 h-8 rounded-full flex-shrink-0" style={{
                    backgroundColor: task.status === 'In Progress' ? '#3b82f6' : task.status === 'Review' ? '#8b5cf6' : '#d1d5db'
                  }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-800 truncate">{task.title}</p>
                      <span className={`text-[9px] font-bold uppercase ${pc} flex-shrink-0`}>{task.priority}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-0.5">{task.project} · {task.platform}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-medium text-gray-600 tabular-nums">{task.spent} / {task.est}</p>
                      <p className="text-[10px] text-gray-400">Due {task.due}</p>
                    </div>
                    <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{task.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-gray-50">
            <button className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-700">
              View all tasks <ChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Leave Balance */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Leave Balance</h3>
              <button
                onClick={() => toast.success('Leave application opened')}
                className="text-xs text-blue-600 font-medium hover:text-blue-700"
              >
                Apply Leave
              </button>
            </div>
            <div className="space-y-3">
              {leaveBalance.map((lb) => (
                <div key={lb.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">{lb.type}</span>
                    <span className="text-xs font-semibold tabular-nums text-gray-700">{lb.available} / {lb.allocated}</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${lb.color}`}
                      style={{ width: `${(lb.taken / lb.allocated) * 100}%` }}
                    />
                  </div>
                  {lb.pending > 0 && (
                    <p className="text-[10px] text-amber-600 mt-0.5">{lb.pending} pending approval</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* KRA Scores */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>KRA Scores — Apr</h3>
              <span className="text-lg font-bold text-blue-600 tabular-nums">4.0</span>
            </div>
            <div className="space-y-2.5">
              {kras.map((kra) => (
                <div key={kra.id}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-gray-600">{kra.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400">{kra.weight}%</span>
                      <span className="text-xs font-semibold tabular-nums text-gray-700">{kra.final}</span>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${(kra.final / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}