'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Ticket, Plus, Search, MessageSquare, Clock, CheckCircle, AlertCircle, XCircle, Send, Paperclip, X } from 'lucide-react';

interface HelpdeskTicket {
  id: string;
  title: string;
  category: 'HR' | 'IT' | 'Finance' | 'Admin' | 'Facilities';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  createdAt: string;
  updatedAt: string;
  description: string;
  comments: number;
}

const tickets: HelpdeskTicket[] = [
  { id: 'TKT-001', title: 'Laptop keyboard not working properly', category: 'IT', priority: 'High', status: 'In Progress', createdAt: '10 Apr 2025', updatedAt: '11 Apr 2025', description: 'Several keys on my laptop keyboard are not responding. Need replacement or repair.', comments: 3 },
  { id: 'TKT-002', title: 'Leave balance discrepancy for March', category: 'HR', priority: 'Medium', status: 'Open', createdAt: '08 Apr 2025', updatedAt: '08 Apr 2025', description: 'My leave balance shows 2 days less than expected after March. Please review.', comments: 1 },
  { id: 'TKT-003', title: 'Reimbursement pending for February travel', category: 'Finance', priority: 'Medium', status: 'Resolved', createdAt: '01 Mar 2025', updatedAt: '15 Mar 2025', description: 'Travel reimbursement of ₹3,500 for client visit on Feb 20 is still pending.', comments: 5 },
  { id: 'TKT-004', title: 'Office chair replacement request', category: 'Facilities', priority: 'Low', status: 'Closed', createdAt: '15 Feb 2025', updatedAt: '20 Feb 2025', description: 'My office chair is broken and needs replacement.', comments: 2 },
  { id: 'TKT-005', title: 'VPN access not working from home', category: 'IT', priority: 'Urgent', status: 'In Progress', createdAt: '11 Apr 2025', updatedAt: '11 Apr 2025', description: 'Unable to connect to company VPN since yesterday. Blocking all remote work.', comments: 4 },
  { id: 'TKT-006', title: 'Parking sticker renewal', category: 'Admin', priority: 'Low', status: 'Open', createdAt: '05 Apr 2025', updatedAt: '05 Apr 2025', description: 'My parking sticker expires on April 30. Need renewal process information.', comments: 0 },
];

const categoryColors: Record<string, string> = {
  HR: 'bg-purple-100 text-purple-700',
  IT: 'bg-blue-100 text-blue-700',
  Finance: 'bg-green-100 text-green-700',
  Admin: 'bg-amber-100 text-amber-700',
  Facilities: 'bg-orange-100 text-orange-700',
};

const priorityColors: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-600',
  Medium: 'bg-blue-100 text-blue-700',
  High: 'bg-amber-100 text-amber-700',
  Urgent: 'bg-red-100 text-red-700',
};

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Open: { color: 'text-blue-600', icon: AlertCircle },
  'In Progress': { color: 'text-amber-600', icon: Clock },
  Resolved: { color: 'text-green-600', icon: CheckCircle },
  Closed: { color: 'text-gray-500', icon: XCircle },
};

export default function TeamMemberHelpdeskPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<HelpdeskTicket | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newTicket, setNewTicket] = useState({ title: '', category: 'IT', priority: 'Medium', description: '' });
  const [comment, setComment] = useState('');

  const filtered = tickets.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'Open', count: tickets.filter(t => t.status === 'Open').length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'In Progress', count: tickets.filter(t => t.status === 'In Progress').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Resolved', count: tickets.filter(t => t.status === 'Resolved').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total', count: tickets.length, color: 'text-gray-700', bg: 'bg-gray-50' },
  ];

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Helpdesk</h1>
            <p className="text-sm text-gray-500 mt-0.5">Raise and track support tickets for HR, IT, Finance, Admin & Facilities</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} />
            Raise Ticket
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
              <p className="text-xs text-gray-600 mt-0.5">{stat.label} Tickets</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {['all', 'Open', 'In Progress', 'Resolved', 'Closed'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  statusFilter === s ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div className="space-y-3">
          {filtered.map((ticket) => {
            const statusCfg = statusConfig[ticket.status];
            const StatusIcon = statusCfg.icon;
            return (
              <div
                key={ticket.id}
                onClick={() => setSelectedTicket(ticket)}
                className="bg-white rounded-xl border border-gray-100 p-5 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-gray-400">{ticket.id}</span>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${categoryColors[ticket.category]}`}>
                        {ticket.category}
                      </span>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${priorityColors[ticket.priority]}`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">{ticket.title}</h3>
                    <p className="text-xs text-gray-500 line-clamp-1">{ticket.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className={`flex items-center gap-1.5 text-xs font-medium ${statusCfg.color}`}>
                      <StatusIcon size={13} />
                      {ticket.status}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <MessageSquare size={12} />
                        {ticket.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {ticket.updatedAt}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <Ticket size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No tickets found</p>
            </div>
          )}
        </div>

        {/* Ticket Detail Modal */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-gray-400">{selectedTicket.id}</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${categoryColors[selectedTicket.category]}`}>
                      {selectedTicket.category}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900">{selectedTicket.title}</h2>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Status', value: selectedTicket.status },
                    { label: 'Priority', value: selectedTicket.priority },
                    { label: 'Created', value: selectedTicket.createdAt },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                      <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">{selectedTicket.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Comments ({selectedTicket.comments})</h4>
                  <div className="space-y-3 mb-4">
                    {selectedTicket.comments > 0 && (
                      <div className="flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-blue-700">IT</span>
                        </div>
                        <div className="flex-1 bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-900">IT Support Team</span>
                            <span className="text-xs text-gray-400">Yesterday</span>
                          </div>
                          <p className="text-xs text-gray-600">We have received your ticket and are looking into it. Will update you shortly.</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-white">AM</span>
                    </div>
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        <Send size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* New Ticket Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Raise New Ticket</h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Title *</label>
                  <input
                    type="text"
                    placeholder="Brief description of the issue"
                    value={newTicket.title}
                    onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Category *</label>
                    <select
                      value={newTicket.category}
                      onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['HR', 'IT', 'Finance', 'Admin', 'Facilities'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Priority *</label>
                    <select
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['Low', 'Medium', 'High', 'Urgent'].map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Description *</label>
                  <textarea
                    rows={4}
                    placeholder="Provide detailed description of the issue..."
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
                <div className="flex items-center gap-2 p-3 border border-dashed border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <Paperclip size={15} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Attach files (screenshots, documents)</span>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                  >
                    Submit Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
