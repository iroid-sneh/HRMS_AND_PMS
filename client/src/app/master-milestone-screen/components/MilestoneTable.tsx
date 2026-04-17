'use client';
import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Eye, Edit3, AlertTriangle, History, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/milestones?page=1&limit=15
const milestones = [
  {
    id: 'mst-001', project: 'TruckNow – Flutter App', name: 'UI Screens – Phase 2', owner: 'Priya Mehta',
    platform: 'Flutter', initialDate: '10 Apr 2026', updatedDate: '14 Apr 2026', dateChanges: 2,
    progress: 58, remainingTasks: 7, totalTasks: 17, remainingBugs: 3, status: 'At Risk',
    daysLeft: 2, teamSize: 3,
  },
  {
    id: 'mst-002', project: 'LogiTrack Admin Panel', name: 'API Integration Sprint 3', owner: 'Arjun Sharma',
    platform: 'Backend', initialDate: '08 Apr 2026', updatedDate: '11 Apr 2026', dateChanges: 1,
    progress: 34, remainingTasks: 14, totalTasks: 22, remainingBugs: 6, status: 'Overdue',
    daysLeft: -1, teamSize: 2,
  },
  {
    id: 'mst-003', project: 'HealthSync Mobile', name: 'QA Sign-off v2.3', owner: 'Sneha Patil',
    platform: 'QA', initialDate: '16 Apr 2026', updatedDate: '16 Apr 2026', dateChanges: 0,
    progress: 72, remainingTasks: 4, totalTasks: 15, remainingBugs: 2, status: 'At Risk',
    daysLeft: 4, teamSize: 2,
  },
  {
    id: 'mst-004', project: 'StyleNest E-commerce', name: 'Checkout Flow – iOS', owner: 'Karan Joshi',
    platform: 'iOS', initialDate: '05 Apr 2026', updatedDate: '10 Apr 2026', dateChanges: 3,
    progress: 21, remainingTasks: 19, totalTasks: 24, remainingBugs: 8, status: 'Overdue',
    daysLeft: -2, teamSize: 4,
  },
  {
    id: 'mst-005', project: 'FinEdge Analytics', name: 'Analytics Module v1', owner: 'Divya Nair',
    platform: 'Frontend', initialDate: '18 Apr 2026', updatedDate: '18 Apr 2026', dateChanges: 0,
    progress: 44, remainingTasks: 9, totalTasks: 16, remainingBugs: 1, status: 'At Risk',
    daysLeft: 6, teamSize: 2,
  },
  {
    id: 'mst-006', project: 'SalesForge CRM', name: 'Lead Pipeline – Android', owner: 'Rohan Verma',
    platform: 'Android', initialDate: '19 Apr 2026', updatedDate: '19 Apr 2026', dateChanges: 0,
    progress: 61, remainingTasks: 5, totalTasks: 13, remainingBugs: 0, status: 'On Track',
    daysLeft: 7, teamSize: 2,
  },
  {
    id: 'mst-007', project: 'iRoid Internal HRMS', name: 'Payroll Module – Phase 1', owner: 'Arjun Sharma',
    platform: 'Backend', initialDate: '22 Apr 2026', updatedDate: '22 Apr 2026', dateChanges: 0,
    progress: 78, remainingTasks: 3, totalTasks: 14, remainingBugs: 1, status: 'On Track',
    daysLeft: 10, teamSize: 3,
  },
  {
    id: 'mst-008', project: 'EduTrack LMS Portal', name: 'Course Builder v2', owner: 'Karan Joshi',
    platform: 'Frontend', initialDate: '18 Apr 2026', updatedDate: '18 Apr 2026', dateChanges: 0,
    progress: 90, remainingTasks: 1, totalTasks: 10, remainingBugs: 0, status: 'On Track',
    daysLeft: 6, teamSize: 2,
  },
  {
    id: 'mst-009', project: 'NexaShop Marketplace', name: 'Vendor Portal – Backend', owner: 'Sneha Patil',
    platform: 'Backend', initialDate: '25 Mar 2026', updatedDate: '15 Apr 2026', dateChanges: 4,
    progress: 38, remainingTasks: 12, totalTasks: 20, remainingBugs: 5, status: 'On Hold',
    daysLeft: 3, teamSize: 3,
  },
  {
    id: 'mst-010', project: 'CareLink Patient App', name: 'Appointment Module – iOS', owner: 'Divya Nair',
    platform: 'iOS', initialDate: '28 Apr 2026', updatedDate: '28 Apr 2026', dateChanges: 0,
    progress: 52, remainingTasks: 7, totalTasks: 15, remainingBugs: 2, status: 'At Risk',
    daysLeft: 16, teamSize: 2,
  },
  {
    id: 'mst-011', project: 'BizFlow Automation', name: 'Workflow Engine – Final QA', owner: 'Priya Mehta',
    platform: 'QA', initialDate: '05 Apr 2026', updatedDate: '05 Apr 2026', dateChanges: 0,
    progress: 100, remainingTasks: 0, totalTasks: 8, remainingBugs: 0, status: 'Completed',
    daysLeft: 0, teamSize: 1,
  },
  {
    id: 'mst-012', project: 'RetailPro Inventory', name: 'Dashboard Redesign', owner: 'Rohan Verma',
    platform: 'Frontend', initialDate: '10 May 2026', updatedDate: '10 May 2026', dateChanges: 0,
    progress: 15, remainingTasks: 10, totalTasks: 12, remainingBugs: 0, status: 'Upcoming',
    daysLeft: 28, teamSize: 1,
  },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string; rowBg: string }> = {
  'Overdue':   { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500',    rowBg: 'bg-red-50/30' },
  'At Risk':   { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500',  rowBg: 'bg-amber-50/20' },
  'On Track':  { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500',  rowBg: '' },
  'On Hold':   { bg: 'bg-gray-100',  text: 'text-gray-600',   dot: 'bg-gray-400',   rowBg: 'bg-gray-50/50' },
  'Completed': { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500',   rowBg: '' },
  'Upcoming':  { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-400', rowBg: '' },
};

const platformColors: Record<string, string> = {
  Flutter:  'bg-cyan-100 text-cyan-700',
  Backend:  'bg-violet-100 text-violet-700',
  QA:       'bg-pink-100 text-pink-700',
  iOS:      'bg-blue-100 text-blue-700',
  Android:  'bg-green-100 text-green-700',
  Frontend: 'bg-orange-100 text-orange-700',
  Design:   'bg-rose-100 text-rose-700',
};

const statusOptions = ['On Track', 'At Risk', 'Overdue', 'On Hold', 'Completed', 'Upcoming'];

export default function MilestoneTable() {
  const [milestoneData, setMilestoneData] = useState(milestones);
  const [search, setSearch] = useState('');
  const [openStatusDropdown, setOpenStatusDropdown] = useState<string | null>(null);
  const [sortCol, setSortCol] = useState<string | null>('daysLeft');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = milestoneData.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.project.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatusChange = (id: string, newStatus: string) => {
    setMilestoneData((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
    );
    setOpenStatusDropdown(null);
    toast.success(`Milestone status updated to "${newStatus}"`);
  };

  const handleSort = (col: string) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortCol(col); setSortDir('asc'); }
  };

  const SortIcon = ({ col }: { col: string }) =>
    sortCol === col
      ? (sortDir === 'asc' ? <ChevronUp size={11} className="text-blue-600" /> : <ChevronDown size={11} className="text-blue-600" />)
      : <ChevronDown size={11} className="text-gray-300" />;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      {/* Overdue Alert Banner */}
      {milestoneData.filter((m) => m.status === 'Overdue').length > 0 && (
        <div className="flex items-center gap-2 px-5 py-3 bg-red-50 border-b border-red-100 rounded-t-xl">
          <AlertTriangle size={14} className="text-red-500 flex-shrink-0" />
          <p className="text-xs font-medium text-red-700">
            {milestoneData.filter((m) => m.status === 'Overdue').length} milestones are overdue and require immediate attention
          </p>
          <button className="ml-auto text-xs text-red-600 font-semibold hover:text-red-700 flex items-center gap-1">
            Filter overdue <ChevronRight size={11} />
          </button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[1050px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {[
                { key: 'name', label: 'Milestone / Project' },
                { key: 'owner', label: 'Owner' },
                { key: 'platform', label: 'Platform' },
                { key: 'initialDate', label: 'Initial Date' },
                { key: 'updatedDate', label: 'Updated Date' },
                { key: 'progress', label: 'Progress' },
                { key: 'tasks', label: 'Tasks' },
                { key: 'daysLeft', label: 'Due / Days Left' },
                { key: 'status', label: 'Status' },
              ].map((col) => (
                <th
                  key={`th-ms-${col.key}`}
                  onClick={() => !['tasks', 'status'].includes(col.key) && handleSort(col.key)}
                  className={`text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3 ${
                    !['tasks', 'status'].includes(col.key) ? 'cursor-pointer hover:text-gray-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {!['tasks', 'status'].includes(col.key) && <SortIcon col={col.key} />}
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 w-20"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ms) => {
              const sc = statusConfig[ms.status] || statusConfig['On Track'];
              const pc = platformColors[ms.platform] || 'bg-gray-100 text-gray-600';
              return (
                <tr
                  key={ms.id}
                  className={`border-b border-gray-50 transition-colors group hover:bg-blue-50/20 ${sc.rowBg}`}
                >
                  <td className="px-4 py-3">
                    <p className="text-xs text-gray-400 truncate max-w-[160px]">{ms.project}</p>
                    <p className="text-sm font-semibold text-gray-800 truncate max-w-[200px]">{ms.name}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-[8px] font-bold text-blue-700">
                          {ms.owner.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 whitespace-nowrap">{ms.owner.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`status-badge text-[10px] ${pc}`}>{ms.platform}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-xs text-gray-500 whitespace-nowrap">{ms.initialDate}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className={`text-xs whitespace-nowrap font-medium ${
                        ms.updatedDate !== ms.initialDate ? 'text-amber-600' : 'text-gray-500'
                      }`}>
                        {ms.updatedDate}
                      </p>
                      {ms.dateChanges > 0 && (
                        <div className="flex items-center gap-1 mt-0.5">
                          <History size={9} className="text-amber-500" />
                          <span className="text-[9px] text-amber-600">{ms.dateChanges} change{ms.dateChanges > 1 ? 's' : ''}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden flex-shrink-0">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${ms.progress}%`,
                            backgroundColor:
                              ms.status === 'Overdue' ? '#ef4444' :
                              ms.status === 'At Risk' ? '#f59e0b' :
                              ms.status === 'Completed' ? '#3b82f6' :
                              ms.status === 'On Hold' ? '#94a3b8' : '#22c55e',
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-gray-600">{ms.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-0.5">
                      <p className="text-xs text-gray-600 whitespace-nowrap">
                        <span className="font-medium tabular-nums">{ms.remainingTasks}</span>
                        <span className="text-gray-400"> / {ms.totalTasks} tasks</span>
                      </p>
                      {ms.remainingBugs > 0 && (
                        <p className="text-[10px] text-red-500 font-medium">{ms.remainingBugs} open bugs</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-xs text-gray-600 whitespace-nowrap">{ms.updatedDate}</p>
                      <p className={`text-[10px] font-semibold mt-0.5 ${
                        ms.daysLeft < 0 ? 'text-red-600' :
                        ms.daysLeft <= 3 ? 'text-amber-600' :
                        ms.status === 'Completed' ? 'text-blue-600' : 'text-gray-400'
                      }`}>
                        {ms.status === 'Completed' ? '✓ Done' :
                         ms.daysLeft < 0 ? `${Math.abs(ms.daysLeft)}d overdue` :
                         ms.daysLeft === 0 ? 'Due today' :
                         `${ms.daysLeft}d left`}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 relative">
                    <button
                      onClick={() => setOpenStatusDropdown(openStatusDropdown === ms.id ? null : ms.id)}
                      className={`status-badge cursor-pointer hover:opacity-80 transition-opacity text-[10px] ${sc.bg} ${sc.text}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      {ms.status}
                      <ChevronDown size={10} />
                    </button>
                    {openStatusDropdown === ms.id && (
                      <div className="absolute right-0 top-full mt-1 bg-white rounded-xl border border-gray-200 shadow-xl z-20 py-1 min-w-[140px] animate-fade-in">
                        {statusOptions.map((opt) => {
                          const oc = statusConfig[opt] || statusConfig['On Track'];
                          return (
                            <button
                              key={`status-opt-${ms.id}-${opt}`}
                              onClick={() => handleStatusChange(ms.id, opt)}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-50 transition-colors ${
                                ms.status === opt ? 'font-semibold' : ''
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full ${oc.dot}`} />
                              <span className={oc.text}>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        title="View milestone"
                        onClick={() => toast.info(`Opening ${ms.name}`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        title="Edit milestone"
                        onClick={() => toast.info(`Editing ${ms.name}`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                      >
                        <Edit3 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Showing {filtered.length} of {milestones.length} milestones ·
          <span className="text-red-500 font-medium ml-1">{milestoneData.filter((m) => m.status === 'Overdue').length} overdue</span> ·
          <span className="text-amber-500 font-medium ml-1">{milestoneData.filter((m) => m.status === 'At Risk').length} at risk</span>
        </p>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((p) => (
            <button
              key={`ms-page-${p}`}
              className={`w-7 h-7 rounded text-xs font-medium transition-colors ${
                p === 1 ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}