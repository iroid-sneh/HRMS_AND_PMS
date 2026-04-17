'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Calendar, Clock, CheckCircle, Download, Star, Target, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  tasksCompleted: number;
  tasksTotal: number;
  hoursLogged: number;
  hoursTarget: number;
  performance: number;
  attendance: number;
  onTime: number;
}

const teamMembers: TeamMember[] = [
  { id: '1', name: 'Arjun Mehta', role: 'Senior Developer', tasksCompleted: 18, tasksTotal: 22, hoursLogged: 42, hoursTarget: 40, performance: 87, attendance: 95, onTime: 92 },
  { id: '2', name: 'Priya Sharma', role: 'UI/UX Designer', tasksCompleted: 14, tasksTotal: 16, hoursLogged: 38, hoursTarget: 40, performance: 91, attendance: 98, onTime: 88 },
  { id: '3', name: 'Rahul Verma', role: 'Backend Developer', tasksCompleted: 10, tasksTotal: 18, hoursLogged: 35, hoursTarget: 40, performance: 72, attendance: 85, onTime: 78 },
  { id: '4', name: 'Kiran Kumar', role: 'QA Engineer', tasksCompleted: 22, tasksTotal: 24, hoursLogged: 41, hoursTarget: 40, performance: 93, attendance: 97, onTime: 95 },
  { id: '5', name: 'Mohit Jain', role: 'Flutter Developer', tasksCompleted: 12, tasksTotal: 15, hoursLogged: 39, hoursTarget: 40, performance: 82, attendance: 92, onTime: 85 },
];

const weeklyTaskData = [
  { week: 'W1', completed: 28, total: 35 },
  { week: 'W2', completed: 32, total: 38 },
  { week: 'W3', completed: 25, total: 32 },
  { week: 'W4', completed: 36, total: 40 },
];

const performanceTrend = [
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 79 },
  { month: 'Apr', score: 85 },
];

const radarData = [
  { metric: 'Delivery', value: 85 },
  { metric: 'Quality', value: 78 },
  { metric: 'Attendance', value: 93 },
  { metric: 'Collaboration', value: 88 },
  { metric: 'Learning', value: 72 },
  { metric: 'Communication', value: 80 },
];

const attendanceData = [
  { day: 'Mon', present: 5, absent: 0, late: 0 },
  { day: 'Tue', present: 4, absent: 1, late: 0 },
  { day: 'Wed', present: 5, absent: 0, late: 0 },
  { day: 'Thu', present: 4, absent: 0, late: 1 },
  { day: 'Fri', present: 3, absent: 1, late: 1 },
];

export default function TeamLeaderReportsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'attendance' | 'tasks'>('overview');
  const [period, setPeriod] = useState('this-week');

  const avgPerformance = Math.round(teamMembers.reduce((sum, m) => sum + m.performance, 0) / teamMembers.length);
  const totalTasksDone = teamMembers.reduce((sum, m) => sum + m.tasksCompleted, 0);
  const totalTasksTotal = teamMembers.reduce((sum, m) => sum + m.tasksTotal, 0);
  const avgAttendance = Math.round(teamMembers.reduce((sum, m) => sum + m.attendance, 0) / teamMembers.length);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Team Reports</h1>
            <p className="text-sm text-gray-500 mt-0.5">Comprehensive performance, attendance, and delivery reports for your team</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
            >
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
              <option value="last-month">Last Month</option>
              <option value="this-quarter">This Quarter</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={15} />
              Export Report
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Avg Performance', value: `${avgPerformance}%`, icon: Star, color: 'text-blue-600', bg: 'bg-blue-50', sub: '+3% vs last month' },
            { label: 'Tasks Completed', value: `${totalTasksDone}/${totalTasksTotal}`, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', sub: `${Math.round((totalTasksDone/totalTasksTotal)*100)}% completion rate` },
            { label: 'Avg Attendance', value: `${avgAttendance}%`, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50', sub: '1 member below 90%' },
            { label: 'Total Hours Logged', value: `${teamMembers.reduce((sum, m) => sum + m.hoursLogged, 0)}h`, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', sub: `Target: ${teamMembers.reduce((sum, m) => sum + m.hoursTarget, 0)}h` },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <kpi.icon size={18} className={kpi.color} />
              </div>
              <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-gray-700 font-medium mt-0.5">{kpi.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'performance', label: 'Performance' },
            { key: 'attendance', label: 'Attendance' },
            { key: 'tasks', label: 'Task Delivery' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Weekly Task Completion</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weeklyTaskData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="completed" name="Completed" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="total" name="Total" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Team Performance Radar</h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="Team" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Performance Score Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={performanceTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Performance</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tasks</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">On-Time %</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {teamMembers.sort((a, b) => b.performance - a.performance).map((member, idx) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{member.name}</p>
                            <p className="text-xs text-gray-400">{member.role}</p>
                          </div>
                          {idx === 0 && <Award size={14} className="text-amber-500" />}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-100 rounded-full h-1.5 w-24">
                            <div
                              className={`h-1.5 rounded-full ${member.performance >= 90 ? 'bg-green-500' : member.performance >= 75 ? 'bg-blue-500' : 'bg-amber-500'}`}
                              style={{ width: `${member.performance}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{member.performance}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-900">{member.tasksCompleted}/{member.tasksTotal}</td>
                      <td className="px-5 py-3.5 text-sm text-gray-900">{member.onTime}%</td>
                      <td className="px-5 py-3.5 text-sm text-gray-900">{member.hoursLogged}h / {member.hoursTarget}h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Weekly Attendance Pattern</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={attendanceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="present" name="Present" fill="#22c55e" radius={[4, 4, 0, 0]} stackId="a" />
                  <Bar dataKey="late" name="Late" fill="#f59e0b" stackId="a" />
                  <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Attendance %</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {teamMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-400">{member.role}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-100 rounded-full h-1.5 w-24">
                            <div
                              className={`h-1.5 rounded-full ${member.attendance >= 95 ? 'bg-green-500' : member.attendance >= 85 ? 'bg-blue-500' : 'bg-red-500'}`}
                              style={{ width: `${member.attendance}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{member.attendance}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          member.attendance >= 95 ? 'bg-green-100 text-green-700' :
                          member.attendance >= 85 ? 'bg-blue-100 text-blue-700': 'bg-red-100 text-red-700'
                        }`}>
                          {member.attendance >= 95 ? 'Excellent' : member.attendance >= 85 ? 'Good' : 'Needs Attention'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Completed</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pending</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Completion Rate</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hours Logged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {teamMembers.map((member) => {
                  const rate = Math.round((member.tasksCompleted / member.tasksTotal) * 100);
                  return (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-400">{member.role}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-semibold text-green-600">{member.tasksCompleted}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-semibold text-amber-600">{member.tasksTotal - member.tasksCompleted}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-100 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${rate >= 90 ? 'bg-green-500' : rate >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}
                              style={{ width: `${rate}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{rate}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-900">{member.hoursLogged}h</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
