'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

import { Plus, Download, Bug, AlertTriangle, CheckCircle2, Clock, Search, X, Check } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

const bugs = [
  { id: 'bug-001', title: 'App crashes on GPS location fetch', project: 'TruckNow – Flutter App', projectId: 'proj-001', platform: 'Flutter', severity: 'Critical', priority: 'High', assignee: 'Priya Desai', reporter: 'Ravi Patel', reportedOn: '11 Apr 2026', dueDate: '13 Apr 2026', status: 'Open', buildNo: 'v3.1.2', environment: 'Staging', reopened: 0 },
  { id: 'bug-002', title: 'Payment gateway timeout on slow network', project: 'StyleNest E-commerce', projectId: 'proj-004', platform: 'Android', severity: 'High', priority: 'High', assignee: 'Karan Joshi', reporter: 'Ravi Patel', reportedOn: '10 Apr 2026', dueDate: '14 Apr 2026', status: 'In Progress', buildNo: 'v2.4.1', environment: 'Staging', reopened: 1 },
  { id: 'bug-003', title: 'Dashboard charts not loading on Safari', project: 'FinEdge Analytics', projectId: 'proj-005', platform: 'Web', severity: 'Medium', priority: 'Medium', assignee: 'Amit Shah', reporter: 'Rahul Bajaj', reportedOn: '09 Apr 2026', dueDate: '15 Apr 2026', status: 'Open', buildNo: 'v5.0.0', environment: 'Production', reopened: 0 },
  { id: 'bug-004', title: 'Biometric login fails on Android 14', project: 'HealthSync Mobile', projectId: 'proj-003', platform: 'Android', severity: 'High', priority: 'High', assignee: 'Priya Desai', reporter: 'Ravi Patel', reportedOn: '08 Apr 2026', dueDate: '12 Apr 2026', status: 'Fixed', buildNo: 'v1.8.0', environment: 'Staging', reopened: 0 },
  { id: 'bug-005', title: 'User list pagination broken', project: 'LogiTrack Admin Panel', projectId: 'proj-002', platform: 'Web', severity: 'Low', priority: 'Low', assignee: 'Rohan Verma', reporter: 'Sanjay Mehta', reportedOn: '07 Apr 2026', dueDate: '20 Apr 2026', status: 'Open', buildNo: 'v1.2.0', environment: 'Development', reopened: 0 },
  { id: 'bug-006', title: 'Notification not received on iOS 17', project: 'TruckNow – Flutter App', projectId: 'proj-001', platform: 'iOS', severity: 'High', priority: 'High', assignee: 'Priya Desai', reporter: 'Ravi Patel', reportedOn: '06 Apr 2026', dueDate: '11 Apr 2026', status: 'Closed', buildNo: 'v3.1.1', environment: 'Production', reopened: 2 },
  { id: 'bug-007', title: 'Export to PDF missing header logo', project: 'FinEdge Analytics', projectId: 'proj-005', platform: 'Web', severity: 'Low', priority: 'Low', assignee: 'Amit Shah', reporter: 'Rahul Bajaj', reportedOn: '05 Apr 2026', dueDate: '18 Apr 2026', status: 'Open', buildNo: 'v5.0.0', environment: 'Production', reopened: 0 },
];

const severityData = [
  { name: 'Critical', value: 1, color: '#ef4444' },
  { name: 'High', value: 3, color: '#f97316' },
  { name: 'Medium', value: 1, color: '#f59e0b' },
  { name: 'Low', value: 2, color: '#10b981' },
];

const projectBugData = [
  { project: 'TruckNow', open: 2, fixed: 1 },
  { project: 'StyleNest', open: 1, fixed: 0 },
  { project: 'FinEdge', open: 2, fixed: 0 },
  { project: 'HealthSync', open: 0, fixed: 1 },
  { project: 'LogiTrack', open: 1, fixed: 0 },
];

const severityColors: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
};

const statusConfig: Record<string, { bg: string; text: string }> = {
  Open: { bg: 'bg-red-50', text: 'text-red-700' },
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700' },
  Fixed: { bg: 'bg-green-50', text: 'text-green-700' },
  Closed: { bg: 'bg-gray-100', text: 'text-gray-600' },
  Reopened: { bg: 'bg-orange-50', text: 'text-orange-700' },
};

const platformColors: Record<string, string> = {
  Flutter: 'bg-cyan-100 text-cyan-700',
  iOS: 'bg-blue-100 text-blue-700',
  Android: 'bg-green-100 text-green-700',
  Web: 'bg-orange-100 text-orange-700',
};

export default function BugTrackerPage() {
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', project: '', platform: 'Web', severity: 'Medium', assignee: '', buildNo: '', description: '' });
  const [assignBug, setAssignBug] = useState<typeof bugs[0] | null>(null);
  const [assignForm, setAssignForm] = useState({ assignee: '', priority: 'High', dueDate: '', notes: '' });
  const [selectedBug, setSelectedBug] = useState<typeof bugs[0] | null>(null);

  const filtered = bugs.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.project.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = filterSeverity === 'All' || b.severity === filterSeverity;
    const matchStatus = filterStatus === 'All' || b.status === filterStatus;
    return matchSearch && matchSeverity && matchStatus;
  });

  const handleReport = () => {
    if (!form.title || !form.project) { toast.error('Please fill required fields'); return; }
    toast.success('Bug reported successfully');
    setShowForm(false);
    setForm({ title: '', project: '', platform: 'Web', severity: 'Medium', assignee: '', buildNo: '', description: '' });
  };

  const handleAssign = () => {
    if (!assignForm.assignee) { toast.error('Please select an assignee'); return; }
    toast.success(`Bug assigned to ${assignForm.assignee}`);
    setAssignBug(null);
    setAssignForm({ assignee: '', priority: 'High', dueDate: '', notes: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Project Management / Bug Tracker</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Bug Tracker</h1>
            <p className="text-sm text-gray-500 mt-0.5">7 bugs · 1 critical · 3 high severity</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Bug report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> Report Bug</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Bugs', value: '5', sub: '1 critical', icon: Bug, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'In Progress', value: '1', sub: 'Being fixed', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Fixed (Apr)', value: '1', sub: 'Resolved', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Reopened', value: '1', sub: 'Quality concern', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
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

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Bugs by Project</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={projectBugData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="project" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="open" name="Open" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fixed" name="Fixed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Severity Distribution</h3>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="60%" height={160}>
                <PieChart>
                  <Pie data={severityData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value">
                    {severityData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {severityData.map(d => (
                  <div key={d.name} className="flex items-center gap-2 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-gray-600">{d.name}</span>
                    <span className="font-bold text-gray-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Report Bug Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Report Bug</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Bug Title *</label>
                <input className="input-field text-sm" placeholder="Brief description of the bug" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Project *</label>
                <input className="input-field text-sm" placeholder="Project name" value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Platform</label>
                <select className="input-field text-sm" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}>
                  {['Web', 'iOS', 'Android', 'Flutter', 'API', 'Other'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Severity</label>
                <select className="input-field text-sm" value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
                  {['Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Assign To</label>
                <input className="input-field text-sm" placeholder="Developer name" value={form.assignee} onChange={e => setForm({ ...form, assignee: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Build Number</label>
                <input className="input-field text-sm" placeholder="e.g. v3.1.2" value={form.buildNo} onChange={e => setForm({ ...form, buildNo: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Steps to Reproduce</label>
                <textarea className="input-field text-sm h-20 resize-none" placeholder="Describe steps to reproduce the bug..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleReport}>Report Bug</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Filters + Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input className="input-field text-sm pl-8" placeholder="Search bugs..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input-field text-sm w-32" value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
              {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="input-field text-sm w-36" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              {['All', 'Open', 'In Progress', 'Fixed', 'Closed'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{['Bug', 'Project', 'Platform', 'Severity', 'Assignee', 'Build', 'Reopened', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3">
                      <button className="text-left" onClick={() => setSelectedBug(row)}>
                        <p className="font-medium text-gray-900 text-sm hover:text-blue-600 transition-colors">{row.title}</p>
                        <p className="text-xs text-gray-400">{row.reporter} · {row.reportedOn}</p>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{row.project}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${platformColors[row.platform] || 'bg-gray-100 text-gray-600'}`}>{row.platform}</span></td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${severityColors[row.severity]}`}>{row.severity}</span></td>
                    <td className="px-4 py-3 text-gray-700">{row.assignee}</td>
                    <td className="px-4 py-3 text-gray-500 font-mono text-xs">{row.buildNo}</td>
                    <td className="px-4 py-3">
                      {row.reopened > 0 ? <span className="text-xs font-bold text-orange-600">{row.reopened}x</span> : <span className="text-xs text-gray-400">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[row.status]?.bg} ${statusConfig[row.status]?.text}`}>{row.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {row.status === 'Open' && (
                          <button className="text-xs text-blue-600 hover:underline font-medium"
                            onClick={() => { setAssignBug(row); setAssignForm({ assignee: row.assignee, priority: row.priority, dueDate: row.dueDate, notes: '' }); }}>
                            Assign
                          </button>
                        )}
                        {row.status === 'Fixed' && <button className="text-xs text-green-600 hover:underline" onClick={() => toast.success('Bug closed')}>Close</button>}
                        {row.status === 'Fixed' && <button className="text-xs text-orange-500 hover:underline" onClick={() => toast.error('Bug reopened')}>Reopen</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Assign Bug Modal */}
      {assignBug && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Assign Bug</h2>
                <p className="text-xs text-gray-500 mt-0.5 truncate max-w-xs">{assignBug.title}</p>
              </div>
              <button onClick={() => setAssignBug(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Project</span>
                  <span className="font-medium text-gray-800">{assignBug.project}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Severity</span>
                  <span className={`px-2 py-0.5 rounded-full font-medium ${severityColors[assignBug.severity]}`}>{assignBug.severity}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Build</span>
                  <span className="font-mono font-medium text-gray-800">{assignBug.buildNo}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Assign To *</label>
                  <select value={assignForm.assignee} onChange={e => setAssignForm({ ...assignForm, assignee: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select developer...</option>
                    {['Priya Desai', 'Suresh Kumar', 'Karan Joshi', 'Amit Shah', 'Rohan Verma', 'Sneha Patil'].map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
                  <select value={assignForm.priority} onChange={e => setAssignForm({ ...assignForm, priority: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Critical', 'High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Fix By Date</label>
                  <input type="date" value={assignForm.dueDate} onChange={e => setAssignForm({ ...assignForm, dueDate: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Notes for Developer</label>
                  <textarea rows={2} placeholder="Additional context or reproduction steps..."
                    value={assignForm.notes} onChange={e => setAssignForm({ ...assignForm, notes: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50 resize-none" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleAssign} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Assign Bug
              </button>
              <button onClick={() => setAssignBug(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Bug Detail Modal */}
      {selectedBug && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${severityColors[selectedBug.severity]}`}>{selectedBug.severity}</span>
                <span className="text-xs text-gray-400">{selectedBug.id}</span>
              </div>
              <button onClick={() => setSelectedBug(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{selectedBug.title}</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Project', value: selectedBug.project },
                  { label: 'Platform', value: selectedBug.platform },
                  { label: 'Assignee', value: selectedBug.assignee },
                  { label: 'Reporter', value: selectedBug.reporter },
                  { label: 'Build', value: selectedBug.buildNo },
                  { label: 'Environment', value: selectedBug.environment },
                  { label: 'Reported On', value: selectedBug.reportedOn },
                  { label: 'Due Date', value: selectedBug.dueDate },
                ].map(row => (
                  <div key={row.label} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-0.5">{row.label}</p>
                    <p className="text-sm font-medium text-gray-800">{row.value}</p>
                  </div>
                ))}
              </div>
              {selectedBug.reopened > 0 && (
                <div className="bg-orange-50 border border-orange-100 rounded-lg p-3">
                  <p className="text-xs text-orange-700 font-medium">⚠️ This bug has been reopened {selectedBug.reopened} time(s)</p>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              {selectedBug.status === 'Open' && (
                <button onClick={() => { setSelectedBug(null); setAssignBug(selectedBug); setAssignForm({ assignee: selectedBug.assignee, priority: selectedBug.priority, dueDate: selectedBug.dueDate, notes: '' }); }}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                  Assign to Developer
                </button>
              )}
              <button onClick={() => setSelectedBug(null)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
