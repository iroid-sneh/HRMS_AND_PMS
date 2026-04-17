'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Layers, Zap, ArrowUp, ArrowDown, Minus, X, Check } from 'lucide-react';
import { toast } from 'sonner';

interface BacklogItem {
  id: string; title: string; type: 'Epic' | 'Feature' | 'Bug' | 'Task' | 'Change';
  project: string; projectId: string; assignee: string; avatar: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  storyPoints: number; status: 'Backlog' | 'Ready' | 'In Sprint' | 'Done';
  epic?: string; description: string; tags: string[];
}

interface Epic {
  id: string; title: string; project: string; color: string;
  totalItems: number; doneItems: number; progress: number;
}

const epics: Epic[] = [
  { id: 'epic-001', title: 'GPS & Tracking Module', project: 'TruckNow', color: 'bg-blue-500', totalItems: 12, doneItems: 5, progress: 42 },
  { id: 'epic-002', title: 'Checkout & Payments', project: 'StyleNest', color: 'bg-violet-500', totalItems: 18, doneItems: 6, progress: 33 },
  { id: 'epic-003', title: 'Patient Dashboard', project: 'HealthSync', color: 'bg-green-500', totalItems: 14, doneItems: 10, progress: 71 },
  { id: 'epic-004', title: 'Analytics Engine', project: 'FinEdge', color: 'bg-amber-500', totalItems: 8, doneItems: 5, progress: 63 },
  { id: 'epic-005', title: 'Admin Panel', project: 'LogiTrack', color: 'bg-red-500', totalItems: 10, doneItems: 2, progress: 20 },
];

const backlogItems: BacklogItem[] = [
  { id: 'bl-001', title: 'Implement geofencing alert system', type: 'Feature', project: 'TruckNow', projectId: 'proj-001', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'High', storyPoints: 8, status: 'Ready', epic: 'GPS & Tracking Module', description: 'Create geofencing zones and trigger alerts when trucks enter/exit defined areas.', tags: ['gps', 'alerts'] },
  { id: 'bl-002', title: 'Driver location history view', type: 'Feature', project: 'TruckNow', projectId: 'proj-001', assignee: 'Priya Mehta', avatar: 'PM', priority: 'Medium', storyPoints: 5, status: 'Backlog', epic: 'GPS & Tracking Module', description: 'Show historical location trail for each driver with date/time filters.', tags: ['gps', 'history'] },
  { id: 'bl-003', title: 'Razorpay payment gateway integration', type: 'Feature', project: 'StyleNest', projectId: 'proj-004', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'Critical', storyPoints: 13, status: 'In Sprint', epic: 'Checkout & Payments', description: 'Full Razorpay v3 integration with UPI, cards, netbanking, and wallets.', tags: ['payment', 'razorpay'] },
  { id: 'bl-004', title: 'Order confirmation email template', type: 'Task', project: 'StyleNest', projectId: 'proj-004', assignee: 'Amit Shah', avatar: 'AS', priority: 'Medium', storyPoints: 3, status: 'Backlog', epic: 'Checkout & Payments', description: 'Design and implement HTML email template for order confirmation.', tags: ['email', 'template'] },
  { id: 'bl-005', title: 'Fix cart quantity update race condition', type: 'Bug', project: 'StyleNest', projectId: 'proj-004', assignee: 'Amit Shah', avatar: 'AS', priority: 'High', storyPoints: 2, status: 'In Sprint', epic: 'Checkout & Payments', description: 'Race condition when multiple quantity updates happen simultaneously.', tags: ['bug', 'cart'] },
  { id: 'bl-006', title: 'Patient vitals chart component', type: 'Feature', project: 'HealthSync', projectId: 'proj-003', assignee: 'Sneha Patil', avatar: 'SP', priority: 'High', storyPoints: 8, status: 'Ready', epic: 'Patient Dashboard', description: 'Interactive charts for blood pressure, heart rate, glucose, and weight trends.', tags: ['charts', 'health'] },
  { id: 'bl-007', title: 'Appointment reminder push notification', type: 'Feature', project: 'HealthSync', projectId: 'proj-003', assignee: 'Sneha Patil', avatar: 'SP', priority: 'Medium', storyPoints: 5, status: 'Backlog', epic: 'Patient Dashboard', description: 'Send push notifications 24h and 1h before scheduled appointments.', tags: ['notifications', 'appointments'] },
  { id: 'bl-008', title: 'Financial report PDF export', type: 'Feature', project: 'FinEdge', projectId: 'proj-005', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'Medium', storyPoints: 5, status: 'Backlog', epic: 'Analytics Engine', description: 'Export analytics reports as formatted PDF with charts and tables.', tags: ['export', 'pdf'] },
  { id: 'bl-009', title: 'Real-time data refresh for dashboard', type: 'Feature', project: 'FinEdge', projectId: 'proj-005', assignee: 'Divya Nair', avatar: 'DN', priority: 'High', storyPoints: 8, status: 'Ready', epic: 'Analytics Engine', description: 'Auto-refresh dashboard data every 30 seconds using WebSocket or polling.', tags: ['realtime', 'websocket'] },
  { id: 'bl-010', title: 'Admin user role management', type: 'Feature', project: 'LogiTrack', projectId: 'proj-002', assignee: 'Rohan Verma', avatar: 'RV', priority: 'High', storyPoints: 8, status: 'Backlog', epic: 'Admin Panel', description: 'CRUD for admin users with role-based access control (RBAC).', tags: ['admin', 'rbac'] },
  { id: 'bl-011', title: 'Bulk shipment status update', type: 'Feature', project: 'LogiTrack', projectId: 'proj-002', assignee: 'Rohan Verma', avatar: 'RV', priority: 'Medium', storyPoints: 5, status: 'Backlog', epic: 'Admin Panel', description: 'Allow admins to update status of multiple shipments at once.', tags: ['bulk', 'shipment'] },
  { id: 'bl-012', title: 'Add dark mode support', type: 'Change', project: 'TruckNow', projectId: 'proj-001', assignee: 'Sneha Patil', avatar: 'SP', priority: 'Low', storyPoints: 8, status: 'Backlog', epic: undefined, description: 'Implement system-aware dark mode across the entire Flutter app.', tags: ['ui', 'dark-mode'] },
  { id: 'bl-013', title: 'Performance optimization for map rendering', type: 'Task', project: 'TruckNow', projectId: 'proj-001', assignee: 'Karan Joshi', avatar: 'KJ', priority: 'Medium', storyPoints: 5, status: 'Backlog', epic: 'GPS & Tracking Module', description: 'Optimize map rendering performance for 100+ simultaneous truck markers.', tags: ['performance', 'maps'] },
  { id: 'bl-014', title: 'Multi-language support (Hindi & Tamil)', type: 'Change', project: 'StyleNest', projectId: 'proj-004', assignee: 'Priya Desai', avatar: 'PD', priority: 'High', storyPoints: 13, status: 'Backlog', epic: undefined, description: 'Add Hindi and Tamil language support across all app screens.', tags: ['i18n', 'localization'] },
];

const priorityConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'Critical': { bg: 'bg-red-100',    text: 'text-red-700',    icon: ArrowUp },
  'High':     { bg: 'bg-orange-100', text: 'text-orange-700', icon: ArrowUp },
  'Medium':   { bg: 'bg-amber-100',  text: 'text-amber-700',  icon: Minus },
  'Low':      { bg: 'bg-gray-100',   text: 'text-gray-500',   icon: ArrowDown },
};

const typeConfig: Record<string, string> = {
  'Epic':    'bg-violet-100 text-violet-700',
  'Feature': 'bg-blue-100 text-blue-700',
  'Bug':     'bg-red-100 text-red-700',
  'Task':    'bg-gray-100 text-gray-600',
  'Change':  'bg-amber-100 text-amber-700',
};

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Backlog':   { bg: 'bg-gray-100',   text: 'text-gray-600' },
  'Ready':     { bg: 'bg-blue-100',   text: 'text-blue-700' },
  'In Sprint': { bg: 'bg-green-100',  text: 'text-green-700' },
  'Done':      { bg: 'bg-emerald-100', text: 'text-emerald-700' },
};

export default function BacklogPage() {
  const [search, setSearch] = useState('');
  const [filterProject, setFilterProject] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [expandedEpics, setExpandedEpics] = useState<Set<string>>(new Set(['epic-001', 'epic-002']));
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'flat' | 'grouped'>('grouped');
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BacklogItem | null>(null);
  const [itemForm, setItemForm] = useState({ title: '', type: 'Feature', project: '', assignee: '', priority: 'Medium', storyPoints: '', epic: '', description: '', tags: '' });

  const projects = Array.from(new Set(backlogItems.map(i => i.project)));

  const filtered = backlogItems.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchProject = filterProject === 'All' || item.project === filterProject;
    const matchStatus = filterStatus === 'All' || item.status === filterStatus;
    const matchType = filterType === 'All' || item.type === filterType;
    return matchSearch && matchProject && matchStatus && matchType;
  });

  const toggleEpic = (id: string) => {
    const next = new Set(expandedEpics);
    if (next.has(id)) next.delete(id); else next.add(id);
    setExpandedEpics(next);
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedItems);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedItems(next);
  };

  const handleMoveToSprint = () => {
    if (selectedItems.size === 0) { toast.error('Select items to move to sprint'); return; }
    toast.success(`${selectedItems.size} item(s) moved to current sprint`);
    setSelectedItems(new Set());
  };

  const handleAddItem = () => {
    if (!itemForm.title || !itemForm.project) { toast.error('Please fill required fields'); return; }
    toast.success(`"${itemForm.title}" added to backlog`);
    setShowAddItemModal(false);
    setItemForm({ title: '', type: 'Feature', project: '', assignee: '', priority: 'Medium', storyPoints: '', epic: '', description: '', tags: '' });
  };

  const totalPoints = filtered.reduce((s, i) => s + i.storyPoints, 0);
  const readyPoints = filtered.filter(i => i.status === 'Ready').reduce((s, i) => s + i.storyPoints, 0);

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Backlog</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage and prioritize upcoming work items</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleMoveToSprint} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors ${selectedItems.size > 0 ? 'bg-green-600 text-white hover:bg-green-700' : 'border border-gray-200 text-gray-500 cursor-not-allowed'}`}>
              <Zap size={14} /> Move to Sprint {selectedItems.size > 0 && `(${selectedItems.size})`}
            </button>
            <button onClick={() => setShowAddItemModal(true)} className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Plus size={15} /> Add Item
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Total Items', value: backlogItems.length, sub: `${totalPoints} pts`, color: 'text-gray-700', bg: 'bg-gray-50' },
            { label: 'Ready for Sprint', value: backlogItems.filter(i => i.status === 'Ready').length, sub: `${readyPoints} pts`, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'In Sprint', value: backlogItems.filter(i => i.status === 'In Sprint').length, sub: 'active', color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Critical Items', value: backlogItems.filter(i => i.priority === 'Critical').length, sub: 'need attention', color: 'text-red-700', bg: 'bg-red-50' },
          ].map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-3`}>
              <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
              <p className="text-xs font-medium text-gray-600">{k.label}</p>
              <p className="text-xs text-gray-400">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* Epics Overview */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-700">Epics</p>
            <button onClick={() => toast.success('Add epic')} className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"><Plus size={12} /> Add Epic</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {epics.map(epic => (
              <div key={epic.id} className="flex-shrink-0 w-48 border border-gray-100 rounded-lg p-3 hover:border-gray-200 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${epic.color}`} />
                  <span className="text-xs font-semibold text-gray-700 truncate">{epic.title}</span>
                </div>
                <p className="text-xs text-gray-400 mb-2">{epic.project}</p>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-1">
                  <div className={`h-full ${epic.color} rounded-full`} style={{ width: `${epic.progress}%` }} />
                </div>
                <p className="text-xs text-gray-500">{epic.doneItems}/{epic.totalItems} items · {epic.progress}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search backlog..." className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
          </div>
          <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
            <option value="All">All Projects</option>
            {projects.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
            <option value="All">All Status</option>
            {['Backlog', 'Ready', 'In Sprint', 'Done'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
            <option value="All">All Types</option>
            {['Epic', 'Feature', 'Bug', 'Task', 'Change'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            {(['flat', 'grouped'] as const).map(m => (
              <button key={m} onClick={() => setViewMode(m)} className={`px-3 py-2 text-xs font-medium capitalize transition-colors ${viewMode === m ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>{m}</button>
            ))}
          </div>
        </div>

        {/* Backlog Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {selectedItems.size > 0 && (
            <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 flex items-center justify-between">
              <span className="text-sm text-blue-700 font-medium">{selectedItems.size} item(s) selected</span>
              <div className="flex gap-2">
                <button onClick={handleMoveToSprint} className="text-xs px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">Move to Sprint</button>
                <button onClick={() => setSelectedItems(new Set())} className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors">Clear</button>
              </div>
            </div>
          )}

          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="w-8 px-4 py-3"><input type="checkbox" onChange={e => setSelectedItems(e.target.checked ? new Set(filtered.map(i => i.id)) : new Set())} className="rounded" /></th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3">Item</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3 hidden md:table-cell">Project</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3 hidden lg:table-cell">Epic</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3">Priority</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3">Status</th>
                <th className="text-center text-xs font-semibold text-gray-500 px-3 py-3">Points</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-3 py-3 hidden md:table-cell">Assignee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(item => {
                const pCfg = priorityConfig[item.priority];
                const PIcon = pCfg.icon;
                const sCfg = statusConfig[item.status];
                return (
                  <tr key={item.id} className={`hover:bg-gray-50 transition-colors ${selectedItems.has(item.id) ? 'bg-blue-50/50' : ''}`}>
                    <td className="px-4 py-3">
                      <input type="checkbox" checked={selectedItems.has(item.id)} onChange={() => toggleSelect(item.id)} className="rounded" />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-start gap-2">
                        <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 mt-0.5 ${typeConfig[item.type]}`}>{item.type}</span>
                        <div>
                          <button className="text-sm font-medium text-gray-800 hover:text-blue-700 text-left" onClick={() => setSelectedItem(item)}>{item.title}</button>
                          <div className="flex gap-1 mt-1">
                            {item.tags.slice(0, 2).map(tag => <span key={tag} className="text-xs text-gray-400">#{tag}</span>)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell">
                      <span className="text-xs text-gray-600">{item.project}</span>
                    </td>
                    <td className="px-3 py-3 hidden lg:table-cell">
                      {item.epic ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">{item.epic}</span>
                      ) : <span className="text-xs text-gray-400">—</span>}
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${pCfg.bg} ${pCfg.text}`}>
                        <PIcon size={10} /> {item.priority}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sCfg.bg} ${sCfg.text}`}>{item.status}</span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className="text-sm font-bold text-gray-700">{item.storyPoints}</span>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{item.avatar}</div>
                        <span className="text-xs text-gray-600">{item.assignee.split(' ')[0]}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Layers size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No backlog items found</p>
            </div>
          )}

          <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500">{filtered.length} items · {filtered.reduce((s, i) => s + i.storyPoints, 0)} story points</span>
            <Link href="/agile-sprint" className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors">
              <Zap size={12} /> View Active Sprint
            </Link>
          </div>
        </div>
      </div>

      {/* Add Backlog Item Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add Backlog Item</h2>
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
                    {['Feature', 'Bug', 'Task', 'Epic', 'Change'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
                  <select value={itemForm.priority} onChange={e => setItemForm({ ...itemForm, priority: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Critical', 'High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project *</label>
                  <select value={itemForm.project} onChange={e => setItemForm({ ...itemForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select project...</option>
                    {projects.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Story Points</label>
                  <input type="number" placeholder="e.g. 5"
                    value={itemForm.storyPoints} onChange={e => setItemForm({ ...itemForm, storyPoints: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Assignee</label>
                  <input type="text" placeholder="Developer name"
                    value={itemForm.assignee} onChange={e => setItemForm({ ...itemForm, assignee: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Epic</label>
                  <select value={itemForm.epic} onChange={e => setItemForm({ ...itemForm, epic: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">No Epic</option>
                    {epics.map(e => <option key={e.id} value={e.title}>{e.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Tags (comma-separated)</label>
                  <input type="text" placeholder="e.g. api, backend"
                    value={itemForm.tags} onChange={e => setItemForm({ ...itemForm, tags: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
                  <textarea rows={2} placeholder="Detailed description of the work item..."
                    value={itemForm.description} onChange={e => setItemForm({ ...itemForm, description: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50 resize-none" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAddItem} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Add to Backlog
              </button>
              <button onClick={() => setShowAddItemModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeConfig[selectedItem.type]}`}>{selectedItem.type}</span>
                <span className="text-xs text-gray-400">{selectedItem.id}</span>
              </div>
              <button onClick={() => setSelectedItem(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{selectedItem.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{selectedItem.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Project', value: selectedItem.project },
                  { label: 'Assignee', value: selectedItem.assignee },
                  { label: 'Priority', value: selectedItem.priority },
                  { label: 'Status', value: selectedItem.status },
                  { label: 'Story Points', value: String(selectedItem.storyPoints) },
                  { label: 'Epic', value: selectedItem.epic || '—' },
                ].map(row => (
                  <div key={row.label} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-0.5">{row.label}</p>
                    <p className="text-sm font-medium text-gray-800">{row.value}</p>
                  </div>
                ))}
              </div>
              {selectedItem.tags.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={() => { toast.success(`${selectedItem.id} moved to sprint`); setSelectedItem(null); }}
                className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-green-700 transition-colors">
                <Zap size={14} /> Move to Sprint
              </button>
              <button onClick={() => setSelectedItem(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
