'use client';
import React, { useState } from 'react';
import { Search, Calendar, List } from 'lucide-react';

interface MilestoneControlsProps {
  onSearch?: (val: string) => void;
  onFilterStatus?: (val: string) => void;
  onFilterPlatform?: (val: string) => void;
  onViewChange?: (val: 'list' | 'calendar') => void;
}

export default function MilestoneControls({
  onSearch,
  onFilterStatus,
  onFilterPlatform,
  onViewChange,
}: MilestoneControlsProps) {
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPlatform, setFilterPlatform] = useState('All');

  const handleViewChange = (v: 'list' | 'calendar') => {
    setView(v);
    onViewChange?.(v);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-3">
      <div className="relative flex-1 max-w-xs">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search milestones or projects..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); onSearch?.(e.target.value); }}
          className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 w-full focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={filterStatus}
          onChange={(e) => { setFilterStatus(e.target.value); onFilterStatus?.(e.target.value); }}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          {['All', 'On Track', 'At Risk', 'Overdue', 'Completed', 'Upcoming'].map((s) => (
            <option key={`ms-status-filter-${s}`}>{s}</option>
          ))}
        </select>

        <select
          value={filterPlatform}
          onChange={(e) => { setFilterPlatform(e.target.value); onFilterPlatform?.(e.target.value); }}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          {['All', 'iOS', 'Android', 'Flutter', 'Frontend', 'Backend', 'QA', 'Design'].map((p) => (
            <option key={`ms-platform-filter-${p}`}>{p}</option>
          ))}
        </select>

        {/* View Toggle */}
        <div className="flex rounded-lg border border-gray-200 overflow-hidden ml-auto sm:ml-0">
          <button
            onClick={() => handleViewChange('list')}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium transition-colors ${
              view === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <List size={13} /> List
          </button>
          <button
            onClick={() => handleViewChange('calendar')}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium transition-colors ${
              view === 'calendar' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Calendar size={13} /> Calendar
          </button>
        </div>
      </div>
    </div>
  );
}