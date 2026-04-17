'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Download, CalendarDays, Users, Sun, Flag } from 'lucide-react';
import { toast } from 'sonner';

const holidays = [
  { id: 'h001', name: 'Republic Day', date: '26 Jan 2026', day: 'Monday', type: 'National', optional: false },
  { id: 'h002', name: 'Holi', date: '14 Mar 2026', day: 'Saturday', type: 'National', optional: false },
  { id: 'h003', name: 'Good Friday', date: '03 Apr 2026', day: 'Friday', type: 'National', optional: false },
  { id: 'h004', name: 'Dr. Ambedkar Jayanti', date: '14 Apr 2026', day: 'Tuesday', type: 'National', optional: false },
  { id: 'h005', name: 'Maharashtra Day', date: '01 May 2026', day: 'Friday', type: 'Regional', optional: false },
  { id: 'h006', name: 'Eid ul-Fitr', date: '31 Mar 2026', day: 'Tuesday', type: 'National', optional: false },
  { id: 'h007', name: 'Ganesh Chaturthi', date: '25 Aug 2026', day: 'Tuesday', type: 'Regional', optional: false },
  { id: 'h008', name: 'Dussehra', date: '02 Oct 2026', day: 'Friday', type: 'National', optional: false },
  { id: 'h009', name: 'Diwali', date: '20 Oct 2026', day: 'Tuesday', type: 'National', optional: false },
  { id: 'h010', name: 'Diwali (Laxmi Puja)', date: '21 Oct 2026', day: 'Wednesday', type: 'National', optional: false },
  { id: 'h011', name: 'Christmas', date: '25 Dec 2026', day: 'Friday', type: 'National', optional: false },
  { id: 'h012', name: 'Guru Nanak Jayanti', date: '05 Nov 2026', day: 'Thursday', type: 'National', optional: true },
];

const teamLeaves = [
  { emp: 'Priya Desai', dept: 'Flutter', from: '14 Apr 2026', to: '16 Apr 2026', days: 3, type: 'Casual', status: 'Approved' },
  { emp: 'Amit Shah', dept: 'React', from: '21 Apr 2026', to: '21 Apr 2026', days: 1, type: 'Sick', status: 'Approved' },
  { emp: 'Neha Gupta', dept: 'Design', from: '28 Apr 2026', to: '30 Apr 2026', days: 3, type: 'Earned', status: 'Pending' },
  { emp: 'Ravi Patel', dept: 'QA', from: '05 May 2026', to: '07 May 2026', days: 3, type: 'Earned', status: 'Approved' },
  { emp: 'Suresh Kumar', dept: 'Backend', from: '12 May 2026', to: '14 May 2026', days: 3, type: 'Casual', status: 'Pending' },
];

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const typeColors: Record<string, string> = {
  National: 'bg-blue-100 text-blue-700',
  Regional: 'bg-green-100 text-green-700',
  Optional: 'bg-amber-100 text-amber-700',
};

const leaveTypeColors: Record<string, string> = {
  Casual: 'bg-blue-100 text-blue-700',
  Sick: 'bg-red-100 text-red-700',
  Earned: 'bg-green-100 text-green-700',
};

export default function HolidayCalendarPage() {
  const [activeTab, setActiveTab] = useState<'holidays' | 'team' | 'calendar'>('holidays');
  const [selectedMonth, setSelectedMonth] = useState(3);

  const filteredHolidays = holidays.filter(h => {
    const month = new Date(h.date).getMonth();
    return month >= selectedMonth;
  });

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/attendance" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Attendance / Holiday Calendar</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Holiday Calendar 2026</h1>
              <p className="text-sm text-gray-500 mt-0.5">12 public holidays · Team leave planning</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Calendar exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Holiday added')}><Plus size={14} /> Add Holiday</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Holidays', value: '12', sub: 'FY 2026', icon: Flag, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'National Holidays', value: '10', sub: 'Mandatory', icon: Sun, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Regional Holidays', value: '2', sub: 'Maharashtra', icon: CalendarDays, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Team on Leave (Apr)', value: '5', sub: '2 pending approval', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['holidays', 'team', 'calendar'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'holidays' ? 'Public Holidays' : tab === 'team' ? 'Team Leaves' : 'Monthly View'}
              </button>
            ))}
          </div>

          {activeTab === 'holidays' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Holiday', 'Date', 'Day', 'Type', 'Optional'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {holidays.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.name}</td>
                      <td className="px-4 py-3 text-gray-700">{row.date}</td>
                      <td className="px-4 py-3 text-gray-500">{row.day}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[row.type]}`}>{row.type}</span></td>
                      <td className="px-4 py-3">{row.optional ? <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">Optional</span> : <span className="text-gray-400 text-xs">—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'Department', 'From', 'To', 'Days', 'Type', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {teamLeaves.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.emp}</td>
                      <td className="px-4 py-3 text-gray-500">{row.dept}</td>
                      <td className="px-4 py-3 text-gray-700">{row.from}</td>
                      <td className="px-4 py-3 text-gray-700">{row.to}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.days}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${leaveTypeColors[row.type]}`}>{row.type}</span></td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.status === 'Approved' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{row.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        {row.status === 'Pending' && (
                          <div className="flex items-center gap-1">
                            <button className="text-xs text-green-600 hover:underline" onClick={() => toast.success(`Leave approved for ${row.emp}`)}>Approve</button>
                            <span className="text-gray-300">·</span>
                            <button className="text-xs text-red-500 hover:underline" onClick={() => toast.error(`Leave rejected for ${row.emp}`)}>Reject</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <label className="text-sm font-medium text-gray-700">Select Month:</label>
                <select className="input-field text-sm w-40" value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
                  {months.map((m, i) => <option key={m} value={i}>{m} 2026</option>)}
                </select>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-xs font-semibold text-gray-400 py-2">{d}</div>
                ))}
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 2;
                  const isHoliday = holidays.some(h => {
                    const d = new Date(h.date);
                    return d.getMonth() === selectedMonth && d.getDate() === day;
                  });
                  const isLeave = teamLeaves.some(l => {
                    const from = new Date(l.from);
                    return from.getMonth() === selectedMonth && from.getDate() === day;
                  });
                  return (
                    <div key={i} className={`p-2 rounded-lg text-sm min-h-[48px] flex flex-col items-center justify-start ${day < 1 || day > 30 ? 'opacity-0' : isHoliday ? 'bg-blue-50 border border-blue-200' : isLeave ? 'bg-amber-50 border border-amber-200' : 'hover:bg-gray-50'}`}>
                      {day >= 1 && day <= 30 && (
                        <>
                          <span className={`text-xs font-medium ${isHoliday ? 'text-blue-700' : isLeave ? 'text-amber-700' : 'text-gray-700'}`}>{day}</span>
                          {isHoliday && <span className="text-[9px] text-blue-500 mt-0.5">Holiday</span>}
                          {isLeave && !isHoliday && <span className="text-[9px] text-amber-500 mt-0.5">Leave</span>}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-blue-100 border border-blue-200" /><span>Public Holiday</span></div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-amber-100 border border-amber-200" /><span>Team Leave</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
