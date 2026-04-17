'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

import { Plus, Download, GitBranch, CheckCircle2, XCircle, Clock, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

const changeRequests = [
  { id: 'cr-001', title: 'Add multi-currency support to checkout', project: 'StyleNest E-commerce', projectId: 'proj-004', requestedBy: 'Meera Kapoor', requestedOn: '08 Apr 2026', priority: 'High', impact: 'High', estimatedHours: 24, status: 'Approved', approvedBy: 'Anita Rao', notes: 'Client requested support for USD, EUR, GBP. Requires payment gateway update.' },
  { id: 'cr-002', title: 'Real-time GPS tracking for drivers', project: 'TruckNow – Flutter App', projectId: 'proj-001', requestedBy: 'Vikram Nair', requestedOn: '05 Apr 2026', priority: 'High', impact: 'High', estimatedHours: 40, status: 'In Review', approvedBy: null, notes: 'New feature request. Requires Google Maps integration and background service.' },
  { id: 'cr-003', title: 'Export reports to Excel format', project: 'FinEdge Analytics', projectId: 'proj-005', requestedBy: 'Rahul Bajaj', requestedOn: '03 Apr 2026', priority: 'Medium', impact: 'Low', estimatedHours: 8, status: 'Approved', approvedBy: 'Anita Rao', notes: 'Simple export feature. XLSX format using existing data.' },
  { id: 'cr-004', title: 'Add biometric login support', project: 'HealthSync Mobile', projectId: 'proj-003', requestedBy: 'Dr. Anita Rao', requestedOn: '01 Apr 2026', priority: 'Medium', impact: 'Medium', estimatedHours: 16, status: 'Completed', approvedBy: 'Anita Rao', notes: 'Face ID and fingerprint support for iOS and Android.' },
  { id: 'cr-005', title: 'Redesign dashboard with new branding', project: 'LogiTrack Admin Panel', projectId: 'proj-002', requestedBy: 'Sanjay Mehta', requestedOn: '10 Apr 2026', priority: 'Low', impact: 'Medium', estimatedHours: 32, status: 'Rejected', approvedBy: 'Anita Rao', notes: 'Rejected — out of scope for current milestone. Deferred to v2.0.' },
  { id: 'cr-006', title: 'Push notification for order updates', project: 'StyleNest E-commerce', projectId: 'proj-004', requestedBy: 'Meera Kapoor', requestedOn: '11 Apr 2026', priority: 'High', impact: 'High', estimatedHours: 20, status: 'Pending', approvedBy: null, notes: 'Firebase Cloud Messaging integration needed.' },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  Approved: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle2 },
  'In Review': { bg: 'bg-blue-50', text: 'text-blue-700', icon: Clock },
  Completed: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle2 },
  Rejected: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
  Pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

export default function ChangeRequestsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', project: '', requestedBy: '', priority: 'Medium', estimatedHours: '', notes: '' });

  const filtered = changeRequests.filter(cr => filterStatus === 'All' || cr.status === filterStatus);
  const selectedCR = changeRequests.find(cr => cr.id === selected);

  const handleSubmit = () => {
    if (!form.title || !form.project) { toast.error('Please fill required fields'); return; }
    toast.success('Change request submitted for review');
    setShowForm(false);
    setForm({ title: '', project: '', requestedBy: '', priority: 'Medium', estimatedHours: '', notes: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Project Management / Change Requests</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Change Requests</h1>
            <p className="text-sm text-gray-500 mt-0.5">6 requests · 2 pending approval</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="input-field text-sm w-36" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              {['All', 'Pending', 'In Review', 'Approved', 'Completed', 'Rejected'].map(s => <option key={s}>{s}</option>)}
            </select>
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> New CR</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total CRs', value: '6', sub: 'All projects', icon: GitBranch, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Pending Review', value: '2', sub: 'Awaiting decision', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Approved', value: '2', sub: '140 hrs added', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Est. Hours (Open)', value: '84h', sub: 'Pending + In Review', icon: DollarSign, color: 'text-violet-600', bg: 'bg-violet-50' },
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

        {/* New CR Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Submit Change Request</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Change Title *</label>
                <input className="input-field text-sm" placeholder="Brief description of the change" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Project *</label>
                <input className="input-field text-sm" placeholder="Project name" value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Requested By</label>
                <input className="input-field text-sm" placeholder="Client or stakeholder name" value={form.requestedBy} onChange={e => setForm({ ...form, requestedBy: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Priority</label>
                <select className="input-field text-sm" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                  {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Estimated Hours</label>
                <input className="input-field text-sm" placeholder="e.g. 16" value={form.estimatedHours} onChange={e => setForm({ ...form, estimatedHours: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Notes / Description</label>
                <textarea className="input-field text-sm h-20 resize-none" placeholder="Detailed description of the change request..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleSubmit}>Submit CR</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* CR List */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Change Request', 'Project', 'Priority', 'Est. Hours', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(row => {
                    const sc = statusConfig[row.status];
                    return (
                      <tr key={row.id} className={`hover:bg-gray-50/50 cursor-pointer ${selected === row.id ? 'bg-blue-50/30' : ''}`} onClick={() => setSelected(row.id === selected ? null : row.id)}>
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900 text-sm">{row.title}</p>
                          <p className="text-xs text-gray-400">{row.requestedBy} · {row.requestedOn}</p>
                        </td>
                        <td className="px-4 py-3 text-gray-600 text-xs">{row.project}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[row.priority]}`}>{row.priority}</span></td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{row.estimatedHours}h</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${sc.bg} ${sc.text}`}>
                            <sc.icon size={11} />{row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {(row.status === 'Pending' || row.status === 'In Review') && (
                            <div className="flex items-center gap-1">
                              <button className="text-xs text-green-600 hover:underline" onClick={e => { e.stopPropagation(); toast.success(`CR approved: ${row.title}`); }}>Approve</button>
                              <span className="text-gray-300">·</span>
                              <button className="text-xs text-red-500 hover:underline" onClick={e => { e.stopPropagation(); toast.error(`CR rejected: ${row.title}`); }}>Reject</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail Panel */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            {selectedCR ? (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[selectedCR.status].bg} ${statusConfig[selectedCR.status].text}`}>{selectedCR.status}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[selectedCR.priority]}`}>{selectedCR.priority}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{selectedCR.title}</h3>
                  <p className="text-xs text-blue-600 mt-0.5">{selectedCR.project}</p>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { label: 'Requested By', value: selectedCR.requestedBy },
                    { label: 'Requested On', value: selectedCR.requestedOn },
                    { label: 'Est. Hours', value: `${selectedCR.estimatedHours}h` },
                    { label: 'Impact', value: selectedCR.impact },
                    { label: 'Approved By', value: selectedCR.approvedBy || '—' },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="font-medium text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Notes</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedCR.notes}</p>
                </div>
                {(selectedCR.status === 'Pending' || selectedCR.status === 'In Review') && (
                  <div className="flex gap-2">
                    <button className="btn-primary text-xs flex-1" onClick={() => toast.success('CR approved')}>Approve</button>
                    <button className="btn-secondary text-xs flex-1" onClick={() => toast.error('CR rejected')}>Reject</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <GitBranch size={32} className="text-gray-200 mb-2" />
                <p className="text-sm text-gray-400">Select a change request to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
