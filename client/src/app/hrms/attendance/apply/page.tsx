'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function ApplyLeavePage() {
  const [form, setForm] = useState({
    employee: '', leaveType: '', fromDate: '', toDate: '', reason: '', halfDay: false, contactDuringLeave: '',
  });

  const update = (field: string, value: string | boolean) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Leave application submitted successfully!');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-2xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/attendance" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Attendance & Leave / Apply Leave</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Apply for Leave</h1>
          </div>
        </div>

        {/* Leave Balance Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { type: 'Casual', remaining: 8 },
            { type: 'Sick', remaining: 10 },
            { type: 'Earned', remaining: 12 },
            { type: 'Comp Off', remaining: 2 },
          ].map((lb, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-center">
              <p className="text-xl font-bold text-blue-600" style={{ fontFamily: 'Plus Jakarta Sans' }}>{lb.remaining}</p>
              <p className="text-xs text-gray-500 mt-0.5">{lb.type} Leave</p>
              <p className="text-[10px] text-gray-400">remaining</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Leave Application</h2>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Employee *</label>
            <select required value={form.employee} onChange={e => update('employee', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
              <option value="">Select employee...</option>
              <option>Priya Desai</option><option>Amit Shah</option><option>Neha Gupta</option>
              <option>Ravi Patel</option><option>Kiran Mehta</option><option>Divya Singh</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Leave Type *</label>
            <select required value={form.leaveType} onChange={e => update('leaveType', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
              <option value="">Select leave type...</option>
              <option>Casual Leave</option><option>Sick Leave</option><option>Earned Leave</option>
              <option>Comp Off</option><option>Maternity Leave</option><option>Paternity Leave</option>
              <option>Loss of Pay</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">From Date *</label>
              <input type="date" required value={form.fromDate} onChange={e => update('fromDate', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">To Date *</label>
              <input type="date" required value={form.toDate} onChange={e => update('toDate', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="halfDay" checked={form.halfDay as boolean} onChange={e => update('halfDay', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
            <label htmlFor="halfDay" className="text-sm text-gray-600">Half day leave</label>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Reason *</label>
            <textarea required value={form.reason} onChange={e => update('reason', e.target.value)} rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              placeholder="Please provide reason for leave..." />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Contact During Leave</label>
            <input type="tel" value={form.contactDuringLeave} onChange={e => update('contactDuringLeave', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Phone number for emergency contact" />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link href="/hrms/attendance" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Submit Application</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
