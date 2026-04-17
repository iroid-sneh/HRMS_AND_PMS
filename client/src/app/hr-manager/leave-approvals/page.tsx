'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { CheckCircle2, XCircle, Clock, Search, Download, Users, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const leaveRequests = [
  { id: 'LR-001', employee: 'Arjun Mehta', dept: 'Engineering', type: 'Casual Leave', from: '14 Apr', to: '16 Apr', days: 3, reason: 'Family function', appliedOn: '11 Apr', status: 'Pending', balance: 8, avatar: 'AM' },
  { id: 'LR-002', employee: 'Ravi Kumar', dept: 'QA', type: 'Sick Leave', from: '13 Apr', to: '14 Apr', days: 2, reason: 'Fever and cold', appliedOn: '12 Apr', status: 'Pending', balance: 5, avatar: 'RK' },
  { id: 'LR-003', employee: 'Sneha Patel', dept: 'Design', type: 'Earned Leave', from: '18 Apr', to: '22 Apr', days: 5, reason: 'Vacation', appliedOn: '10 Apr', status: 'Pending', balance: 12, avatar: 'SP' },
  { id: 'LR-004', employee: 'Priya Desai', dept: 'Engineering', type: 'Casual Leave', from: '15 Apr', to: '15 Apr', days: 1, reason: 'Personal work', appliedOn: '12 Apr', status: 'Approved', balance: 6, avatar: 'PD' },
  { id: 'LR-005', employee: 'Kiran Mehta', dept: 'Delivery', type: 'Maternity Leave', from: '01 May', to: '31 Jul', days: 90, reason: 'Maternity', appliedOn: '08 Apr', status: 'Pending', balance: 90, avatar: 'KM' },
  { id: 'LR-006', employee: 'Amit Shah', dept: 'Engineering', type: 'Sick Leave', from: '10 Apr', to: '11 Apr', days: 2, reason: 'Medical appointment', appliedOn: '09 Apr', status: 'Rejected', balance: 3, avatar: 'AS' },
  { id: 'LR-007', employee: 'Neha Gupta', dept: 'Design', type: 'Casual Leave', from: '20 Apr', to: '20 Apr', days: 1, reason: 'Personal', appliedOn: '13 Apr', status: 'Pending', balance: 9, avatar: 'NG' },
];

const leaveTypeData = [
  { name: 'Casual', value: 12, color: '#6366f1' },
  { name: 'Sick', value: 8, color: '#ef4444' },
  { name: 'Earned', value: 6, color: '#22c55e' },
  { name: 'Maternity', value: 2, color: '#f59e0b' },
  { name: 'Other', value: 3, color: '#94a3b8' },
];

const monthlyLeaveData = [
  { month: 'Oct', approved: 14, rejected: 2 }, { month: 'Nov', approved: 18, rejected: 3 },
  { month: 'Dec', approved: 22, rejected: 4 }, { month: 'Jan', approved: 16, rejected: 2 },
  { month: 'Feb', approved: 20, rejected: 3 }, { month: 'Mar', approved: 24, rejected: 5 },
  { month: 'Apr', approved: 18, rejected: 3 },
];

const typeColor: Record<string, string> = {
  'Casual Leave': 'bg-indigo-50 text-indigo-700',
  'Sick Leave': 'bg-red-50 text-red-700',
  'Earned Leave': 'bg-green-50 text-green-700',
  'Maternity Leave': 'bg-pink-50 text-pink-700',
  'Paternity Leave': 'bg-blue-50 text-blue-700',
};
const statusColor: Record<string, string> = {
  Pending: 'bg-amber-50 text-amber-700',
  Approved: 'bg-green-50 text-green-700',
  Rejected: 'bg-red-50 text-red-700',
};

export default function LeaveApprovalsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Pending');
  const [requests, setRequests] = useState(leaveRequests);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const filtered = requests.filter(r => {
    const matchSearch = r.employee.toLowerCase().includes(search.toLowerCase()) || r.dept.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleApprove = (id: string, name: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    toast.success(`Leave approved for ${name}`);
  };

  const handleReject = (id: string, name: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    toast.error(`Leave rejected for ${name}`);
    setExpandedId(null);
  };

  const pending = requests.filter(r => r.status === 'Pending').length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Leave Approvals</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Leave Approvals</h1>
            <p className="text-sm text-gray-500 mt-0.5">{pending} pending approvals · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Pending Approvals', value: String(pending), sub: 'Requires action', icon: Clock, color: 'bg-amber-50 text-amber-700' },
            { label: 'Approved This Month', value: '18', sub: 'Out of 21 requests', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
            { label: 'Rejected', value: '3', sub: 'This month', icon: XCircle, color: 'bg-red-50 text-red-700' },
            { label: 'On Leave Today', value: '4', sub: 'Out of 92 employees', icon: Users, color: 'bg-blue-50 text-blue-700' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center flex-shrink-0`}><Icon size={18} /></div>
                <div>
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card md:col-span-2">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Leave Trend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={monthlyLeaveData} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="approved" name="Approved" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rejected" name="Rejected" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">By Leave Type</h3>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={leaveTypeData} cx="50%" cy="50%" outerRadius={60} dataKey="value">
                  {leaveTypeData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {leaveTypeData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-semibold text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {['All', 'Pending', 'Approved', 'Rejected'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${statusFilter === s ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Leave Requests Table */}
        <div className="card overflow-hidden p-0">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Employee', 'Leave Type', 'Duration', 'Days', 'Reason', 'Applied On', 'Balance', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(req => (
                <React.Fragment key={req.id}>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{req.avatar}</div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">{req.employee}</p>
                          <p className="text-xs text-gray-400">{req.dept}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColor[req.type] || 'bg-gray-100 text-gray-700'}`}>{req.type}</span></td>
                    <td className="px-4 py-3 text-sm text-gray-700">{req.from} – {req.to}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">{req.days}d</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-[140px] truncate">{req.reason}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{req.appliedOn}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{req.balance}d left</td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[req.status]}`}>{req.status}</span></td>
                    <td className="px-4 py-3">
                      {req.status === 'Pending' ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleApprove(req.id, req.employee)} className="p-1.5 hover:bg-green-50 rounded-lg text-gray-400 hover:text-green-600 transition-colors" title="Approve"><CheckCircle2 size={15} /></button>
                          <button onClick={() => handleReject(req.id, req.employee)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors" title="Reject"><XCircle size={15} /></button>
                          <button onClick={() => setExpandedId(expandedId === req.id ? null : req.id)} className="p-1.5 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors" title="Details"><Eye size={15} /></button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                  {expandedId === req.id && (
                    <tr className="bg-blue-50">
                      <td colSpan={9} className="px-4 py-3">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-600 mb-1">Rejection Reason (optional)</p>
                            <input value={rejectReason} onChange={e => setRejectReason(e.target.value)} placeholder="Enter reason for rejection..." className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => handleApprove(req.id, req.employee)} className="btn-primary text-sm"><CheckCircle2 size={14} /> Approve</button>
                            <button onClick={() => handleReject(req.id, req.employee)} className="btn-secondary text-sm text-red-600 border-red-200 hover:bg-red-50"><XCircle size={14} /> Reject</button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
