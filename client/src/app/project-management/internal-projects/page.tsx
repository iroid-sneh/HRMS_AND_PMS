'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Plus, Search, Users, Calendar, X, MoreVertical, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface InternalProject {
  id: string;
  name: string;
  department: 'HR' | 'BDE' | 'SEO' | 'Marketing' | 'Operations' | 'Admin' | 'Finance';
  owner: string;
  team: string[];
  status: 'Active' | 'On Hold' | 'Completed' | 'Planning';
  priority: 'Low' | 'Medium' | 'High';
  startDate: string;
  endDate: string;
  progress: number;
  tasks: { total: number; done: number };
  description: string;
}

const internalProjects: InternalProject[] = [
  { id: '1', name: 'Q2 Hiring Drive', department: 'HR', owner: 'Kavita Nair', team: ['Sneha Patel', 'Rohit Kumar'], status: 'Active', priority: 'High', startDate: '01 Apr 2025', endDate: '30 Jun 2025', progress: 35, tasks: { total: 24, done: 8 }, description: 'Recruit 12 engineers and 3 designers for Q2 expansion' },
  { id: '2', name: 'Website SEO Optimization', department: 'SEO', owner: 'Suresh Iyer', team: ['Pooja Mishra', 'Amit Shah'], status: 'Active', priority: 'Medium', startDate: '15 Mar 2025', endDate: '15 May 2025', progress: 60, tasks: { total: 18, done: 11 }, description: 'Improve organic search rankings and page speed scores' },
  { id: '3', name: 'CRM Implementation', department: 'BDE', owner: 'Rajesh Gupta', team: ['Deepa Nair', 'Kiran Kumar'], status: 'Active', priority: 'High', startDate: '01 Feb 2025', endDate: '31 May 2025', progress: 45, tasks: { total: 32, done: 14 }, description: 'Implement Salesforce CRM for business development team' },
  { id: '4', name: 'Office Renovation - Floor 2', department: 'Admin', owner: 'Anita Desai', team: ['Mohit Jain'], status: 'Planning', priority: 'Low', startDate: '01 May 2025', endDate: '30 Jun 2025', progress: 10, tasks: { total: 15, done: 1 }, description: 'Renovate second floor workspace with new furniture and layout' },
  { id: '5', name: 'Q1 Marketing Campaign', department: 'Marketing', owner: 'Suresh Iyer', team: ['Deepa Nair', 'Priya Sharma'], status: 'Completed', priority: 'Medium', startDate: '01 Jan 2025', endDate: '31 Mar 2025', progress: 100, tasks: { total: 20, done: 20 }, description: 'Social media and content marketing campaign for Q1' },
  { id: '6', name: 'Payroll System Upgrade', department: 'Finance', owner: 'Anita Desai', team: ['Sneha Patel', 'Rahul Verma'], status: 'On Hold', priority: 'High', startDate: '01 Mar 2025', endDate: '30 Apr 2025', progress: 25, tasks: { total: 12, done: 3 }, description: 'Upgrade payroll processing system with new compliance rules' },
  { id: '7', name: 'Employee Wellness Program', department: 'HR', owner: 'Kavita Nair', team: ['Sneha Patel'], status: 'Active', priority: 'Medium', startDate: '01 Apr 2025', endDate: '31 Dec 2025', progress: 20, tasks: { total: 28, done: 6 }, description: 'Launch comprehensive employee wellness and mental health program' },
  { id: '8', name: 'Operations Process Audit', department: 'Operations', owner: 'Rajesh Gupta', team: ['Anita Desai', 'Kiran Kumar'], status: 'Active', priority: 'Medium', startDate: '01 Apr 2025', endDate: '30 Apr 2025', progress: 70, tasks: { total: 10, done: 7 }, description: 'Audit and document all operational processes for ISO compliance' },
];

const deptColors: Record<string, string> = {
  HR: 'bg-purple-100 text-purple-700',
  BDE: 'bg-blue-100 text-blue-700',
  SEO: 'bg-green-100 text-green-700',
  Marketing: 'bg-pink-100 text-pink-700',
  Operations: 'bg-amber-100 text-amber-700',
  Admin: 'bg-orange-100 text-orange-700',
  Finance: 'bg-teal-100 text-teal-700',
};

const statusColors: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  'On Hold': 'bg-amber-100 text-amber-700',
  Completed: 'bg-blue-100 text-blue-700',
  Planning: 'bg-gray-100 text-gray-600',
};

const priorityColors: Record<string, string> = {
  Low: 'text-gray-500',
  Medium: 'text-amber-500',
  High: 'text-red-500',
};

const deptChartData = Object.entries(
  internalProjects.reduce((acc, p) => {
    acc[p.department] = (acc[p.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
).map(([dept, count]) => ({ dept, count }));

const statusChartData = [
  { name: 'Active', value: internalProjects.filter(p => p.status === 'Active').length, color: '#22c55e' },
  { name: 'Planning', value: internalProjects.filter(p => p.status === 'Planning').length, color: '#94a3b8' },
  { name: 'On Hold', value: internalProjects.filter(p => p.status === 'On Hold').length, color: '#f59e0b' },
  { name: 'Completed', value: internalProjects.filter(p => p.status === 'Completed').length, color: '#3b82f6' },
];

export default function InternalProjectsPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<InternalProject | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filtered = internalProjects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.owner.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || p.department === deptFilter;
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Internal Projects</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage HR, BDE, SEO, Marketing, Operations, and Admin internal work</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
          >
            <Plus size={16} />
            New Internal Project
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Projects', value: internalProjects.length, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active', value: internalProjects.filter(p => p.status === 'Active').length, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'On Hold', value: internalProjects.filter(p => p.status === 'On Hold').length, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Completed', value: internalProjects.filter(p => p.status === 'Completed').length, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.bg} rounded-xl p-4`}>
              <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-gray-600 mt-0.5">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Projects by Department</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={deptChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Status Distribution</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={statusChartData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                    {statusChartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {statusChartData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                    <span className="text-xs font-semibold text-gray-900 ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
          >
            <option value="all">All Departments</option>
            {['HR', 'BDE', 'SEO', 'Marketing', 'Operations', 'Admin', 'Finance'].map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
          >
            <option value="all">All Status</option>
            {['Active', 'Planning', 'On Hold', 'Completed'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${deptColors[project.department]}`}>
                      {project.department}
                    </span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusColors[project.status]}`}>
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 truncate">{project.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{project.description}</p>
                </div>
                <button className="p-1.5 hover:bg-gray-100 rounded-lg flex-shrink-0">
                  <MoreVertical size={15} className="text-gray-400" />
                </button>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-500">Progress</span>
                  <span className="text-xs font-semibold text-gray-900">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${project.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  <span>{project.owner}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Layers size={12} />
                  <span>{project.tasks.done}/{project.tasks.total} tasks</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  <span>{project.endDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${deptColors[selectedProject.department]}`}>
                      {selectedProject.department}
                    </span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusColors[selectedProject.status]}`}>
                      {selectedProject.status}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900">{selectedProject.name}</h2>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-sm text-gray-600">{selectedProject.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Owner', value: selectedProject.owner },
                    { label: 'Priority', value: selectedProject.priority },
                    { label: 'Start Date', value: selectedProject.startDate },
                    { label: 'End Date', value: selectedProject.endDate },
                    { label: 'Tasks Done', value: `${selectedProject.tasks.done} / ${selectedProject.tasks.total}` },
                    { label: 'Progress', value: `${selectedProject.progress}%` },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                      <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">Team Members</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.team.map((member) => (
                      <span key={member} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setSelectedProject(null)} className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                    Close
                  </button>
                  <button className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    View Tasks
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* New Project Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">New Internal Project</h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Project Name *</label>
                  <input type="text" placeholder="e.g., Q3 Hiring Drive" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Department *</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      {['HR', 'BDE', 'SEO', 'Marketing', 'Operations', 'Admin', 'Finance'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Priority *</label>
                    <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      {['Low', 'Medium', 'High'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Start Date *</label>
                    <input type="date" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">End Date *</label>
                    <input type="date" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Description</label>
                  <textarea rows={3} placeholder="Project objectives and scope..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">Cancel</button>
                  <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Create Project</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
