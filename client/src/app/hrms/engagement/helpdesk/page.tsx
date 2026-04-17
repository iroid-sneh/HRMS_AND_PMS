'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Plus, Search, Clock, CheckCircle2, AlertCircle, ArrowLeft, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const tickets = [
  { id: 'TKT-001', title: 'Laptop keyboard not working', category: 'IT', priority: 'High', status: 'Open', assignee: 'IT Team', createdBy: 'Priya Desai', createdOn: '12 Apr', sla: '4h', slaStatus: 'Breached' },
  { id: 'TKT-002', title: 'Salary slip for March not received', category: 'HR', priority: 'Medium', status: 'In Progress', assignee: 'Meera Joshi', createdBy: 'Amit Shah', createdOn: '11 Apr', sla: '24h', slaStatus: 'On Track' },
  { id: 'TKT-003', title: 'Office AC not cooling in cabin 3', category: 'Facilities', priority: 'Low', status: 'Open', assignee: 'Admin Team', createdBy: 'Ravi Patel', createdOn: '10 Apr', sla: '48h', slaStatus: 'On Track' },
  { id: 'TKT-004', title: 'Reimbursement claim pending for 2 weeks', category: 'Finance', priority: 'High', status: 'Resolved', assignee: 'Finance Team', createdBy: 'Kiran Mehta', createdOn: '05 Apr', sla: '24h', slaStatus: 'Resolved' },
  { id: 'TKT-005', title: 'Need access to production server', category: 'IT', priority: 'High', status: 'In Progress', assignee: 'Sanjay Verma', createdBy: 'Suresh Kumar', createdOn: '11 Apr', sla: '8h', slaStatus: 'On Track' },
  { id: 'TKT-006', title: 'Leave balance not updated after approval', category: 'HR', priority: 'Medium', status: 'Resolved', assignee: 'Meera Joshi', createdBy: 'Neha Gupta', createdOn: '08 Apr', sla: '24h', slaStatus: 'Resolved' },
  { id: 'TKT-007', title: 'Printer on 2nd floor not working', category: 'Facilities', priority: 'Low', status: 'Open', assignee: 'Admin Team', createdBy: 'Pooja Nair', createdOn: '12 Apr', sla: '48h', slaStatus: 'On Track' },
  { id: 'TKT-008', title: 'TDS certificate for FY 2025-26', category: 'Finance', priority: 'Medium', status: 'Open', assignee: 'Finance Team', createdBy: 'Anita Rao', createdOn: '09 Apr', sla: '48h', slaStatus: 'On Track' },
];

const categoryData = [
  { category: 'IT', open: 3, resolved: 5 },
  { category: 'HR', open: 2, resolved: 8 },
  { category: 'Finance', open: 2, resolved: 4 },
  { category: 'Facilities', open: 2, resolved: 3 },
  { category: 'Admin', open: 1, resolved: 2 },
];

const categories = ['All', 'IT', 'HR', 'Finance', 'Facilities', 'Admin'];
const statuses = ['All', 'Open', 'In Progress', 'Resolved'];

const priorityColors: Record<string, { bg: string; text: string }> = {
  High:   { bg: 'bg-red-50',    text: 'text-red-700' },
  Medium: { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Low:    { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

const statusColors: Record<string, { bg: string; text: string }> = {
  Open:        { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'In Progress': { bg: 'bg-amber-50', text: 'text-amber-700' },
  Resolved:    { bg: 'bg-green-50',  text: 'text-green-700' },
};

const slaColors: Record<string, { bg: string; text: string }> = {
  'On Track': { bg: 'bg-green-50',  text: 'text-green-700' },
  Breached:   { bg: 'bg-red-50',    text: 'text-red-700' },
  Resolved:   { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

export default function HelpdeskPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'IT', priority: 'Medium', description: '' });

  const filtered = tickets.filter(t => {
    const matchCat = categoryFilter === 'All' || t.category === categoryFilter;
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });

  const openCount = tickets.filter(t => t.status === 'Open').length;
  const inProgressCount = tickets.filter(t => t.status === 'In Progress').length;
  const resolvedCount = tickets.filter(t => t.status === 'Resolved').length;
  const breachedCount = tickets.filter(t => t.slaStatus === 'Breached').length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/engagement" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Engagement / Helpdesk</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Internal Helpdesk</h1>
            <p className="text-sm text-gray-500 mt-0.5">IT, HR, Finance, Facilities & Admin support tickets</p>
          </div>
          <button className="btn-primary text-sm" onClick={() => setShowForm(!showForm)}>
            <Plus size={14} /> Raise Ticket
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Tickets', value: openCount, icon: AlertCircle, color: 'blue' },
            { label: 'In Progress', value: inProgressCount, icon: Clock, color: 'amber' },
            { label: 'Resolved', value: resolvedCount, icon: CheckCircle2, color: 'green' },
            { label: 'SLA Breached', value: breachedCount, icon: AlertCircle, color: 'red' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:  { badge: 'bg-blue-100 text-blue-600',   text: 'text-blue-700' },
              amber: { badge: 'bg-amber-100 text-amber-600', text: 'text-amber-700' },
              green: { badge: 'bg-green-100 text-green-600', text: 'text-green-700' },
              red:   { badge: 'bg-red-100 text-red-600',     text: 'text-red-700' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Raise Ticket Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Raise New Ticket</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Issue Title *</label>
                <input type="text" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Briefly describe your issue..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Category</label>
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {['IT', 'HR', 'Finance', 'Facilities', 'Admin'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Priority</label>
                <select value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {['Low', 'Medium', 'High'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  placeholder="Provide more details about the issue..." />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={() => { toast.success('Ticket raised successfully! TKT-009 created.'); setShowForm(false); setForm({ title: '', category: 'IT', priority: 'Medium', description: '' }); }}>
                Submit Ticket
              </button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ticket List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search tickets..." value={search} onChange={e => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                {statuses.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-50 bg-gray-50/50">
                <p className="text-xs font-semibold text-gray-500">{filtered.length} tickets</p>
              </div>
              <div className="divide-y divide-gray-50">
                {filtered.map(ticket => {
                  const pc = priorityColors[ticket.priority];
                  const sc = statusColors[ticket.status];
                  const slac = slaColors[ticket.slaStatus];
                  return (
                    <div key={ticket.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono text-gray-400">{ticket.id}</span>
                          <span className={`status-badge text-[10px] ${pc.bg} ${pc.text}`}>{ticket.priority}</span>
                          <span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{ticket.category}</span>
                        </div>
                        <p className="text-sm font-medium text-gray-800 truncate">{ticket.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] text-gray-400">by {ticket.createdBy}</span>
                          <span className="text-[10px] text-gray-400">{ticket.createdOn}</span>
                          <span className="text-[10px] text-gray-400">→ {ticket.assignee}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{ticket.status}</span>
                        <span className={`status-badge text-[10px] ${slac.bg} ${slac.text}`}>SLA: {ticket.slaStatus}</span>
                        <div className="flex items-center gap-1 mt-1">
                          {ticket.status !== 'Resolved' && (
                            <button className="text-xs text-green-600 hover:text-green-700 font-medium" onClick={() => toast.success(`Ticket ${ticket.id} resolved`)}>Resolve</button>
                          )}
                          <button className="p-1 rounded hover:bg-gray-100 text-gray-400" onClick={() => toast.success(`Opening ${ticket.id}`)}><ChevronRight size={13} /></button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Analytics */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Tickets by Category</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={categoryData} barSize={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="open" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Open" />
                  <Bar dataKey="resolved" fill="#10b981" radius={[3, 3, 0, 0]} name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">SLA Summary</h3>
              <div className="space-y-3">
                {[
                  { label: 'IT (4h SLA)', onTrack: 2, breached: 1 },
                  { label: 'HR (24h SLA)', onTrack: 3, breached: 0 },
                  { label: 'Finance (48h SLA)', onTrack: 2, breached: 0 },
                  { label: 'Facilities (48h SLA)', onTrack: 2, breached: 0 },
                ].map((sla, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">{sla.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-green-600 font-medium">{sla.onTrack} ok</span>
                      {sla.breached > 0 && <span className="text-[10px] text-red-500 font-medium">{sla.breached} breached</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { label: 'View All Open Tickets', action: () => setStatusFilter('Open') },
                  { label: 'View SLA Breaches', action: () => toast.info('Filtering SLA breaches') },
                  { label: 'Export Helpdesk Report', action: () => toast.success('Report exported') },
                  { label: 'Configure SLA Rules', action: () => toast.success('SLA configuration opened') },
                ].map((item, i) => (
                  <button key={i} onClick={item.action}
                    className="w-full text-left flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-600 hover:text-blue-600">
                    {item.label}
                    <ChevronRight size={13} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
