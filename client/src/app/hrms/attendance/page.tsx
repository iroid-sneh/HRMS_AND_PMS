'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { CheckCircle2, XCircle, Clock, Calendar, Download, Plus } from 'lucide-react';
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

const statusColors: Record<string, { bg: string; text: string }> = {
  Present:    { bg: 'bg-green-50',  text: 'text-green-700' },
  Late:       { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Absent:     { bg: 'bg-red-50',    text: 'text-red-700' },
  'On Leave': { bg: 'bg-blue-50',   text: 'text-blue-700' },
  Approved:   { bg: 'bg-green-50',  text: 'text-green-700' },
  Pending:    { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Rejected:   { bg: 'bg-red-50',    text: 'text-red-700' },
};

export default function HRMSAttendanceLeavePage() {
  const [activeTab, setActiveTab] = useState<'attendance' | 'leave' | 'holidays'>('attendance');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Attendance & Leave</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Attendance & Leave</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exporting attendance report...')}><Download size={14} /> Export</button>
            <Link href="/hrms/attendance/apply" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Apply Leave</Link>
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
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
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
          {(['attendance', 'leave', 'holidays'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'leave' ? 'Leave Requests' : tab === 'holidays' ? 'Holiday Calendar' : 'Attendance Log'}
            </button>
          ))}
        </div>

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Today's Attendance — 12 Apr 2026</h3>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Check In', 'Check Out', 'Hours', 'Mode', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {attendanceLog.map(a => {
                  const sc = statusColors[a.status];
                  return (
                    <tr key={a.id} className="data-table-row">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-[10px] font-semibold">{a.emp.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <span className="text-sm font-medium text-gray-800">{a.emp}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">{a.checkIn}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{a.checkOut}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{a.hours}</td>
                      <td className="px-5 py-3"><span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{a.mode}</span></td>
                      <td className="px-5 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{a.status}</span></td>
                      <td className="px-5 py-3">
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Viewing ${a.emp}'s attendance details`)}>Details</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Leave Requests Tab */}
        {activeTab === 'leave' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Leave Requests</h3>
              <Link href="/hrms/attendance/apply" className="btn-primary text-xs flex items-center gap-1"><Plus size={12} /> Apply Leave</Link>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Leave Type', 'From', 'To', 'Days', 'Reason', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {leaveRequests.map(lr => {
                  const sc = statusColors[lr.status];
                  return (
                    <tr key={lr.id} className="data-table-row">
                      <td className="px-5 py-3 font-medium text-gray-800">{lr.emp}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{lr.type}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{lr.from}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{lr.to}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{lr.days}d</td>
                      <td className="px-5 py-3 text-sm text-gray-500 max-w-32 truncate">{lr.reason}</td>
                      <td className="px-5 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{lr.status}</span></td>
                      <td className="px-5 py-3">
                        {lr.status === 'Pending' && (
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600" onClick={() => toast.success(`${lr.emp}'s leave approved`)} title="Approve"><CheckCircle2 size={13} /></button>
                            <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500" onClick={() => toast.error(`${lr.emp}'s leave rejected`)} title="Reject"><XCircle size={13} /></button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Holiday Calendar */}
        {activeTab === 'holidays' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Holiday Calendar — 2026</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { date: '26 Jan', name: 'Republic Day', type: 'National' },
                { date: '14 Mar', name: 'Holi', type: 'Festival' },
                { date: '14 Apr', name: 'Ambedkar Jayanti', type: 'National' },
                { date: '01 May', name: 'Labour Day', type: 'National' },
                { date: '15 Aug', name: 'Independence Day', type: 'National' },
                { date: '02 Oct', name: 'Gandhi Jayanti', type: 'National' },
                { date: '20 Oct', name: 'Diwali', type: 'Festival' },
                { date: '25 Dec', name: 'Christmas', type: 'Festival' },
              ].map((h, i) => (
                <div key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Calendar size={16} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-700">{h.name}</p>
                    <p className="text-[10px] text-gray-400">{h.date}</p>
                  </div>
                  <span className={`status-badge text-[10px] ${h.type === 'National' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{h.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
