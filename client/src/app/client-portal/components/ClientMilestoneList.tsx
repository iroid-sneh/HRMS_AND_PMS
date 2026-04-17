'use client';
import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertTriangle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/client-portal/milestones?projectId=proj-001
// Note: Internal-only milestones are filtered server-side before this response
const clientMilestones = [
  {
    id: 'cms-001', name: 'Project Kickoff & Design Approval', status: 'Completed', progress: 100,
    deliverables: ['UI Wireframes', 'Design System', 'Brand Guidelines'], dueDate: '15 Mar 2026',
    completedDate: '14 Mar 2026', clientApproved: true, notes: 'All designs approved by client on 14 Mar.',
  },
  {
    id: 'cms-002', name: 'Core Feature Development – Phase 1', status: 'Completed', progress: 100,
    deliverables: ['Driver App – Login & Dashboard', 'Booking Flow', 'Map Integration'], dueDate: '28 Mar 2026',
    completedDate: '27 Mar 2026', clientApproved: true, notes: 'UAT completed. Minor feedback addressed.',
  },
  {
    id: 'cms-003', name: 'UI Screens – Phase 2', status: 'At Risk', progress: 58,
    deliverables: ['Trip Management', 'Payment Gateway', 'Notifications'], dueDate: '14 Apr 2026',
    completedDate: null, clientApproved: false, notes: 'Payment integration in progress. 3 screens pending review.',
  },
  {
    id: 'cms-004', name: 'Backend API – Integration Complete', status: 'In Progress', progress: 45,
    deliverables: ['REST API v2', 'Admin Dashboard', 'Analytics Module'], dueDate: '22 Apr 2026',
    completedDate: null, clientApproved: false, notes: 'API documentation ready. Integration testing begins 15 Apr.',
  },
  {
    id: 'cms-005', name: 'QA & UAT Sign-off', status: 'Upcoming', progress: 0,
    deliverables: ['Full QA Report', 'Bug Fix Cycle', 'Client UAT'], dueDate: '28 Apr 2026',
    completedDate: null, clientApproved: false, notes: null,
  },
  {
    id: 'cms-006', name: 'Production Launch', status: 'Upcoming', progress: 0,
    deliverables: ['App Store Submission', 'Play Store Submission', 'Go-Live Support'], dueDate: '30 Apr 2026',
    completedDate: null, clientApproved: false, notes: null,
  },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string; icon: React.ElementType }> = {
  'Completed':   { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500',   icon: CheckCircle2 },
  'At Risk':     { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500',  icon: AlertTriangle },
  'In Progress': { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500',  icon: Clock },
  'Upcoming':    { bg: 'bg-gray-100',  text: 'text-gray-600',   dot: 'bg-gray-400',   icon: Clock },
};

export default function ClientMilestoneList() {
  const [expanded, setExpanded] = useState<string | null>('cms-003');

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Project Milestones
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">
          {clientMilestones.filter((m) => m.status === 'Completed').length} of {clientMilestones.length} milestones completed
        </p>
      </div>

      <div className="divide-y divide-gray-50">
        {clientMilestones.map((ms, idx) => {
          const sc = statusConfig[ms.status] || statusConfig['Upcoming'];
          const Icon = sc.icon;
          const isExpanded = expanded === ms.id;

          return (
            <div key={ms.id}>
              <div
                className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-gray-50/50 transition-colors"
                onClick={() => setExpanded(isExpanded ? null : ms.id)}
              >
                {/* Step Number / Icon */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${sc.bg}`}>
                  {ms.status === 'Completed'
                    ? <CheckCircle2 size={16} className="text-blue-600" />
                    : <span className={`text-sm font-bold ${sc.text}`}>{idx + 1}</span>
                  }
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-gray-800">{ms.name}</p>
                    <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                      {ms.status}
                    </span>
                    {ms.clientApproved && (
                      <span className="status-badge text-[10px] bg-green-50 text-green-700">
                        <CheckCircle2 size={9} /> Client Approved
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-400">Due: {ms.dueDate}</span>
                    {ms.completedDate && (
                      <span className="text-xs text-green-600">Completed: {ms.completedDate}</span>
                    )}
                  </div>
                </div>

                {/* Progress */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="hidden sm:flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${ms.progress}%`,
                          backgroundColor:
                            ms.status === 'Completed' ? '#3b82f6' :
                            ms.status === 'At Risk' ? '#f59e0b' :
                            ms.status === 'In Progress' ? '#22c55e' : '#e5e7eb',
                        }}
                      />
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-gray-600 w-8 text-right">{ms.progress}%</span>
                  </div>
                  {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </div>
              </div>

              {/* Expanded Detail */}
              {isExpanded && (
                <div className="px-5 pb-4 ml-13 animate-fade-in bg-gray-50/30">
                  <div className="ml-13 pl-13">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ml-[52px]">
                      {/* Deliverables */}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Deliverables</p>
                        <ul className="space-y-1">
                          {ms.deliverables.map((d) => (
                            <li key={`del-${ms.id}-${d}`} className="flex items-center gap-2 text-xs text-gray-600">
                              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                ms.status === 'Completed' ? 'bg-blue-500' : 'bg-gray-300'
                              }`} />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Notes + Actions */}
                      <div>
                        {ms.notes && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Update Notes</p>
                            <p className="text-xs text-gray-600 bg-white border border-gray-100 rounded-lg p-3 leading-relaxed">
                              {ms.notes}
                            </p>
                          </div>
                        )}
                        {ms.status === 'In Progress' && !ms.clientApproved && (
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              onClick={() => toast.success(`UAT approval submitted for "${ms.name}"`)}
                              className="flex items-center gap-1.5 text-xs font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
                            >
                              <CheckCircle2 size={12} /> Approve UAT
                            </button>
                            <button
                              onClick={() => toast.info(`Comment added to "${ms.name}"`)}
                              className="flex items-center gap-1.5 text-xs font-medium border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              <MessageSquare size={12} /> Add Comment
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}