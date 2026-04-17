'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Search, MessageSquare, Mail, Phone, Building2, Star } from 'lucide-react';

const stakeholders = [
  {
    id: 'sh-001', name: 'Rajesh Patel', company: 'TruckNow Logistics', role: 'Product Owner', project: 'TruckNow – Flutter App',
    email: 'rajesh@trucknow.com', phone: '+91 98765 43210', influence: 'High', interest: 'High',
    satisfaction: 4.2, lastContact: '10 Apr 2026', contactFrequency: 'Weekly',
    status: 'Engaged', avatar: 'RP', notes: 'Very involved in sprint reviews. Prefers WhatsApp for quick updates.',
    pendingActions: 2,
  },
  {
    id: 'sh-002', name: 'Anita Sharma', company: 'LogiTrack Inc.', role: 'CTO', project: 'LogiTrack Admin Panel',
    email: 'anita@logitrack.com', phone: '+91 87654 32109', influence: 'High', interest: 'Medium',
    satisfaction: 3.5, lastContact: '08 Apr 2026', contactFrequency: 'Bi-weekly',
    status: 'At Risk', avatar: 'AS', notes: 'Concerned about delays. Escalation risk if milestone missed again.',
    pendingActions: 4,
  },
  {
    id: 'sh-003', name: 'Dr. Vikram Nair', company: 'TechMed Inc.', role: 'CEO', project: 'HealthSync Mobile',
    email: 'vikram@techmed.in', phone: '+91 76543 21098', influence: 'High', interest: 'High',
    satisfaction: 4.8, lastContact: '11 Apr 2026', contactFrequency: 'Weekly',
    status: 'Engaged', avatar: 'VN', notes: 'Very happy with progress. Wants early access to beta.',
    pendingActions: 0,
  },
  {
    id: 'sh-004', name: 'Pooja Kapoor', company: 'StyleNest Pvt Ltd', role: 'Founder & CEO', project: 'StyleNest E-commerce',
    email: 'pooja@stylenest.in', phone: '+91 65432 10987', influence: 'High', interest: 'High',
    satisfaction: 2.8, lastContact: '09 Apr 2026', contactFrequency: 'Daily',
    status: 'Escalated', avatar: 'PK', notes: 'Very unhappy with delays. Escalated to management. Needs daily updates.',
    pendingActions: 6,
  },
  {
    id: 'sh-005', name: 'Sunil Mehta', company: 'FinEdge Capital', role: 'VP Technology', project: 'FinEdge Analytics',
    email: 'sunil@finedge.com', phone: '+91 54321 09876', influence: 'Medium', interest: 'High',
    satisfaction: 3.9, lastContact: '07 Apr 2026', contactFrequency: 'Bi-weekly',
    status: 'Neutral', avatar: 'SM', notes: 'Technically savvy. Reviews code quality and architecture decisions.',
    pendingActions: 1,
  },
  {
    id: 'sh-006', name: 'Kavita Reddy', company: 'SalesForge Ltd', role: 'Head of Sales', project: 'SalesForge CRM',
    email: 'kavita@salesforge.com', phone: '+91 43210 98765', influence: 'Medium', interest: 'Medium',
    satisfaction: 4.5, lastContact: '12 Apr 2026', contactFrequency: 'Monthly',
    status: 'Engaged', avatar: 'KR', notes: 'Happy with progress. Wants feature demos before each release.',
    pendingActions: 0,
  },
];

const communicationLog = [
  { id: 1, stakeholder: 'Rajesh Patel', project: 'TruckNow', type: 'Meeting', subject: 'Sprint 8 Review', date: '10 Apr 2026', outcome: 'Approved sprint goals', status: 'Done' },
  { id: 2, stakeholder: 'Anita Sharma', project: 'LogiTrack', type: 'Email', subject: 'Delay notification for Milestone 3', date: '08 Apr 2026', outcome: 'Client acknowledged, wants recovery plan', status: 'Follow-up Needed' },
  { id: 3, stakeholder: 'Pooja Kapoor', project: 'StyleNest', type: 'Call', subject: 'Escalation discussion', date: '09 Apr 2026', outcome: 'Committed to daily updates and revised timeline', status: 'Action Pending' },
  { id: 4, stakeholder: 'Dr. Vikram Nair', project: 'HealthSync', type: 'Meeting', subject: 'Q2 Progress Review', date: '11 Apr 2026', outcome: 'Very positive. Beta access requested', status: 'Done' },
  { id: 5, stakeholder: 'Sunil Mehta', project: 'FinEdge', type: 'Email', subject: 'Architecture review feedback', date: '07 Apr 2026', outcome: 'Minor changes requested in API design', status: 'In Progress' },
];

const statusConfig: Record<string, { bg: string; text: string }> = {
  'Engaged': { bg: 'bg-green-50', text: 'text-green-700' },
  'Neutral': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'At Risk': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Escalated': { bg: 'bg-red-50', text: 'text-red-700' },
};

const influenceConfig: Record<string, string> = {
  'High': 'bg-red-100 text-red-700',
  'Medium': 'bg-amber-100 text-amber-700',
  'Low': 'bg-gray-100 text-gray-600',
};

export default function StakeholderManagementPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [activeTab, setActiveTab] = useState<'stakeholders' | 'communications' | 'matrix'>('stakeholders');
  const [selectedStakeholder, setSelectedStakeholder] = useState<typeof stakeholders[0] | null>(null);

  const filtered = stakeholders.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.company.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const kpis = [
    { label: 'Total Stakeholders', value: stakeholders.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Engaged', value: stakeholders.filter(s => s.status === 'Engaged').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'At Risk / Escalated', value: stakeholders.filter(s => ['At Risk', 'Escalated'].includes(s.status)).length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Avg Satisfaction', value: `${(stakeholders.reduce((s, sh) => s + sh.satisfaction, 0) / stakeholders.length).toFixed(1)}/5`, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Actions', value: stakeholders.reduce((s, sh) => s + sh.pendingActions, 0), color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Stakeholder Management
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Client relationships, communication tracking, and satisfaction monitoring</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.success('Logging communication...')} className="btn-secondary text-sm flex items-center gap-1.5">
              <MessageSquare size={14} /> Log Communication
            </button>
            <button onClick={() => toast.success('Adding stakeholder...')} className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={15} /> Add Stakeholder
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500 font-medium">{k.label}</p>
              <p className={`text-2xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {(['stakeholders', 'communications', 'matrix'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'stakeholders' ? 'Stakeholders' : tab === 'communications' ? 'Communication Log' : 'Influence Matrix'}
            </button>
          ))}
        </div>

        {activeTab === 'stakeholders' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search stakeholders..." value={search} onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
              </div>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
                <option value="All">All Status</option>
                <option>Engaged</option>
                <option>Neutral</option>
                <option>At Risk</option>
                <option>Escalated</option>
              </select>
            </div>

            {/* Stakeholder Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((sh) => {
                const cfg = statusConfig[sh.status];
                return (
                  <div key={sh.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-semibold">{sh.avatar}</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{sh.name}</p>
                          <p className="text-xs text-gray-400">{sh.role}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>{sh.status}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <Building2 size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-600">{sh.company}</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-xs text-blue-600 font-medium">{sh.project}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <p className="text-xs text-gray-400">Influence</p>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${influenceConfig[sh.influence]}`}>{sh.influence}</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Satisfaction</p>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-amber-400 fill-amber-400" />
                          <span className="text-sm font-semibold text-gray-700">{sh.satisfaction}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Last Contact</p>
                        <p className="text-xs font-medium text-gray-700">{sh.lastContact}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Frequency</p>
                        <p className="text-xs font-medium text-gray-700">{sh.contactFrequency}</p>
                      </div>
                    </div>

                    {sh.pendingActions > 0 && (
                      <div className="bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mb-3">
                        <p className="text-xs text-amber-700 font-medium">{sh.pendingActions} pending action{sh.pendingActions > 1 ? 's' : ''}</p>
                      </div>
                    )}

                    <p className="text-xs text-gray-500 italic mb-3 line-clamp-2">{sh.notes}</p>

                    <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
                      <a href={`mailto:${sh.email}`} onClick={(e) => { e.preventDefault(); toast.success(`Opening email to ${sh.name}`); }}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 rounded-lg py-1.5 transition-colors">
                        <Mail size={12} /> Email
                      </a>
                      <button onClick={() => toast.success(`Calling ${sh.name}...`)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-600 hover:text-green-600 bg-gray-50 hover:bg-green-50 rounded-lg py-1.5 transition-colors">
                        <Phone size={12} /> Call
                      </button>
                      <button onClick={() => toast.success('Logging meeting...')}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-600 hover:text-violet-600 bg-gray-50 hover:bg-violet-50 rounded-lg py-1.5 transition-colors">
                        <MessageSquare size={12} /> Log
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'communications' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-700">Communication History</h3>
              <button onClick={() => toast.success('Logging new communication...')} className="btn-primary text-xs flex items-center gap-1.5">
                <Plus size={13} /> Log Communication
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Stakeholder</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Project</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Type</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Subject</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Date</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Outcome</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {communicationLog.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-800">{log.stakeholder}</td>
                    <td className="px-4 py-3.5 text-xs text-blue-600 font-medium">{log.project}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${log.type === 'Meeting' ? 'bg-blue-50 text-blue-700' : log.type === 'Email' ? 'bg-violet-50 text-violet-700' : 'bg-green-50 text-green-700'}`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{log.subject}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-500">{log.date}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-600 max-w-xs">{log.outcome}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${log.status === 'Done' ? 'bg-green-50 text-green-700' : log.status === 'Follow-up Needed' ? 'bg-amber-50 text-amber-700' : log.status === 'Action Pending' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'matrix' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-6">Stakeholder Influence-Interest Matrix</h3>
            <div className="relative border-2 border-gray-200 rounded-xl" style={{ height: 400 }}>
              {/* Quadrant Labels */}
              <div className="absolute top-2 left-2 text-xs text-gray-400 font-medium">Keep Informed</div>
              <div className="absolute top-2 right-2 text-xs text-gray-400 font-medium">Manage Closely</div>
              <div className="absolute bottom-2 left-2 text-xs text-gray-400 font-medium">Monitor</div>
              <div className="absolute bottom-2 right-2 text-xs text-gray-400 font-medium">Keep Satisfied</div>
              {/* Dividers */}
              <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-gray-300"></div>
              <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-gray-300"></div>
              {/* Axis Labels */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">Interest →</div>
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 text-xs text-gray-500 -rotate-90">Influence →</div>
              {/* Stakeholder Dots */}
              {[
                { name: 'Rajesh P.', x: 80, y: 20, color: 'bg-green-500' },
                { name: 'Anita S.', x: 55, y: 15, color: 'bg-amber-500' },
                { name: 'Dr. Vikram', x: 85, y: 10, color: 'bg-green-500' },
                { name: 'Pooja K.', x: 90, y: 5, color: 'bg-red-500' },
                { name: 'Sunil M.', x: 75, y: 40, color: 'bg-amber-500' },
                { name: 'Kavita R.', x: 50, y: 55, color: 'bg-blue-500' },
              ].map((dot) => (
                <div
                  key={dot.name}
                  className="absolute flex flex-col items-center"
                  style={{ left: `${dot.x}%`, top: `${dot.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className={`w-3 h-3 rounded-full ${dot.color} shadow-md`}></div>
                  <span className="text-[10px] text-gray-600 mt-0.5 whitespace-nowrap">{dot.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
