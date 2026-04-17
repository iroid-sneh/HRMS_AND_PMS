'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { CheckCircle2, XCircle, Clock, Calendar, ChevronLeft, ChevronRight, Download, Plus, Filter } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const attendanceLog = [
  { id: 'att-001', emp: 'Priya Desai', date: '12 Apr', checkIn: '09:05 AM', checkOut: '06:30 PM', hours: '9h 25m', status: 'Present', mode: 'Office' },
  { id: 'att-002', emp: 'Amit Shah', date: '12 Apr', checkIn: '09:45 AM', checkOut: '06:00 PM', hours: '8h 15m', status: 'Late', mode: 'Office' },
  { id: 'att-003', emp: 'Neha Gupta', date: '12 Apr', checkIn: '—', checkOut: '—', hours: '—', status: 'On Leave', mode: '—' },
  { id: 'att-004', emp: 'Ravi Patel', date: '12 Apr', checkIn: '08:55 AM', checkOut: '05:55 PM', hours: '9h 00m', status: 'Present', mode: 'Remote' },
  { id: 'att-005', emp: 'Kiran Mehta', date: '12 Apr', checkIn: '10:15 AM', checkOut: '07:00 PM', hours: '8h 45m', status: 'Late', mode: 'Office' },
  { id: 'att-006', emp: 'Divya Singh', date: '12 Apr', checkIn: '—', checkOut: '—', hours: '—', status: 'Absent', mode: '—' },
  { id: 'att-007', emp: 'Sanjay Verma', date: '12 Apr', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9h 00m', status: 'Present', mode: 'Office' },
  { id: 'att-008', emp: 'Pooja Nair', date: '12 Apr', checkIn: '09:20 AM', checkOut: '06:15 PM', hours: '8h 55m', status: 'Present', mode: 'Remote' },
];

const leaveRequests = [
  { id: 'lr-001', emp: 'Neha Gupta', type: 'Casual Leave', from: '12 Apr', to: '13 Apr', days: 2, reason: 'Personal work', status: 'Approved', appliedOn: '10 Apr' },
  { id: 'lr-002', emp: 'Divya Singh', type: 'Sick Leave', from: '12 Apr', to: '12 Apr', days: 1, reason: 'Fever', status: 'Pending', appliedOn: '12 Apr' },
  { id: 'lr-003', emp: 'Amit Shah', type: 'Earned Leave', from: '18 Apr', to: '22 Apr', days: 5, reason: 'Family vacation', status: 'Pending', appliedOn: '11 Apr' },
  { id: 'lr-004', emp: 'Ravi Patel', type: 'Comp Off', from: '15 Apr', to: '15 Apr', days: 1, reason: 'Worked on Sunday', status: 'Approved', appliedOn: '09 Apr' },
  { id: 'lr-005', emp: 'Kiran Mehta', type: 'Casual Leave', from: '20 Apr', to: '20 Apr', days: 1, reason: 'Personal', status: 'Rejected', appliedOn: '10 Apr' },
];

const calendarDays = [
  { day: 1, status: 'present' }, { day: 2, status: 'present' }, { day: 3, status: 'present' }, { day: 4, status: 'present' }, { day: 5, status: 'weekend' },
  { day: 6, status: 'weekend' }, { day: 7, status: 'present' }, { day: 8, status: 'present' }, { day: 9, status: 'present' }, { day: 10, status: 'present' },
  { day: 11, status: 'present' }, { day: 12, status: 'today' }, { day: 13, status: 'weekend' }, { day: 14, status: 'weekend' }, { day: 15, status: 'future' },
  { day: 16, status: 'future' }, { day: 17, status: 'future' }, { day: 18, status: 'leave' }, { day: 19, status: 'weekend' }, { day: 20, status: 'weekend' },
  { day: 21, status: 'future' }, { day: 22, status: 'future' }, { day: 23, status: 'future' }, { day: 24, status: 'future' }, { day: 25, status: 'future' },
  { day: 26, status: 'weekend' }, { day: 27, status: 'weekend' }, { day: 28, status: 'future' }, { day: 29, status: 'future' }, { day: 30, status: 'future' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Present:  { bg: 'bg-green-50',  text: 'text-green-700' },
  Late:     { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Absent:   { bg: 'bg-red-50',    text: 'text-red-700' },
  'On Leave': { bg: 'bg-blue-50', text: 'text-blue-700' },
  Approved: { bg: 'bg-green-50',  text: 'text-green-700' },
  Pending:  { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Rejected: { bg: 'bg-red-50',    text: 'text-red-700' },
};

export default function AttendanceLeavePage() {
  const [activeTab, setActiveTab] = useState<'attendance' | 'leave'>('attendance');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Attendance & Leave
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exporting attendance report...')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Apply leave form opened')}>
              <Plus size={14} /> Apply Leave
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Present Today', value: '28', sub: 'of 32 employees', color: 'green', icon: CheckCircle2 },
            { label: 'On Leave', value: '2', sub: 'approved leaves', color: 'blue', icon: Calendar },
            { label: 'Late Arrivals', value: '3', sub: 'today', color: 'amber', icon: Clock },
            { label: 'Absent', value: '2', sub: 'no check-in', color: 'red', icon: XCircle },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600' },
              blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600' },
              amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-600' },
              red:   { bg: 'bg-red-50',   text: 'text-red-700',   badge: 'bg-red-100 text-red-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['attendance', 'leave'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'attendance' ? 'Attendance Log' : 'Leave Requests'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {activeTab === 'attendance' ? 'Today\'s Attendance — 12 Apr 2026' : 'Leave Requests'}
              </h3>
              <button className="btn-ghost text-xs gap-1" onClick={() => toast.info('Filters panel')}>
                <Filter size={13} /> Filter
              </button>
            </div>

            {activeTab === 'attendance' ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check In</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check Out</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hours</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Mode</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {attendanceLog.map(log => {
                    const sc = statusColors[log.status] || statusColors['Present'];
                    return (
                      <tr key={log.id} className="data-table-row">
                        <td className="px-5 py-3 font-medium text-gray-800">{log.emp}</td>
                        <td className="px-3 py-3 text-gray-600 tabular-nums">{log.checkIn}</td>
                        <td className="px-3 py-3 text-gray-600 tabular-nums">{log.checkOut}</td>
                        <td className="px-3 py-3 font-medium text-gray-700 tabular-nums">{log.hours}</td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${log.mode === 'Remote' ? 'bg-violet-50 text-violet-700' : log.mode === 'Office' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                            {log.mode}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{log.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Days</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leaveRequests.map(lr => {
                    const sc = statusColors[lr.status] || statusColors['Pending'];
                    return (
                      <tr key={lr.id} className="data-table-row">
                        <td className="px-5 py-3">
                          <p className="font-medium text-gray-800">{lr.emp}</p>
                          <p className="text-[10px] text-gray-400">Applied {lr.appliedOn}</p>
                        </td>
                        <td className="px-3 py-3 text-sm text-gray-600">{lr.type}</td>
                        <td className="px-3 py-3 text-sm text-gray-600">{lr.from} – {lr.to}</td>
                        <td className="px-3 py-3 font-semibold text-gray-700 tabular-nums">{lr.days}d</td>
                        <td className="px-3 py-3">
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{lr.status}</span>
                        </td>
                        <td className="px-3 py-3">
                          {lr.status === 'Pending' && (
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600 transition-colors" onClick={() => toast.success(`${lr.emp}'s leave approved`)}>
                                <CheckCircle2 size={13} />
                              </button>
                              <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors" onClick={() => toast.error(`${lr.emp}'s leave rejected`)}>
                                <XCircle size={13} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          {/* Calendar */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>April 2026</h3>
                <div className="flex items-center gap-1">
                  <button className="p-1 rounded hover:bg-gray-100 text-gray-500" onClick={() => toast.info('Previous month')}>
                    <ChevronLeft size={14} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-100 text-gray-500" onClick={() => toast.info('Next month')}>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                  <div key={i} className="text-center text-[10px] font-semibold text-gray-400 py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells for April starting on Tuesday */}
                <div /><div />
                {calendarDays.map(d => (
                  <div
                    key={d.day}
                    className={`aspect-square flex items-center justify-center rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      d.status === 'today' ? 'bg-blue-600 text-white' :
                      d.status === 'present' ? 'bg-green-50 text-green-700 hover:bg-green-100' :
                      d.status === 'leave' ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' :
                      d.status === 'weekend'? 'bg-gray-50 text-gray-400' : 'text-gray-500 hover:bg-gray-50'
                    }`}
                    onClick={() => toast.info(`April ${d.day} — ${d.status}`)}
                  >
                    {d.day}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 mt-4 flex-wrap">
                {[
                  { color: 'bg-green-400', label: 'Present' },
                  { color: 'bg-amber-400', label: 'Leave' },
                  { color: 'bg-blue-600', label: 'Today' },
                  { color: 'bg-gray-200', label: 'Weekend' },
                ].map((l, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                    <span className="text-[10px] text-gray-500">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leave Balance Summary */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Leave Balance</h3>
              <div className="space-y-3">
                {[
                  { type: 'Casual Leave', total: 12, avg: 7.2, color: 'bg-blue-500' },
                  { type: 'Sick Leave', total: 8, avg: 5.8, color: 'bg-red-400' },
                  { type: 'Earned Leave', total: 15, avg: 9.1, color: 'bg-green-500' },
                  { type: 'Comp Off', total: 4, avg: 1.5, color: 'bg-violet-400' },
                ].map((lb, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">{lb.type}</span>
                      <span className="text-xs font-semibold text-gray-700 tabular-nums">Avg {lb.avg}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${lb.color}`} style={{ width: `${(lb.avg / lb.total) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
