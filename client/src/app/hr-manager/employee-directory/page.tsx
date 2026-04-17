'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Users, Search, Download, Upload, Plus, Eye, Edit2, MoreVertical, Phone, Building2, Calendar, TrendingUp, UserCheck, UserX, AlertCircle, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface Employee {
  id: string;
  name: string;
  empId: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  manager: string;
  joinDate: string;
  status: 'Active' | 'On Leave' | 'Probation' | 'Notice Period' | 'Inactive';
  type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Intern';
  location: string;
}

const employees: Employee[] = [
  { id: '1', name: 'Arjun Mehta', empId: 'EMP-042', email: 'arjun.mehta@iroid.com', phone: '+91 98765 43210', department: 'Engineering', designation: 'Senior Developer', manager: 'Vikram Singh', joinDate: '15 Jan 2022', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '2', name: 'Priya Sharma', empId: 'EMP-031', email: 'priya.sharma@iroid.com', phone: '+91 98765 11111', department: 'Design', designation: 'UI/UX Designer', manager: 'Neha Joshi', joinDate: '10 Mar 2021', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '3', name: 'Rahul Verma', empId: 'EMP-055', email: 'rahul.verma@iroid.com', phone: '+91 98765 22222', department: 'Engineering', designation: 'Backend Developer', manager: 'Vikram Singh', joinDate: '01 Jun 2023', status: 'Probation', type: 'Full-Time', location: 'Remote' },
  { id: '4', name: 'Sneha Patel', empId: 'EMP-028', email: 'sneha.patel@iroid.com', phone: '+91 98765 33333', department: 'HR', designation: 'HR Executive', manager: 'Kavita Nair', joinDate: '20 Aug 2020', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '5', name: 'Kiran Kumar', empId: 'EMP-061', email: 'kiran.kumar@iroid.com', phone: '+91 98765 44444', department: 'QA', designation: 'QA Engineer', manager: 'Amit Desai', joinDate: '15 Sep 2023', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '6', name: 'Anita Desai', empId: 'EMP-019', email: 'anita.desai@iroid.com', phone: '+91 98765 55555', department: 'Finance', designation: 'Finance Manager', manager: 'Rajesh Gupta', joinDate: '05 Jan 2019', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '7', name: 'Mohit Jain', empId: 'EMP-067', email: 'mohit.jain@iroid.com', phone: '+91 98765 66666', department: 'Engineering', designation: 'Flutter Developer', manager: 'Vikram Singh', joinDate: '01 Jan 2024', status: 'Probation', type: 'Full-Time', location: 'Remote' },
  { id: '8', name: 'Deepa Nair', empId: 'EMP-038', email: 'deepa.nair@iroid.com', phone: '+91 98765 77777', department: 'Marketing', designation: 'Marketing Executive', manager: 'Suresh Iyer', joinDate: '12 May 2021', status: 'Notice Period', type: 'Full-Time', location: 'Pune HQ' },
  { id: '9', name: 'Suresh Iyer', empId: 'EMP-012', email: 'suresh.iyer@iroid.com', phone: '+91 98765 88888', department: 'Marketing', designation: 'Marketing Manager', manager: 'Rajesh Gupta', joinDate: '10 Feb 2018', status: 'Active', type: 'Full-Time', location: 'Pune HQ' },
  { id: '10', name: 'Pooja Mishra', empId: 'EMP-073', email: 'pooja.mishra@iroid.com', phone: '+91 98765 99999', department: 'Engineering', designation: 'Frontend Developer', manager: 'Vikram Singh', joinDate: '15 Mar 2024', status: 'Active', type: 'Contract', location: 'Remote' },
];

const deptData = [
  { dept: 'Engineering', count: 18 },
  { dept: 'Design', count: 5 },
  { dept: 'QA', count: 7 },
  { dept: 'HR', count: 4 },
  { dept: 'Finance', count: 3 },
  { dept: 'Marketing', count: 4 },
];

const statusData = [
  { name: 'Active', value: 38, color: '#22c55e' },
  { name: 'Probation', value: 6, color: '#f59e0b' },
  { name: 'Notice Period', value: 3, color: '#ef4444' },
  { name: 'On Leave', value: 2, color: '#3b82f6' },
];

const statusColors: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  'On Leave': 'bg-blue-100 text-blue-700',
  Probation: 'bg-amber-100 text-amber-700',
  'Notice Period': 'bg-red-100 text-red-700',
  Inactive: 'bg-gray-100 text-gray-600',
};

export default function HRManagerEmployeeDirectoryPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.empId.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || e.department === deptFilter;
    const matchStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Employee Directory</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage all employees — active, upcoming, and exited</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Upload size={15} />
              Bulk Import
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={15} />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              <Plus size={15} />
              Add Employee
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Total Employees', value: '49', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active', value: '38', icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'On Probation', value: '6', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Notice Period', value: '3', icon: UserX, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'New This Month', value: '4', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.bg} rounded-xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <kpi.icon size={18} className={kpi.color} />
              </div>
              <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-gray-600 mt-0.5">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Headcount by Department</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={deptData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Employee Status Distribution</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                    {statusData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {statusData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                    <span className="text-xs font-semibold text-gray-900 ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, ID, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Departments</option>
            {['Engineering', 'Design', 'QA', 'HR', 'Finance', 'Marketing'].map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">All Status</option>
            {['Active', 'Probation', 'Notice Period', 'On Leave', 'Inactive'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {selected.size > 0 && (
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-gray-500">{selected.size} selected</span>
              <button className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Bulk Action</button>
              <button onClick={() => setSelected(new Set())} className="p-1.5 hover:bg-gray-100 rounded-lg">
                <X size={14} className="text-gray-500" />
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" className="rounded border-gray-300" onChange={(e) => {
                    if (e.target.checked) setSelected(new Set(filtered.map(e => e.id)));
                    else setSelected(new Set());
                  }} />
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Manager</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Join Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(emp.id)}
                      onChange={() => toggleSelect(emp.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-semibold">
                          {emp.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-400">{emp.empId} · {emp.designation}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Building2 size={13} className="text-gray-400" />
                      {emp.department}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{emp.manager}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Calendar size={13} className="text-gray-400" />
                      {emp.joinDate}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${statusColors[emp.status]}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">{emp.type}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedEmployee(emp)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="View"
                      >
                        <Eye size={15} />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg" title="Edit">
                        <Edit2 size={15} />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg" title="More">
                        <MoreVertical size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Employee Detail Modal */}
        {selectedEmployee && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Employee Profile</h2>
                <button onClick={() => setSelectedEmployee(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white text-xl font-bold">
                      {selectedEmployee.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedEmployee.name}</h3>
                    <p className="text-sm text-gray-500">{selectedEmployee.designation} · {selectedEmployee.department}</p>
                    <span className={`mt-1 inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${statusColors[selectedEmployee.status]}`}>
                      {selectedEmployee.status}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Employee ID', value: selectedEmployee.empId },
                    { label: 'Employment Type', value: selectedEmployee.type },
                    { label: 'Email', value: selectedEmployee.email },
                    { label: 'Phone', value: selectedEmployee.phone },
                    { label: 'Manager', value: selectedEmployee.manager },
                    { label: 'Location', value: selectedEmployee.location },
                    { label: 'Join Date', value: selectedEmployee.joinDate },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium text-gray-900 truncate">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-5">
                  <button className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                    View Full Profile
                  </button>
                  <button className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Edit Employee
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
