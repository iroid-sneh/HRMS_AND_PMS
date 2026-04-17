'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Clock, CheckCircle, AlertCircle, Search, X, Edit2, Check, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AttendanceRecord {
  id: string;
  employee: string;
  empId: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: number;
  status: 'Present' | 'Late' | 'Absent' | 'WFH' | 'Half Day';
  correctionRequest?: string;
}

interface CorrectionRequest {
  id: string;
  employee: string;
  date: string;
  reason: string;
  requestedIn: string;
  requestedOut: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const attendanceData: AttendanceRecord[] = [
  { id: '1', employee: 'Arjun Mehta', empId: 'EMP-042', department: 'Engineering', date: '11 Apr 2025', checkIn: '09:05', checkOut: '18:30', hours: 9.4, status: 'Present' },
  { id: '2', employee: 'Priya Sharma', empId: 'EMP-031', department: 'Design', date: '11 Apr 2025', checkIn: '09:45', checkOut: '18:15', hours: 8.5, status: 'Late' },
  { id: '3', employee: 'Rahul Verma', empId: 'EMP-055', department: 'Engineering', date: '11 Apr 2025', checkIn: '—', checkOut: '—', hours: 0, status: 'Absent' },
  { id: '4', employee: 'Sneha Patel', empId: 'EMP-028', department: 'HR', date: '11 Apr 2025', checkIn: '09:00', checkOut: '18:00', hours: 9.0, status: 'WFH' },
  { id: '5', employee: 'Kiran Kumar', empId: 'EMP-061', department: 'QA', date: '11 Apr 2025', checkIn: '09:10', checkOut: '13:30', hours: 4.3, status: 'Half Day' },
  { id: '6', employee: 'Mohit Jain', empId: 'EMP-067', department: 'Engineering', date: '11 Apr 2025', checkIn: '09:00', checkOut: '18:00', hours: 9.0, status: 'WFH' },
  { id: '7', employee: 'Deepa Nair', empId: 'EMP-038', department: 'Marketing', date: '11 Apr 2025', checkIn: '10:15', checkOut: '18:00', hours: 7.75, status: 'Late' },
];

const correctionRequests: CorrectionRequest[] = [
  { id: 'CR-001', employee: 'Rahul Verma', date: '10 Apr 2025', reason: 'Forgot to check in — was working from office', requestedIn: '09:00', requestedOut: '18:00', status: 'Pending' },
  { id: 'CR-002', employee: 'Kiran Kumar', date: '09 Apr 2025', reason: 'System issue — biometric not working', requestedIn: '09:05', requestedOut: '18:30', status: 'Pending' },
  { id: 'CR-003', employee: 'Priya Sharma', date: '08 Apr 2025', reason: 'Check-out not recorded due to power outage', requestedIn: '09:00', requestedOut: '18:00', status: 'Approved' },
];

const weeklyTrend = [
  { day: 'Mon', present: 42, absent: 4, late: 3 },
  { day: 'Tue', present: 44, absent: 2, late: 3 },
  { day: 'Wed', present: 40, absent: 5, late: 4 },
  { day: 'Thu', present: 43, absent: 3, late: 3 },
  { day: 'Fri', present: 38, absent: 6, late: 5 },
];

const statusColors: Record<string, string> = {
  Present: 'bg-green-100 text-green-700',
  Late: 'bg-amber-100 text-amber-700',
  Absent: 'bg-red-100 text-red-700',
  WFH: 'bg-blue-100 text-blue-700',
  'Half Day': 'bg-purple-100 text-purple-700',
};

export default function HRManagerAttendancePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'corrections'>('overview');
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState('2025-04-11');

  const filteredAttendance = attendanceData.filter(r => {
    const matchSearch = r.employee.toLowerCase().includes(search.toLowerCase()) || r.empId.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || r.department === deptFilter;
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const todayStats = {
    present: attendanceData.filter(r => r.status === 'Present' || r.status === 'WFH').length,
    late: attendanceData.filter(r => r.status === 'Late').length,
    absent: attendanceData.filter(r => r.status === 'Absent').length,
    halfDay: attendanceData.filter(r => r.status === 'Half Day').length,
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Attendance Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Review attendance, approve corrections, and monitor patterns</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Present Today', value: todayStats.present, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Late Arrivals', value: todayStats.late, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Absent', value: todayStats.absent, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Pending Corrections', value: correctionRequests.filter(c => c.status === 'Pending').length, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-600 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Weekly Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Weekly Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="present" name="Present" fill="#22c55e" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="late" name="Late" fill="#f59e0b" radius={[0, 0, 0, 0]} stackId="a" />
              <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {[
            { key: 'overview', label: 'Daily Overview' },
            { key: 'corrections', label: `Correction Requests (${correctionRequests.filter(c => c.status === 'Pending').length})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'overview' | 'corrections')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Filters */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employee..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
              >
                <option value="all">All Departments</option>
                {['Engineering', 'Design', 'QA', 'HR', 'Finance', 'Marketing'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
              >
                <option value="all">All Status</option>
                {['Present', 'Late', 'Absent', 'WFH', 'Half Day'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check In</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Check Out</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hours</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredAttendance.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{record.employee}</p>
                          <p className="text-xs text-gray-400">{record.empId}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-600">{record.department}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-900 font-mono">{record.checkIn}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-900 font-mono">{record.checkOut}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-900">{record.hours > 0 ? `${record.hours}h` : '—'}</td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${statusColors[record.status]}`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button className="text-xs text-blue-600 font-medium hover:underline">
                          <Edit2 size={13} className="inline mr-1" />
                          Correct
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'corrections' && (
          <div className="space-y-3">
            {correctionRequests.map((req) => (
              <div key={req.id} className="bg-white rounded-xl border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-gray-400">{req.id}</span>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        req.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                        req.status === 'Approved'? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{req.employee}</p>
                    <p className="text-xs text-gray-500 mt-1">Date: {req.date} · Requested: {req.requestedIn} – {req.requestedOut}</p>
                    <p className="text-xs text-gray-600 mt-2 bg-gray-50 rounded-lg px-3 py-2">{req.reason}</p>
                  </div>
                  {req.status === 'Pending' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">
                        <Check size={13} />
                        Approve
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-red-500 rounded-lg hover:bg-red-600">
                        <X size={13} />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
