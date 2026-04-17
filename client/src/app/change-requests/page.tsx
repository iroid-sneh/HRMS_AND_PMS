'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Search, GitBranch, CheckCircle2, Clock, AlertTriangle, X, Edit2 } from 'lucide-react';

interface ChangeRequest {
  id: string;
  title: string;
  project: string;
  requestedBy: string;
  avatar: string;
  type: 'Scope Addition' | 'Scope Reduction' | 'Timeline Change' | 'Budget Change' | 'Tech Change';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending Approval' | 'Approved' | 'Rejected' | 'In Progress' | 'Implemented';
  impact: { hours: number; cost: number; days: number };
  raised: string;
  approvedBy?: string;
  description: string;
  justification: string;
}

const changeRequests: ChangeRequest[] = [
  {
    id: 'CR-001', title: 'Add multi-language support (Hindi & Tamil) to mobile app', project: 'StyleNest',
    requestedBy: 'StyleNest Client', avatar: 'SC', type: 'Scope Addition', priority: 'High',
    status: 'Pending Approval', impact: { hours: 80, cost: 68000, days: 14 },
    raised: '10 Apr 2026', description: 'Client wants to add Hindi and Tamil language support to the mobile app for regional market expansion.',
    justification: 'Required for Q3 regional launch. Estimated 80 additional hours across iOS, Android, and Backend teams.'
  },
  {
    id: 'CR-002', title: 'Integrate WhatsApp Business API for order notifications', project: 'StyleNest',
    requestedBy: 'Rahul Kapoor', avatar: 'RK', type: 'Scope Addition', priority: 'Medium',
    status: 'Approved', impact: { hours: 40, cost: 34000, days: 7 }, raised: '05 Apr 2026',
    approvedBy: 'StyleNest Client', description: 'Replace SMS notifications with WhatsApp Business API for better delivery rates and cost savings.',
    justification: 'WhatsApp has 95% open rate vs 30% for SMS. Will reduce notification costs by 60%.'
  },
  {
    id: 'CR-003', title: 'Remove social login (Google/Facebook) from MVP scope', project: 'StyleNest',
    requestedBy: 'Rahul Kapoor', avatar: 'RK', type: 'Scope Reduction', priority: 'Low',
    status: 'Approved', impact: { hours: -24, cost: -20400, days: -5 }, raised: '28 Mar 2026',
    approvedBy: 'StyleNest Client', description: 'Defer social login to Phase 2 to meet current milestone deadline. Email/phone login sufficient for MVP.',
    justification: 'Saves 24 hours and reduces complexity. Social login can be added in Phase 2 post-launch.'
  },
  {
    id: 'CR-004', title: 'Extend project timeline by 3 weeks for admin panel completion', project: 'StyleNest',
    requestedBy: 'Rahul Kapoor', avatar: 'RK', type: 'Timeline Change', priority: 'High',
    status: 'Pending Approval', impact: { hours: 0, cost: 0, days: 21 }, raised: '11 Apr 2026',
    description: 'Admin panel scope has grown significantly. Need 3 additional weeks to deliver all requested features.',
    justification: 'Client added 3 new modules to admin panel post-sign-off. Timeline extension required to maintain quality.'
  },
  {
    id: 'CR-005', title: 'Switch from REST to GraphQL for mobile API layer', project: 'HealthSync',
    requestedBy: 'Amit Shah', avatar: 'AS', type: 'Tech Change', priority: 'Medium',
    status: 'Rejected', impact: { hours: 60, cost: 49200, days: 10 }, raised: '20 Mar 2026',
    description: 'Propose migrating mobile API from REST to GraphQL for better performance and flexibility.',
    justification: 'GraphQL would reduce over-fetching by 40% and improve app performance. However, requires significant refactoring.'
  },
  {
    id: 'CR-006', title: 'Add real-time driver location sharing with customers', project: 'TruckNow',
    requestedBy: 'TruckNow Client', avatar: 'TC', type: 'Scope Addition', priority: 'High',
    status: 'In Progress', impact: { hours: 56, cost: 46480, days: 10 }, raised: '01 Apr 2026',
    approvedBy: 'Rahul Kapoor', description: 'Add live driver location tracking visible to customers in the customer-facing app.',
    justification: 'Key differentiator from competitors. Customer satisfaction will improve significantly.'
  },
  {
    id: 'CR-007', title: 'Increase budget for additional QA automation framework', project: 'FinEdge',
    requestedBy: 'Suresh Kumar', avatar: 'SK', type: 'Budget Change', priority: 'Medium',
    status: 'Implemented', impact: { hours: 32, cost: 29120, days: 0 }, raised: '15 Mar 2026',
    approvedBy: 'Rahul Kapoor', description: 'Set up Playwright automation framework for regression testing. One-time investment.',
    justification: 'Will save 20+ hours per sprint in manual regression testing. ROI in 3 sprints.'
  },
  {
    id: 'CR-008', title: 'Add dark mode support to web and mobile apps', project: 'StyleNest',
    requestedBy: 'StyleNest Client', avatar: 'SC', type: 'Scope Addition', priority: 'Low',
    status: 'Approved', impact: { hours: 48, cost: 40800, days: 8 }, raised: '08 Apr 2026',
    approvedBy: 'Rahul Kapoor', description: 'Implement dark mode theme across all platforms for better user experience.',
    justification: 'High user demand. 60% of users prefer dark mode. Will improve app store ratings.'
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  'Pending Approval': { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Approved':         { bg: 'bg-green-50',  text: 'text-green-700' },
  'Rejected':         { bg: 'bg-red-50',    text: 'text-red-700' },
  'In Progress':      { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Implemented':      { bg: 'bg-violet-50', text: 'text-violet-700' },
};

const typeColors: Record<string, { bg: string; text: string }> = {
  'Scope Addition':  { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Scope Reduction': { bg: 'bg-green-50',  text: 'text-green-700' },
  'Timeline Change': { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Budget Change':   { bg: 'bg-violet-50', text: 'text-violet-700' },
  'Tech Change':     { bg: 'bg-orange-50', text: 'text-orange-700' },
};

const priorityColors: Record<string, { bg: string; text: string }> = {
  High:   { bg: 'bg-red-100',    text: 'text-red-700' },
  Medium: { bg: 'bg-amber-100',  text: 'text-amber-700' },
  Low:    { bg: 'bg-gray-100',   text: 'text-gray-500' },
};

export default function ChangeRequestPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterProject, setFilterProject] = useState('All');
  const [selectedCR, setSelectedCR] = useState<ChangeRequest | null>(null);
  const [crStatuses, setCrStatuses] = useState<Record<string, ChangeRequest['status']>>({});

  const getStatus = (cr: ChangeRequest): ChangeRequest['status'] => crStatuses[cr.id] || cr.status;

  const filtered = changeRequests.filter(cr => {
    const matchSearch = cr.title.toLowerCase().includes(search.toLowerCase()) || cr.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || getStatus(cr) === filterStatus;
    const matchProject = filterProject === 'All' || cr.project === filterProject;
    return matchSearch && matchStatus && matchProject;
  });

  const projects = ['All', ...Array.from(new Set(changeRequests.map(cr => cr.project)))];
  const statuses = ['All', ...Object.keys(statusColors)];

  const updateStatus = (id: string, newStatus: ChangeRequest['status']) => {
    setCrStatuses(prev => ({ ...prev, [id]: newStatus }));
    toast.success(`Change request ${newStatus.toLowerCase()}`);
  };

  const totalImpactHours = changeRequests.filter(cr => cr.status === 'Approved' || cr.status === 'In Progress' || cr.status === 'Implemented').reduce((s, cr) => s + cr.impact.hours, 0);
  const totalImpactCost = changeRequests.filter(cr => cr.status === 'Approved' || cr.status === 'In Progress' || cr.status === 'Implemented').reduce((s, cr) => s + cr.impact.cost, 0);

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Change Request Management
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Scope changes, timeline adjustments & approval workflows · All Projects</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Filter panel opened')}>
              <GitBranch size={14} /> Change Log
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New change request form opened')}>
              <Plus size={14} /> New CR
            </button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Total CRs', value: changeRequests.length, color: 'gray' },
            { label: 'Pending Approval', value: changeRequests.filter(cr => cr.status === 'Pending Approval').length, color: 'amber' },
            { label: 'Approved', value: changeRequests.filter(cr => cr.status === 'Approved' || cr.status === 'In Progress').length, color: 'green' },
            { label: 'Implemented', value: changeRequests.filter(cr => cr.status === 'Implemented').length, color: 'violet' },
            { label: 'Rejected', value: changeRequests.filter(cr => cr.status === 'Rejected').length, color: 'red' },
          ].map((kpi, i) => {
            const colorMap: Record<string, string> = {
              gray: 'text-gray-700', amber: 'text-amber-700', green: 'text-green-700', violet: 'text-violet-700', red: 'text-red-700',
            };
            return (
              <div key={i} className="metric-card">
                <p className={`text-2xl font-bold tabular-nums ${colorMap[kpi.color]}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
              </div>
            );
          })}
        </div>

        {/* Impact Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Clock size={18} className="text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-amber-700 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>+{totalImpactHours}h</p>
              <p className="text-xs text-amber-600">Total approved scope addition hours</p>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
              <GitBranch size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-blue-700 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>₹{(totalImpactCost / 1000).toFixed(0)}K</p>
              <p className="text-xs text-blue-600">Additional revenue from approved CRs</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search change requests..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
          <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white text-gray-700">
            {projects.map(p => <option key={p} value={p}>{p === 'All' ? 'All Projects' : p}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white text-gray-700">
            {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>

        {/* CR Cards */}
        <div className="space-y-3">
          {filtered.map(cr => {
            const sc = statusColors[getStatus(cr)] || statusColors['Pending Approval'];
            const tc = typeColors[cr.type] || typeColors['Scope Addition'];
            const pc = priorityColors[cr.priority] || priorityColors['Medium'];
            const isPositiveImpact = cr.impact.hours > 0;
            return (
              <div key={cr.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedCR(cr)}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-mono text-gray-400">{cr.id}</span>
                      <span className={`status-badge text-[10px] ${tc.bg} ${tc.text}`}>{cr.type}</span>
                      <span className={`status-badge text-[10px] ${pc.bg} ${pc.text}`}>{cr.priority}</span>
                      <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{getStatus(cr)}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{cr.title}</h3>
                    <p className="text-xs text-gray-500 mb-3">{cr.description}</p>

                    {/* Impact */}
                    <div className="flex items-center gap-4 flex-wrap">
                      {cr.impact.hours !== 0 && (
                        <div className="flex items-center gap-1.5">
                          <Clock size={11} className={isPositiveImpact ? 'text-amber-500' : 'text-green-500'} />
                          <span className={`text-xs font-medium ${isPositiveImpact ? 'text-amber-700' : 'text-green-700'}`}>
                            {isPositiveImpact ? '+' : ''}{cr.impact.hours}h effort
                          </span>
                        </div>
                      )}
                      {cr.impact.cost !== 0 && (
                        <div className="flex items-center gap-1.5">
                          <span className={`text-xs font-medium ${cr.impact.cost > 0 ? 'text-blue-700' : 'text-green-700'}`}>
                            {cr.impact.cost > 0 ? '+' : ''}₹{(Math.abs(cr.impact.cost) / 1000).toFixed(0)}K cost
                          </span>
                        </div>
                      )}
                      {cr.impact.days !== 0 && (
                        <div className="flex items-center gap-1.5">
                          <AlertTriangle size={11} className={cr.impact.days > 0 ? 'text-amber-500' : 'text-green-500'} />
                          <span className={`text-xs font-medium ${cr.impact.days > 0 ? 'text-amber-700' : 'text-green-700'}`}>
                            {cr.impact.days > 0 ? '+' : ''}{cr.impact.days} days timeline
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0 text-right space-y-2">
                    <div className="flex items-center gap-2 justify-end">
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <span className="text-white text-[9px] font-semibold">{cr.avatar}</span>
                      </div>
                      <span className="text-xs text-gray-600">{cr.requestedBy}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Raised: {cr.raised}</p>
                    {cr.approvedBy && <p className="text-[10px] text-green-600">Approved by: {cr.approvedBy}</p>}
                    <p className="text-xs font-medium text-blue-600">{cr.project}</p>
                  </div>
                </div>

                {/* Actions */}
                {getStatus(cr) === 'Pending Approval' && (
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50" onClick={e => e.stopPropagation()}>
                    <button
                      className="btn-primary text-xs bg-green-600 hover:bg-green-700"
                      onClick={() => updateStatus(cr.id, 'Approved')}
                    >
                      <CheckCircle2 size={12} /> Approve
                    </button>
                    <button
                      className="btn-secondary text-xs text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => updateStatus(cr.id, 'Rejected')}
                    >
                      <X size={12} /> Reject
                    </button>
                    <button className="btn-ghost text-xs" onClick={() => toast.success('Opening CR for editing')}>
                      <Edit2 size={12} /> Request Changes
                    </button>
                  </div>
                )}
                {getStatus(cr) === 'Approved' && (
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50" onClick={e => e.stopPropagation()}>
                    <button className="btn-primary text-xs" onClick={() => updateStatus(cr.id, 'In Progress')}>
                      Start Implementation
                    </button>
                    <button className="btn-ghost text-xs" onClick={() => toast.success('CR details viewed')}>
                      View Details
                    </button>
                  </div>
                )}
                {getStatus(cr) === 'In Progress' && (
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50" onClick={e => e.stopPropagation()}>
                    <button className="btn-primary text-xs bg-violet-600 hover:bg-violet-700" onClick={() => updateStatus(cr.id, 'Implemented')}>
                      <CheckCircle2 size={12} /> Mark Implemented
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400 text-sm bg-white rounded-xl border border-gray-100">
              No change requests match your filters
            </div>
          )}
        </div>
      </div>

      {/* CR Detail Modal */}
      {selectedCR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20" onClick={() => setSelectedCR(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`status-badge text-[10px] ${typeColors[selectedCR.type]?.bg} ${typeColors[selectedCR.type]?.text}`}>{selectedCR.type}</span>
                <span className="text-xs font-mono text-gray-400">{selectedCR.id}</span>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400" onClick={() => setSelectedCR(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{selectedCR.title}</h2>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Description</p>
                <p className="text-sm text-gray-600">{selectedCR.description}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Business Justification</p>
                <p className="text-sm text-gray-600">{selectedCR.justification}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gray-50">
                {[
                  { label: 'Hours Impact', value: `${selectedCR.impact.hours > 0 ? '+' : ''}${selectedCR.impact.hours}h`, color: selectedCR.impact.hours > 0 ? 'text-amber-600' : 'text-green-600' },
                  { label: 'Cost Impact', value: `${selectedCR.impact.cost > 0 ? '+' : ''}₹${(Math.abs(selectedCR.impact.cost) / 1000).toFixed(0)}K`, color: selectedCR.impact.cost > 0 ? 'text-blue-600' : 'text-green-600' },
                  { label: 'Timeline', value: `${selectedCR.impact.days > 0 ? '+' : ''}${selectedCR.impact.days}d`, color: selectedCR.impact.days > 0 ? 'text-amber-600' : 'text-green-600' },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className={`text-base font-bold tabular-nums ${item.color}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{item.value}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
              {getStatus(selectedCR) === 'Pending Approval' && (
                <div className="flex items-center gap-2 pt-2">
                  <button className="btn-primary text-sm flex-1 bg-green-600 hover:bg-green-700" onClick={() => { updateStatus(selectedCR.id, 'Approved'); setSelectedCR(null); }}>
                    <CheckCircle2 size={14} /> Approve CR
                  </button>
                  <button className="btn-secondary text-sm text-red-600 border-red-200 hover:bg-red-50" onClick={() => { updateStatus(selectedCR.id, 'Rejected'); setSelectedCR(null); }}>
                    <X size={14} /> Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
