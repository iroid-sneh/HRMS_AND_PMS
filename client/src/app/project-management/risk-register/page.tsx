'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Search, AlertTriangle, Edit2, Eye } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const risks = [
  {
    id: 'RISK-001', title: 'API rate limit may block real-time tracking', project: 'TruckNow – Flutter App',
    category: 'Technical', probability: 'High', impact: 'High', severity: 'Critical',
    status: 'Open', owner: 'Priya Mehta', raisedDate: '05 Apr 2026', dueDate: '15 Apr 2026',
    mitigation: 'Implement request queuing and caching layer. Negotiate higher rate limits with provider.',
    contingency: 'Fall back to polling every 30 seconds instead of real-time.',
  },
  {
    id: 'RISK-002', title: 'Client may request scope changes mid-sprint', project: 'StyleNest E-commerce',
    category: 'Scope', probability: 'High', impact: 'High', severity: 'Critical',
    status: 'Escalated', owner: 'Karan Joshi', raisedDate: '01 Apr 2026', dueDate: '10 Apr 2026',
    mitigation: 'Freeze scope for current sprint. All changes go through formal CR process.',
    contingency: 'Extend timeline and renegotiate contract if scope increases by >20%.',
  },
  {
    id: 'RISK-003', title: 'Key developer may go on leave during critical phase', project: 'HealthSync Mobile',
    category: 'Resource', probability: 'Medium', impact: 'High', severity: 'High',
    status: 'Mitigated', owner: 'Sneha Patil', raisedDate: '20 Mar 2026', dueDate: '30 Apr 2026',
    mitigation: 'Cross-train backup developer. Document all critical modules.',
    contingency: 'Hire contract developer for 2 weeks if needed.',
  },
  {
    id: 'RISK-004', title: 'Third-party payment gateway integration delay', project: 'StyleNest E-commerce',
    category: 'External', probability: 'Medium', impact: 'High', severity: 'High',
    status: 'Open', owner: 'Karan Joshi', raisedDate: '08 Apr 2026', dueDate: '20 Apr 2026',
    mitigation: 'Start integration early. Have alternative payment provider ready.',
    contingency: 'Use Razorpay as backup if primary gateway delays.',
  },
  {
    id: 'RISK-005', title: 'Budget overrun due to extended testing phase', project: 'LogiTrack Admin Panel',
    category: 'Financial', probability: 'High', impact: 'Medium', severity: 'High',
    status: 'Open', owner: 'Priya Mehta', raisedDate: '03 Apr 2026', dueDate: '15 Apr 2026',
    mitigation: 'Limit testing to 2 weeks. Automate regression tests.',
    contingency: 'Request budget revision from client if overrun exceeds 10%.',
  },
  {
    id: 'RISK-006', title: 'iOS App Store review rejection risk', project: 'HealthSync Mobile',
    category: 'Compliance', probability: 'Low', impact: 'High', severity: 'Medium',
    status: 'Monitoring', owner: 'Sneha Patil', raisedDate: '15 Mar 2026', dueDate: '10 May 2026',
    mitigation: 'Follow Apple guidelines strictly. Pre-review with internal team.',
    contingency: 'Address rejection feedback within 48 hours.',
  },
  {
    id: 'RISK-007', title: 'Data migration may cause downtime', project: 'FinEdge Analytics',
    category: 'Technical', probability: 'Medium', impact: 'Medium', severity: 'Medium',
    status: 'Open', owner: 'Divya Nair', raisedDate: '10 Apr 2026', dueDate: '25 Apr 2026',
    mitigation: 'Schedule migration during off-peak hours. Test migration script on staging.',
    contingency: 'Rollback plan ready. Maximum 2-hour maintenance window.',
  },
  {
    id: 'RISK-008', title: 'Client approval delays blocking milestone sign-off', project: 'LogiTrack Admin Panel',
    category: 'Process', probability: 'High', impact: 'Medium', severity: 'Medium',
    status: 'Closed', owner: 'Priya Mehta', raisedDate: '01 Mar 2026', dueDate: '31 Mar 2026',
    mitigation: 'Set 3-day SLA for client approvals. Escalate to PM if exceeded.',
    contingency: 'Proceed with next milestone while awaiting approval.',
  },
];

const issues = [
  { id: 'ISS-001', title: 'Build pipeline failing on Android release', project: 'TruckNow', severity: 'Critical', status: 'In Progress', assignee: 'Suresh Kumar', raisedDate: '11 Apr 2026', resolution: null },
  { id: 'ISS-002', title: 'Client not responding to UAT feedback requests', project: 'LogiTrack', severity: 'High', status: 'Escalated', assignee: 'Priya Mehta', raisedDate: '09 Apr 2026', resolution: null },
  { id: 'ISS-003', title: 'Performance degradation in dashboard load time', project: 'FinEdge', severity: 'Medium', status: 'Open', assignee: 'Divya Nair', raisedDate: '10 Apr 2026', resolution: null },
  { id: 'ISS-004', title: 'Sprint velocity dropped 15% this sprint', project: 'StyleNest', severity: 'High', status: 'Monitoring', assignee: 'Karan Joshi', raisedDate: '08 Apr 2026', resolution: null },
  { id: 'ISS-005', title: 'Incorrect tax calculation in checkout flow', project: 'StyleNest', severity: 'Critical', status: 'Resolved', assignee: 'Karan Joshi', raisedDate: '05 Apr 2026', resolution: '07 Apr 2026' },
];

const riskBySeverity = [
  { name: 'Critical', value: risks.filter(r => r.severity === 'Critical').length, color: '#ef4444' },
  { name: 'High', value: risks.filter(r => r.severity === 'High').length, color: '#f59e0b' },
  { name: 'Medium', value: risks.filter(r => r.severity === 'Medium').length, color: '#3b82f6' },
  { name: 'Low', value: risks.filter(r => r.severity === 'Low').length, color: '#22c55e' },
];

const riskByCategory = [
  { category: 'Technical', count: risks.filter(r => r.category === 'Technical').length },
  { category: 'Scope', count: risks.filter(r => r.category === 'Scope').length },
  { category: 'Resource', count: risks.filter(r => r.category === 'Resource').length },
  { category: 'External', count: risks.filter(r => r.category === 'External').length },
  { category: 'Financial', count: risks.filter(r => r.category === 'Financial').length },
  { category: 'Compliance', count: risks.filter(r => r.category === 'Compliance').length },
  { category: 'Process', count: risks.filter(r => r.category === 'Process').length },
];

const severityConfig: Record<string, { bg: string; text: string }> = {
  'Critical': { bg: 'bg-red-50', text: 'text-red-700' },
  'High': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Medium': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'Low': { bg: 'bg-green-50', text: 'text-green-700' },
};

const riskStatusConfig: Record<string, { bg: string; text: string }> = {
  'Open': { bg: 'bg-red-50', text: 'text-red-700' },
  'Escalated': { bg: 'bg-red-100', text: 'text-red-800' },
  'Mitigated': { bg: 'bg-green-50', text: 'text-green-700' },
  'Monitoring': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Closed': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'Resolved': { bg: 'bg-green-50', text: 'text-green-700' },
};

export default function RiskRegisterPage() {
  const [activeTab, setActiveTab] = useState<'risks' | 'issues' | 'matrix'>('risks');
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [expandedRisk, setExpandedRisk] = useState<string | null>(null);

  const filteredRisks = risks.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.project.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = filterSeverity === 'All' || r.severity === filterSeverity;
    return matchSearch && matchSeverity;
  });

  const kpis = [
    { label: 'Total Risks', value: risks.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Critical', value: risks.filter(r => r.severity === 'Critical' && r.status !== 'Closed').length, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Open', value: risks.filter(r => r.status === 'Open').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Mitigated', value: risks.filter(r => r.status === 'Mitigated').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Open Issues', value: issues.filter(i => i.status !== 'Resolved').length, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Risk Register & Issue Log
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Identify, track, and mitigate project risks and issues</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.success('Logging new issue...')} className="btn-secondary text-sm flex items-center gap-1.5">
              <AlertTriangle size={14} /> Log Issue
            </button>
            <button onClick={() => toast.success('Adding risk...')} className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={15} /> Add Risk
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

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Risk by Severity</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="50%" height={140}>
                <PieChart>
                  <Pie data={riskBySeverity} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="value">
                    {riskBySeverity.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {riskBySeverity.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                    <span className="text-xs text-gray-600">{item.name}: <strong>{item.value}</strong></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Risk by Category</h3>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={riskByCategory} barSize={18} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10 }} />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 10 }} width={70} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 3, 3, 0]} name="Risks" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
          {(['risks', 'issues', 'matrix'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'risks' ? `Risk Register (${risks.length})` : tab === 'issues' ? `Issue Log (${issues.length})` : 'Risk Matrix'}
            </button>
          ))}
        </div>

        {activeTab === 'risks' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search risks..." value={search} onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
              </div>
              <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
                <option value="All">All Severity</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Risk ID</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Title</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Project</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Category</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Severity</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Owner</th>
                    <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Due</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredRisks.map((risk) => {
                    const sCfg = severityConfig[risk.severity];
                    const stCfg = riskStatusConfig[risk.status];
                    const isExpanded = expandedRisk === risk.id;
                    return (
                      <React.Fragment key={risk.id}>
                        <tr className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-3.5 text-xs font-mono text-gray-500">{risk.id}</td>
                          <td className="px-4 py-3.5 text-sm text-gray-800 max-w-xs">{risk.title}</td>
                          <td className="px-4 py-3.5 text-xs text-blue-600 font-medium">{risk.project.split('–')[0].trim()}</td>
                          <td className="px-4 py-3.5">
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{risk.category}</span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${sCfg.bg} ${sCfg.text}`}>{risk.severity}</span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stCfg.bg} ${stCfg.text}`}>{risk.status}</span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-gray-600">{risk.owner}</td>
                          <td className="px-4 py-3.5 text-xs text-gray-500">{risk.dueDate}</td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-1">
                              <button onClick={() => toast.success(`Editing ${risk.id}...`)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                                <Edit2 size={13} />
                              </button>
                              <button onClick={() => setExpandedRisk(isExpanded ? null : risk.id)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                                <Eye size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-amber-50/30">
                            <td colSpan={9} className="px-5 py-4">
                              <div className="grid grid-cols-2 gap-6">
                                <div>
                                  <p className="text-xs font-semibold text-gray-500 mb-1.5">Mitigation Plan</p>
                                  <p className="text-sm text-gray-700">{risk.mitigation}</p>
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-gray-500 mb-1.5">Contingency Plan</p>
                                  <p className="text-sm text-gray-700">{risk.contingency}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mt-3">
                                <button onClick={() => toast.success('Marking as mitigated...')} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors">
                                  Mark Mitigated
                                </button>
                                <button onClick={() => toast.success('Escalating risk...')} className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors">
                                  Escalate
                                </button>
                                <button onClick={() => toast.success('Closing risk...')} className="text-xs bg-white border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                                  Close Risk
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'issues' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-semibold text-gray-500 px-5 py-3">Issue ID</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Title</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Project</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Severity</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Assignee</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Raised</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3">Resolved</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {issues.map((issue) => {
                  const sCfg = severityConfig[issue.severity];
                  const stCfg = riskStatusConfig[issue.status];
                  return (
                    <tr key={issue.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 text-xs font-mono text-gray-500">{issue.id}</td>
                      <td className="px-4 py-3.5 text-sm text-gray-800">{issue.title}</td>
                      <td className="px-4 py-3.5 text-xs text-blue-600 font-medium">{issue.project}</td>
                      <td className="px-4 py-3.5">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${sCfg.bg} ${sCfg.text}`}>{issue.severity}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stCfg.bg} ${stCfg.text}`}>{issue.status}</span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-gray-600">{issue.assignee}</td>
                      <td className="px-4 py-3.5 text-xs text-gray-500">{issue.raisedDate}</td>
                      <td className="px-4 py-3.5 text-xs text-gray-500">{issue.resolution || '—'}</td>
                      <td className="px-4 py-3.5">
                        <button onClick={() => toast.success(`Updating ${issue.id}...`)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                          <Edit2 size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'matrix' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-6">Risk Probability × Impact Matrix</h3>
            <div className="grid grid-cols-4 gap-2">
              {/* Header Row */}
              <div className="text-xs text-gray-400 text-center py-2"></div>
              {['Low Impact', 'Medium Impact', 'High Impact'].map((h) => (
                <div key={h} className="text-xs font-semibold text-gray-500 text-center py-2 bg-gray-50 rounded-lg">{h}</div>
              ))}
              {/* Matrix Rows */}
              {[
                { prob: 'High Prob', cells: [{ label: 'Medium', color: 'bg-amber-50 border-amber-200', risks: ['RISK-005'] }, { label: 'High', color: 'bg-orange-50 border-orange-200', risks: [] }, { label: 'Critical', color: 'bg-red-50 border-red-200', risks: ['RISK-001', 'RISK-002'] }] },
                { prob: 'Med Prob', cells: [{ label: 'Low', color: 'bg-green-50 border-green-200', risks: [] }, { label: 'Medium', color: 'bg-amber-50 border-amber-200', risks: ['RISK-007'] }, { label: 'High', color: 'bg-orange-50 border-orange-200', risks: ['RISK-003', 'RISK-004'] }] },
                { prob: 'Low Prob', cells: [{ label: 'Low', color: 'bg-green-50 border-green-200', risks: [] }, { label: 'Low', color: 'bg-green-50 border-green-200', risks: [] }, { label: 'Medium', color: 'bg-amber-50 border-amber-200', risks: ['RISK-006'] }] },
              ].map((row) => (
                <React.Fragment key={row.prob}>
                  <div className="text-xs font-semibold text-gray-500 flex items-center justify-center bg-gray-50 rounded-lg py-2">{row.prob}</div>
                  {row.cells.map((cell, ci) => (
                    <div key={ci} className={`border rounded-xl p-3 min-h-[80px] ${cell.color}`}>
                      <p className="text-xs font-semibold text-gray-600 mb-2">{cell.label}</p>
                      {cell.risks.map((r) => (
                        <span key={r} className="text-[10px] bg-white/70 text-gray-700 px-1.5 py-0.5 rounded mr-1 mb-1 inline-block">{r}</span>
                      ))}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
