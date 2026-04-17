'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Calendar, DollarSign, Clock, CheckCircle2, AlertTriangle, Edit2, Plus, TrendingUp, Target, Layers, ChevronRight, FileText, Settings, Globe, Smartphone, Monitor, Code2, TestTube2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const project = {
  id: 'PRJ-001',
  name: 'StyleNest E-commerce Platform',
  code: 'STYLNST-001',
  client: 'StyleNest Retail Pvt Ltd',
  pm: 'Rahul Kapoor',
  type: 'Fixed Price',
  status: 'On Track',
  health: 'green',
  startDate: '01 Jan 2026',
  plannedEnd: '30 Jun 2026',
  updatedEnd: '15 Jul 2026',
  description: 'Full-stack e-commerce platform with mobile apps (iOS & Android), admin panel, and analytics dashboard for StyleNest Retail. Includes product catalog, cart, checkout, payment gateway, order management, and delivery tracking.',
  technologies: ['React', 'Node.js', 'Flutter', 'PostgreSQL', 'AWS'],
  platforms: ['iOS', 'Android', 'Frontend', 'Backend', 'Admin Panel', 'QA'],
  progress: 62,
  totalValue: 2400000,
  received: 1440000,
  pending: 960000,
  totalHours: 2800,
  spentHours: 1736,
  remainingHours: 1064,
  features: { total: 84, completed: 52, inProgress: 18, pending: 14 },
  team: [
    { name: 'Amit Shah', role: 'Tech Lead', avatar: 'AS', platform: 'Backend', tasks: 24, utilization: 85 },
    { name: 'Priya Desai', role: 'Flutter Dev', avatar: 'PD', platform: 'Mobile', tasks: 18, utilization: 90 },
    { name: 'Divya Singh', role: 'Frontend Dev', avatar: 'DS', platform: 'Frontend', tasks: 21, utilization: 78 },
    { name: 'Suresh Kumar', role: 'QA Engineer', avatar: 'SK', platform: 'QA', tasks: 15, utilization: 65 },
    { name: 'Meera Joshi', role: 'UI/UX Designer', avatar: 'MJ', platform: 'Design', tasks: 12, utilization: 70 },
  ],
  milestones: [
    { id: 'MS-001', name: 'UI/UX Design & Prototype', status: 'Completed', progress: 100, dueDate: '28 Feb 2026', platform: 'Design' },
    { id: 'MS-002', name: 'Backend API Development', status: 'Completed', progress: 100, dueDate: '31 Mar 2026', platform: 'Backend' },
    { id: 'MS-003', name: 'Mobile App (iOS & Android)', status: 'On Track', progress: 72, dueDate: '30 Apr 2026', platform: 'Mobile' },
    { id: 'MS-004', name: 'Frontend Web Application', status: 'On Track', progress: 58, dueDate: '15 May 2026', platform: 'Frontend' },
    { id: 'MS-005', name: 'Admin Panel & Analytics', status: 'At Risk', progress: 35, dueDate: '31 May 2026', platform: 'Admin' },
    { id: 'MS-006', name: 'QA, UAT & Go-Live', status: 'Pending', progress: 0, dueDate: '15 Jul 2026', platform: 'QA' },
  ],
};

const effortData = [
  { platform: 'Backend', planned: 700, spent: 480, remaining: 220 },
  { platform: 'Frontend', planned: 550, spent: 320, remaining: 230 },
  { platform: 'iOS', planned: 400, spent: 280, remaining: 120 },
  { platform: 'Android', planned: 380, spent: 260, remaining: 120 },
  { platform: 'Admin', planned: 350, spent: 180, remaining: 170 },
  { platform: 'QA', planned: 280, spent: 160, remaining: 120 },
  { platform: 'Design', planned: 140, spent: 56, remaining: 84 },
];

const recentActivity = [
  { action: 'Build v2.4.1 submitted for UAT', by: 'Amit Shah', time: '2h ago', type: 'build' },
  { action: 'Milestone "Mobile App" progress updated to 72%', by: 'Priya Desai', time: '5h ago', type: 'milestone' },
  { action: 'Change request CR-008 approved', by: 'Rahul Kapoor', time: '1d ago', type: 'change' },
  { action: '3 bugs resolved in Sprint 12', by: 'Suresh Kumar', time: '1d ago', type: 'bug' },
  { action: 'Client feedback received: 4.5/5 for Build v1.8.0', by: 'StyleNest Client', time: '2d ago', type: 'feedback' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'Completed':  { bg: 'bg-green-50',   text: 'text-green-700' },
  'On Track':   { bg: 'bg-blue-50',    text: 'text-blue-700' },
  'At Risk':    { bg: 'bg-amber-50',   text: 'text-amber-700' },
  'Delayed':    { bg: 'bg-red-50',     text: 'text-red-700' },
  'Pending':    { bg: 'bg-gray-100',   text: 'text-gray-600' },
  'On Hold':    { bg: 'bg-violet-50',  text: 'text-violet-700' },
};

const platformIcons: Record<string, React.ElementType> = {
  iOS: Smartphone, Android: Smartphone, Frontend: Monitor, Backend: Code2,
  'Admin Panel': Settings, QA: TestTube2, Design: Layers, Mobile: Smartphone,
};

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'effort' | 'team' | 'milestones' | 'activity'>('overview');

  const spentPct = Math.round((project.spentHours / project.totalHours) * 100);
  const receivedPct = Math.round((project.received / project.totalValue) * 100);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Globe size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {project.name}
                </h1>
                <span className={`status-badge ${statusColors[project.status].bg} ${statusColors[project.status].text}`}>
                  {project.status}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-sm text-gray-500">{project.code}</span>
                <span className="text-gray-300">·</span>
                <span className="text-sm text-gray-500">{project.client}</span>
                <span className="text-gray-300">·</span>
                <span className="text-sm text-gray-500">PM: {project.pm}</span>
                <span className="text-gray-300">·</span>
                <span className="text-sm text-gray-500">{project.type}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Opening project settings')}>
              <Settings size={14} /> Settings
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Edit project form opened')}>
              <Edit2 size={14} /> Edit Project
            </button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Overall Progress', value: `${project.progress}%`, sub: `${project.features.completed} of ${project.features.total} features`, icon: Target, color: 'blue' },
            { label: 'Hours Spent', value: `${project.spentHours.toLocaleString()}h`, sub: `${spentPct}% of ${project.totalHours.toLocaleString()}h planned`, icon: Clock, color: 'violet' },
            { label: 'Revenue Received', value: `₹${(project.received / 100000).toFixed(1)}L`, sub: `₹${(project.pending / 100000).toFixed(1)}L pending`, icon: DollarSign, color: 'green' },
            { label: 'Days Remaining', value: '94', sub: `Due: ${project.updatedEnd}`, icon: Calendar, color: 'amber' },
          ].map((kpi, i) => {
            const KpiIcon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:   { badge: 'bg-blue-100',   text: 'text-blue-600' },
              violet: { badge: 'bg-violet-100', text: 'text-violet-600' },
              green:  { badge: 'bg-green-100',  text: 'text-green-600' },
              amber:  { badge: 'bg-amber-100',  text: 'text-amber-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <KpiIcon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-700">Project Completion</p>
              <p className="text-xs text-gray-400 mt-0.5">{project.startDate} → {project.updatedEnd}</p>
            </div>
            <span className="text-2xl font-bold text-blue-600 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{project.progress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all" style={{ width: `${project.progress}%` }} />
          </div>
          <div className="flex items-center gap-6 mt-3">
            {[
              { label: 'Completed', value: project.features.completed, color: 'text-green-600' },
              { label: 'In Progress', value: project.features.inProgress, color: 'text-blue-600' },
              { label: 'Pending', value: project.features.pending, color: 'text-gray-400' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className={`text-sm font-semibold tabular-nums ${f.color}`}>{f.value}</span>
                <span className="text-xs text-gray-400">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['overview', 'effort', 'team', 'milestones', 'activity'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'overview' ? '📋 Overview' : tab === 'effort' ? '⏱ Effort' : tab === 'team' ? '👥 Team' : tab === 'milestones' ? '🏁 Milestones' : '📌 Activity'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Project Info */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Project Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FileText size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Description</p>
                    <p className="text-sm text-gray-700">{project.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-50">
                  {[
                    { label: 'Project Code', value: project.code },
                    { label: 'Project Type', value: project.type },
                    { label: 'Start Date', value: project.startDate },
                    { label: 'Planned End', value: project.plannedEnd },
                    { label: 'Updated End', value: project.updatedEnd },
                    { label: 'Project Manager', value: project.pm },
                  ].map((item, i) => (
                    <div key={i}>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-medium text-gray-700 mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-gray-50">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Technologies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map(tech => (
                      <span key={tech} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-md font-medium">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Financials */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Commercial Summary</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-gray-500">Payment Received</span>
                    <span className="text-xs font-semibold text-gray-700 tabular-nums">{receivedPct}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${receivedPct}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-green-600 font-medium">₹{(project.received / 100000).toFixed(1)}L received</span>
                    <span className="text-xs text-amber-600 font-medium">₹{(project.pending / 100000).toFixed(1)}L pending</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
                  {[
                    { label: 'Total Project Value', value: `₹${(project.totalValue / 100000).toFixed(1)}L`, color: 'text-gray-900' },
                    { label: 'Amount Received', value: `₹${(project.received / 100000).toFixed(1)}L`, color: 'text-green-600' },
                    { label: 'Pending Amount', value: `₹${(project.pending / 100000).toFixed(1)}L`, color: 'text-amber-600' },
                    { label: 'Total Budget Hours', value: `${project.totalHours.toLocaleString()}h`, color: 'text-gray-900' },
                    { label: 'Hours Spent', value: `${project.spentHours.toLocaleString()}h`, color: 'text-blue-600' },
                    { label: 'Hours Remaining', value: `${project.remainingHours.toLocaleString()}h`, color: 'text-violet-600' },
                  ].map((item, i) => (
                    <div key={i} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                      <p className={`text-base font-bold tabular-nums mt-0.5 ${item.color}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button className="btn-secondary text-xs flex-1" onClick={() => toast.success('Opening payment schedule')}>
                    <DollarSign size={12} /> Payment Schedule
                  </button>
                  <button className="btn-ghost text-xs" onClick={() => toast.success('Exporting financial report')}>
                    Export Report
                  </button>
                </div>
              </div>
            </div>

            {/* Platforms */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:col-span-2">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Platform Scope</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {project.platforms.map(platform => {
                  const PlatIcon = platformIcons[platform] || Layers;
                  return (
                    <div key={platform} className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-blue-50 cursor-pointer transition-colors" onClick={() => toast.success(`Viewing ${platform} details`)}>
                      <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                        <PlatIcon size={16} className="text-blue-600" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 text-center">{platform}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Effort Tab */}
        {activeTab === 'effort' && (
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Platform-wise Effort Breakdown</h3>
                <button className="btn-secondary text-xs" onClick={() => toast.success('Updating effort plan')}>
                  <Edit2 size={12} /> Update Plan
                </button>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={effortData} barSize={18} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="platform" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="spent" name="Spent" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="remaining" name="Remaining" fill="#e0e7ff" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-4 mt-2 justify-center">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-blue-500" /><span className="text-xs text-gray-500">Spent Hours</span></div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-indigo-100" /><span className="text-xs text-gray-500">Remaining Hours</span></div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Effort Detail Table</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-50">
                    {['Platform', 'Planned (h)', 'Spent (h)', 'Remaining (h)', 'Utilization', 'Status'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {effortData.map((row, i) => {
                    const pct = Math.round((row.spent / row.planned) * 100);
                    const status = pct > 90 ? 'At Risk' : pct > 70 ? 'On Track' : 'Under Budget';
                    const sc = statusColors[status] || statusColors['On Track'];
                    return (
                      <tr key={i} className="data-table-row">
                        <td className="px-5 py-3 font-medium text-gray-800">{row.platform}</td>
                        <td className="px-5 py-3 text-gray-600 tabular-nums">{row.planned}h</td>
                        <td className="px-5 py-3 text-blue-600 font-medium tabular-nums">{row.spent}h</td>
                        <td className="px-5 py-3 text-violet-600 font-medium tabular-nums">{row.remaining}h</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${pct > 90 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                            </div>
                            <span className="text-xs text-gray-500 tabular-nums">{pct}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Team Tab */}
        {activeTab === 'team' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Project Team</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Add team member form opened')}>
                <Plus size={12} /> Add Member
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-50">
                  {['Member', 'Role', 'Platform', 'Active Tasks', 'Utilization', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {project.team.map((member, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">{member.avatar}</span>
                        </div>
                        <span className="font-medium text-gray-800">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{member.role}</td>
                    <td className="px-5 py-3">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-md font-medium">{member.platform}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-700 tabular-nums font-medium">{member.tasks}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${member.utilization > 85 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${member.utilization}%` }} />
                        </div>
                        <span className="text-xs text-gray-500 tabular-nums">{member.utilization}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Viewing ${member.name}'s tasks`)}>Tasks</button>
                        <button className="text-xs text-gray-400 hover:text-gray-600" onClick={() => toast.success(`Removing ${member.name} from project`)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Milestones Tab */}
        {activeTab === 'milestones' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Milestones</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('New milestone form opened')}>
                <Plus size={12} /> Add Milestone
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {project.milestones.map((ms, i) => {
                const sc = statusColors[ms.status] || statusColors['Pending'];
                return (
                  <div key={i} className="px-5 py-4 hover:bg-blue-50/30 transition-colors cursor-pointer" onClick={() => toast.success(`Opening milestone: ${ms.name}`)}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${ms.status === 'Completed' ? 'bg-green-500' : ms.status === 'On Track' ? 'bg-blue-500' : ms.status === 'At Risk' ? 'bg-amber-500' : 'bg-gray-300'}`} />
                        <span className="text-sm font-medium text-gray-800">{ms.name}</span>
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{ms.status}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400">Due: {ms.dueDate}</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">{ms.platform}</span>
                        <ChevronRight size={14} className="text-gray-300" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ml-5">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${ms.progress === 100 ? 'bg-green-500' : ms.status === 'At Risk' ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${ms.progress}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-gray-600 tabular-nums w-8 text-right">{ms.progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    item.type === 'build' ? 'bg-violet-100' : item.type === 'milestone' ? 'bg-blue-100' : item.type === 'bug' ? 'bg-red-100' : item.type === 'feedback' ? 'bg-green-100' : 'bg-amber-100'
                  }`}>
                    {item.type === 'build' ? <TrendingUp size={14} className="text-violet-600" /> :
                     item.type === 'milestone' ? <Target size={14} className="text-blue-600" /> :
                     item.type === 'bug' ? <AlertTriangle size={14} className="text-red-600" /> :
                     item.type === 'feedback' ? <CheckCircle2 size={14} className="text-green-600" /> :
                     <Edit2 size={14} className="text-amber-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{item.action}</p>
                    <p className="text-xs text-gray-400 mt-0.5">by {item.by} · {item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
