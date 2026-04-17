'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Search, Plus, Edit2, AlertTriangle, X, Check } from 'lucide-react';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const teamAllocations = [
  { id: 'emp-001', name: 'Arjun Sharma', role: 'Project Manager', avatar: 'AS', totalCapacity: 160, allocatedHours: 80, projects: [{ name: 'TruckNow – Flutter App', allocation: 50, hours: 80 }], utilization: 50, status: 'Available' },
  { id: 'emp-002', name: 'Priya Mehta', role: 'Backend Developer', avatar: 'PM', totalCapacity: 160, allocatedHours: 128, projects: [{ name: 'TruckNow – Flutter App', allocation: 80, hours: 128 }], utilization: 80, status: 'Busy' },
  { id: 'emp-003', name: 'Sneha Patil', role: 'Flutter Developer', avatar: 'SP', totalCapacity: 160, allocatedHours: 160, projects: [{ name: 'TruckNow – Flutter App', allocation: 60, hours: 96 }, { name: 'HealthSync Mobile', allocation: 40, hours: 64 }], utilization: 100, status: 'Overloaded' },
  { id: 'emp-004', name: 'Karan Joshi', role: 'Frontend Developer', avatar: 'KJ', totalCapacity: 160, allocatedHours: 96, projects: [{ name: 'TruckNow – Flutter App', allocation: 60, hours: 96 }], utilization: 60, status: 'Available' },
  { id: 'emp-005', name: 'Divya Nair', role: 'QA Engineer', avatar: 'DN', totalCapacity: 160, allocatedHours: 64, projects: [{ name: 'TruckNow – Flutter App', allocation: 40, hours: 64 }], utilization: 40, status: 'Available' },
  { id: 'emp-006', name: 'Rohan Verma', role: 'UI/UX Designer', avatar: 'RV', totalCapacity: 160, allocatedHours: 144, projects: [{ name: 'StyleNest E-commerce', allocation: 50, hours: 80 }, { name: 'LogiTrack Admin Panel', allocation: 40, hours: 64 }], utilization: 90, status: 'Busy' },
  { id: 'emp-007', name: 'Amit Shah', role: 'Backend Developer', avatar: 'AS2', totalCapacity: 160, allocatedHours: 160, projects: [{ name: 'StyleNest E-commerce', allocation: 60, hours: 96 }, { name: 'FinEdge Analytics', allocation: 40, hours: 64 }], utilization: 100, status: 'Overloaded' },
  { id: 'emp-008', name: 'Suresh Kumar', role: 'DevOps Engineer', avatar: 'SK', totalCapacity: 160, allocatedHours: 48, projects: [{ name: 'iRoid Internal HRMS', allocation: 30, hours: 48 }], utilization: 30, status: 'Available' },
];

const utilizationData = teamAllocations.map(m => ({ name: m.name.split(' ')[0], utilization: m.utilization, capacity: 100 }));

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Available':  { bg: 'bg-green-50',  text: 'text-green-700' },
  'Busy':       { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Overloaded': { bg: 'bg-red-50',    text: 'text-red-700' },
};

const projectColors = ['bg-blue-100 text-blue-700', 'bg-violet-100 text-violet-700', 'bg-cyan-100 text-cyan-700', 'bg-orange-100 text-orange-700'];

const projectOptions = ['TruckNow – Flutter App', 'HealthSync Mobile', 'StyleNest E-commerce', 'LogiTrack Admin Panel', 'FinEdge Analytics', 'SalesForge CRM', 'iRoid Internal HRMS', 'NexaShop Marketplace'];

interface AllocateForm {
  member: string;
  project: string;
  allocation: string;
  hours: string;
  startDate: string;
  endDate: string;
  role: string;
  notes: string;
}

interface EditForm {
  allocation: string;
  hours: string;
  endDate: string;
  notes: string;
}

export default function TeamAllocationPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAllocateModal, setShowAllocateModal] = useState(false);
  const [editMember, setEditMember] = useState<typeof teamAllocations[0] | null>(null);
  const [allocateForm, setAllocateForm] = useState<AllocateForm>({
    member: '', project: '', allocation: '', hours: '', startDate: '', endDate: '', role: '', notes: ''
  });
  const [editForm, setEditForm] = useState<EditForm>({ allocation: '', hours: '', endDate: '', notes: '' });

  const filtered = teamAllocations.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const kpis = [
    { label: 'Team Members', value: teamAllocations.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Available', value: teamAllocations.filter(m => m.status === 'Available').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Busy', value: teamAllocations.filter(m => m.status === 'Busy').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Overloaded', value: teamAllocations.filter(m => m.status === 'Overloaded').length, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const handleAllocate = () => {
    if (!allocateForm.member || !allocateForm.project || !allocateForm.allocation) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success(`${allocateForm.member} allocated to ${allocateForm.project} at ${allocateForm.allocation}%`);
    setShowAllocateModal(false);
    setAllocateForm({ member: '', project: '', allocation: '', hours: '', startDate: '', endDate: '', role: '', notes: '' });
  };

  const handleEditSave = () => {
    if (!editForm.allocation) {
      toast.error('Please enter allocation percentage');
      return;
    }
    toast.success(`Allocation updated for ${editMember?.name}`);
    setEditMember(null);
    setEditForm({ allocation: '', hours: '', endDate: '', notes: '' });
  };

  const openEditModal = (m: typeof teamAllocations[0]) => {
    setEditMember(m);
    setEditForm({
      allocation: String(m.projects[0]?.allocation || ''),
      hours: String(m.allocatedHours),
      endDate: '',
      notes: ''
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Team Allocation</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage team capacity and project assignments</p>
          </div>
          <button onClick={() => setShowAllocateModal(true)} className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> Allocate Member</button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-3xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Team Utilization Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={utilizationData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
              <Tooltip formatter={(v) => `${v}%`} />
              <Bar dataKey="utilization" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Utilization" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search team members..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'Available', 'Busy', 'Overloaded'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="divide-y divide-gray-50">
            {filtered.map(m => {
              const sc = statusConfig[m.status] || statusConfig['Available'];
              return (
                <div key={m.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 group">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-semibold">{m.avatar.slice(0, 2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900">{m.name}</p>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>{m.status}</span>
                      {m.status === 'Overloaded' && <AlertTriangle size={12} className="text-red-500" />}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{m.role}</p>
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {m.projects.map((p, i) => (
                        <span key={p.name} className={`text-[10px] px-2 py-0.5 rounded font-medium ${projectColors[i % projectColors.length]}`}>
                          {p.name} ({p.allocation}%)
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right min-w-[120px]">
                    <p className="text-sm font-semibold text-gray-800">{m.allocatedHours}/{m.totalCapacity}h</p>
                    <p className="text-xs text-gray-500 mb-1.5">this month</p>
                    <div className="h-1.5 bg-gray-100 rounded-full w-24 ml-auto">
                      <div className={`h-1.5 rounded-full ${m.utilization >= 100 ? 'bg-red-500' : m.utilization >= 80 ? 'bg-amber-500' : 'bg-green-500'}`}
                        style={{ width: `${Math.min(m.utilization, 100)}%` }} />
                    </div>
                    <p className={`text-xs font-medium mt-0.5 ${m.utilization >= 100 ? 'text-red-600' : m.utilization >= 80 ? 'text-amber-600' : 'text-green-600'}`}>{m.utilization}%</p>
                  </div>
                  <button onClick={() => openEditModal(m)}
                    className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Allocate Member Modal */}
      {showAllocateModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Allocate Team Member</h2>
              <button onClick={() => setShowAllocateModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Team Member *</label>
                  <select value={allocateForm.member} onChange={e => setAllocateForm({ ...allocateForm, member: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select member...</option>
                    {teamAllocations.map(m => <option key={m.id} value={m.name}>{m.name} — {m.role} ({m.status})</option>)}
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
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Role on Project</label>
                  <input type="text" placeholder="e.g. Lead Developer"
                    value={allocateForm.role} onChange={e => setAllocateForm({ ...allocateForm, role: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Notes</label>
                  <input type="text" placeholder="Optional notes..."
                    value={allocateForm.notes} onChange={e => setAllocateForm({ ...allocateForm, notes: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
              </div>
              {allocateForm.member && allocateForm.allocation && (
                <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-700">
                  <strong>{allocateForm.member}</strong> will be allocated at <strong>{allocateForm.allocation}%</strong>
                  {allocateForm.project && <> to <strong>{allocateForm.project}</strong></>}
                  {allocateForm.hours && <> ({allocateForm.hours} hrs/month)</>}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAllocate} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Confirm Allocation
              </button>
              <button onClick={() => setShowAllocateModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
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
              <button onClick={() => setEditMember(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                <p className="text-xs font-semibold text-gray-600">Current Allocations</p>
                {editMember.projects.map((p, i) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${projectColors[i % projectColors.length]}`}>{p.name}</span>
                    <span className="text-xs text-gray-600">{p.allocation}% · {p.hours}h</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-1 border-t border-gray-200">
                  <span className="text-xs text-gray-500">Total Utilization</span>
                  <span className={`text-xs font-bold ${editMember.utilization >= 100 ? 'text-red-600' : editMember.utilization >= 80 ? 'text-amber-600' : 'text-green-600'}`}>{editMember.utilization}%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">New Allocation %</label>
                  <input type="number" min="0" max="100" placeholder={String(editMember.projects[0]?.allocation || '')}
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
              <button onClick={() => setEditMember(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
