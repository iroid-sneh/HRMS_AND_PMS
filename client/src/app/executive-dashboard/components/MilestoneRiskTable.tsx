'use client';
import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Backend integration point: GET /api/milestones?filter=at-risk&limit=8
const riskMilestones = [
  { id: 'ms-001', project: 'Figma to Flutter – TruckNow', milestone: 'UI Screens – Phase 2', owner: 'Priya Mehta', platform: 'Flutter', dueDate: '14 Apr 2026', progress: 58, status: 'At Risk', daysLeft: 2 },
  { id: 'ms-002', project: 'Admin Panel – LogiTrack', milestone: 'API Integration Sprint 3', owner: 'Arjun Sharma', platform: 'Backend', dueDate: '11 Apr 2026', progress: 34, status: 'Overdue', daysLeft: -1 },
  { id: 'ms-003', project: 'Mobile App – HealthSync', milestone: 'QA Sign-off v2.3', owner: 'Sneha Patil', platform: 'QA', dueDate: '16 Apr 2026', progress: 72, status: 'At Risk', daysLeft: 4 },
  { id: 'ms-004', project: 'E-commerce – StyleNest', milestone: 'Checkout Flow – iOS', owner: 'Karan Joshi', platform: 'iOS', dueDate: '10 Apr 2026', progress: 21, status: 'Overdue', daysLeft: -2 },
  { id: 'ms-005', project: 'Dashboard – FinEdge', milestone: 'Analytics Module v1', owner: 'Divya Nair', platform: 'Frontend', dueDate: '18 Apr 2026', progress: 44, status: 'At Risk', daysLeft: 6 },
  { id: 'ms-006', project: 'CRM – SalesForge', milestone: 'Lead Pipeline – Android', owner: 'Rohan Verma', platform: 'Android', dueDate: '19 Apr 2026', progress: 61, status: 'On Track', daysLeft: 7 },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  'Overdue': { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  'At Risk': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  'On Track': { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
};

const platformColors: Record<string, string> = {
  Flutter: 'bg-cyan-100 text-cyan-700',
  Backend: 'bg-violet-100 text-violet-700',
  QA: 'bg-pink-100 text-pink-700',
  iOS: 'bg-blue-100 text-blue-700',
  Android: 'bg-green-100 text-green-700',
  Frontend: 'bg-orange-100 text-orange-700',
  Design: 'bg-rose-100 text-rose-700',
};

export default function MilestoneRiskTable() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
        <div>
          <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Milestone Risk Radar
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Overdue and at-risk milestones needing attention</p>
        </div>
        <Link href="/master-milestone-screen" className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-700">
          View all <ChevronRight size={12} />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">Project / Milestone</th>
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">Owner</th>
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">Platform</th>
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">Progress</th>
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">Due</th>
              <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {riskMilestones.map((ms) => {
              const sc = statusConfig[ms.status] || statusConfig['On Track'];
              const pc = platformColors[ms.platform] || 'bg-gray-100 text-gray-600';
              return (
                <tr key={ms.id} className="data-table-row">
                  <td className="px-5 py-3">
                    <p className="text-xs font-medium text-gray-500 truncate max-w-[160px]">{ms.project}</p>
                    <p className="text-sm font-medium text-gray-800 truncate max-w-[160px]">{ms.milestone}</p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-[9px] font-bold text-blue-700">
                          {ms.owner.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 whitespace-nowrap">{ms.owner.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`status-badge text-[10px] ${pc}`}>{ms.platform}</span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden flex-shrink-0">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${ms.progress}%`,
                            backgroundColor: ms.status === 'Overdue' ? '#ef4444' : ms.status === 'At Risk' ? '#f59e0b' : '#22c55e',
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-gray-600">{ms.progress}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div>
                      <p className="text-xs text-gray-600 whitespace-nowrap">{ms.dueDate}</p>
                      <p className={`text-[10px] font-medium ${ms.daysLeft < 0 ? 'text-red-600' : ms.daysLeft <= 3 ? 'text-amber-600' : 'text-gray-400'}`}>
                        {ms.daysLeft < 0 ? `${Math.abs(ms.daysLeft)}d overdue` : `${ms.daysLeft}d left`}
                      </p>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`status-badge ${sc.bg} ${sc.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      {ms.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}