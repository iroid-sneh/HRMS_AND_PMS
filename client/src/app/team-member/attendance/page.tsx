'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { CheckCircle2, XCircle, Clock, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

type AttStatus = 'P' | 'WFH' | 'L' | 'A' | 'H' | 'WO';

interface DayRecord {
  date: number;
  day: string;
  status: AttStatus;
  checkIn: string;
  checkOut: string;
  hours: number;
}

const statusConfig: Record<AttStatus, { label: string; color: string; bg: string; icon?: React.ElementType }> = {
  P: { label: 'Present', color: 'text-green-700', bg: 'bg-green-100', icon: CheckCircle2 },
  WFH: { label: 'WFH', color: 'text-blue-700', bg: 'bg-blue-100', icon: Home },
  L: { label: 'On Leave', color: 'text-amber-700', bg: 'bg-amber-100', icon: Clock },
  A: { label: 'Absent', color: 'text-red-700', bg: 'bg-red-100', icon: XCircle },
  H: { label: 'Holiday', color: 'text-violet-700', bg: 'bg-violet-100' },
  WO: { label: 'Week Off', color: 'text-gray-500', bg: 'bg-gray-100' },
};

const attendanceData: DayRecord[] = [
  { date: 1, day: 'Tue', status: 'P', checkIn: '09:02', checkOut: '18:15', hours: 9.2 },
  { date: 2, day: 'Wed', status: 'P', checkIn: '09:10', checkOut: '18:05', hours: 8.9 },
  { date: 3, day: 'Thu', status: 'WFH', checkIn: '09:30', checkOut: '18:30', hours: 9.0 },
  { date: 4, day: 'Fri', status: 'P', checkIn: '09:05', checkOut: '18:00', hours: 8.9 },
  { date: 5, day: 'Sat', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 6, day: 'Sun', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 7, day: 'Mon', status: 'P', checkIn: '09:00', checkOut: '18:10', hours: 9.2 },
  { date: 8, day: 'Tue', status: 'P', checkIn: '09:15', checkOut: '18:20', hours: 9.1 },
  { date: 9, day: 'Wed', status: 'WFH', checkIn: '09:45', checkOut: '18:45', hours: 9.0 },
  { date: 10, day: 'Thu', status: 'L', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 11, day: 'Fri', status: 'L', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 12, day: 'Sat', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 13, day: 'Sun', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 14, day: 'Mon', status: 'P', checkIn: '09:08', checkOut: '18:12', hours: 9.1 },
  { date: 15, day: 'Tue', status: 'P', checkIn: '09:20', checkOut: '18:25', hours: 9.1 },
  { date: 16, day: 'Wed', status: 'H', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 17, day: 'Thu', status: 'P', checkIn: '09:00', checkOut: '18:00', hours: 9.0 },
  { date: 18, day: 'Fri', status: 'WFH', checkIn: '09:30', checkOut: '18:30', hours: 9.0 },
  { date: 19, day: 'Sat', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 20, day: 'Sun', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 21, day: 'Mon', status: 'P', checkIn: '09:05', checkOut: '18:10', hours: 9.1 },
  { date: 22, day: 'Tue', status: 'P', checkIn: '09:10', checkOut: '18:15', hours: 9.1 },
  { date: 23, day: 'Wed', status: 'A', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 24, day: 'Thu', status: 'P', checkIn: '09:00', checkOut: '18:05', hours: 9.1 },
  { date: 25, day: 'Fri', status: 'P', checkIn: '09:15', checkOut: '18:20', hours: 9.1 },
  { date: 26, day: 'Sat', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 27, day: 'Sun', status: 'WO', checkIn: '–', checkOut: '–', hours: 0 },
  { date: 28, day: 'Mon', status: 'P', checkIn: '09:02', checkOut: '18:08', hours: 9.1 },
  { date: 29, day: 'Tue', status: 'WFH', checkIn: '09:30', checkOut: '18:30', hours: 9.0 },
  { date: 30, day: 'Wed', status: 'P', checkIn: '09:10', checkOut: '18:15', hours: 9.1 },
];

const weeklyTrend = [
  { week: 'W1', present: 4, wfh: 1, leave: 0, absent: 0 },
  { week: 'W2', present: 3, wfh: 1, leave: 2, absent: 0 },
  { week: 'W3', present: 4, wfh: 1, leave: 0, absent: 1 },
  { week: 'W4', present: 4, wfh: 1, leave: 0, absent: 0 },
];

export default function AttendancePage() {
  const [month] = useState('April 2025');

  const workDays = attendanceData.filter(d => d.status !== 'WO' && d.status !== 'H');
  const present = workDays.filter(d => d.status === 'P').length;
  const wfh = workDays.filter(d => d.status === 'WFH').length;
  const leave = workDays.filter(d => d.status === 'L').length;
  const absent = workDays.filter(d => d.status === 'A').length;
  const totalWorkDays = workDays.length;
  const attendanceRate = Math.round(((present + wfh) / totalWorkDays) * 100);
  const totalHours = attendanceData.reduce((s, d) => s + d.hours, 0);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Attendance</h1>
            <p className="text-sm text-gray-500 mt-0.5">Track your daily attendance and work hours</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><ChevronLeft size={16} /></button>
            <span className="text-sm font-semibold text-gray-700 px-3">{month}</span>
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><ChevronRight size={16} /></button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Attendance Rate', value: `${attendanceRate}%`, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'Present', value: present, color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'WFH', value: wfh, color: 'text-blue-700', bg: 'bg-blue-50' },
            { label: 'On Leave', value: leave, color: 'text-amber-700', bg: 'bg-amber-50' },
            { label: 'Absent', value: absent, color: 'text-red-700', bg: 'bg-red-50' },
            { label: 'Total Hours', value: `${totalHours.toFixed(0)}h`, color: 'text-violet-700', bg: 'bg-violet-50' },
          ].map(c => (
            <div key={c.label} className={`rounded-xl p-4 ${c.bg}`}>
              <p className="text-xs text-gray-500">{c.label}</p>
              <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Monthly Calendar</h3>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400 py-1">{d}</div>
            ))}
          </div>
          {/* Offset for April starting on Tuesday */}
          <div className="grid grid-cols-7 gap-1">
            <div /> {/* Monday blank */}
            {attendanceData.map(d => {
              const cfg = statusConfig[d.status];
              return (
                <div key={d.date} className={`rounded-lg p-2 text-center ${cfg.bg} group relative cursor-pointer`}>
                  <p className={`text-xs font-bold ${cfg.color}`}>{d.date}</p>
                  <p className={`text-[9px] font-medium ${cfg.color} mt-0.5`}>{cfg.label}</p>
                  {d.checkIn !== '–' && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-gray-800 text-white text-[9px] rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                      {d.checkIn} – {d.checkOut} · {d.hours}h
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
            {(Object.entries(statusConfig) as [AttStatus, typeof statusConfig[AttStatus]][]).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className={`w-3 h-3 rounded-sm ${cfg.bg}`} />
                {cfg.label}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Weekly Attendance Breakdown</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyTrend} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#22c55e" name="Present" radius={[3, 3, 0, 0]} stackId="a" />
              <Bar dataKey="wfh" fill="#3b82f6" name="WFH" radius={[0, 0, 0, 0]} stackId="a" />
              <Bar dataKey="leave" fill="#f59e0b" name="Leave" radius={[0, 0, 0, 0]} stackId="a" />
              <Bar dataKey="absent" fill="#ef4444" name="Absent" radius={[0, 0, 3, 3]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Log */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Attendance Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Date', 'Day', 'Status', 'Check In', 'Check Out', 'Hours'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {attendanceData.filter(d => d.status !== 'WO').map(d => {
                  const cfg = statusConfig[d.status];
                  return (
                    <tr key={d.date} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-4 py-2.5 text-sm text-gray-700">Apr {d.date}</td>
                      <td className="px-4 py-2.5 text-sm text-gray-500">{d.day}</td>
                      <td className="px-4 py-2.5">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                      </td>
                      <td className="px-4 py-2.5 text-sm text-gray-700">{d.checkIn}</td>
                      <td className="px-4 py-2.5 text-sm text-gray-700">{d.checkOut}</td>
                      <td className="px-4 py-2.5 text-sm font-medium text-gray-800">{d.hours > 0 ? `${d.hours}h` : '–'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
