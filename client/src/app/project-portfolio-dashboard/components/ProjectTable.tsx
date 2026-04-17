'use client';
import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, Eye, Settings2, AlertTriangle, CheckCircle2, PauseCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/projects?status=active&page=1&limit=12
const projects = [
  {
    id: 'proj-001', name: 'TruckNow – Flutter App', client: 'TruckNow Logistics', pm: 'Arjun Sharma',
    type: 'Fixed Price', health: 'At Risk', progress: 58, totalHours: 1200, spentHours: 820,
    remainingHours: 380, dueDate: '30 Apr 2026', teamSize: 5, totalValue: '₹8.4L',
    pendingPayment: '₹2.1L', milestonesTotal: 8, milesDone: 4, platforms: ['Flutter', 'Backend'],
  },
  {
    id: 'proj-002', name: 'LogiTrack Admin Panel', client: 'LogiTrack Inc.', pm: 'Priya Mehta',
    type: 'Fixed Price', health: 'Delayed', progress: 34, totalHours: 960, spentHours: 720,
    remainingHours: 240, dueDate: '15 Apr 2026', teamSize: 4, totalValue: '₹5.2L',
    pendingPayment: '₹3.0L', milestonesTotal: 6, milesDone: 2, platforms: ['Backend', 'Frontend'],
  },
  {
    id: 'proj-003', name: 'HealthSync Mobile', client: 'TechMed Inc.', pm: 'Sneha Patil',
    type: 'Fixed Price', health: 'On Track', progress: 72, totalHours: 1440, spentHours: 1040,
    remainingHours: 400, dueDate: '20 May 2026', teamSize: 6, totalValue: '₹11.0L',
    pendingPayment: '₹1.5L', milestonesTotal: 10, milesDone: 7, platforms: ['iOS', 'Android', 'Backend'],
  },
  {
    id: 'proj-004', name: 'StyleNest E-commerce', client: 'StyleNest Pvt Ltd', pm: 'Karan Joshi',
    type: 'Fixed Price', health: 'Delayed', progress: 21, totalHours: 1800, spentHours: 540,
    remainingHours: 1260, dueDate: '10 Apr 2026', teamSize: 7, totalValue: '₹14.5L',
    pendingPayment: '₹6.2L', milestonesTotal: 12, milesDone: 2, platforms: ['iOS', 'Android', 'Frontend', 'Backend'],
  },
  {
    id: 'proj-005', name: 'FinEdge Analytics Dashboard', client: 'FinEdge Capital', pm: 'Divya Nair',
    type: 'Fixed Price', health: 'At Risk', progress: 44, totalHours: 800, spentHours: 420,
    remainingHours: 380, dueDate: '05 May 2026', teamSize: 3, totalValue: '₹4.8L',
    pendingPayment: '₹2.4L', milestonesTotal: 5, milesDone: 2, platforms: ['Frontend', 'Backend'],
  },
  {
    id: 'proj-006', name: 'SalesForge CRM', client: 'SalesForge Ltd', pm: 'Rohan Verma',
    type: 'Retainer', health: 'On Track', progress: 61, totalHours: 600, spentHours: 365,
    remainingHours: 235, dueDate: '30 Jun 2026', teamSize: 3, totalValue: '₹3.6L',
    pendingPayment: '₹0.6L', milestonesTotal: 4, milesDone: 2, platforms: ['Android', 'Backend'],
  },
  {
    id: 'proj-007', name: 'iRoid Internal HRMS', client: 'Internal', pm: 'Arjun Sharma',
    type: 'Internal', health: 'On Track', progress: 85, totalHours: 2400, spentHours: 2040,
    remainingHours: 360, dueDate: '30 Jun 2026', teamSize: 8, totalValue: '—',
    pendingPayment: '—', milestonesTotal: 16, milesDone: 13, platforms: ['Frontend', 'Backend', 'Flutter'],
  },
  {
    id: 'proj-008', name: 'NexaShop Marketplace', client: 'NexaShop Pvt Ltd', pm: 'Sneha Patil',
    type: 'Fixed Price', health: 'On Hold', progress: 38, totalHours: 1600, spentHours: 610,
    remainingHours: 990, dueDate: '15 Jun 2026', teamSize: 5, totalValue: '₹9.0L',
    pendingPayment: '₹4.5L', milestonesTotal: 10, milesDone: 3, platforms: ['iOS', 'Android', 'Backend'],
  },
  {
    id: 'proj-009', name: 'EduTrack LMS Portal', client: 'EduTrack Systems', pm: 'Karan Joshi',
    type: 'Fixed Price', health: 'On Track', progress: 90, totalHours: 720, spentHours: 650,
    remainingHours: 70, dueDate: '18 Apr 2026', teamSize: 3, totalValue: '₹3.2L',
    pendingPayment: '₹0.8L', milestonesTotal: 6, milesDone: 5, platforms: ['Frontend', 'Backend'],
  },
  {
    id: 'proj-010', name: 'CareLink Patient App', client: 'CareLink Health', pm: 'Divya Nair',
    type: 'Fixed Price', health: 'At Risk', progress: 52, totalHours: 1100, spentHours: 670,
    remainingHours: 430, dueDate: '28 Apr 2026', teamSize: 4, totalValue: '₹6.8L',
    pendingPayment: '₹2.0L', milestonesTotal: 8, milesDone: 4, platforms: ['iOS', 'Android'],
  },
  {
    id: 'proj-011', name: 'RetailPro Inventory', client: 'RetailPro Corp', pm: 'Rohan Verma',
    type: 'Hourly', health: 'On Track', progress: 67, totalHours: 480, spentHours: 321,
    remainingHours: 159, dueDate: '10 May 2026', teamSize: 2, totalValue: '₹2.4L',
    pendingPayment: '₹0.4L', milestonesTotal: 4, milesDone: 2, platforms: ['Frontend'],
  },
  {
    id: 'proj-012', name: 'BizFlow Automation', client: 'BizFlow Inc.', pm: 'Arjun Sharma',
    type: 'Fixed Price', health: 'Completed', progress: 100, totalHours: 640, spentHours: 638,
    remainingHours: 2, dueDate: '05 Apr 2026', teamSize: 3, totalValue: '₹3.8L',
    pendingPayment: '₹0.0L', milestonesTotal: 5, milesDone: 5, platforms: ['Backend'],
  },
];

const healthConfig: Record<string, { bg: string; text: string; dot: string; icon: React.ElementType }> = {
  'On Track':  { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500',  icon: CheckCircle2 },
  'At Risk':   { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500',  icon: AlertTriangle },
  'Delayed':   { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500',    icon: XCircle },
  'On Hold':   { bg: 'bg-gray-100',  text: 'text-gray-600',   dot: 'bg-gray-400',   icon: PauseCircle },
  'Completed': { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500',   icon: CheckCircle2 },
};

const typeBadge: Record<string, string> = {
  'Fixed Price': 'bg-blue-100 text-blue-700',
  'Retainer':    'bg-violet-100 text-violet-700',
  'Internal':    'bg-gray-100 text-gray-600',
  'Hourly':      'bg-cyan-100 text-cyan-700',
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

export default function ProjectTable() {
  const [search, setSearch] = useState('');
  const [filterHealth, setFilterHealth] = useState('All');
  const [filterPM, setFilterPM] = useState('All');
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const pms = Array.from(new Set(projects.map((p) => p.pm)));
  const healthStatuses = ['All', 'On Track', 'At Risk', 'Delayed', 'On Hold', 'Completed'];

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase());
    const matchHealth = filterHealth === 'All' || p.health === filterHealth;
    const matchPM = filterPM === 'All' || p.pm === filterPM;
    return matchSearch && matchHealth && matchPM;
  });

  const handleSort = (col: string) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortCol(col); setSortDir('asc'); }
  };

  const toggleRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelectedRows(selectedRows.length === filtered.length ? [] : filtered.map((p) => p.id));
  };

  const SortIcon = ({ col }: { col: string }) =>
    sortCol === col
      ? (sortDir === 'asc' ? <ChevronUp size={11} className="text-blue-600" /> : <ChevronDown size={11} className="text-blue-600" />)
      : <ChevronDown size={11} className="text-gray-300" />;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 flex-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          All Projects
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects or clients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-56"
            />
          </div>
          <select
            value={filterHealth}
            onChange={(e) => setFilterHealth(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {healthStatuses.map((s) => (
              <option key={`health-filter-${s}`}>{s}</option>
            ))}
          </select>
          <select
            value={filterPM}
            onChange={(e) => setFilterPM(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="All">All PMs</option>
            {pms.map((pm) => (
              <option key={`pm-filter-${pm}`}>{pm}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedRows.length > 0 && (
        <div className="flex items-center gap-3 px-5 py-2.5 bg-blue-50 border-b border-blue-100 animate-fade-in">
          <span className="text-sm font-medium text-blue-700">{selectedRows.length} selected</span>
          <button
            onClick={() => { toast.success(`${selectedRows.length} projects exported`); setSelectedRows([]); }}
            className="text-xs font-medium text-blue-600 hover:text-blue-700 px-3 py-1 bg-white rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors"
          >
            Export Selected
          </button>
          <button
            onClick={() => { toast.info(`Bulk status update for ${selectedRows.length} projects`); }}
            className="text-xs font-medium text-blue-600 hover:text-blue-700 px-3 py-1 bg-white rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors"
          >
            Update Health
          </button>
          <button
            onClick={() => setSelectedRows([])}
            className="ml-auto text-xs text-gray-500 hover:text-gray-700"
          >
            Clear
          </button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[1100px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  checked={selectedRows.length === filtered.length && filtered.length > 0}
                  onChange={toggleAll}
                  className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500/20"
                />
              </th>
              {[
                { key: 'name', label: 'Project' },
                { key: 'client', label: 'Client' },
                { key: 'pm', label: 'PM' },
                { key: 'type', label: 'Type' },
                { key: 'health', label: 'Health' },
                { key: 'progress', label: 'Progress' },
                { key: 'effort', label: 'Effort (Spent/Total)' },
                { key: 'milestones', label: 'Milestones' },
                { key: 'dueDate', label: 'Due Date' },
                { key: 'pendingPayment', label: 'Pending ₹' },
              ].map((col) => (
                <th
                  key={`th-proj-${col.key}`}
                  onClick={() => !['effort', 'milestones'].includes(col.key) && handleSort(col.key)}
                  className={`text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3 ${
                    !['effort', 'milestones'].includes(col.key) ? 'cursor-pointer hover:text-gray-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {!['effort', 'milestones'].includes(col.key) && <SortIcon col={col.key} />}
                  </div>
                </th>
              ))}
              <th className="px-3 py-3 w-16"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((proj) => {
              const hc = healthConfig[proj.health] || healthConfig['On Track'];
              const isSelected = selectedRows.includes(proj.id);
              return (
                <tr
                  key={proj.id}
                  className={`data-table-row group cursor-pointer ${isSelected ? 'bg-blue-50/40' : ''}`}
                >
                  <td className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleRow(proj.id)}
                      className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500/20"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-800 whitespace-nowrap max-w-[180px] truncate">{proj.name}</p>
                      <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                        {proj.platforms.slice(0, 2).map((pl) => (
                          <span key={`plat-${proj.id}-${pl}`} className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${platformColors[pl] || 'bg-gray-100 text-gray-500'}`}>
                            {pl}
                          </span>
                        ))}
                        {proj.platforms.length > 2 && (
                          <span className="text-[9px] text-gray-400">+{proj.platforms.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-xs text-gray-600 whitespace-nowrap max-w-[120px] truncate">{proj.client}</p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-[8px] font-bold text-blue-700">
                          {proj.pm.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 whitespace-nowrap">{proj.pm.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`status-badge text-[10px] ${typeBadge[proj.type] || 'bg-gray-100 text-gray-600'}`}>
                      {proj.type}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`status-badge text-[10px] ${hc.bg} ${hc.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${hc.dot}`} />
                      {proj.health}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden flex-shrink-0">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${proj.progress}%`,
                            backgroundColor:
                              proj.health === 'Delayed' ? '#ef4444' :
                              proj.health === 'At Risk' ? '#f59e0b' :
                              proj.health === 'Completed' ? '#3b82f6' : '#22c55e',
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-gray-600">{proj.progress}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-xs tabular-nums text-gray-700 font-medium whitespace-nowrap">
                      {proj.spentHours}h / {proj.totalHours}h
                    </p>
                    <p className="text-[10px] text-gray-400">{proj.remainingHours}h remaining</p>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-xs tabular-nums text-gray-700 font-medium">{proj.milesDone}/{proj.milestonesTotal}</p>
                    <div className="w-10 h-1 bg-gray-100 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${(proj.milesDone / proj.milestonesTotal) * 100}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p className="text-xs text-gray-600 whitespace-nowrap">{proj.dueDate}</p>
                  </td>
                  <td className="px-3 py-3">
                    <p className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                      proj.pendingPayment === '—' ? 'text-gray-400' :
                      proj.pendingPayment === '₹0.0L' ? 'text-green-600' : 'text-amber-600'
                    }`}>
                      {proj.pendingPayment}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        title="View project"
                        onClick={() => toast.info(`Opening ${proj.name}`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        title="Project settings"
                        onClick={() => toast.info(`Settings for ${proj.name}`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                      >
                        <Settings2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Showing {filtered.length} of {projects.length} projects
        </p>
        <div className="flex items-center gap-2">
          <select className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white text-gray-600 focus:outline-none">
            {['10', '20', '50'].map((n) => (
              <option key={`per-page-${n}`}>{n} per page</option>
            ))}
          </select>
          <div className="flex items-center gap-1">
            {[1, 2].map((p) => (
              <button
                key={`proj-page-${p}`}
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
    </div>
  );
}