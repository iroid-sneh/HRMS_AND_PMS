'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Search, Plus, Calendar, ChevronDown, ChevronUp, Edit2, X, Check } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const teamMembers = [
  {
    id: 'emp-001', name: 'Arjun Sharma', role: 'Project Manager', avatar: 'AS',
    totalCapacity: 160, allocatedHours: 80, billableHours: 64, leaveHours: 0,
    projects: [{ name: 'TruckNow', hours: 48, color: 'bg-blue-100 text-blue-700' }, { name: 'BizFlow', hours: 32, color: 'bg-violet-100 text-violet-700' }],
    utilization: 50, status: 'Available', expectedFreeDate: '20 Apr 2026', department: 'PM',
  },
  {
    id: 'emp-002', name: 'Priya Mehta', role: 'Backend Developer', avatar: 'PM',
    totalCapacity: 160, allocatedHours: 128, billableHours: 112, leaveHours: 8,
    projects: [{ name: 'TruckNow', hours: 80, color: 'bg-blue-100 text-blue-700' }, { name: 'LogiTrack', hours: 48, color: 'bg-green-100 text-green-700' }],
    utilization: 80, status: 'Busy', expectedFreeDate: '30 Apr 2026', department: 'Backend',
  },
  {
    id: 'emp-003', name: 'Sneha Patil', role: 'Flutter Developer', avatar: 'SP',
    totalCapacity: 160, allocatedHours: 160, billableHours: 144, leaveHours: 0,
    projects: [{ name: 'TruckNow', hours: 96, color: 'bg-blue-100 text-blue-700' }, { name: 'HealthSync', hours: 64, color: 'bg-cyan-100 text-cyan-700' }],
    utilization: 100, status: 'Overloaded', expectedFreeDate: '15 May 2026', department: 'Mobile',
  },
  {
    id: 'emp-004', name: 'Karan Joshi', role: 'Frontend Developer', avatar: 'KJ',
    totalCapacity: 160, allocatedHours: 96, billableHours: 88, leaveHours: 16,
    projects: [{ name: 'StyleNest', hours: 96, color: 'bg-orange-100 text-orange-700' }],
    utilization: 60, status: 'Available', expectedFreeDate: '25 Apr 2026', department: 'Frontend',
  },
  {
    id: 'emp-005', name: 'Divya Nair', role: 'QA Engineer', avatar: 'DN',
    totalCapacity: 160, allocatedHours: 64, billableHours: 56, leaveHours: 8,
    projects: [{ name: 'HealthSync', hours: 64, color: 'bg-cyan-100 text-cyan-700' }],
    utilization: 40, status: 'Available', expectedFreeDate: '18 Apr 2026', department: 'QA',
  },
  {
    id: 'emp-006', name: 'Rohan Verma', role: 'UI/UX Designer', avatar: 'RV',
    totalCapacity: 160, allocatedHours: 144, billableHours: 128, leaveHours: 0,
    projects: [{ name: 'StyleNest', hours: 80, color: 'bg-orange-100 text-orange-700' }, { name: 'LogiTrack', hours: 64, color: 'bg-green-100 text-green-700' }],
    utilization: 90, status: 'Busy', expectedFreeDate: '05 May 2026', department: 'Design',
  },
  {
    id: 'emp-007', name: 'Amit Shah', role: 'Backend Developer', avatar: 'AS2',
    totalCapacity: 160, allocatedHours: 160, billableHours: 152, leaveHours: 0,
    projects: [{ name: 'StyleNest', hours: 96, color: 'bg-orange-100 text-orange-700' }, { name: 'FinEdge', hours: 64, color: 'bg-amber-100 text-amber-700' }],
    utilization: 100, status: 'Overloaded', expectedFreeDate: '20 May 2026', department: 'Backend',
  },
  {
    id: 'emp-008', name: 'Suresh Kumar', role: 'DevOps Engineer', avatar: 'SK',
    totalCapacity: 160, allocatedHours: 48, billableHours: 40, leaveHours: 0,
    projects: [{ name: 'iRoid HRMS', hours: 48, color: 'bg-gray-100 text-gray-700' }],
    utilization: 30, status: 'Available', expectedFreeDate: '14 Apr 2026', department: 'DevOps',
  },
];

const departmentCapacity = [
  { dept: 'Backend', capacity: 320, allocated: 288, available: 32 },
  { dept: 'Mobile', capacity: 160, allocated: 160, available: 0 },
  { dept: 'Frontend', capacity: 160, allocated: 96, available: 64 },
  { dept: 'Design', capacity: 160, allocated: 144, available: 16 },
  { dept: 'QA', capacity: 160, allocated: 64, available: 96 },
  { dept: 'DevOps', capacity: 160, allocated: 48, available: 112 },
  { dept: 'PM', capacity: 160, allocated: 80, available: 80 },
];

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Available': { bg: 'bg-green-50', text: 'text-green-700' },
  'Busy': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Overloaded': { bg: 'bg-red-50', text: 'text-red-700' },
};

const projectOptions = ['TruckNow – Flutter App', 'HealthSync Mobile', 'StyleNest E-commerce', 'LogiTrack Admin Panel', 'FinEdge Analytics', 'SalesForge CRM', 'iRoid Internal HRMS'];

export default function ResourcePlanningPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterDept, setFilterDept] = useState('All');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [showAllocateModal, setShowAllocateModal] = useState(false);
  const [editMember, setEditMember] = useState<typeof teamMembers[0] | null>(null);
  const [allocateForm, setAllocateForm] = useState({ member: '', project: '', allocation: '', hours: '', startDate: '', endDate: '', notes: '' });
  const [editForm, setEditForm] = useState({ project: '', allocation: '', hours: '', endDate: '', notes: '' });

  const filtered = teamMembers.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
    const matchDept = filterDept === 'All' || m.department === filterDept;
    return matchSearch && matchStatus && matchDept;
  });

  const kpis = [
    { label: 'Total Members', value: teamMembers.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Available', value: teamMembers.filter(m => m.status === 'Available').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Busy', value: teamMembers.filter(m => m.status === 'Busy').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Overloaded', value: teamMembers.filter(m => m.status === 'Overloaded').length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Avg Utilization', value: `${Math.round(teamMembers.reduce((s, m) => s + m.utilization, 0) / teamMembers.length)}%`, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Total Capacity (hrs)', value: teamMembers.reduce((s, m) => s + m.totalCapacity, 0), color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  const handleAllocate = () => {
    if (!allocateForm.member || !allocateForm.project || !allocateForm.allocation) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success(`${allocateForm.member} allocated to ${allocateForm.project} at ${allocateForm.allocation}%`);
    setShowAllocateModal(false);
    setAllocateForm({ member: '', project: '', allocation: '', hours: '', startDate: '', endDate: '', notes: '' });
  };

  const handleEditSave = () => {
    if (!editForm.allocation) { toast.error('Please enter allocation percentage'); return; }
    toast.success(`Allocation updated for ${editMember?.name}`);
    setEditMember(null);
    setEditForm({ project: '', allocation: '', hours: '', endDate: '', notes: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Resource Planning & Capacity
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Team capacity, allocation, and utilization overview</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.success('Exported to CSV')} className="btn-secondary text-sm">Export</button>
            <button onClick={() => setShowAllocateModal(true)} className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={15} /> Allocate Resource
            </button>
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

        {/* Department Capacity Chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Department-wise Capacity vs Allocation (hrs)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={departmentCapacity} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="capacity" fill="#e2e8f0" radius={[3, 3, 0, 0]} name="Total Capacity" />
              <Bar dataKey="allocated" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Allocated" />
              <Bar dataKey="available" fill="#22c55e" radius={[3, 3, 0, 0]} name="Available" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Filters + Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text" placeholder="Search members..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full"
              />
            </div>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Status</option>
              <option>Available</option>
              <option>Busy</option>
              <option>Overloaded</option>
            </select>
            <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Departments</option>
              <option>Backend</option>
              <option>Mobile</option>
              <option>Frontend</option>
              <option>Design</option>
              <option>QA</option>
              <option>DevOps</option>
              <option>PM</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Member</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Department</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Utilization</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Allocated / Capacity</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Billable hrs</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Free Date</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Projects</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((m) => {
                  const cfg = statusConfig[m.status];
                  const isExpanded = expandedRow === m.id;
                  return (
                    <React.Fragment key={m.id}>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-semibold">{m.avatar.slice(0, 2)}</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{m.name}</p>
                              <p className="text-xs text-gray-400">{m.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{m.department}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>{m.status}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${m.utilization >= 100 ? 'bg-red-500' : m.utilization >= 80 ? 'bg-amber-500' : 'bg-green-500'}`}
                                style={{ width: `${Math.min(m.utilization, 100)}%` }}
                              />
                            </div>
                            <span className="text-xs font-semibold text-gray-700">{m.utilization}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-sm text-gray-700">{m.allocatedHours} / {m.totalCapacity} hrs</td>
                        <td className="px-4 py-3.5 text-sm text-gray-700">{m.billableHours} hrs</td>
                        <td className="px-4 py-3.5 text-xs text-gray-600">{m.expectedFreeDate}</td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap gap-1">
                            {m.projects.map((p) => (
                              <span key={p.name} className={`text-xs px-1.5 py-0.5 rounded ${p.color}`}>{p.name}</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1">
                            <button onClick={() => { setEditMember(m); setEditForm({ project: m.projects[0]?.name || '', allocation: '', hours: String(m.allocatedHours), endDate: '', notes: '' }); }}
                              className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                              <Edit2 size={13} />
                            </button>
                            <button onClick={() => setExpandedRow(isExpanded ? null : m.id)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-blue-50/30">
                          <td colSpan={9} className="px-5 py-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <p className="text-xs font-semibold text-gray-500 mb-2">Project Breakdown</p>
                                {m.projects.map((p) => (
                                  <div key={p.name} className="flex items-center justify-between mb-1.5">
                                    <span className={`text-xs px-2 py-0.5 rounded ${p.color}`}>{p.name}</span>
                                    <span className="text-xs text-gray-600">{p.hours} hrs</span>
                                  </div>
                                ))}
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-500 mb-2">Hours Breakdown</p>
                                <div className="space-y-1.5">
                                  <div className="flex justify-between text-xs"><span className="text-gray-500">Total Capacity</span><span className="font-medium">{m.totalCapacity} hrs</span></div>
                                  <div className="flex justify-between text-xs"><span className="text-gray-500">Allocated</span><span className="font-medium text-blue-600">{m.allocatedHours} hrs</span></div>
                                  <div className="flex justify-between text-xs"><span className="text-gray-500">Billable</span><span className="font-medium text-green-600">{m.billableHours} hrs</span></div>
                                  <div className="flex justify-between text-xs"><span className="text-gray-500">Leave</span><span className="font-medium text-amber-600">{m.leaveHours} hrs</span></div>
                                  <div className="flex justify-between text-xs"><span className="text-gray-500">Available</span><span className="font-medium text-gray-600">{m.totalCapacity - m.allocatedHours - m.leaveHours} hrs</span></div>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-gray-500 mb-2">Quick Actions</p>
                                <div className="flex flex-col gap-2">
                                  <button onClick={() => { setEditMember(m); setEditForm({ project: m.projects[0]?.name || '', allocation: '', hours: String(m.allocatedHours), endDate: '', notes: '' }); }}
                                    className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
                                    Edit Allocation
                                  </button>
                                  <button onClick={() => toast.success('Viewing leave calendar...')} className="text-xs bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1.5">
                                    <Calendar size={11} /> View Leave Calendar
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Allocate Resource Modal */}
      {showAllocateModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Allocate Resource</h2>
              <button onClick={() => setShowAllocateModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Team Member *</label>
                  <select value={allocateForm.member} onChange={e => setAllocateForm({ ...allocateForm, member: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select member...</option>
                    {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name} — {m.role} ({m.status})</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project *</label>
                  <select value={allocateForm.project} onChange={e => setAllocateForm({ ...allocateForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select project...</option>
                    {projectOptions.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Allocation % *</label>
                  <input type="number" min="0" max="100" placeholder="e.g. 50"
                    value={allocateForm.allocation} onChange={e => setAllocateForm({ ...allocateForm, allocation: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Hours / Month</label>
                  <input type="number" placeholder="e.g. 80"
                    value={allocateForm.hours} onChange={e => setAllocateForm({ ...allocateForm, hours: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date</label>
                  <input type="date" value={allocateForm.startDate} onChange={e => setAllocateForm({ ...allocateForm, startDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
                  <input type="date" value={allocateForm.endDate} onChange={e => setAllocateForm({ ...allocateForm, endDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Notes</label>
                  <input type="text" placeholder="Optional notes..."
                    value={allocateForm.notes} onChange={e => setAllocateForm({ ...allocateForm, notes: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAllocate} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Confirm Allocation
              </button>
              <button onClick={() => setShowAllocateModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Allocation Modal */}
      {editMember && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Edit Allocation</h2>
                <p className="text-xs text-gray-500 mt-0.5">{editMember.name} · {editMember.role}</p>
              </div>
              <button onClick={() => setEditMember(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                <p className="text-xs font-semibold text-gray-600 mb-2">Current Allocations</p>
                {editMember.projects.map((p) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${p.color}`}>{p.name}</span>
                    <span className="text-xs text-gray-600">{p.hours}h</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-1 border-t border-gray-200">
                  <span className="text-xs text-gray-500">Total Utilization</span>
                  <span className={`text-xs font-bold ${editMember.utilization >= 100 ? 'text-red-600' : editMember.utilization >= 80 ? 'text-amber-600' : 'text-green-600'}`}>{editMember.utilization}%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project</label>
                  <select value={editForm.project} onChange={e => setEditForm({ ...editForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {editMember.projects.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">New Allocation %</label>
                  <input type="number" min="0" max="100" placeholder="e.g. 60"
                    value={editForm.allocation} onChange={e => setEditForm({ ...editForm, allocation: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Hours / Month</label>
                  <input type="number" placeholder={String(editMember.allocatedHours)}
                    value={editForm.hours} onChange={e => setEditForm({ ...editForm, hours: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
                  <input type="date" value={editForm.endDate} onChange={e => setEditForm({ ...editForm, endDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Notes</label>
                  <input type="text" placeholder="Reason for change..."
                    value={editForm.notes} onChange={e => setEditForm({ ...editForm, notes: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleEditSave} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Save Changes
              </button>
              <button onClick={() => setEditMember(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
