'use client';
import React, { useState } from 'react';
import { CheckCircle2, XCircle, Clock, Users, AlertTriangle, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


// Backend integration point: GET /api/manager/team-dashboard?managerId=mgr-007
const pendingApprovals = [
  { id: 'appr-001', type: 'Leave', employee: 'Sneha Patil', detail: 'Sick Leave · 14–15 Apr (2 days)', time: '2h ago', priority: 'normal' },
  { id: 'appr-002', type: 'Timesheet', employee: 'Karan Joshi', detail: 'Week of 7 Apr · 38.5h logged', time: '4h ago', priority: 'normal' },
  { id: 'appr-003', type: 'Attendance', employee: 'Divya Nair', detail: 'Correction: 10 Apr missing clock-out', time: '5h ago', priority: 'low' },
  { id: 'appr-004', type: 'Leave', employee: 'Rohan Verma', detail: 'Casual Leave · 18 Apr (1 day)', time: '1d ago', priority: 'normal' },
];

const teamMembers = [
  { id: 'tm-001', name: 'Sneha Patil', role: 'QA Engineer', attendance: 'Present', tasks: 8, timeLogged: '6.5h', timesheetStatus: 'Submitted', utilization: 82, onLeave: false },
  { id: 'tm-002', name: 'Karan Joshi', role: 'iOS Developer', attendance: 'Present', tasks: 11, timeLogged: '5.0h', timesheetStatus: 'Pending', utilization: 63, onLeave: false },
  { id: 'tm-003', name: 'Divya Nair', role: 'Frontend Dev', attendance: 'Present', tasks: 7, timeLogged: '7.0h', timesheetStatus: 'Submitted', utilization: 88, onLeave: false },
  { id: 'tm-004', name: 'Rohan Verma', role: 'Android Dev', attendance: 'On Leave', tasks: 6, timeLogged: '0h', timesheetStatus: '-', utilization: 0, onLeave: true },
  { id: 'tm-005', name: 'Nisha Kulkarni', role: 'UI/UX Designer', attendance: 'Present', tasks: 5, timeLogged: '4.0h', timesheetStatus: 'Pending', utilization: 50, onLeave: false },
  { id: 'tm-006', name: 'Aditya Bose', role: 'Backend Dev', attendance: 'WFH', tasks: 9, timeLogged: '6.0h', timesheetStatus: 'Submitted', utilization: 75, onLeave: false },
];

const probationReviews = [
  { id: 'prob-001', name: 'Nisha Kulkarni', role: 'UI/UX Designer', probationEnd: '30 Apr 2026', status: 'Pending Review' },
  { id: 'prob-002', name: 'Aditya Bose', role: 'Backend Dev', probationEnd: '15 May 2026', status: 'Extended' },
];

const approvalTypeBadge: Record<string, string> = {
  Leave:      'bg-blue-100 text-blue-700',
  Timesheet:  'bg-violet-100 text-violet-700',
  Attendance: 'bg-amber-100 text-amber-700',
};

export default function ManagerView() {
  const [approvals, setApprovals] = useState(pendingApprovals);

  const handleApprove = (id: string, name: string) => {
    setApprovals((prev) => prev.filter((a) => a.id !== id));
    toast.success(`Approved request from ${name}`);
  };

  const handleReject = (id: string, name: string) => {
    setApprovals((prev) => prev.filter((a) => a.id !== id));
    toast.error(`Rejected request from ${name}`);
  };

  return (
    <div className="space-y-6">
      {/* Manager KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        {[
          { id: 'mgr-kpi-1', label: 'Team Size', value: '6', sub: '1 on leave today', color: 'blue', icon: Users },
          { id: 'mgr-kpi-2', label: 'Pending Approvals', value: String(approvals.length), sub: '2 leave · 2 timesheet', color: 'amber', icon: Clock },
          { id: 'mgr-kpi-3', label: 'Timesheet Compliance', value: '67%', sub: '2 members pending', color: approvals.length > 0 ? 'amber' : 'green', icon: CheckCircle2 },
          { id: 'mgr-kpi-4', label: 'Avg Utilization', value: '60%', sub: '1 member underutilized', color: 'blue', icon: AlertTriangle },
        ].map((kpi) => {
          const Icon = kpi.icon;
          const cMap: Record<string, { bg: string; text: string; badge: string; icon: string }> = {
            blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100',  icon: 'text-blue-500' },
            amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100', icon: 'text-amber-500' },
            green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100', icon: 'text-green-500' },
          };
          const c = cMap[kpi.color] || cMap['blue'];
          return (
            <div key={kpi.id} className="metric-card">
              <div className="flex items-start justify-between mb-2">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{kpi.label}</p>
                <div className={`w-7 h-7 rounded-lg ${c.badge} flex items-center justify-center`}>
                  <Icon size={13} className={c.icon} />
                </div>
              </div>
              <p className={`text-2xl font-bold ${c.text}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
              <p className="text-[10px] text-gray-400 mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
        {/* Approval Queue */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Pending Approvals
              </h3>
              <span className="text-xs font-semibold bg-amber-100 text-amber-700 rounded-full px-2 py-0.5">
                {approvals.length}
              </span>
            </div>
          </div>
          {approvals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center px-5">
              <CheckCircle2 size={28} className="text-green-400 mb-2" />
              <p className="text-sm font-medium text-gray-600">All caught up!</p>
              <p className="text-xs text-gray-400 mt-1">No pending approvals right now</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {approvals.map((a) => (
                <div key={a.id} className="px-5 py-3 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`status-badge text-[10px] ${approvalTypeBadge[a.type]}`}>{a.type}</span>
                        <span className="text-[10px] text-gray-400">{a.time}</span>
                      </div>
                      <p className="text-xs font-semibold text-gray-800">{a.employee}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">{a.detail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleApprove(a.id, a.employee)}
                      className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 px-2.5 py-1 rounded-lg transition-colors"
                    >
                      <CheckCircle2 size={11} /> Approve
                    </button>
                    <button
                      onClick={() => handleReject(a.id, a.employee)}
                      className="flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1 rounded-lg transition-colors"
                    >
                      <XCircle size={11} /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Team Attendance Grid */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              Team Status — Today
            </h3>
            <button className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-700">
              Full report <ChevronRight size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  {['Member', 'Attendance', 'Tasks', 'Time Logged', 'Timesheet', 'Utilization'].map((h) => (
                    <th key={`th-team-${h}`} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-2.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((m) => (
                  <tr key={m.id} className="data-table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.onLeave ? 'bg-gray-100' : 'bg-blue-100'}`}>
                          <span className={`text-[9px] font-bold ${m.onLeave ? 'text-gray-400' : 'text-blue-700'}`}>
                            {m.name.split(' ').map((n) => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-800">{m.name}</p>
                          <p className="text-[10px] text-gray-400">{m.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`status-badge text-[10px] ${
                        m.attendance === 'Present' ? 'bg-green-50 text-green-700' :
                        m.attendance === 'WFH' ? 'bg-blue-50 text-blue-700' :
                        m.attendance === 'On Leave'? 'bg-gray-100 text-gray-500' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {m.attendance}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-xs text-gray-600 font-medium">{m.tasks}</td>
                    <td className="px-4 py-3 tabular-nums text-xs font-medium" style={{ color: m.onLeave ? '#9ca3af' : '#374151' }}>
                      {m.timeLogged}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`status-badge text-[10px] ${
                        m.timesheetStatus === 'Submitted' ? 'bg-green-50 text-green-700' :
                        m.timesheetStatus === 'Pending'? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {m.timesheetStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {m.onLeave ? (
                        <span className="text-xs text-gray-400">—</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${m.utilization >= 80 ? 'bg-green-500' : m.utilization >= 60 ? 'bg-blue-500' : 'bg-amber-400'}`}
                              style={{ width: `${m.utilization}%` }}
                            />
                          </div>
                          <span className="text-xs tabular-nums text-gray-600">{m.utilization}%</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Probation Reviews */}
      <div className="bg-white rounded-xl border border-amber-100 shadow-sm">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-amber-50 bg-amber-50/40 rounded-t-xl">
          <AlertTriangle size={15} className="text-amber-600" />
          <h3 className="text-sm font-semibold text-amber-800" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Probation Reviews Due
          </h3>
          <span className="ml-auto text-xs font-semibold bg-amber-100 text-amber-700 rounded-full px-2 py-0.5">
            {probationReviews.length}
          </span>
        </div>
        <div className="divide-y divide-gray-50">
          {probationReviews.map((pr) => (
            <div key={pr.id} className="flex items-center justify-between px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-amber-700">
                    {pr.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{pr.name}</p>
                  <p className="text-xs text-gray-400">{pr.role} · Probation ends {pr.probationEnd}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`status-badge text-[10px] ${pr.status === 'Pending Review' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                  {pr.status}
                </span>
                <button
                  onClick={() => toast.success(`Opening probation review for ${pr.name}`)}
                  className="btn-secondary text-xs py-1.5"
                >
                  Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}