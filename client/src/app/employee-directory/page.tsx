'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Search, Grid3X3, List, Download, Plus, Mail, Phone, MapPin, ChevronRight, Users, Building2, UserCheck, UserX } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const employees = [
  { id: 'emp-001', name: 'Rahul Kapoor', role: 'Super Admin / CEO', dept: 'Management', branch: 'Ahmedabad HQ', email: 'rahul.k@iroid.in', phone: '+91 98765 00001', status: 'Active', joinDate: '01 Jan 2020', grade: 'L7', type: 'Full-Time', reportingTo: null, avatar: 'RK', color: 'from-blue-500 to-blue-700' },
  { id: 'emp-002', name: 'Meera Joshi', role: 'HR Manager', dept: 'Human Resources', branch: 'Ahmedabad HQ', email: 'meera.j@iroid.in', phone: '+91 98765 00002', status: 'Active', joinDate: '15 Mar 2021', grade: 'L5', type: 'Full-Time', reportingTo: 'Rahul Kapoor', avatar: 'MJ', color: 'from-violet-500 to-violet-700' },
  { id: 'emp-003', name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', branch: 'Ahmedabad HQ', email: 'suresh.k@iroid.in', phone: '+91 98765 00003', status: 'Active', joinDate: '10 Jun 2021', grade: 'L6', type: 'Full-Time', reportingTo: 'Rahul Kapoor', avatar: 'SK', color: 'from-green-500 to-green-700' },
  { id: 'emp-004', name: 'Priya Desai', role: 'Flutter Developer', dept: 'Engineering', branch: 'Ahmedabad HQ', email: 'priya.d@iroid.in', phone: '+91 98765 00004', status: 'Active', joinDate: '01 Aug 2022', grade: 'L3', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'PD', color: 'from-cyan-500 to-cyan-700' },
  { id: 'emp-005', name: 'Amit Shah', role: 'React Developer', dept: 'Engineering', branch: 'Ahmedabad HQ', email: 'amit.s@iroid.in', phone: '+91 98765 00005', status: 'Active', joinDate: '15 Sep 2022', grade: 'L3', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'AS', color: 'from-indigo-500 to-indigo-700' },
  { id: 'emp-006', name: 'Neha Gupta', role: 'UI/UX Designer', dept: 'Design', branch: 'Ahmedabad HQ', email: 'neha.g@iroid.in', phone: '+91 98765 00006', status: 'Active', joinDate: '01 Nov 2022', grade: 'L3', type: 'Full-Time', reportingTo: 'Rahul Kapoor', avatar: 'NG', color: 'from-pink-500 to-pink-700' },
  { id: 'emp-007', name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', branch: 'Ahmedabad HQ', email: 'ravi.p@iroid.in', phone: '+91 98765 00007', status: 'Active', joinDate: '01 Jan 2023', grade: 'L2', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'RP', color: 'from-orange-500 to-orange-700' },
  { id: 'emp-008', name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', branch: 'Ahmedabad HQ', email: 'anita.r@iroid.in', phone: '+91 98765 00008', status: 'Active', joinDate: '15 Feb 2022', grade: 'L5', type: 'Full-Time', reportingTo: 'Rahul Kapoor', avatar: 'AR', color: 'from-teal-500 to-teal-700' },
  { id: 'emp-009', name: 'Kiran Mehta', role: 'Backend Developer', dept: 'Engineering', branch: 'Surat Office', email: 'kiran.m@iroid.in', phone: '+91 98765 00009', status: 'Active', joinDate: '01 Apr 2023', grade: 'L3', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'KM', color: 'from-amber-500 to-amber-700' },
  { id: 'emp-010', name: 'Divya Singh', role: 'iOS Developer', dept: 'Engineering', branch: 'Surat Office', email: 'divya.s@iroid.in', phone: '+91 98765 00010', status: 'On Leave', joinDate: '15 May 2023', grade: 'L3', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'DS', color: 'from-rose-500 to-rose-700' },
  { id: 'emp-011', name: 'Sanjay Verma', role: 'DevOps Engineer', dept: 'Infrastructure', branch: 'Ahmedabad HQ', email: 'sanjay.v@iroid.in', phone: '+91 98765 00011', status: 'Active', joinDate: '01 Jul 2023', grade: 'L4', type: 'Full-Time', reportingTo: 'Suresh Kumar', avatar: 'SV', color: 'from-lime-500 to-lime-700' },
  { id: 'emp-012', name: 'Pooja Nair', role: 'HR Executive', dept: 'Human Resources', branch: 'Ahmedabad HQ', email: 'pooja.n@iroid.in', phone: '+91 98765 00012', status: 'Active', joinDate: '01 Sep 2023', grade: 'L2', type: 'Full-Time', reportingTo: 'Meera Joshi', avatar: 'PN', color: 'from-fuchsia-500 to-fuchsia-700' },
];

const departments = ['All', 'Engineering', 'Design', 'Quality', 'Delivery', 'Human Resources', 'Infrastructure', 'Management'];

export default function EmployeeDirectoryPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = employees.filter(e => {
    const matchDept = dept === 'All' || e.dept === dept;
    const matchStatus = statusFilter === 'All' || e.status === statusFilter;
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchStatus && matchSearch;
  });

  const activeCount = employees.filter(e => e.status === 'Active').length;
  const onLeaveCount = employees.filter(e => e.status === 'On Leave').length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Employee Directory
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">{employees.length} employees · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exporting employee data...')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Add employee form opened')}>
              <Plus size={14} /> Add Employee
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Employees', value: employees.length, icon: Users, color: 'blue' },
            { label: 'Active', value: activeCount, icon: UserCheck, color: 'green' },
            { label: 'On Leave', value: onLeaveCount, icon: UserX, color: 'amber' },
            { label: 'Departments', value: 7, icon: Building2, color: 'violet' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100 text-amber-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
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
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters & View Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-48 max-w-64">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <select
            value={dept}
            onChange={e => setDept(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option>All</option>
            <option>Active</option>
            <option>On Leave</option>
            <option>Inactive</option>
          </select>
          <div className="ml-auto flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('grid')}
              className={`p-1.5 rounded-md transition-colors ${view === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Grid3X3 size={15} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <List size={15} />
            </button>
          </div>
        </div>

        {/* Grid View */}
        {view === 'grid' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
            {filtered.map(emp => (
              <div
                key={emp.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all cursor-pointer group"
                onClick={() => toast.success(`Opening ${emp.name}'s profile`)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                    <span className="text-white text-base font-semibold">{emp.avatar}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 leading-tight">{emp.name}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">{emp.role}</p>
                  <span className={`status-badge mt-2 text-[10px] ${emp.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                    {emp.status}
                  </span>
                  <p className="text-[10px] text-gray-400 mt-2">{emp.dept}</p>
                  <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100" onClick={e => { e.stopPropagation(); toast.success(`Email sent to ${emp.name}`); }}>
                      <Mail size={12} />
                    </button>
                    <button className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100" onClick={e => { e.stopPropagation(); toast.success(`Calling ${emp.name}`); }}>
                      <Phone size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {view === 'list' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Branch</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reporting To</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(emp => (
                  <tr key={emp.id} className="data-table-row cursor-pointer" onClick={() => toast.success(`Opening ${emp.name}'s profile`)}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center flex-shrink-0`}>
                          <span className="text-white text-xs font-semibold">{emp.avatar}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{emp.name}</p>
                          <p className="text-[10px] text-gray-400">{emp.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-600">{emp.dept}</td>
                    <td className="px-3 py-3">
                      <span className="status-badge bg-gray-100 text-gray-700 text-[10px]">{emp.grade}</span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin size={11} />
                        {emp.branch}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-600">{emp.reportingTo || '—'}</td>
                    <td className="px-3 py-3">
                      <span className={`status-badge text-[10px] ${emp.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={e => { e.stopPropagation(); toast.success(`Opening ${emp.name}'s full profile`); }}>
                        View <ChevronRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
