'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { toast } from 'sonner';
import { Search, AlertTriangle, CheckCircle2, XCircle, PauseCircle, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';



const projects = [
  {
    id: 'proj-001', name: 'TruckNow – Flutter App', client: 'TruckNow Logistics', pm: 'Arjun Sharma',
    health: 'At Risk', progress: 58, dueDate: '30 Apr 2026', daysLeft: 18,
    budget: { total: 840000, spent: 620000, variance: -5 },
    milestones: { total: 8, done: 4, overdue: 1 },
    tasks: { total: 42, open: 18, overdue: 3 },
    risks: 3, bugs: 5, teamSize: 5,
    healthScores: { schedule: 55, budget: 70, quality: 65, team: 80, client: 72 },
    lastUpdate: '2 days ago',
    flags: ['Milestone overdue', '3 critical bugs'],
  },
  {
    id: 'proj-002', name: 'LogiTrack Admin Panel', client: 'LogiTrack Inc.', pm: 'Priya Mehta',
    health: 'Delayed', progress: 34, dueDate: '15 Apr 2026', daysLeft: 3,
    budget: { total: 520000, spent: 180000, variance: -12 },
    milestones: { total: 6, done: 2, overdue: 2 },
    tasks: { total: 28, open: 19, overdue: 7 },
    risks: 5, bugs: 8, teamSize: 4,
    healthScores: { schedule: 30, budget: 55, quality: 45, team: 60, client: 50 },
    lastUpdate: '1 day ago',
    flags: ['2 milestones overdue', 'Client escalation pending', '8 open bugs'],
  },
  {
    id: 'proj-003', name: 'HealthSync Mobile', client: 'TechMed Inc.', pm: 'Sneha Patil',
    health: 'On Track', progress: 72, dueDate: '20 May 2026', daysLeft: 38,
    budget: { total: 1100000, spent: 780000, variance: 3 },
    milestones: { total: 10, done: 7, overdue: 0 },
    tasks: { total: 65, open: 18, overdue: 0 },
    risks: 1, bugs: 2, teamSize: 6,
    healthScores: { schedule: 85, budget: 88, quality: 90, team: 92, client: 95 },
    lastUpdate: '5 hours ago',
    flags: [],
  },
  {
    id: 'proj-004', name: 'StyleNest E-commerce', client: 'StyleNest Pvt Ltd', pm: 'Karan Joshi',
    health: 'Delayed', progress: 21, dueDate: '10 Apr 2026', daysLeft: -2,
    budget: { total: 1450000, spent: 310000, variance: -18 },
    milestones: { total: 12, done: 2, overdue: 3 },
    tasks: { total: 88, open: 69, overdue: 12 },
    risks: 7, bugs: 14, teamSize: 7,
    healthScores: { schedule: 20, budget: 40, quality: 35, team: 55, client: 30 },
    lastUpdate: '3 hours ago',
    flags: ['OVERDUE by 2 days', '3 milestones overdue', 'Client unhappy', '14 open bugs'],
  },
  {
    id: 'proj-005', name: 'FinEdge Analytics', client: 'FinEdge Capital', pm: 'Divya Nair',
    health: 'At Risk', progress: 44, dueDate: '05 May 2026', daysLeft: 23,
    budget: { total: 480000, spent: 210000, variance: -8 },
    milestones: { total: 5, done: 2, overdue: 1 },
    tasks: { total: 32, open: 18, overdue: 4 },
    risks: 4, bugs: 6, teamSize: 3,
    healthScores: { schedule: 50, budget: 60, quality: 55, team: 70, client: 65 },
    lastUpdate: '1 day ago',
    flags: ['1 milestone overdue', '4 overdue tasks'],
  },
  {
    id: 'proj-006', name: 'SalesForge CRM', client: 'SalesForge Ltd', pm: 'Rohan Verma',
    health: 'On Track', progress: 61, dueDate: '30 Jun 2026', daysLeft: 79,
    budget: { total: 360000, spent: 220000, variance: 2 },
    milestones: { total: 4, done: 2, overdue: 0 },
    tasks: { total: 24, open: 9, overdue: 0 },
    risks: 0, bugs: 1, teamSize: 3,
    healthScores: { schedule: 80, budget: 85, quality: 88, team: 90, client: 92 },
    lastUpdate: '6 hours ago',
    flags: [],
  },
];

const healthConfig: Record<string, { bg: string; text: string; icon: React.ElementType; border: string }> = {
  'On Track': { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle2, border: 'border-green-200' },
  'At Risk': { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertTriangle, border: 'border-amber-200' },
  'Delayed': { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle, border: 'border-red-200' },
  'On Hold': { bg: 'bg-gray-100', text: 'text-gray-600', icon: PauseCircle, border: 'border-gray-200' },
  'Completed': { bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle2, border: 'border-blue-200' },
};

export default function ProjectHealthPage() {
  const [search, setSearch] = useState('');
  const [filterHealth, setFilterHealth] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    const matchHealth = filterHealth === 'All' || p.health === filterHealth;
    return matchSearch && matchHealth;
  });

  const kpis = [
    { label: 'Total Projects', value: projects.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'On Track', value: projects.filter(p => p.health === 'On Track').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'At Risk', value: projects.filter(p => p.health === 'At Risk').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Delayed', value: projects.filter(p => p.health === 'Delayed').length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Total Open Risks', value: projects.reduce((s, p) => s + p.risks, 0), color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Total Open Bugs', value: projects.reduce((s, p) => s + p.bugs, 0), color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Project Health Monitor
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Real-time health status across all active projects</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Live
            </div>
            <button onClick={() => toast.success('Generating health report...')} className="btn-secondary text-sm">Export Report</button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500 font-medium">{k.label}</p>
              <p className={`text-2xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" placeholder="Search projects..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full"
            />
          </div>
          <select value={filterHealth} onChange={(e) => setFilterHealth(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
            <option value="All">All Health</option>
            <option>On Track</option>
            <option>At Risk</option>
            <option>Delayed</option>
            <option>On Hold</option>
          </select>
        </div>

        {/* Project Health Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((project) => {
            const cfg = healthConfig[project.health];
            const Icon = cfg.icon;
            const overallScore = Math.round(Object.values(project.healthScores).reduce((s, v) => s + v, 0) / 5);
            return (
              <div
                key={project.id}
                className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all cursor-pointer ${selectedProject?.id === project.id ? 'ring-2 ring-blue-500' : 'border-gray-100'}`}
                onClick={() => setSelectedProject(selectedProject?.id === project.id ? null : project)}
              >
                <div className="p-5">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Link href={`/project-management/projects/${project.id}`} onClick={(e) => e.stopPropagation()}
                          className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors truncate">
                          {project.name}
                        </Link>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${cfg.bg} ${cfg.text}`}>
                          <Icon size={10} /> {project.health}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{project.client} · PM: {project.pm}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className={`text-2xl font-bold ${overallScore >= 75 ? 'text-green-600' : overallScore >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                        {overallScore}
                      </p>
                      <p className="text-xs text-gray-400">Health Score</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-gray-500">Overall Progress</span>
                      <span className="text-xs font-semibold text-gray-700">{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${project.health === 'On Track' ? 'bg-green-500' : project.health === 'Delayed' ? 'bg-red-500' : 'bg-amber-500'}`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    <div className="text-center">
                      <p className="text-sm font-bold text-gray-800">{project.milestones.done}/{project.milestones.total}</p>
                      <p className="text-xs text-gray-400">Milestones</p>
                      {project.milestones.overdue > 0 && (
                        <p className="text-xs text-red-600 font-medium">{project.milestones.overdue} overdue</p>
                      )}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-gray-800">{project.tasks.open}/{project.tasks.total}</p>
                      <p className="text-xs text-gray-400">Open Tasks</p>
                      {project.tasks.overdue > 0 && (
                        <p className="text-xs text-red-600 font-medium">{project.tasks.overdue} overdue</p>
                      )}
                    </div>
                    <div className="text-center">
                      <p className={`text-sm font-bold ${project.risks > 3 ? 'text-red-600' : project.risks > 0 ? 'text-amber-600' : 'text-green-600'}`}>{project.risks}</p>
                      <p className="text-xs text-gray-400">Open Risks</p>
                    </div>
                    <div className="text-center">
                      <p className={`text-sm font-bold ${project.daysLeft < 0 ? 'text-red-600' : project.daysLeft <= 7 ? 'text-amber-600' : 'text-gray-800'}`}>
                        {project.daysLeft < 0 ? `${Math.abs(project.daysLeft)}d late` : `${project.daysLeft}d`}
                      </p>
                      <p className="text-xs text-gray-400">Due</p>
                    </div>
                  </div>

                  {/* Health Score Bars */}
                  <div className="space-y-1.5">
                    {Object.entries(project.healthScores).map(([key, val]) => (
                      <div key={key} className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-16 capitalize">{key}</span>
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${val >= 75 ? 'bg-green-500' : val >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${val}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-600 w-8 text-right">{val}%</span>
                      </div>
                    ))}
                  </div>

                  {/* Flags */}
                  {project.flags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.flags.map((flag) => (
                        <span key={flag} className="text-xs bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <AlertTriangle size={9} /> {flag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                    <span className="text-xs text-gray-400">Updated {project.lastUpdate}</span>
                    <Link href={`/project-management/projects/${project.id}`} onClick={(e) => e.stopPropagation()}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                      View Details <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
