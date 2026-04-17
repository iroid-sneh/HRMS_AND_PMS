'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, AlertTriangle, Shield, TrendingDown, CheckCircle2, Clock, MoreHorizontal, Filter, Search } from 'lucide-react';

interface Risk {
  id: string;
  title: string;
  project: string;
  category: 'Technical' | 'Resource' | 'Schedule' | 'Budget' | 'Client' | 'Scope';
  probability: 'High' | 'Medium' | 'Low';
  impact: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Mitigated' | 'Closed' | 'Escalated';
  owner: string;
  avatar: string;
  identified: string;
  dueDate: string;
  mitigation: string;
  riskScore: number;
}

interface Issue {
  id: string;
  title: string;
  project: string;
  type: 'Blocker' | 'Dependency' | 'Resource Gap' | 'Client Delay' | 'Technical Debt';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Escalated';
  owner: string;
  avatar: string;
  raised: string;
  resolved?: string;
  description: string;
  impact: string;
}

const risks: Risk[] = [
  { id: 'RSK-001', title: 'Payment gateway integration delay due to Razorpay API changes', project: 'StyleNest', category: 'Technical', probability: 'High', impact: 'High', status: 'Open', owner: 'Amit Shah', avatar: 'AS', identified: '05 Apr', dueDate: '20 Apr', mitigation: 'Evaluate Stripe as fallback; maintain parallel integration track', riskScore: 16 },
  { id: 'RSK-002', title: 'Key Flutter developer unavailable for 2 weeks due to personal leave', project: 'TruckNow', category: 'Resource', probability: 'High', impact: 'High', status: 'Escalated', owner: 'Rahul Kapoor', avatar: 'RK', identified: '08 Apr', dueDate: '15 Apr', mitigation: 'Identify backup developer; redistribute tasks to iOS team', riskScore: 16 },
  { id: 'RSK-003', title: 'Admin panel scope creep adding 3 new modules post-sign-off', project: 'StyleNest', category: 'Scope', probability: 'Medium', impact: 'High', status: 'Open', owner: 'Rahul Kapoor', avatar: 'RK', identified: '10 Apr', dueDate: '18 Apr', mitigation: 'Raise formal change request; get client approval for timeline extension', riskScore: 12 },
  { id: 'RSK-004', title: 'Third-party health data API rate limiting affecting sync performance', project: 'HealthSync', category: 'Technical', probability: 'Medium', impact: 'Medium', status: 'Mitigated', owner: 'Amit Shah', avatar: 'AS', identified: '01 Apr', dueDate: '12 Apr', mitigation: 'Implemented caching layer; reduced API calls by 60%', riskScore: 9 },
  { id: 'RSK-005', title: 'Client UAT feedback turnaround exceeding 5 business days', project: 'StyleNest', category: 'Client', probability: 'Medium', impact: 'Medium', status: 'Open', owner: 'Rahul Kapoor', avatar: 'RK', identified: '07 Apr', dueDate: '25 Apr', mitigation: 'Set SLA in contract; escalate to client account manager', riskScore: 9 },
  { id: 'RSK-006', title: 'Budget overrun risk due to additional QA cycles', project: 'TruckNow', category: 'Budget', probability: 'Low', impact: 'High', status: 'Open', owner: 'Rahul Kapoor', avatar: 'RK', identified: '09 Apr', dueDate: '30 Apr', mitigation: 'Review QA scope; automate regression tests to reduce manual effort', riskScore: 8 },
  { id: 'RSK-007', title: 'iOS App Store review rejection risk for biometric feature', project: 'HealthSync', category: 'Technical', probability: 'Low', impact: 'Medium', status: 'Closed', owner: 'Priya Desai', avatar: 'PD', identified: '02 Mar', dueDate: '15 Mar', mitigation: 'Followed Apple guidelines strictly; pre-review completed', riskScore: 4 },
];

const issues: Issue[] = [
  { id: 'ISS-001', title: 'Razorpay sandbox credentials not working in staging environment', project: 'StyleNest', type: 'Blocker', severity: 'Critical', status: 'In Progress', owner: 'Amit Shah', avatar: 'AS', raised: '11 Apr', description: 'Payment gateway sandbox is returning 403 errors. Blocking checkout testing.', impact: 'Sprint 12 delivery at risk; UAT cannot proceed' },
  { id: 'ISS-002', title: 'GPS module depends on Maps SDK update not yet released', project: 'TruckNow', type: 'Dependency', severity: 'High', status: 'Open', owner: 'Priya Desai', avatar: 'PD', raised: '09 Apr', description: 'Google Maps Flutter SDK v2.5 required for background tracking. Still in beta.', impact: 'GPS feature delivery delayed by ~2 weeks' },
  { id: 'ISS-003', title: 'No QA resource available for HealthSync regression testing', project: 'HealthSync', type: 'Resource Gap', severity: 'High', status: 'Escalated', owner: 'Rahul Kapoor', avatar: 'RK', raised: '08 Apr', description: 'Suresh Kumar allocated 100% to StyleNest Sprint 12. HealthSync QA unassigned.', impact: 'Build v1.9.0 cannot be tested; release delayed' },
  { id: 'ISS-004', title: 'Client not responding to design approval requests for 8 days', project: 'StyleNest', type: 'Client Delay', severity: 'Medium', status: 'Open', owner: 'Rahul Kapoor', avatar: 'RK', raised: '03 Apr', description: 'Admin panel UI designs sent for approval. No response from client POC.', impact: 'Admin panel development cannot start; milestone at risk' },
  { id: 'ISS-005', title: 'Legacy authentication code causing security vulnerabilities', project: 'FinEdge', type: 'Technical Debt', severity: 'Medium', status: 'In Progress', owner: 'Amit Shah', avatar: 'AS', raised: '06 Apr', description: 'Old JWT implementation has known CVE. Needs refactoring before production.', impact: 'Security audit will fail; production release blocked' },
  { id: 'ISS-006', title: 'Database connection pool exhaustion under load testing', project: 'StyleNest', type: 'Technical Debt', severity: 'High', status: 'Resolved', owner: 'Amit Shah', avatar: 'AS', raised: '01 Apr', resolved: '10 Apr', description: 'Connection pool maxing out at 50 concurrent users. Increased pool size and added connection recycling.', impact: 'Resolved: Production can now handle 500+ concurrent users' },
];

const riskStatusColors: Record<string, { bg: string; text: string }> = {
  Open:      { bg: 'bg-red-50',    text: 'text-red-700' },
  Mitigated: { bg: 'bg-green-50',  text: 'text-green-700' },
  Closed:    { bg: 'bg-gray-100',  text: 'text-gray-600' },
  Escalated: { bg: 'bg-orange-50', text: 'text-orange-700' },
};

const issueStatusColors: Record<string, { bg: string; text: string }> = {
  Open:        { bg: 'bg-red-50',    text: 'text-red-700' },
  'In Progress':{ bg: 'bg-blue-50',  text: 'text-blue-700' },
  Resolved:    { bg: 'bg-green-50',  text: 'text-green-700' },
  Escalated:   { bg: 'bg-orange-50', text: 'text-orange-700' },
};

const severityColors: Record<string, { bg: string; text: string }> = {
  Critical: { bg: 'bg-red-100',    text: 'text-red-700' },
  High:     { bg: 'bg-orange-100', text: 'text-orange-700' },
  Medium:   { bg: 'bg-amber-100',  text: 'text-amber-700' },
  Low:      { bg: 'bg-gray-100',   text: 'text-gray-500' },
};

const getRiskScoreColor = (score: number) => {
  if (score >= 15) return 'text-red-600 bg-red-50';
  if (score >= 9) return 'text-amber-600 bg-amber-50';
  return 'text-green-600 bg-green-50';
};

export default function RiskIssueTrackerPage() {
  const [activeTab, setActiveTab] = useState<'risks' | 'issues'>('risks');
  const [search, setSearch] = useState('');

  const filteredRisks = risks.filter(r => r.title.toLowerCase().includes(search.toLowerCase()) || r.project.toLowerCase().includes(search.toLowerCase()));
  const filteredIssues = issues.filter(i => i.title.toLowerCase().includes(search.toLowerCase()) || i.project.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Risk & Issue Tracker
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Project risks, blockers & dependency issues · All Projects</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Filter panel opened')}>
              <Filter size={14} /> Filter
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success(`New ${activeTab === 'risks' ? 'risk' : 'issue'} form opened`)}>
              <Plus size={14} /> {activeTab === 'risks' ? 'Log Risk' : 'Raise Issue'}
            </button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Open Risks', value: risks.filter(r => r.status === 'Open').length, sub: `${risks.filter(r => r.riskScore >= 15).length} critical score`, icon: AlertTriangle, color: 'red' },
            { label: 'Escalated', value: risks.filter(r => r.status === 'Escalated').length + issues.filter(i => i.status === 'Escalated').length, sub: 'needs immediate action', icon: TrendingDown, color: 'orange' },
            { label: 'Active Issues', value: issues.filter(i => i.status === 'Open' || i.status === 'In Progress').length, sub: `${issues.filter(i => i.severity === 'Critical').length} critical`, icon: Shield, color: 'amber' },
            { label: 'Resolved', value: risks.filter(r => r.status === 'Closed' || r.status === 'Mitigated').length + issues.filter(i => i.status === 'Resolved').length, sub: 'this month', icon: CheckCircle2, color: 'green' },
          ].map((kpi, i) => {
            const KpiIcon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              red:    { badge: 'bg-red-100',    text: 'text-red-600' },
              orange: { badge: 'bg-orange-100', text: 'text-orange-600' },
              amber:  { badge: 'bg-amber-100',  text: 'text-amber-600' },
              green:  { badge: 'bg-green-100',  text: 'text-green-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <KpiIcon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search + Tabs */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search risks & issues..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {(['risks', 'issues'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab === 'risks' ? `⚠️ Risks (${risks.length})` : `🔴 Issues (${issues.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Risks Table */}
        {activeTab === 'risks' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  {['Risk', 'Project', 'Category', 'Probability', 'Impact', 'Score', 'Owner', 'Due', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredRisks.map(risk => {
                  const sc = riskStatusColors[risk.status] || riskStatusColors['Open'];
                  const pc = severityColors[risk.probability] || severityColors['Medium'];
                  const ic = severityColors[risk.impact] || severityColors['Medium'];
                  const scoreColor = getRiskScoreColor(risk.riskScore);
                  return (
                    <tr key={risk.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Risk details: ${risk.title}`)}>
                      <td className="px-4 py-3 max-w-xs">
                        <p className="font-medium text-gray-800 truncate">{risk.title}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 font-mono">{risk.id}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5 truncate">{risk.mitigation}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{risk.project}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] rounded-md font-medium">{risk.category}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`status-badge text-[10px] ${pc.bg} ${pc.text}`}>{risk.probability}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`status-badge text-[10px] ${ic.bg} ${ic.text}`}>{risk.impact}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold tabular-nums ${scoreColor}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
                          {risk.riskScore}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-[9px] font-semibold">{risk.avatar}</span>
                          </div>
                          <span className="text-xs text-gray-600 whitespace-nowrap">{risk.owner.split(' ')[0]}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{risk.dueDate}</td>
                      <td className="px-4 py-3">
                        <select
                          value={risk.status}
                          onChange={e => { e.stopPropagation(); toast.success(`Risk status updated to "${e.target.value}"`); }}
                          onClick={e => e.stopPropagation()}
                          className={`text-xs font-medium rounded-full px-2.5 py-0.5 border-0 cursor-pointer focus:outline-none ${sc.bg} ${sc.text}`}
                        >
                          {Object.keys(riskStatusColors).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                        <button className="p-1 rounded hover:bg-gray-100 text-gray-400" onClick={() => toast.success('Risk options')}>
                          <MoreHorizontal size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Issues Table */}
        {activeTab === 'issues' && (
          <div className="space-y-3">
            {filteredIssues.map(issue => {
              const sc = issueStatusColors[issue.status] || issueStatusColors['Open'];
              const sev = severityColors[issue.severity] || severityColors['Medium'];
              return (
                <div key={issue.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => toast.success(`Issue details: ${issue.title}`)}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="text-xs font-mono text-gray-400">{issue.id}</span>
                        <span className={`status-badge text-[10px] ${sev.bg} ${sev.text}`}>{issue.severity}</span>
                        <span className="px-2 py-0.5 bg-violet-50 text-violet-700 text-[10px] rounded-md font-medium">{issue.type}</span>
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{issue.status}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800 mb-1">{issue.title}</h3>
                      <p className="text-xs text-gray-500 mb-2">{issue.description}</p>
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle size={11} className="text-amber-500" />
                        <p className="text-xs text-amber-700 font-medium">{issue.impact}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-right space-y-2">
                      <div className="flex items-center gap-2 justify-end">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                          <span className="text-white text-[9px] font-semibold">{issue.avatar}</span>
                        </div>
                        <span className="text-xs text-gray-600">{issue.owner}</span>
                      </div>
                      <p className="text-[10px] text-gray-400">Raised: {issue.raised}</p>
                      {issue.resolved && <p className="text-[10px] text-green-600">Resolved: {issue.resolved}</p>}
                      <p className="text-xs text-blue-600 font-medium">{issue.project}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-50" onClick={e => e.stopPropagation()}>
                    {issue.status !== 'Resolved' && (
                      <>
                        <button className="btn-ghost text-xs" onClick={() => toast.success(`Issue ${issue.id} marked as In Progress`)}>
                          <Clock size={12} /> Update Status
                        </button>
                        <button className="btn-ghost text-xs text-red-600 hover:bg-red-50" onClick={() => toast.success(`Issue ${issue.id} escalated to management`)}>
                          <AlertTriangle size={12} /> Escalate
                        </button>
                        <button className="btn-ghost text-xs text-green-600 hover:bg-green-50" onClick={() => toast.success(`Issue ${issue.id} marked as resolved`)}>
                          <CheckCircle2 size={12} /> Resolve
                        </button>
                      </>
                    )}
                    {issue.status === 'Resolved' && (
                      <span className="flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle2 size={12} /> Issue Resolved
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
