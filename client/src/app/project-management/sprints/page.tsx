'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Download, CheckCircle2, Clock, Target, TrendingUp, X, Check } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const sprints = [
  { id: 'spr-001', name: 'Sprint 9', project: 'TruckNow – Flutter App', startDate: '14 Apr 2026', endDate: '27 Apr 2026', totalPoints: 42, completedPoints: 0, status: 'Active', velocity: 38, items: 12 },
  { id: 'spr-002', name: 'Sprint 8', project: 'TruckNow – Flutter App', startDate: '31 Mar 2026', endDate: '13 Apr 2026', totalPoints: 38, completedPoints: 32, status: 'Completed', velocity: 32, items: 10 },
  { id: 'spr-003', name: 'Sprint 7', project: 'TruckNow – Flutter App', startDate: '17 Mar 2026', endDate: '30 Mar 2026', totalPoints: 40, completedPoints: 40, status: 'Completed', velocity: 40, items: 11 },
  { id: 'spr-004', name: 'Sprint 6', project: 'TruckNow – Flutter App', startDate: '03 Mar 2026', endDate: '16 Mar 2026', totalPoints: 35, completedPoints: 28, status: 'Completed', velocity: 28, items: 9 },
];

const sprintItems = [
  { id: 'si-001', title: 'GPS tracking background service', type: 'Feature', points: 8, assignee: 'Priya Desai', status: 'In Progress', priority: 'High' },
  { id: 'si-002', title: 'Driver profile screen', type: 'Feature', points: 5, assignee: 'Priya Desai', status: 'Done', priority: 'Medium' },
  { id: 'si-003', title: 'Fix crash on route calculation', type: 'Bug', points: 3, assignee: 'Suresh Kumar', status: 'Done', priority: 'High' },
  { id: 'si-004', title: 'Real-time location updates API', type: 'Feature', points: 8, assignee: 'Suresh Kumar', status: 'In Progress', priority: 'High' },
  { id: 'si-005', title: 'Notification for delivery updates', type: 'Feature', points: 5, assignee: 'Priya Desai', status: 'To Do', priority: 'Medium' },
  { id: 'si-006', title: 'Map clustering for multiple drivers', type: 'Feature', points: 6, assignee: 'Priya Desai', status: 'To Do', priority: 'Medium' },
  { id: 'si-007', title: 'Unit tests for GPS module', type: 'Task', points: 3, assignee: 'Ravi Patel', status: 'To Do', priority: 'Low' },
  { id: 'si-008', title: 'Performance optimization — map rendering', type: 'Task', points: 4, assignee: 'Suresh Kumar', status: 'To Do', priority: 'Medium' },
];

const velocityData = [
  { sprint: 'Spr 5', planned: 32, completed: 30 },
  { sprint: 'Spr 6', planned: 35, completed: 28 },
  { sprint: 'Spr 7', planned: 40, completed: 40 },
  { sprint: 'Spr 8', planned: 38, completed: 32 },
  { sprint: 'Spr 9', planned: 42, completed: 0 },
];

const statusConfig: Record<string, { bg: string; text: string }> = {
  Active: { bg: 'bg-blue-50', text: 'text-blue-700' },
  Completed: { bg: 'bg-green-50', text: 'text-green-700' },
  Planning: { bg: 'bg-amber-50', text: 'text-amber-700' },
};

const itemStatusColors: Record<string, string> = {
  'To Do': 'bg-gray-100 text-gray-600',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Done': 'bg-green-100 text-green-700',
  'Blocked': 'bg-red-100 text-red-700',
};

const typeColors: Record<string, string> = {
  Feature: 'bg-violet-100 text-violet-700',
  Bug: 'bg-red-100 text-red-700',
  Task: 'bg-blue-100 text-blue-700',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

export default function SprintManagementPage() {
  const [selectedSprint, setSelectedSprint] = useState('spr-001');
  const [activeTab, setActiveTab] = useState<'board' | 'list' | 'velocity'>('list');
  const [showNewSprintModal, setShowNewSprintModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [sprintForm, setSprintForm] = useState({ name: '', project: 'TruckNow – Flutter App', startDate: '', endDate: '', goal: '', points: '' });
  const [itemForm, setItemForm] = useState({ title: '', type: 'Feature', points: '', assignee: '', priority: 'Medium', description: '' });

  const activeSprint = sprints.find(s => s.id === selectedSprint)!;
  const completedPct = activeSprint ? Math.round((activeSprint.completedPoints / activeSprint.totalPoints) * 100) : 0;

  const grouped = {
    'To Do': sprintItems.filter(i => i.status === 'To Do'),
    'In Progress': sprintItems.filter(i => i.status === 'In Progress'),
    'Done': sprintItems.filter(i => i.status === 'Done'),
  };

  const handleCreateSprint = () => {
    if (!sprintForm.name || !sprintForm.startDate || !sprintForm.endDate) {
      toast.error('Please fill required fields');
      return;
    }
    toast.success(`${sprintForm.name} created successfully`);
    setShowNewSprintModal(false);
    setSprintForm({ name: '', project: 'TruckNow – Flutter App', startDate: '', endDate: '', goal: '', points: '' });
  };

  const handleAddItem = () => {
    if (!itemForm.title || !itemForm.assignee) {
      toast.error('Please fill required fields');
      return;
    }
    toast.success(`"${itemForm.title}" added to sprint`);
    setShowAddItemModal(false);
    setItemForm({ title: '', type: 'Feature', points: '', assignee: '', priority: 'Medium', description: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/agile-sprint" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Project Management / Sprint Management</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Sprint Management</h1>
              <p className="text-sm text-gray-500 mt-0.5">TruckNow – Flutter App · Sprint 9 Active</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select className="input-field text-sm w-40" value={selectedSprint} onChange={e => setSelectedSprint(e.target.value)}>
              {sprints.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <button className="btn-secondary text-sm" onClick={() => toast.success('Sprint report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm flex items-center gap-1.5" onClick={() => setShowNewSprintModal(true)}><Plus size={14} /> New Sprint</button>
          </div>
        </div>

        {/* Sprint KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Sprint Points', value: `${activeSprint?.completedPoints}/${activeSprint?.totalPoints}`, sub: `${completedPct}% complete`, icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Sprint Items', value: `${activeSprint?.items}`, sub: 'Work items', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Avg Velocity', value: '35 pts', sub: 'Last 4 sprints', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Days Remaining', value: '13', sub: `Ends ${activeSprint?.endDate}`, icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Sprint Progress Bar */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-800">{activeSprint?.name} Progress</h3>
            <span className="text-sm font-bold text-blue-600">{completedPct}%</span>
          </div>
          <div className="bg-gray-100 rounded-full h-3">
            <div className="h-3 rounded-full bg-blue-500 transition-all" style={{ width: `${completedPct}%` }} />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
            <span>{activeSprint?.startDate}</span>
            <span>{activeSprint?.completedPoints} / {activeSprint?.totalPoints} story points</span>
            <span>{activeSprint?.endDate}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100 items-center justify-between pr-4">
            <div className="flex">
              {(['list', 'board', 'velocity'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                  {tab === 'list' ? 'Sprint Items' : tab === 'board' ? 'Board View' : 'Velocity Chart'}
                </button>
              ))}
            </div>
            {activeTab === 'list' && (
              <button onClick={() => setShowAddItemModal(true)} className="flex items-center gap-1.5 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Plus size={12} /> Add Item
              </button>
            )}
          </div>

          {activeTab === 'list' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Item', 'Type', 'Points', 'Assignee', 'Priority', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {sprintItems.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.title}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[row.type]}`}>{row.type}</span></td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.points}</td>
                      <td className="px-4 py-3 text-gray-600">{row.assignee}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[row.priority]}`}>{row.priority}</span></td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${itemStatusColors[row.status]}`}>{row.status}</span></td>
                      <td className="px-4 py-3">
                        <select className="text-xs border border-gray-200 rounded px-1.5 py-0.5 text-gray-600" defaultValue={row.status} onChange={() => toast.success('Status updated')}>
                          {['To Do', 'In Progress', 'Done', 'Blocked'].map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'board' && (
            <div className="p-4 grid grid-cols-3 gap-4">
              {Object.entries(grouped).map(([status, items]) => (
                <div key={status} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{status}</h4>
                    <span className="text-xs font-bold text-gray-500 bg-white rounded-full px-2 py-0.5 border border-gray-200">{items.length}</span>
                  </div>
                  <div className="space-y-2">
                    {items.map(item => (
                      <div key={item.id} className="bg-white rounded-lg border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <p className="text-xs font-medium text-gray-900 mb-1">{item.title}</p>
                        <div className="flex items-center justify-between">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${typeColors[item.type]}`}>{item.type}</span>
                          <span className="text-[10px] font-bold text-gray-500">{item.points} pts</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1">{item.assignee}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'velocity' && (
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Sprint Velocity (Last 5 Sprints)</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={velocityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="sprint" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="planned" name="Planned" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" name="Completed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Sprint History */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-800">Sprint History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{['Sprint', 'Project', 'Dates', 'Points', 'Velocity', 'Status'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {sprints.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-gray-900">{row.name}</td>
                    <td className="px-4 py-3 text-gray-600">{row.project}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{row.startDate} → {row.endDate}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900">{row.completedPoints}</span>
                      <span className="text-gray-400">/{row.totalPoints}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{row.velocity} pts</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[row.status]?.bg} ${statusConfig[row.status]?.text}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* New Sprint Modal */}
      {showNewSprintModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Create New Sprint</h2>
              <button onClick={() => setShowNewSprintModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Sprint Name *</label>
                  <input type="text" placeholder="e.g. Sprint 10"
                    value={sprintForm.name} onChange={e => setSprintForm({ ...sprintForm, name: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project</label>
                  <select value={sprintForm.project} onChange={e => setSprintForm({ ...sprintForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['TruckNow – Flutter App', 'HealthSync Mobile', 'StyleNest E-commerce', 'LogiTrack Admin Panel', 'FinEdge Analytics'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date *</label>
                  <input type="date" value={sprintForm.startDate} onChange={e => setSprintForm({ ...sprintForm, startDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date *</label>
                  <input type="date" value={sprintForm.endDate} onChange={e => setSprintForm({ ...sprintForm, endDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Story Points Target</label>
                  <input type="number" placeholder="e.g. 40"
                    value={sprintForm.points} onChange={e => setSprintForm({ ...sprintForm, points: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Sprint Goal</label>
                  <input type="text" placeholder="e.g. Complete GPS module"
                    value={sprintForm.goal} onChange={e => setSprintForm({ ...sprintForm, goal: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleCreateSprint} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Create Sprint
              </button>
              <button onClick={() => setShowNewSprintModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Sprint Item Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add Sprint Item</h2>
              <button onClick={() => setShowAddItemModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Title *</label>
                  <input type="text" placeholder="Brief description of the work item"
                    value={itemForm.title} onChange={e => setItemForm({ ...itemForm, title: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Type</label>
                  <select value={itemForm.type} onChange={e => setItemForm({ ...itemForm, type: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Feature', 'Bug', 'Task', 'Story'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Story Points</label>
                  <input type="number" placeholder="e.g. 5"
                    value={itemForm.points} onChange={e => setItemForm({ ...itemForm, points: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Assignee *</label>
                  <select value={itemForm.assignee} onChange={e => setItemForm({ ...itemForm, assignee: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select assignee...</option>
                    {['Priya Desai', 'Suresh Kumar', 'Ravi Patel', 'Karan Joshi', 'Sneha Patil'].map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
                  <select value={itemForm.priority} onChange={e => setItemForm({ ...itemForm, priority: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
                  <textarea rows={2} placeholder="Detailed description..."
                    value={itemForm.description} onChange={e => setItemForm({ ...itemForm, description: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50 resize-none" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAddItem} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Add to Sprint
              </button>
              <button onClick={() => setShowAddItemModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
