'use client';
import React from 'react';
import { GitCommit, UserCheck, AlertCircle, CheckCircle2, Clock, Star } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Backend integration point: GET /api/activity-feed?limit=8
const activities = [
  { id: 'act-001', type: 'milestone', icon: CheckCircle2, color: 'text-green-500 bg-green-50', text: 'Milestone "Login Flow – iOS" marked complete', time: '18 min ago', actor: 'Arjun S.' },
  { id: 'act-002', type: 'risk', icon: AlertCircle, color: 'text-red-500 bg-red-50', text: 'Project "LogiTrack Admin" flagged At Risk', time: '42 min ago', actor: 'System' },
  { id: 'act-003', type: 'timesheet', icon: Clock, color: 'text-amber-500 bg-amber-50', text: '7 employees have not logged hours for yesterday', time: '1h ago', actor: 'Auto Reminder' },
  { id: 'act-004', type: 'feedback', icon: Star, color: 'text-blue-500 bg-blue-50', text: 'Client feedback received: 4.5/5 for HealthSync', time: '2h ago', actor: 'TechMed Inc.' },
  { id: 'act-005', type: 'join', icon: UserCheck, color: 'text-violet-500 bg-violet-50', text: 'Nisha Kulkarni confirmed joining on 15 Apr', time: '3h ago', actor: 'HR' },
  { id: 'act-006', type: 'commit', icon: GitCommit, color: 'text-slate-500 bg-slate-50', text: 'Build v2.4.1 released for StyleNest e-commerce', time: '4h ago', actor: 'Karan J.' },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="px-5 py-4 border-b border-gray-50">
        <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Live Activity
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">Platform-wide updates</p>
      </div>
      <div className="divide-y divide-gray-50">
        {activities?.map((act) => {
          const Icon = act?.icon;
          return (
            <div key={act?.id} className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50/50 transition-colors">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${act?.color}`}>
                <Icon size={13} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-700 leading-snug">{act?.text}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[10px] text-gray-400">{act?.actor}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-[10px] text-gray-400">{act?.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}