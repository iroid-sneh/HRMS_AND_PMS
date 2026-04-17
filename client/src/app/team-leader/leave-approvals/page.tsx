'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { CheckCircle2, XCircle, Clock, Filter, Download, Eye, X } from 'lucide-react';

type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

interface LeaveRequest {
  id: string;
  employee: string;
  avatar: string;
  avatarColor: string;
  role: string;
  type: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  appliedOn: string;
  status: LeaveStatus;
  balance: number;
}

const initialRequests: LeaveRequest[] = [
  { id: 'LR-001', employee: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', role: 'Sr. Flutter Dev', type: 'Casual Leave', from: '16 Apr', to: '17 Apr', days: 2, reason: 'Personal work at home town', appliedOn: '12 Apr', status: 'Pending', balance: 8 },
  { id: 'LR-002', employee: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', role: 'Backend Dev', type: 'Sick Leave', from: '15 Apr', to: '15 Apr', days: 1, reason: 'Fever and cold, doctor advised rest', appliedOn: '14 Apr', status: 'Pending', balance: 5 },
  { id: 'LR-003', employee: 'Meera Joshi', avatar: 'MJ', avatarColor: 'bg-rose-600', role: 'RN Developer', type: 'Earned Leave', from: '22 Apr', to: '25 Apr', days: 4, reason: 'Family vacation planned', appliedOn: '10 Apr', status: 'Pending', balance: 12 },
  { id: 'LR-004', employee: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', role: 'React Developer', type: 'Casual Leave', from: '18 Apr', to: '18 Apr', days: 1, reason: 'Bank work', appliedOn: '13 Apr', status: 'Approved', balance: 7 },
  { id: 'LR-005', employee: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', role: 'QA Engineer', type: 'Sick Leave', from: '9 Apr', to: '11 Apr', days: 3, reason: 'Viral infection', appliedOn: '8 Apr', status: 'Approved', balance: 3 },
  { id: 'LR-006', employee: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', role: 'Flutter Developer', type: 'Casual Leave', from: '5 Apr', to: '5 Apr', days: 1, reason: 'Personal errand', appliedOn: '4 Apr', status: 'Rejected', balance: 9 },
];

const leaveTypeColor: Record<string, string> = {
  'Casual Leave': 'bg-blue-100 text-blue-700',
  'Sick Leave': 'bg-red-100 text-red-700',
  'Earned Leave': 'bg-green-100 text-green-700',
  'Comp Off': 'bg-violet-100 text-violet-700',
};

const statusConfig: Record<LeaveStatus, { color: string; icon: React.ElementType }> = {
  Pending: { color: 'bg-amber-100 text-amber-700', icon: Clock },
  Approved: { color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  Rejected: { color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function LeaveApprovalsPage() {
  const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests);
  const [filter, setFilter] = useState<'All' | LeaveStatus>('All');
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const filtered = requests.filter(r => filter === 'All' || r.status === filter);

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' as LeaveStatus } : r));
    setSelectedRequest(null);
  };

  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' as LeaveStatus } : r));
    setSelectedRequest(null);
    setRejectReason('');
  };

  const counts = {
    All: requests.length,
    Pending: requests.filter(r => r.status === 'Pending').length,
    Approved: requests.filter(r => r.status === 'Approved').length,
    Rejected: requests.filter(r => r.status === 'Rejected').length,
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Leave Approvals</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team iRoid Alpha · {counts.Pending} pending</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button className="flex items-center gap-2 border border-gray-200 text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Requests', value: counts.All, color: 'bg-gray-50 text-gray-700', border: 'border-gray-200' },
            { label: 'Pending', value: counts.Pending, color: 'bg-amber-50 text-amber-700', border: 'border-amber-100' },
            { label: 'Approved', value: counts.Approved, color: 'bg-green-50 text-green-700', border: 'border-green-100' },
            { label: 'Rejected', value: counts.Rejected, color: 'bg-red-50 text-red-700', border: 'border-red-100' },
          ].map(stat => (
            <div key={stat.label} className={`bg-white rounded-2xl border ${stat.border} shadow-sm p-4`}>
              <div className={`text-2xl font-bold ${stat.color.split(' ')[1]}`}>{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f} {counts[f] > 0 && <span className="ml-1 text-xs">({counts[f]})</span>}
            </button>
          ))}
        </div>

        {/* Leave Requests Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Employee', 'Leave Type', 'Duration', 'Days', 'Reason', 'Applied On', 'Balance', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(req => {
                const StatusIcon = statusConfig[req.status].icon;
                return (
                  <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${req.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>{req.avatar}</div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{req.employee}</p>
                          <p className="text-xs text-gray-400">{req.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${leaveTypeColor[req.type] || 'bg-gray-100 text-gray-600'}`}>{req.type}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{req.from} → {req.to}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-gray-700">{req.days}d</td>
                    <td className="px-4 py-3 text-xs text-gray-600 max-w-[160px] truncate">{req.reason}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{req.appliedOn}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-gray-700">{req.balance} days</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[req.status].color}`}>
                        <StatusIcon size={10} /> {req.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setSelectedRequest(req)} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          <Eye size={12} /> View
                        </button>
                        {req.status === 'Pending' && (
                          <>
                            <button onClick={() => handleApprove(req.id)} className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                            <button onClick={() => handleReject(req.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Team Leave Balance */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Team Leave Balance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Member', 'Casual Leave', 'Sick Leave', 'Earned Leave', 'Comp Off', 'Total Used'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { name: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', cl: 8, sl: 5, el: 12, co: 2, used: 3 },
                  { name: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', cl: 7, sl: 4, el: 10, co: 1, used: 5 },
                  { name: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', cl: 9, sl: 6, el: 15, co: 3, used: 2 },
                  { name: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', cl: 6, sl: 3, el: 8, co: 0, used: 4 },
                  { name: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', cl: 3, sl: 2, el: 6, co: 1, used: 8 },
                ].map(m => (
                  <tr key={m.name} className="hover:bg-gray-50">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${m.avatarColor} flex items-center justify-center text-white text-[10px] font-bold`}>{m.avatar}</div>
                        <span className="text-sm font-medium text-gray-800">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-xs text-gray-700">{m.cl} days</td>
                    <td className="px-4 py-2 text-xs text-gray-700">{m.sl} days</td>
                    <td className="px-4 py-2 text-xs text-gray-700">{m.el} days</td>
                    <td className="px-4 py-2 text-xs text-gray-700">{m.co} days</td>
                    <td className="px-4 py-2">
                      <span className={`text-xs font-semibold ${m.used > 6 ? 'text-red-600' : 'text-gray-700'}`}>{m.used} days</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center" onClick={() => setSelectedRequest(null)}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md space-y-4" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Leave Request — {selectedRequest.id}</h3>
                <button onClick={() => setSelectedRequest(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-10 h-10 rounded-full ${selectedRequest.avatarColor} flex items-center justify-center text-white font-bold`}>{selectedRequest.avatar}</div>
                <div>
                  <p className="font-semibold text-gray-900">{selectedRequest.employee}</p>
                  <p className="text-xs text-gray-500">{selectedRequest.role}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Leave Type', value: selectedRequest.type },
                  { label: 'Duration', value: `${selectedRequest.from} → ${selectedRequest.to}` },
                  { label: 'Days', value: `${selectedRequest.days} days` },
                  { label: 'Balance', value: `${selectedRequest.balance} days remaining` },
                  { label: 'Applied On', value: selectedRequest.appliedOn },
                  { label: 'Status', value: selectedRequest.status },
                ].map(f => (
                  <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                    <div className="text-xs text-gray-400">{f.label}</div>
                    <div className="text-sm font-semibold text-gray-800 mt-0.5">{f.value}</div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="text-xs text-gray-400 mb-1">Reason</div>
                <p className="text-sm text-gray-700">{selectedRequest.reason}</p>
              </div>
              {selectedRequest.status === 'Pending' && (
                <>
                  <textarea
                    placeholder="Rejection reason (optional)"
                    value={rejectReason}
                    onChange={e => setRejectReason(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button onClick={() => handleApprove(selectedRequest.id)} className="flex-1 bg-green-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-700 transition-colors">Approve</button>
                    <button onClick={() => handleReject(selectedRequest.id)} className="flex-1 bg-red-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
