'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Users, ChevronDown, ChevronRight, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';

interface OrgNode {
  id: string;
  name: string;
  role: string;
  dept: string;
  grade: string;
  avatar: string;
  color: string;
  email: string;
  reports: OrgNode[];
}

const orgTree: OrgNode = {
  id: 'emp-001', name: 'Rahul Kapoor', role: 'CEO', dept: 'Management', grade: 'L7',
  avatar: 'RK', color: 'from-blue-500 to-blue-700', email: 'rahul.k@iroid.in',
  reports: [
    {
      id: 'emp-002', name: 'Meera Joshi', role: 'HR Manager', dept: 'Human Resources', grade: 'L5',
      avatar: 'MJ', color: 'from-violet-500 to-violet-700', email: 'meera.j@iroid.in',
      reports: [
        { id: 'emp-012', name: 'Pooja Nair', role: 'HR Executive', dept: 'Human Resources', grade: 'L2', avatar: 'PN', color: 'from-fuchsia-500 to-fuchsia-700', email: 'pooja.n@iroid.in', reports: [] },
      ],
    },
    {
      id: 'emp-003', name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', grade: 'L6',
      avatar: 'SK', color: 'from-green-500 to-green-700', email: 'suresh.k@iroid.in',
      reports: [
        { id: 'emp-004', name: 'Priya Desai', role: 'Flutter Developer', dept: 'Engineering', grade: 'L3', avatar: 'PD', color: 'from-cyan-500 to-cyan-700', email: 'priya.d@iroid.in', reports: [] },
        { id: 'emp-005', name: 'Amit Shah', role: 'React Developer', dept: 'Engineering', grade: 'L3', avatar: 'AS', color: 'from-indigo-500 to-indigo-700', email: 'amit.s@iroid.in', reports: [] },
        { id: 'emp-007', name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', grade: 'L2', avatar: 'RP', color: 'from-orange-500 to-orange-700', email: 'ravi.p@iroid.in', reports: [] },
        { id: 'emp-009', name: 'Kiran Mehta', role: 'Backend Developer', dept: 'Engineering', grade: 'L3', avatar: 'KM', color: 'from-amber-500 to-amber-700', email: 'kiran.m@iroid.in', reports: [] },
        { id: 'emp-010', name: 'Divya Singh', role: 'iOS Developer', dept: 'Engineering', grade: 'L3', avatar: 'DS', color: 'from-rose-500 to-rose-700', email: 'divya.s@iroid.in', reports: [] },
        { id: 'emp-011', name: 'Sanjay Verma', role: 'DevOps Engineer', dept: 'Infrastructure', grade: 'L4', avatar: 'SV', color: 'from-lime-500 to-lime-700', email: 'sanjay.v@iroid.in', reports: [] },
      ],
    },
    {
      id: 'emp-008', name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', grade: 'L5',
      avatar: 'AR', color: 'from-teal-500 to-teal-700', email: 'anita.r@iroid.in',
      reports: [],
    },
    {
      id: 'emp-006', name: 'Neha Gupta', role: 'UI/UX Designer', dept: 'Design', grade: 'L3',
      avatar: 'NG', color: 'from-pink-500 to-pink-700', email: 'neha.g@iroid.in',
      reports: [],
    },
  ],
};

function OrgCard({ node, level = 0 }: { node: OrgNode; level?: number }) {
  const [expanded, setExpanded] = useState(level < 2);

  return (
    <div className="flex flex-col items-center">
      {/* Card */}
      <div className="relative group">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 w-44 hover:shadow-md transition-all cursor-pointer"
          onClick={() => node.reports.length > 0 && setExpanded(!expanded)}>
          <div className="flex flex-col items-center text-center">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${node.color} flex items-center justify-center mb-2`}>
              <span className="text-white text-sm font-semibold">{node.avatar}</span>
            </div>
            <p className="text-xs font-semibold text-gray-800 leading-tight">{node.name}</p>
            <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{node.role}</p>
            <span className="status-badge bg-gray-100 text-gray-600 text-[9px] mt-1.5">{node.grade}</span>
            {node.reports.length > 0 && (
              <div className="flex items-center gap-1 mt-2 text-[10px] text-blue-600">
                {expanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                <span>{node.reports.length} reports</span>
              </div>
            )}
          </div>
          {/* Hover actions */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <button className="p-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100" onClick={e => { e.stopPropagation(); toast.success(`Email ${node.name}`); }}><Mail size={10} /></button>
            <button className="p-1 rounded bg-green-50 text-green-600 hover:bg-green-100" onClick={e => { e.stopPropagation(); toast.success(`Call ${node.name}`); }}><Phone size={10} /></button>
          </div>
        </div>
      </div>

      {/* Children */}
      {expanded && node.reports.length > 0 && (
        <div className="mt-0 flex flex-col items-center">
          {/* Vertical line down */}
          <div className="w-0.5 h-6 bg-gray-200" />
          {/* Horizontal line */}
          {node.reports.length > 1 && (
            <div className="relative flex items-start justify-center">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-200" style={{ left: `calc(50% - ${(node.reports.length - 1) * 96}px)`, right: `calc(50% - ${(node.reports.length - 1) * 96}px)` }} />
            </div>
          )}
          <div className="flex items-start gap-6">
            {node.reports.map((child, i) => (
              <div key={child.id} className="flex flex-col items-center">
                <div className="w-0.5 h-6 bg-gray-200" />
                <OrgCard node={child} level={level + 1} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrgChartPage() {
  const [viewMode, setViewMode] = useState<'tree' | 'list'>('tree');

  const allEmployees = [
    { name: 'Rahul Kapoor', role: 'CEO', dept: 'Management', grade: 'L7', reportsTo: '—', avatar: 'RK', color: 'from-blue-500 to-blue-700' },
    { name: 'Meera Joshi', role: 'HR Manager', dept: 'Human Resources', grade: 'L5', reportsTo: 'Rahul Kapoor', avatar: 'MJ', color: 'from-violet-500 to-violet-700' },
    { name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering', grade: 'L6', reportsTo: 'Rahul Kapoor', avatar: 'SK', color: 'from-green-500 to-green-700' },
    { name: 'Anita Rao', role: 'Project Manager', dept: 'Delivery', grade: 'L5', reportsTo: 'Rahul Kapoor', avatar: 'AR', color: 'from-teal-500 to-teal-700' },
    { name: 'Neha Gupta', role: 'UI/UX Designer', dept: 'Design', grade: 'L3', reportsTo: 'Rahul Kapoor', avatar: 'NG', color: 'from-pink-500 to-pink-700' },
    { name: 'Priya Desai', role: 'Flutter Developer', dept: 'Engineering', grade: 'L3', reportsTo: 'Suresh Kumar', avatar: 'PD', color: 'from-cyan-500 to-cyan-700' },
    { name: 'Amit Shah', role: 'React Developer', dept: 'Engineering', grade: 'L3', reportsTo: 'Suresh Kumar', avatar: 'AS', color: 'from-indigo-500 to-indigo-700' },
    { name: 'Ravi Patel', role: 'QA Engineer', dept: 'Quality', grade: 'L2', reportsTo: 'Suresh Kumar', avatar: 'RP', color: 'from-orange-500 to-orange-700' },
    { name: 'Kiran Mehta', role: 'Backend Developer', dept: 'Engineering', grade: 'L3', reportsTo: 'Suresh Kumar', avatar: 'KM', color: 'from-amber-500 to-amber-700' },
    { name: 'Sanjay Verma', role: 'DevOps Engineer', dept: 'Infrastructure', grade: 'L4', reportsTo: 'Suresh Kumar', avatar: 'SV', color: 'from-lime-500 to-lime-700' },
    { name: 'Pooja Nair', role: 'HR Executive', dept: 'Human Resources', grade: 'L2', reportsTo: 'Meera Joshi', avatar: 'PN', color: 'from-fuchsia-500 to-fuchsia-700' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/employees" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Employee Directory / Org Chart</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Organization Chart</h1>
            <p className="text-sm text-gray-500 mt-0.5">iRoid Solutions · {allEmployees.length} employees</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button onClick={() => setViewMode('tree')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'tree' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>Tree View</button>
              <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>List View</button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Employees', value: '12', color: 'blue' },
            { label: 'Departments', value: '7', color: 'green' },
            { label: 'Avg Team Size', value: '3.2', color: 'amber' },
            { label: 'Management Levels', value: '4', color: 'violet' },
          ].map((kpi, i) => {
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:   { badge: 'bg-blue-100 text-blue-600',    text: 'text-blue-700' },
              green:  { badge: 'bg-green-100 text-green-600',  text: 'text-green-700' },
              amber:  { badge: 'bg-amber-100 text-amber-600',  text: 'text-amber-700' },
              violet: { badge: 'bg-violet-100 text-violet-600', text: 'text-violet-700' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Users size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tree View */}
        {viewMode === 'tree' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 overflow-x-auto">
            <div className="flex justify-center min-w-max">
              <OrgCard node={orgTree} level={0} />
            </div>
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Employee', 'Role', 'Department', 'Grade', 'Reports To', 'Direct Reports'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {allEmployees.map((emp, i) => {
                  const directReports = allEmployees.filter(e => e.reportsTo === emp.name).length;
                  return (
                    <tr key={i} className="data-table-row">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white text-xs font-semibold">{emp.avatar}</span>
                          </div>
                          <span className="text-sm font-medium text-gray-800">{emp.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">{emp.role}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{emp.dept}</td>
                      <td className="px-5 py-3"><span className="status-badge bg-gray-100 text-gray-700 text-[10px]">{emp.grade}</span></td>
                      <td className="px-5 py-3 text-sm text-gray-600">{emp.reportsTo}</td>
                      <td className="px-5 py-3">
                        {directReports > 0
                          ? <span className="status-badge bg-blue-50 text-blue-700 text-[10px]">{directReports} reports</span>
                          : <span className="text-gray-300 text-sm">—</span>}
                      </td>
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
