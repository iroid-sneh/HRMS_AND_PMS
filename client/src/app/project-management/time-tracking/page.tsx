'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Clock, Edit2, Download } from 'lucide-react';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const timeEntries = [
  { id: 'te-001', date: '11 Apr 2026', employee: 'Sneha Patil', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Implement Google Maps integration', hours: 6, billable: true, notes: 'Completed map rendering and marker placement' },
  { id: 'te-002', date: '11 Apr 2026', employee: 'Priya Mehta', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Build real-time location WebSocket', hours: 7, billable: true, notes: 'WebSocket connection established, testing in progress' },
  { id: 'te-003', date: '11 Apr 2026', employee: 'Karan Joshi', project: 'StyleNest E-commerce', projectId: 'proj-004', task: 'Implement checkout payment gateway', hours: 5, billable: true, notes: 'Razorpay integration 60% complete' },
  { id: 'te-004', date: '10 Apr 2026', employee: 'Sneha Patil', project: 'HealthSync Mobile', projectId: 'proj-003', task: 'Patient appointment booking UI', hours: 8, billable: true, notes: 'Calendar component done, booking flow WIP' },
  { id: 'te-005', date: '10 Apr 2026', employee: 'Divya Nair', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Write unit tests for API layer', hours: 4, billable: false, notes: 'Test coverage at 65%' },
  { id: 'te-006', date: '10 Apr 2026', employee: 'Amit Shah', project: 'StyleNest E-commerce', projectId: 'proj-004', task: 'Fix cart item quantity update bug', hours: 3, billable: false, notes: 'Root cause identified, fix applied' },
  { id: 'te-007', date: '09 Apr 2026', employee: 'Rohan Verma', project: 'LogiTrack Admin Panel', projectId: 'proj-002', task: 'Admin panel user management', hours: 6, billable: true, notes: 'CRUD operations complete' },
  { id: 'te-008', date: '09 Apr 2026', employee: 'Priya Mehta', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Driver profile CRUD APIs', hours: 5, billable: true, notes: 'All endpoints implemented' },
  { id: 'te-009', date: '08 Apr 2026', employee: 'Karan Joshi', project: 'FinEdge Analytics', projectId: 'proj-005', task: 'Analytics chart components', hours: 7, billable: true, notes: 'Bar and line charts done' },
  { id: 'te-010', date: '08 Apr 2026', employee: 'Arjun Sharma', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Sprint planning & review', hours: 3, billable: false, notes: 'Sprint 5 planning completed' },
  { id: 'te-011', date: '07 Apr 2026', employee: 'Sneha Patil', project: 'TruckNow – Flutter App', projectId: 'proj-001', task: 'Push notification setup (FCM)', hours: 4, billable: true, notes: 'FCM configured, test notifications working' },
  { id: 'te-012', date: '07 Apr 2026', employee: 'Suresh Kumar', project: 'iRoid Internal HRMS', projectId: 'proj-007', task: 'CI/CD pipeline setup', hours: 8, billable: false, notes: 'GitHub Actions workflow configured' },
];

const weeklyData = [
  { day: 'Mon', hours: 42 }, { day: 'Tue', hours: 38 }, { day: 'Wed', hours: 45 },
  { day: 'Thu', hours: 40 }, { day: 'Fri', hours: 35 }, { day: 'Sat', hours: 8 },
];

const employees = Array.from(new Set(timeEntries.map(t => t.employee)));
const projects = Array.from(new Set(timeEntries.map(t => t.project)));

export default function TimeTrackingPage() {
  const [search, setSearch] = useState('');
  const [filterEmployee, setFilterEmployee] = useState('All');
  const [filterProject, setFilterProject] = useState('All');
  const [showLogForm, setShowLogForm] = useState(false);
  const [logForm, setLogForm] = useState({ employee: '', project: '', task: '', hours: '', date: '', billable: true, notes: '' });

  const filtered = timeEntries.filter(t => {
    const matchSearch = t.task.toLowerCase().includes(search.toLowerCase()) || t.employee.toLowerCase().includes(search.toLowerCase());
    const matchEmployee = filterEmployee === 'All' || t.employee === filterEmployee;
    const matchProject = filterProject === 'All' || t.project === filterProject;
    return matchSearch && matchEmployee && matchProject;
  });

  const totalHours = filtered.reduce((sum, t) => sum + t.hours, 0);
  const billableHours = filtered.filter(t => t.billable).reduce((sum, t) => sum + t.hours, 0);

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Time entry logged successfully!');
    setShowLogForm(false);
    setLogForm({ employee: '', project: '', task: '', hours: '', date: '', billable: true, notes: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Time Tracking</h1>
            <p className="text-sm text-gray-500 mt-0.5">Log and review time entries across all projects</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.success('Exported time report')} className="btn-secondary text-sm flex items-center gap-1.5"><Download size={14} /> Export</button>
            <button onClick={() => setShowLogForm(true)} className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> Log Time</button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Hours (Filtered)', value: `${totalHours}h`, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Billable Hours', value: `${billableHours}h`, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Non-Billable', value: `${totalHours - billableHours}h`, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Billable Rate', value: `${Math.round((billableHours / totalHours) * 100)}%`, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-2xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">This Week's Hours by Day</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Log Time Form */}
        {showLogForm && (
          <div className="bg-white rounded-xl border border-blue-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Log Time Entry</h3>
            <form onSubmit={handleLogSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={logForm.employee} onChange={e => setLogForm(p => ({ ...p, employee: e.target.value }))}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                <option value="">Select employee...</option>
                {employees.map(e => <option key={e}>{e}</option>)}
              </select>
              <select value={logForm.project} onChange={e => setLogForm(p => ({ ...p, project: e.target.value }))}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                <option value="">Select project...</option>
                {projects.map(p => <option key={p}>{p}</option>)}
              </select>
              <input type="text" value={logForm.task} onChange={e => setLogForm(p => ({ ...p, task: e.target.value }))} placeholder="Task description"
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              <input type="number" value={logForm.hours} onChange={e => setLogForm(p => ({ ...p, hours: e.target.value }))} placeholder="Hours"
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              <input type="date" value={logForm.date} onChange={e => setLogForm(p => ({ ...p, date: e.target.value }))}
                className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg cursor-pointer">
                <input type="checkbox" checked={logForm.billable} onChange={e => setLogForm(p => ({ ...p, billable: e.target.checked }))} className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Billable</span>
              </label>
              <input type="text" value={logForm.notes} onChange={e => setLogForm(p => ({ ...p, notes: e.target.value }))} placeholder="Notes (optional)"
                className="sm:col-span-2 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              <div className="flex gap-2">
                <button type="submit" className="flex-1 btn-primary text-sm">Save</button>
                <button type="button" onClick={() => setShowLogForm(false)} className="flex-1 btn-secondary text-sm">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search entries..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterEmployee} onChange={e => setFilterEmployee(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Employees</option>
              {employees.map(e => <option key={e}>{e}</option>)}
            </select>
            <select value={filterProject} onChange={e => setFilterProject(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Projects</option>
              {projects.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Date', 'Employee', 'Project', 'Task', 'Hours', 'Billable', 'Notes', ''].map(h => (
                    <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(t => (
                  <tr key={t.id} className="hover:bg-gray-50/50 group">
                    <td className="px-4 py-3 text-xs text-gray-600">{t.date}</td>
                    <td className="px-4 py-3 text-xs font-medium text-gray-800">{t.employee}</td>
                    <td className="px-4 py-3">
                      <Link href={`/project-management/projects/${t.projectId}`} className="text-xs text-blue-600 hover:text-blue-700">{t.project}</Link>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-700 max-w-[200px] truncate">{t.task}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-xs font-semibold text-gray-800"><Clock size={11} className="text-gray-400" />{t.hours}h</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${t.billable ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {t.billable ? 'Billable' : 'Non-Billable'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 max-w-[180px] truncate">{t.notes}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toast.success(`Editing entry for ${t.employee}`)} className="p-1.5 rounded-lg hover:bg-amber-50 text-gray-400 hover:text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Edit2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing {filtered.length} entries · {totalHours}h total</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
