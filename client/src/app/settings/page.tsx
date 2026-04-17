'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

import { Plus, Download, Settings, Users, Shield, Key, Globe, Database, Save } from 'lucide-react';
import { toast } from 'sonner';

const roles = [
  { id: 'role-001', name: 'Super Admin', users: 1, permissions: 'Full Access', description: 'Complete system access including tenant management', color: 'bg-red-100 text-red-700' },
  { id: 'role-002', name: 'HR Manager', users: 2, permissions: 'HRMS Full', description: 'Full HRMS access — employees, payroll, performance, recruitment', color: 'bg-violet-100 text-violet-700' },
  { id: 'role-003', name: 'Project Manager', users: 3, permissions: 'PMS Full', description: 'Full PMS access — projects, milestones, tasks, reports', color: 'bg-blue-100 text-blue-700' },
  { id: 'role-004', name: 'Team Lead', users: 5, permissions: 'PMS + Team', description: 'Project tasks, team visibility, time tracking, reviews', color: 'bg-green-100 text-green-700' },
  { id: 'role-005', name: 'Developer', users: 12, permissions: 'Task + Time', description: 'Own tasks, time logging, self-service, learning', color: 'bg-cyan-100 text-cyan-700' },
  { id: 'role-006', name: 'Finance', users: 2, permissions: 'Payroll + Reports', description: 'Payroll, compliance, reimbursements, financial reports', color: 'bg-amber-100 text-amber-700' },
  { id: 'role-007', name: 'Client', users: 8, permissions: 'Portal Only', description: 'Client portal — project status, builds, feedback', color: 'bg-gray-100 text-gray-600' },
];

const users = [
  { id: 'usr-001', name: 'Rahul Kapoor', email: 'rahul@iroid.in', role: 'Super Admin', dept: 'Management', status: 'Active', lastLogin: '12 Apr 2026', twoFA: true },
  { id: 'usr-002', name: 'Meera Joshi', email: 'meera@iroid.in', role: 'HR Manager', dept: 'HR', status: 'Active', lastLogin: '12 Apr 2026', twoFA: true },
  { id: 'usr-003', name: 'Anita Rao', email: 'anita@iroid.in', role: 'Project Manager', dept: 'PM', status: 'Active', lastLogin: '11 Apr 2026', twoFA: false },
  { id: 'usr-004', name: 'Suresh Kumar', email: 'suresh@iroid.in', role: 'Team Lead', dept: 'Backend', status: 'Active', lastLogin: '12 Apr 2026', twoFA: true },
  { id: 'usr-005', name: 'Priya Desai', email: 'priya@iroid.in', role: 'Developer', dept: 'Flutter', status: 'Active', lastLogin: '12 Apr 2026', twoFA: false },
  { id: 'usr-006', name: 'Amit Shah', email: 'amit@iroid.in', role: 'Developer', dept: 'React', status: 'Active', lastLogin: '10 Apr 2026', twoFA: false },
  { id: 'usr-007', name: 'Ravi Patel', email: 'ravi@iroid.in', role: 'Developer', dept: 'QA', status: 'Active', lastLogin: '11 Apr 2026', twoFA: false },
  { id: 'usr-008', name: 'Neha Gupta', email: 'neha@iroid.in', role: 'Developer', dept: 'Design', status: 'Inactive', lastLogin: '05 Apr 2026', twoFA: false },
];

const auditLogs = [
  { id: 'log-001', user: 'Rahul Kapoor', action: 'Updated salary structure for L5 grade', module: 'Payroll', timestamp: '12 Apr 2026, 10:32 AM', ip: '192.168.1.10', type: 'Update' },
  { id: 'log-002', user: 'Meera Joshi', action: 'Approved leave for Priya Desai', module: 'Attendance', timestamp: '12 Apr 2026, 09:15 AM', ip: '192.168.1.12', type: 'Approve' },
  { id: 'log-003', user: 'Anita Rao', action: 'Created milestone: GPS Module v3.2', module: 'PMS', timestamp: '11 Apr 2026, 04:45 PM', ip: '192.168.1.15', type: 'Create' },
  { id: 'log-004', user: 'Rahul Kapoor', action: 'Changed role of Suresh Kumar to Team Lead', module: 'User Management', timestamp: '11 Apr 2026, 02:30 PM', ip: '192.168.1.10', type: 'Permission' },
  { id: 'log-005', user: 'Meera Joshi', action: 'Exported payroll report — April 2026', module: 'Payroll', timestamp: '10 Apr 2026, 11:00 AM', ip: '192.168.1.12', type: 'Export' },
  { id: 'log-006', user: 'Anita Rao', action: 'Approved change request: Multi-currency support', module: 'PMS', timestamp: '10 Apr 2026, 09:45 AM', ip: '192.168.1.15', type: 'Approve' },
];

const actionTypeColors: Record<string, string> = {
  Update: 'bg-blue-100 text-blue-700',
  Approve: 'bg-green-100 text-green-700',
  Create: 'bg-violet-100 text-violet-700',
  Permission: 'bg-red-100 text-red-700',
  Export: 'bg-amber-100 text-amber-700',
  Delete: 'bg-red-100 text-red-700',
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'audit' | 'general'>('users');
  const [companyName, setCompanyName] = useState('iRoid Solutions Pvt. Ltd.');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [twoFARequired, setTwoFARequired] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('8');

  const handleSaveGeneral = () => toast.success('Settings saved successfully');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Administration / Settings</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Settings & Administration</h1>
            <p className="text-sm text-gray-500 mt-0.5">User management · Roles · Security · Audit logs</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Settings exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('User invited')}><Plus size={14} /> Invite User</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: '8', sub: '7 active', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Roles Defined', value: '7', sub: 'Custom roles', icon: Shield, color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: '2FA Enabled', value: '3', sub: '37.5% of users', icon: Key, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Audit Events (Apr)', value: '6', sub: 'Logged actions', icon: Database, color: 'text-amber-600', bg: 'bg-amber-50' },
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
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {(['users', 'roles', 'audit', 'general'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'users' ? 'User Management' : tab === 'roles' ? 'Roles & Permissions' : tab === 'audit' ? 'Audit Logs' : 'General Settings'}
              </button>
            ))}
          </div>

          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['User', 'Role', 'Department', 'Last Login', '2FA', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{row.name}</p>
                        <p className="text-xs text-gray-400">{row.email}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.role}</td>
                      <td className="px-4 py-3 text-gray-500">{row.dept}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.lastLogin}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.twoFA ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{row.twoFA ? 'Enabled' : 'Disabled'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{row.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success(`Role updated for ${row.name}`)}>Edit Role</button>
                          <span className="text-gray-300">·</span>
                          <button className="text-xs text-red-500 hover:underline" onClick={() => toast.error(`${row.name} deactivated`)}>Deactivate</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {roles.map(role => (
                <div key={role.id} className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50/50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${role.color}`}>{role.name}</span>
                        <span className="text-xs text-gray-400">{role.users} users</span>
                      </div>
                      <p className="text-xs text-gray-600">{role.description}</p>
                    </div>
                    <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success(`Editing ${role.name} permissions`)}>Edit</button>
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    <Shield size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-500">{role.permissions}</span>
                  </div>
                </div>
              ))}
              <button className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-colors" onClick={() => toast.success('Custom role creation opened')}>
                <Plus size={20} className="text-gray-400 mx-auto mb-1" />
                <p className="text-sm text-gray-500">Create Custom Role</p>
              </button>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['User', 'Action', 'Module', 'Type', 'IP Address', 'Timestamp'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {auditLogs.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.user}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-[250px]">{row.action}</td>
                      <td className="px-4 py-3 text-gray-500">{row.module}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${actionTypeColors[row.type] || 'bg-gray-100 text-gray-600'}`}>{row.type}</span></td>
                      <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.ip}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="p-5 space-y-6 max-w-2xl">
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><Globe size={16} className="text-blue-600" /> Company Settings</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Company Name</label>
                    <input className="input-field text-sm" value={companyName} onChange={e => setCompanyName(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Timezone</label>
                    <select className="input-field text-sm" value={timezone} onChange={e => setTimezone(e.target.value)}>
                      {['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Singapore'].map(tz => <option key={tz}>{tz}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><Key size={16} className="text-green-600" /> Security Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Require 2FA for all users</p>
                      <p className="text-xs text-gray-500">Force two-factor authentication for all accounts</p>
                    </div>
                    <button onClick={() => setTwoFARequired(!twoFARequired)} className={`w-10 h-5 rounded-full transition-colors relative ${twoFARequired ? 'bg-blue-600' : 'bg-gray-200'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${twoFARequired ? 'left-5' : 'left-0.5'}`} />
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Session Timeout (hours)</label>
                    <select className="input-field text-sm w-32" value={sessionTimeout} onChange={e => setSessionTimeout(e.target.value)}>
                      {['1', '4', '8', '12', '24'].map(h => <option key={h}>{h}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <button className="btn-primary text-sm" onClick={handleSaveGeneral}><Save size={14} /> Save Settings</button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
