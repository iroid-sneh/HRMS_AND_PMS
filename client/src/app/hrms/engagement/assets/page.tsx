'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Search, Monitor, Smartphone, Wifi, CreditCard, Package, Download, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


interface Asset {
  id: string;
  name: string;
  type: string;
  serial: string;
  brand: string;
  assignedTo: string | null;
  assignedOn: string | null;
  condition: string;
  status: string;
  value: string;
}

const assets: Asset[] = [
  { id: 'AST-001', name: 'MacBook Pro 14"', type: 'Laptop', serial: 'MBP2023-001', brand: 'Apple', assignedTo: 'Suresh Kumar', assignedOn: '10 Jun 2021', condition: 'Good', status: 'Assigned', value: '₹1,85,000' },
  { id: 'AST-002', name: 'MacBook Air M2', type: 'Laptop', serial: 'MBA2023-002', brand: 'Apple', assignedTo: 'Priya Desai', assignedOn: '01 Aug 2022', condition: 'Excellent', status: 'Assigned', value: '₹1,20,000' },
  { id: 'AST-003', name: 'Dell XPS 15', type: 'Laptop', serial: 'DXP2022-003', brand: 'Dell', assignedTo: 'Amit Shah', assignedOn: '15 Sep 2022', condition: 'Good', status: 'Assigned', value: '₹95,000' },
  { id: 'AST-004', name: 'iPhone 14 Pro', type: 'Mobile', serial: 'IP14-004', brand: 'Apple', assignedTo: 'Anita Rao', assignedOn: '15 Feb 2022', condition: 'Good', status: 'Assigned', value: '₹1,10,000' },
  { id: 'AST-005', name: 'Samsung Galaxy S23', type: 'Mobile', serial: 'SGS23-005', brand: 'Samsung', assignedTo: null, assignedOn: null, condition: 'Excellent', status: 'Available', value: '₹75,000' },
  { id: 'AST-006', name: 'Airtel SIM Card', type: 'SIM', serial: 'SIM-006', brand: 'Airtel', assignedTo: 'Rahul Kapoor', assignedOn: '01 Jan 2020', condition: 'Active', status: 'Assigned', value: '₹500/mo' },
  { id: 'AST-007', name: 'HP LaserJet Pro', type: 'Printer', serial: 'HLP-007', brand: 'HP', assignedTo: null, assignedOn: null, condition: 'Good', status: 'Available', value: '₹25,000' },
  { id: 'AST-008', name: 'Logitech MX Keys', type: 'Keyboard', serial: 'LMX-008', brand: 'Logitech', assignedTo: 'Neha Gupta', assignedOn: '01 Nov 2022', condition: 'Good', status: 'Assigned', value: '₹8,500' },
  { id: 'AST-009', name: 'Dell 27" Monitor', type: 'Monitor', serial: 'DM27-009', brand: 'Dell', assignedTo: null, assignedOn: null, condition: 'Good', status: 'Under Repair', value: '₹28,000' },
  { id: 'AST-010', name: 'MacBook Pro 16"', type: 'Laptop', serial: 'MBP2024-010', brand: 'Apple', assignedTo: null, assignedOn: null, condition: 'Excellent', status: 'Available', value: '₹2,40,000' },
];

const assetTypes = ['All', 'Laptop', 'Mobile', 'SIM', 'Printer', 'Keyboard', 'Monitor'];
const statusOptions = ['All', 'Assigned', 'Available', 'Under Repair', 'Retired'];

const typeIcons: Record<string, React.ElementType> = {
  Laptop: Monitor, Mobile: Smartphone, SIM: Wifi, Printer: Package, Keyboard: Package, Monitor: Monitor,
};

const statusColors: Record<string, { bg: string; text: string }> = {
  Assigned:     { bg: 'bg-blue-50',   text: 'text-blue-700' },
  Available:    { bg: 'bg-green-50',  text: 'text-green-700' },
  'Under Repair': { bg: 'bg-amber-50', text: 'text-amber-700' },
  Retired:      { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

const conditionColors: Record<string, { bg: string; text: string }> = {
  Excellent: { bg: 'bg-green-50',  text: 'text-green-700' },
  Good:      { bg: 'bg-blue-50',   text: 'text-blue-700' },
  Fair:      { bg: 'bg-amber-50',  text: 'text-amber-700' },
  Poor:      { bg: 'bg-red-50',    text: 'text-red-700' },
  Active:    { bg: 'bg-green-50',  text: 'text-green-700' },
};

export default function AssetManagementPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<'assets' | 'assignments' | 'requests'>('assets');

  const filtered = assets.filter(a => {
    const matchType = typeFilter === 'All' || a.type === typeFilter;
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      (a.assignedTo?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      a.serial.toLowerCase().includes(search.toLowerCase());
    return matchType && matchStatus && matchSearch;
  });

  const assignedCount = assets.filter(a => a.status === 'Assigned').length;
  const availableCount = assets.filter(a => a.status === 'Available').length;
  const repairCount = assets.filter(a => a.status === 'Under Repair').length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/engagement" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Engagement / Asset Management</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Asset Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Laptops, mobiles, SIMs, and company equipment</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Asset report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Add asset form opened')}><Plus size={14} /> Add Asset</button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Assets', value: assets.length, icon: Package, color: 'blue' },
            { label: 'Assigned', value: assignedCount, icon: CreditCard, color: 'green' },
            { label: 'Available', value: availableCount, icon: Monitor, color: 'violet' },
            { label: 'Under Repair', value: repairCount, icon: AlertCircle, color: 'amber' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:   { badge: 'bg-blue-100 text-blue-600',    text: 'text-blue-700' },
              green:  { badge: 'bg-green-100 text-green-600',  text: 'text-green-700' },
              violet: { badge: 'bg-violet-100 text-violet-600', text: 'text-violet-700' },
              amber:  { badge: 'bg-amber-100 text-amber-600',  text: 'text-amber-700' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['assets', 'assignments', 'requests'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'assets' ? 'Asset Master' : tab === 'assignments' ? 'Assignments' : 'Asset Requests'}
            </button>
          ))}
        </div>

        {/* Asset Master Tab */}
        {activeTab === 'assets' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48 max-w-64">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                {assetTypes.map(t => <option key={t}>{t}</option>)}
              </select>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                {statusOptions.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Asset', 'Type', 'Serial No.', 'Condition', 'Assigned To', 'Value', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(asset => {
                    const TypeIcon = typeIcons[asset.type] || Package;
                    const sc = statusColors[asset.status];
                    const cc = conditionColors[asset.condition] || { bg: 'bg-gray-100', text: 'text-gray-600' };
                    return (
                      <tr key={asset.id} className="data-table-row">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                              <TypeIcon size={14} className="text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{asset.name}</p>
                              <p className="text-[10px] text-gray-400">{asset.brand} · {asset.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{asset.type}</span></td>
                        <td className="px-4 py-3 text-xs font-mono text-gray-500">{asset.serial}</td>
                        <td className="px-4 py-3"><span className={`status-badge text-[10px] ${cc.bg} ${cc.text}`}>{asset.condition}</span></td>
                        <td className="px-4 py-3 text-sm text-gray-600">{asset.assignedTo || <span className="text-gray-300">—</span>}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-700">{asset.value}</td>
                        <td className="px-4 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{asset.status}</span></td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            {asset.status === 'Available' && (
                              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Assign ${asset.name} dialog opened`)}>Assign</button>
                            )}
                            {asset.status === 'Assigned' && (
                              <button className="text-xs text-amber-600 hover:text-amber-700 font-medium" onClick={() => toast.success(`Return initiated for ${asset.name}`)}>Return</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">Current Asset Assignments</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Employee', 'Asset', 'Type', 'Serial No.', 'Assigned On', 'Condition', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {assets.filter(a => a.assignedTo).map(asset => (
                  <tr key={asset.id} className="data-table-row">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[10px] font-semibold">{asset.assignedTo!.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-800">{asset.assignedTo}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-700">{asset.name}</td>
                    <td className="px-5 py-3"><span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{asset.type}</span></td>
                    <td className="px-5 py-3 text-xs font-mono text-gray-500">{asset.serial}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{asset.assignedOn}</td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${(conditionColors[asset.condition] || { bg: 'bg-gray-100', text: 'text-gray-600' }).bg} ${(conditionColors[asset.condition] || { bg: 'bg-gray-100', text: 'text-gray-600' }).text}`}>{asset.condition}</span>
                    </td>
                    <td className="px-5 py-3">
                      <button className="text-xs text-amber-600 hover:text-amber-700 font-medium" onClick={() => toast.success(`Return process initiated for ${asset.name}`)}>Initiate Return</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Asset Requests Tab */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Asset Requests</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('New asset request form opened')}><Plus size={12} /> New Request</button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Employee', 'Asset Type', 'Reason', 'Requested On', 'Priority', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { emp: 'Kiran Mehta', type: 'Laptop', reason: 'Current laptop is slow', date: '10 Apr', priority: 'High', status: 'Pending' },
                    { emp: 'Divya Singh', type: 'Mobile', reason: 'Required for client demos', date: '09 Apr', priority: 'Medium', status: 'Approved' },
                    { emp: 'Ravi Patel', type: 'Monitor', reason: 'Dual screen for testing', date: '08 Apr', priority: 'Low', status: 'Pending' },
                  ].map((req, i) => (
                    <tr key={i} className="data-table-row">
                      <td className="px-5 py-3 font-medium text-gray-800">{req.emp}</td>
                      <td className="px-5 py-3"><span className="status-badge bg-gray-100 text-gray-600 text-[10px]">{req.type}</span></td>
                      <td className="px-5 py-3 text-sm text-gray-500">{req.reason}</td>
                      <td className="px-5 py-3 text-sm text-gray-500">{req.date}</td>
                      <td className="px-5 py-3"><span className={`status-badge text-[10px] ${priorityColors[req.priority].bg} ${priorityColors[req.priority].text}`}>{req.priority}</span></td>
                      <td className="px-5 py-3"><span className={`status-badge text-[10px] ${req.status === 'Approved' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{req.status}</span></td>
                      <td className="px-5 py-3">
                        {req.status === 'Pending' && (
                          <div className="flex items-center gap-1">
                            <button className="text-xs text-green-600 hover:text-green-700 font-medium" onClick={() => toast.success(`${req.emp}'s request approved`)}>Approve</button>
                            <span className="text-gray-300">·</span>
                            <button className="text-xs text-red-500 hover:text-red-600 font-medium" onClick={() => toast.error(`${req.emp}'s request rejected`)}>Reject</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
