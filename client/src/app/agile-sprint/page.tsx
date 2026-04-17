'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Plus, Bug, CheckCircle2, Play, Pause, Package, GitBranch, Star } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const sprints = [
  { id: 'spr-001', name: 'Sprint 12', project: 'StyleNest E-commerce', status: 'Active', startDate: '07 Apr', endDate: '20 Apr', points: { total: 42, completed: 28, remaining: 14 }, velocity: 38, bugs: 3, tasks: 18 },
  { id: 'spr-002', name: 'Sprint 8', project: 'HealthSync Mobile', status: 'Active', startDate: '01 Apr', endDate: '14 Apr', points: { total: 35, completed: 30, remaining: 5 }, velocity: 32, bugs: 1, tasks: 14 },
  { id: 'spr-003', name: 'Sprint 5', project: 'TruckNow Flutter', status: 'Planning', startDate: '14 Apr', endDate: '27 Apr', points: { total: 38, completed: 0, remaining: 38 }, velocity: 0, bugs: 0, tasks: 16 },
  { id: 'spr-004', name: 'Sprint 15', project: 'FinEdge Analytics', status: 'Completed', startDate: '24 Mar', endDate: '06 Apr', points: { total: 40, completed: 40, remaining: 0 }, velocity: 40, bugs: 0, tasks: 20 },
];

const backlogItems = [
  { id: 'bl-001', title: 'Implement checkout flow with payment gateway', type: 'Feature', project: 'StyleNest', points: 8, priority: 'High', status: 'In Sprint' },
  { id: 'bl-002', title: 'Fix cart item quantity update bug', type: 'Bug', project: 'StyleNest', points: 3, priority: 'High', status: 'In Sprint' },
  { id: 'bl-003', title: 'Add biometric login for mobile app', type: 'Feature', project: 'HealthSync', points: 5, priority: 'Medium', status: 'Backlog' },
  { id: 'bl-004', title: 'GPS tracking real-time updates', type: 'Feature', project: 'TruckNow', points: 13, priority: 'High', status: 'Backlog' },
  { id: 'bl-005', title: 'Dashboard chart performance optimization', type: 'Improvement', project: 'FinEdge', points: 5, priority: 'Medium', status: 'Backlog' },
  { id: 'bl-006', title: 'Notification system for order updates', type: 'Feature', project: 'StyleNest', points: 8, priority: 'Medium', status: 'Backlog' },
  { id: 'bl-007', title: 'Fix date picker timezone issue', type: 'Bug', project: 'HealthSync', points: 2, priority: 'Low', status: 'Backlog' },
];

const builds = [
  { id: 'bld-001', version: 'v2.4.1', project: 'StyleNest E-commerce', platform: 'Android', date: '11 Apr', status: 'UAT Pending', bugs: 2, feedback: null, notes: 'Checkout flow implemented' },
  { id: 'bld-002', version: 'v1.8.0', project: 'HealthSync Mobile', platform: 'iOS + Android', date: '10 Apr', status: 'Client Approved', bugs: 0, feedback: 4.5, notes: 'Biometric login added' },
  { id: 'bld-003', version: 'v3.1.2', project: 'TruckNow Flutter', platform: 'Flutter', date: '08 Apr', status: 'QA Review', bugs: 4, feedback: null, notes: 'GPS tracking module' },
  { id: 'bld-004', version: 'v5.0.0', project: 'FinEdge Analytics', platform: 'Web', date: '06 Apr', status: 'Released', bugs: 0, feedback: 4.8, notes: 'Major dashboard redesign' },
  { id: 'bld-005', version: 'v2.3.9', project: 'StyleNest E-commerce', platform: 'iOS', date: '04 Apr', status: 'Released', bugs: 0, feedback: 4.2, notes: 'Bug fixes & performance' },
];

const bugs = [
  { id: 'bug-001', title: 'Cart total not updating on quantity change', project: 'StyleNest', severity: 'High', status: 'Open', assignee: 'Amit Shah', reported: '11 Apr', reopened: false },
  { id: 'bug-002', title: 'App crashes on iOS 17 when opening camera', project: 'HealthSync', severity: 'Critical', status: 'In Progress', assignee: 'Divya Singh', reported: '10 Apr', reopened: true },
  { id: 'bug-003', title: 'GPS location not updating in background', project: 'TruckNow', severity: 'High', status: 'Open', assignee: 'Priya Desai', reported: '09 Apr', reopened: false },
  { id: 'bug-004', title: 'Chart tooltip overlapping on mobile', project: 'FinEdge', severity: 'Low', status: 'Resolved', assignee: 'Amit Shah', reported: '07 Apr', reopened: false },
  { id: 'bug-005', title: 'Login session expiring too early', project: 'StyleNest', severity: 'Medium', status: 'In Progress', assignee: 'Suresh Kumar', reported: '08 Apr', reopened: false },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Active:           { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Planning:         { bg: 'bg-violet-50',  text: 'text-violet-700' },
  Completed:        { bg: 'bg-green-50',   text: 'text-green-700' },
  'UAT Pending':    { bg: 'bg-amber-50',   text: 'text-amber-700' },
  'Client Approved':{ bg: 'bg-green-50',   text: 'text-green-700' },
  'QA Review':      { bg: 'bg-violet-50',  text: 'text-violet-700' },
  Released:         { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  Open:             { bg: 'bg-red-50',     text: 'text-red-700' },
  'In Progress':    { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Resolved:         { bg: 'bg-green-50',   text: 'text-green-700' },
  'In Sprint':      { bg: 'bg-blue-50',    text: 'text-blue-700' },
  Backlog:          { bg: 'bg-gray-100',   text: 'text-gray-600' },
};

export default function AgileSprintPage() {
  const [activeTab, setActiveTab] = useState<'sprints' | 'backlog' | 'builds' | 'bugs'>('sprints');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Agile, Sprint & Build
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Sprint management, backlog, builds & QA · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('New sprint planning started')}>
              <Play size={14} /> Start Sprint
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New build entry form opened')}>
              <Package size={14} /> New Build
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Sprints', value: '2', sub: 'across 4 projects', color: 'blue', icon: Play },
            { label: 'Story Points Done', value: '58', sub: 'of 77 total', color: 'green', icon: CheckCircle2 },
            { label: 'Open Bugs', value: '4', sub: '1 critical', color: 'red', icon: Bug },
            { label: 'Builds This Month', value: '5', sub: '3 released', color: 'violet', icon: Package },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              red:    { bg: 'bg-red-50',    text: 'text-red-700',    badge: 'bg-red-100 text-red-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['sprints', 'backlog', 'builds', 'bugs'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'sprints' ? '🏃 Sprints' : tab === 'backlog' ? '📋 Backlog' : tab === 'builds' ? '📦 Builds' : '🐛 Bugs'}
            </button>
          ))}
        </div>

        {activeTab === 'sprints' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sprints.map(sprint => {
              const sc = statusColors[sprint.status] || statusColors['Active'];
              const pct = sprint.points.total > 0 ? Math.round((sprint.points.completed / sprint.points.total) * 100) : 0;
              return (
                <div key={sprint.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => toast.success(`Opening ${sprint.name} board`)}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{sprint.name}</h3>
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{sprint.status}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{sprint.project}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{sprint.startDate} – {sprint.endDate}</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-gray-500">Sprint Progress</span>
                      <span className="text-xs font-semibold text-gray-700 tabular-nums">{pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${pct >= 80 ? 'bg-green-500' : pct >= 50 ? 'bg-blue-500' : 'bg-amber-500'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { label: 'Total Points', value: sprint.points.total },
                      { label: 'Completed', value: sprint.points.completed },
                      { label: 'Remaining', value: sprint.points.remaining },
                      { label: 'Bugs', value: sprint.bugs },
                    ].map((stat, i) => (
                      <div key={i} className="text-center">
                        <p className="text-lg font-bold text-gray-900 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{stat.value}</p>
                        <p className="text-[9px] text-gray-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {sprint.status === 'Active' && (
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50">
                      <button className="btn-ghost text-xs" onClick={e => { e.stopPropagation(); toast.success('Opening sprint board'); }}>
                        View Board
                      </button>
                      <button className="btn-ghost text-xs" onClick={e => { e.stopPropagation(); toast.success('Closing sprint...'); }}>
                        <Pause size={12} /> Close Sprint
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'backlog' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Product Backlog</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Add backlog item form opened')}>
                <Plus size={12} /> Add Item
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Points</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {backlogItems.map(item => {
                  const sc = statusColors[item.status] || statusColors['Backlog'];
                  return (
                    <tr key={item.id} className="data-table-row">
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-800">{item.title}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${item.type === 'Bug' ? 'bg-red-50 text-red-700' : item.type === 'Feature' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700'}`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{item.project}</td>
                      <td className="px-3 py-3 text-center">
                        <span className="text-sm font-semibold text-gray-700 tabular-nums">{item.points}</span>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${item.priority === 'High' ? 'bg-red-50 text-red-700' : item.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                          {item.priority}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{item.status}</span>
                      </td>
                      <td className="px-3 py-3">
                        {item.status === 'Backlog' && (
                          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`${item.title} added to sprint`)}>
                            Add to Sprint
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'builds' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Build History</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Build</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Feedback</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {builds.map(build => {
                  const sc = statusColors[build.status] || statusColors['UAT Pending'];
                  return (
                    <tr key={build.id} className="data-table-row">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <GitBranch size={13} className="text-gray-400" />
                          <div>
                            <p className="font-semibold text-gray-800 font-mono text-sm">{build.version}</p>
                            <p className="text-[10px] text-gray-400">{build.notes}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{build.project}</td>
                      <td className="px-3 py-3">
                        <span className="status-badge bg-gray-100 text-gray-700 text-[10px]">{build.platform}</span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-500">{build.date}</td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{build.status}</span>
                      </td>
                      <td className="px-3 py-3">
                        {build.feedback ? (
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-sm font-medium text-gray-700 tabular-nums">{build.feedback}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">Awaiting</span>
                        )}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                          {build.status === 'UAT Pending' && (
                            <button className="text-xs text-green-600 hover:text-green-700 font-medium" onClick={() => toast.success(`${build.version} approved for release`)}>
                              Approve
                            </button>
                          )}
                          {build.status === 'QA Review' && (
                            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`QA sign-off for ${build.version}`)}>
                              QA Sign-off
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'bugs' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Bug Tracker</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('New bug report form opened')}>
                <Plus size={12} /> Report Bug
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bug</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Severity</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Assignee</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reported</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bugs.map(bug => {
                  const sc = statusColors[bug.status] || statusColors['Open'];
                  return (
                    <tr key={bug.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Opening bug ${bug.id}`)}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Bug size={13} className={bug.severity === 'Critical' ? 'text-red-600' : bug.severity === 'High' ? 'text-orange-500' : 'text-gray-400'} />
                          <div>
                            <p className="font-medium text-gray-800">{bug.title}</p>
                            {bug.reopened && <span className="status-badge bg-orange-50 text-orange-700 text-[9px] mt-0.5">Reopened</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{bug.project}</td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${bug.severity === 'Critical' ? 'bg-red-100 text-red-800' : bug.severity === 'High' ? 'bg-orange-50 text-orange-700' : bug.severity === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                          {bug.severity}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{bug.assignee}</td>
                      <td className="px-3 py-3 text-sm text-gray-500">{bug.reported}</td>
                      <td className="px-3 py-3">
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{bug.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
