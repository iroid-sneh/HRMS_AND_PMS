'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { CheckCircle2, XCircle, AlertCircle, Plus, FileText, Send } from 'lucide-react';

const leaveBalance = [
  { type: 'Casual Leave', total: 12, used: 4, remaining: 8, color: 'bg-blue-500' },
  { type: 'Sick Leave', total: 10, used: 4, remaining: 6, color: 'bg-green-500' },
  { type: 'Earned Leave', total: 15, used: 3, remaining: 12, color: 'bg-violet-500' },
  { type: 'Comp Off', total: 2, used: 0, remaining: 2, color: 'bg-amber-500' },
];

const leaveHistory = [
  { id: 1, type: 'Casual Leave', from: 'Mar 20', to: 'Mar 21', days: 2, reason: 'Personal work', status: 'Approved', approver: 'Rahul Kapoor', appliedOn: 'Mar 15' },
  { id: 2, type: 'Sick Leave', from: 'Feb 14', to: 'Feb 14', days: 1, reason: 'Fever and cold', status: 'Approved', approver: 'Rahul Kapoor', appliedOn: 'Feb 14' },
  { id: 3, type: 'Earned Leave', from: 'Jan 26', to: 'Jan 28', days: 3, reason: 'Family function', status: 'Approved', approver: 'Rahul Kapoor', appliedOn: 'Jan 20' },
  { id: 4, type: 'Casual Leave', from: 'Apr 22', to: 'Apr 23', days: 2, reason: 'Personal travel', status: 'Pending', approver: 'Rahul Kapoor', appliedOn: 'Apr 10' },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Approved: { color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  Rejected: { color: 'bg-red-100 text-red-700', icon: XCircle },
  Pending: { color: 'bg-amber-100 text-amber-700', icon: AlertCircle },
};

export default function LeaveRequestPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'Casual Leave', from: '', to: '', reason: '', halfDay: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Leave Requests</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage your leave applications and balances</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Apply for Leave
          </button>
        </div>

        {submitted && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
            <CheckCircle2 size={18} />
            <span>Leave request submitted successfully! Your manager will review it shortly.</span>
          </div>
        )}

        {/* Leave Balance Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {leaveBalance.map(lb => (
            <div key={lb.type} className="bg-white rounded-xl border border-gray-100 p-4">
              <p className="text-xs text-gray-500 font-medium">{lb.type}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{lb.remaining}</p>
              <p className="text-xs text-gray-400 mt-0.5">of {lb.total} days remaining</p>
              <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${lb.color}`} style={{ width: `${(lb.remaining / lb.total) * 100}%` }} />
              </div>
              <p className="text-[10px] text-gray-400 mt-1">{lb.used} used · {lb.remaining} left</p>
            </div>
          ))}
        </div>

        {/* Apply Leave Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FileText size={16} className="text-blue-600" /> New Leave Application
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Leave Type *</label>
                  <select
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {leaveBalance.map(lb => <option key={lb.type}>{lb.type}</option>)}
                  </select>
                </div>
                <div className="flex items-end gap-3">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="checkbox" checked={form.halfDay} onChange={e => setForm(f => ({ ...f, halfDay: e.target.checked }))} className="rounded" />
                    Half Day
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">From Date *</label>
                  <input
                    type="date"
                    value={form.from}
                    onChange={e => setForm(f => ({ ...f, from: e.target.value }))}
                    required
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">To Date *</label>
                  <input
                    type="date"
                    value={form.to}
                    onChange={e => setForm(f => ({ ...f, to: e.target.value }))}
                    required
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Reason *</label>
                <textarea
                  value={form.reason}
                  onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                  required
                  rows={3}
                  placeholder="Briefly describe the reason for your leave..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Handover Notes (optional)</label>
                <textarea
                  rows={2}
                  placeholder="Who will handle your tasks? Any pending items?"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Send size={14} /> Submit Request
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Leave History */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Leave History</h3>
          <div className="space-y-3">
            {leaveHistory.map(leave => {
              const cfg = statusConfig[leave.status];
              const StatusIcon = cfg.icon;
              return (
                <div key={leave.id} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                    <StatusIcon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-gray-800">{leave.type}</p>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.color}`}>{leave.status}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{leave.from} – {leave.to} · {leave.days} day{leave.days > 1 ? 's' : ''}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Reason: {leave.reason}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Applied {leave.appliedOn} · Approver: {leave.approver}</p>
                  </div>
                  {leave.status === 'Pending' && (
                    <button className="text-xs text-red-500 hover:text-red-700 font-medium border border-red-200 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors">
                      Cancel
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Leave Policy */}
        <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
          <h3 className="text-sm font-semibold text-blue-800 mb-3">Leave Policy Reminders</h3>
          <ul className="space-y-1.5 text-xs text-blue-700">
            <li>• Casual Leave must be applied at least 1 day in advance (except emergencies)</li>
            <li>• Earned Leave requires 7 days advance notice for 3+ consecutive days</li>
            <li>• Sick Leave beyond 2 days requires a medical certificate</li>
            <li>• Comp Off must be availed within 30 days of the compensatory work day</li>
            <li>• Leave during sprint delivery weeks requires TL approval with handover plan</li>
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}
