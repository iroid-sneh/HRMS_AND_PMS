'use client';
import React from 'react';
import { CheckCircle2, Clock, Star, TrendingUp } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Backend integration point: GET /api/client-portal/project-summary?projectId=proj-001&clientId=client-trucknow
const projectSummary = {
  name: 'TruckNow – Flutter App',
  client: 'TruckNow Logistics',
  pm: 'Arjun Sharma',
  status: 'At Risk',
  progress: 58,
  totalMilestones: 8,
  completedMilestones: 4,
  dueDate: '30 Apr 2026',
  lastUpdate: '12 Apr 2026',
  avgFeedback: 4.2,
  platforms: ['Flutter', 'Backend API'],
};

export default function ClientProjectHeader() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Project Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">TN</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {projectSummary?.name}
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">{projectSummary?.client}</span>
                <span className="text-gray-300">·</span>
                <span className="text-xs text-gray-500">PM: {projectSummary?.pm}</span>
                <span className="text-gray-300">·</span>
                <span className="status-badge text-[10px] bg-amber-50 text-amber-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {projectSummary?.status}
                </span>
              </div>
            </div>
          </div>

          {/* Platform Tags */}
          <div className="flex items-center gap-2 mt-3">
            {projectSummary?.platforms?.map((pl) => (
              <span key={`client-platform-${pl}`} className="text-[10px] font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                {pl}
              </span>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="flex-1 max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-2xl font-bold text-amber-600 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              {projectSummary?.progress}%
            </span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-700"
              style={{ width: `${projectSummary?.progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-400">
              {projectSummary?.completedMilestones} of {projectSummary?.totalMilestones} milestones complete
            </span>
            <span className="text-xs text-gray-400">Due {projectSummary?.dueDate}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-2 xl:grid-cols-2">
          {[
            { id: 'cp-stat-1', label: 'Milestones Done', value: `${projectSummary?.completedMilestones}/${projectSummary?.totalMilestones}`, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { id: 'cp-stat-2', label: 'Due Date', value: '30 Apr', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { id: 'cp-stat-3', label: 'Avg Feedback', value: `${projectSummary?.avgFeedback}/5`, icon: Star, color: 'text-blue-600', bg: 'bg-blue-50' },
            { id: 'cp-stat-4', label: 'Last Update', value: '12 Apr', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
          ]?.map((stat) => {
            const Icon = stat?.icon;
            return (
              <div key={stat?.id} className={`flex items-center gap-2.5 p-3 rounded-lg ${stat?.bg}`}>
                <Icon size={16} className={stat?.color} />
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">{stat?.label}</p>
                  <p className={`text-sm font-bold ${stat?.color}`}>{stat?.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}