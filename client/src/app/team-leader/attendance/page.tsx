'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { CheckCircle2, XCircle, Home, AlertTriangle, Download, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const teamMembers = [
  { id: 1, name: 'Arjun Mehta', avatar: 'AM', avatarColor: 'bg-blue-600', role: 'Sr. Flutter Dev' },
  { id: 2, name: 'Sneha Patel', avatar: 'SP', avatarColor: 'bg-violet-600', role: 'React Developer' },
  { id: 3, name: 'Priya Sharma', avatar: 'PS', avatarColor: 'bg-pink-600', role: 'UI/UX Designer' },
  { id: 4, name: 'Karan Verma', avatar: 'KV', avatarColor: 'bg-green-600', role: 'Backend Dev' },
  { id: 5, name: 'Divya Rao', avatar: 'DR', avatarColor: 'bg-amber-600', role: 'QA Engineer' },
  { id: 6, name: 'Rohit Nair', avatar: 'RN', avatarColor: 'bg-cyan-600', role: 'Flutter Developer' },
  { id: 7, name: 'Meera Joshi', avatar: 'MJ', avatarColor: 'bg-rose-600', role: 'RN Developer' },
  { id: 8, name: 'Vikram Singh', avatar: 'VS', avatarColor: 'bg-indigo-600', role: 'DevOps Engineer' },
];

// Attendance for current week (Mon-Sat)
const weekDays = ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11', 'Sat 12'];
const attendanceData: Record<number, Record<string, string>> = {
  1: { 'Mon 7': 'P', 'Tue 8': 'P', 'Wed 9': 'WFH', 'Thu 10': 'P', 'Fri 11': 'P', 'Sat 12': 'P' },
  2: { 'Mon 7': 'P', 'Tue 8': 'WFH', 'Wed 9': 'P', 'Thu 10': 'P', 'Fri 11': 'WFH', 'Sat 12': 'A' },
  3: { 'Mon 7': 'P', 'Tue 8': 'P', 'Wed 9': 'P', 'Thu 10': 'P', 'Fri 11': 'P', 'Sat 12': 'P' },
  4: { 'Mon 7': 'L', 'Tue 8': 'L', 'Wed 9': 'P', 'Thu 10': 'P', 'Fri 11': 'P', 'Sat 12': 'P' },
  5: { 'Mon 7': 'P', 'Tue 8': 'P', 'Wed 9': 'L', 'Thu 10': 'L', 'Fri 11': 'L', 'Sat 12': 'A' },
  6: { 'Mon 7': 'P', 'Tue 8': 'P', 'Wed 9': 'P', 'Thu 10': 'WFH', 'Fri 11': 'P', 'Sat 12': 'P' },
  7: { 'Mon 7': 'P', 'Tue 8': 'P', 'Wed 9': 'P', 'Thu 10': 'P', 'Fri 11': 'P', 'Sat 12': 'A' },
  8: { 'Mon 7': 'WFH', 'Tue 8': 'WFH', 'Wed 9': 'P', 'Thu 10': 'P', 'Fri 11': 'WFH', 'Sat 12': 'A' },
};

const monthlyTrend = [
  { week: 'W1', present: 7, wfh: 2, leave: 1, absent: 0 },
  { week: 'W2', present: 6, wfh: 2, leave: 1, absent: 1 },
  { week: 'W3', present: 8, wfh: 1, leave: 1, absent: 0 },
  { week: 'W4', present: 7, wfh: 2, leave: 0, absent: 1 },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  P: { label: 'Present', color: 'text-green-700', bg: 'bg-green-100', icon: CheckCircle2 },
  WFH: { label: 'WFH', color: 'text-blue-700', bg: 'bg-blue-100', icon: Home },
  L: { label: 'Leave', color: 'text-amber-700', bg: 'bg-amber-100', icon: Calendar },
  A: { label: 'Absent', color: 'text-red-700', bg: 'bg-red-100', icon: XCircle },
};

export default function AttendanceOversightPage() {
  const [selectedDate, setSelectedDate] = useState('Today');

  const todayStats = {
    present: Object.values(attendanceData).filter(d => d['Fri 11'] === 'P').length,
    wfh: Object.values(attendanceData).filter(d => d['Fri 11'] === 'WFH').length,
    leave: Object.values(attendanceData).filter(d => d['Fri 11'] === 'L').length,
    absent: Object.values(attendanceData).filter(d => d['Fri 11'] === 'A').length,
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Attendance Oversight</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team iRoid Alpha · April 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline">← Dashboard</Link>
            <button className="flex items-center gap-2 border border-gray-200 text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Present', value: todayStats.present, icon: CheckCircle2, color: 'bg-green-50 text-green-700', border: 'border-green-100' },
            { label: 'WFH', value: todayStats.wfh, icon: Home, color: 'bg-blue-50 text-blue-700', border: 'border-blue-100' },
            { label: 'On Leave', value: todayStats.leave, icon: Calendar, color: 'bg-amber-50 text-amber-700', border: 'border-amber-100' },
            { label: 'Absent', value: todayStats.absent, icon: XCircle, color: 'bg-red-50 text-red-700', border: 'border-red-100' },
          ].map(stat => (
            <div key={stat.label} className={`bg-white rounded-2xl border ${stat.border} shadow-sm p-4 flex items-center gap-4`}>
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center flex-shrink-0`}>
                <stat.icon size={18} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly Attendance Grid */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Weekly Attendance — Apr 7–12, 2026</h3>
            <div className="flex items-center gap-3">
              {Object.entries(statusConfig).map(([key, val]) => (
                <div key={key} className="flex items-center gap-1">
                  <div className={`w-2.5 h-2.5 rounded-full ${val.bg}`} />
                  <span className="text-xs text-gray-500">{val.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left text-xs font-semibold text-gray-500 px-4 py-3 w-48">Member</th>
                  {weekDays.map(day => (
                    <th key={day} className="text-center text-xs font-semibold text-gray-500 px-3 py-3">{day}</th>
                  ))}
                  <th className="text-center text-xs font-semibold text-gray-500 px-3 py-3">Attendance %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {teamMembers.map(member => {
                  const memberData = attendanceData[member.id];
                  const presentDays = Object.values(memberData).filter(v => v === 'P' || v === 'WFH').length;
                  const pct = Math.round((presentDays / weekDays.length) * 100);
                  return (
                    <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-full ${member.avatarColor} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>{member.avatar}</div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                            <p className="text-xs text-gray-400">{member.role}</p>
                          </div>
                        </div>
                      </td>
                      {weekDays.map(day => {
                        const status = memberData[day];
                        const cfg = statusConfig[status];
                        return (
                          <td key={day} className="px-3 py-3 text-center">
                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold ${cfg.bg} ${cfg.color}`}>
                              {status}
                            </span>
                          </td>
                        );
                      })}
                      <td className="px-3 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Trend Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Monthly Attendance Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Weekly breakdown — April 2026</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" name="Present" fill="#22c55e" stackId="a" />
              <Bar dataKey="wfh" name="WFH" fill="#3b82f6" stackId="a" />
              <Bar dataKey="leave" name="Leave" fill="#f59e0b" stackId="a" />
              <Bar dataKey="absent" name="Absent" fill="#ef4444" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Attendance Alerts */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Attendance Alerts</h3>
          <div className="space-y-3">
            {[
              { member: 'Divya Rao', issue: '3 consecutive leave days this week', type: 'warning' },
              { member: 'Sneha Patel', issue: 'Absent on Saturday without prior notice', type: 'error' },
              { member: 'Vikram Singh', issue: 'WFH for 3 days this week — check-in required', type: 'info' },
            ].map((alert, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${alert.type === 'error' ? 'bg-red-50' : alert.type === 'warning' ? 'bg-amber-50' : 'bg-blue-50'}`}>
                <AlertTriangle size={16} className={alert.type === 'error' ? 'text-red-600' : alert.type === 'warning' ? 'text-amber-600' : 'text-blue-600'} />
                <div>
                  <span className="text-sm font-semibold text-gray-800">{alert.member}</span>
                  <span className="text-sm text-gray-600"> — {alert.issue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
