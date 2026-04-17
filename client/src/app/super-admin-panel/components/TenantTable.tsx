'use client';
import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, Eye, Settings2 } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/super-admin/tenants?page=1&limit=10
const tenants = [
  { id: 'tenant-001', company: 'iRoid Solutions', plan: 'Premium', status: 'Active', users: 47, projects: 18, storage: '12.4 GB', trialDays: null, lastActive: '12 Apr 2026', health: 'Healthy', pm: true, hrms: true, payroll: true },
  { id: 'tenant-002', company: 'Nexus Digital Pvt Ltd', plan: 'Growth', status: 'Trial', users: 12, projects: 4, storage: '1.2 GB', trialDays: 1, lastActive: '12 Apr 2026', health: 'Trial', pm: true, hrms: true, payroll: false },
  { id: 'tenant-003', company: 'CloudPeak Solutions', plan: 'Core', status: 'Trial', users: 6, projects: 2, storage: '0.4 GB', trialDays: 2, lastActive: '11 Apr 2026', health: 'Trial', pm: true, hrms: false, payroll: false },
  { id: 'tenant-004', company: 'BrightMind Tech', plan: 'Premium', status: 'Trial', users: 21, projects: 7, storage: '3.1 GB', trialDays: 3, lastActive: '12 Apr 2026', health: 'Healthy', pm: true, hrms: true, payroll: true },
  { id: 'tenant-005', company: 'Apex Softworks', plan: 'Core', status: 'Active', users: 8, projects: 3, storage: '0.9 GB', trialDays: null, lastActive: '10 Apr 2026', health: 'Low Usage', pm: true, hrms: false, payroll: false },
  { id: 'tenant-006', company: 'InnovateBD Labs', plan: 'Growth', status: 'Active', users: 15, projects: 6, storage: '2.3 GB', trialDays: null, lastActive: '12 Apr 2026', health: 'Healthy', pm: true, hrms: true, payroll: false },
  { id: 'tenant-007', company: 'SkyCode Systems', plan: 'Premium', status: 'Active', users: 34, projects: 14, storage: '8.7 GB', trialDays: null, lastActive: '11 Apr 2026', health: 'Healthy', pm: true, hrms: true, payroll: true },
  { id: 'tenant-008', company: 'DataPulse Analytics', plan: 'Growth', status: 'Active', users: 19, projects: 8, storage: '4.2 GB', trialDays: null, lastActive: '09 Apr 2026', health: 'Low Usage', pm: true, hrms: true, payroll: false },
  { id: 'tenant-009', company: 'Orbit Web Agency', plan: 'Core', status: 'Inactive', users: 5, projects: 1, storage: '0.2 GB', trialDays: null, lastActive: '10 Mar 2026', health: 'Inactive', pm: false, hrms: false, payroll: false },
  { id: 'tenant-010', company: 'Pinnacle Devs LLP', plan: 'Growth', status: 'Active', users: 11, projects: 5, storage: '1.8 GB', trialDays: null, lastActive: '12 Apr 2026', health: 'Healthy', pm: true, hrms: true, payroll: false },
];

const planBadge: Record<string, string> = {
  Core:    'bg-gray-100 text-gray-600',
  Growth:  'bg-blue-100 text-blue-700',
  Premium: 'bg-violet-100 text-violet-700',
};

const statusBadge: Record<string, { bg: string; text: string; dot: string }> = {
  Active:   { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500' },
  Trial:    { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500' },
  Inactive: { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-400' },
};

const healthBadge: Record<string, string> = {
  Healthy:    'text-green-600',
  Trial:      'text-amber-600',
  'Low Usage':'text-orange-500',
  Inactive:   'text-red-500',
};

export default function TenantTable() {
  const [search, setSearch] = useState('');
  const [filterPlan, setFilterPlan] = useState('All');
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = tenants.filter((t) => {
    const matchSearch = t.company.toLowerCase().includes(search.toLowerCase());
    const matchPlan = filterPlan === 'All' || t.plan === filterPlan;
    return matchSearch && matchPlan;
  });

  const handleSort = (col: string) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortCol(col); setSortDir('asc'); }
  };

  const SortIcon = ({ col }: { col: string }) => (
    sortCol === col
      ? (sortDir === 'asc' ? <ChevronUp size={12} className="text-blue-600" /> : <ChevronDown size={12} className="text-blue-600" />)
      : <ChevronDown size={12} className="text-gray-300" />
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 flex-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          All Tenant Companies
        </h3>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-52"
            />
          </div>
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {['All', 'Core', 'Growth', 'Premium'].map((p) => (
              <option key={`plan-filter-${p}`}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {[
                { key: 'company', label: 'Company' },
                { key: 'plan', label: 'Plan' },
                { key: 'status', label: 'Status' },
                { key: 'users', label: 'Users' },
                { key: 'projects', label: 'Projects' },
                { key: 'storage', label: 'Storage' },
                { key: 'modules', label: 'Modules' },
                { key: 'lastActive', label: 'Last Active' },
                { key: 'health', label: 'Health' },
                { key: 'actions', label: '' },
              ].map((col) => (
                <th
                  key={`th-${col.key}`}
                  onClick={() => col.key !== 'actions' && col.key !== 'modules' && handleSort(col.key)}
                  className={`text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3 ${
                    col.key !== 'actions' && col.key !== 'modules' ? 'cursor-pointer hover:text-gray-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.key !== 'actions' && col.key !== 'modules' && <SortIcon col={col.key} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => {
              const sb = statusBadge[t.status] || statusBadge['Active'];
              return (
                <tr key={t.id} className="data-table-row group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[9px] font-bold">
                          {t.company.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                        </span>
                      </div>
                      <span className="font-medium text-gray-800 text-sm">{t.company}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${planBadge[t.plan]}`}>{t.plan}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${sb.bg} ${sb.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sb.dot}`} />
                      {t.status}
                      {t.trialDays && <span className="ml-1 text-[10px]">({t.trialDays}d)</span>}
                    </span>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-gray-700 font-medium">{t.users}</td>
                  <td className="px-4 py-3 tabular-nums text-gray-700 font-medium">{t.projects}</td>
                  <td className="px-4 py-3 tabular-nums text-gray-500 text-xs">{t.storage}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {[
                        { key: 'pm', label: 'PM' },
                        { key: 'hrms', label: 'HR' },
                        { key: 'payroll', label: 'Pay' },
                      ].map((mod) => (
                        <span
                          key={`mod-${t.id}-${mod.key}`}
                          className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                            t[mod.key as keyof typeof t]
                              ? 'bg-green-100 text-green-700' :'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {mod.label}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{t.lastActive}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${healthBadge[t.health]}`}>{t.health}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        title="View tenant"
                        onClick={() => toast.info(`Viewing ${t.company}`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        title="Configure tenant"
                        onClick={() => toast.info(`Configuring ${t.company}`)}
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
        <p className="text-xs text-gray-400">Showing {filtered.length} of {tenants.length} companies</p>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((p) => (
            <button
              key={`page-${p}`}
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