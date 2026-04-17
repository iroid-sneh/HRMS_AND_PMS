'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Download, Play, CheckCircle2, AlertCircle, DollarSign, TrendingUp, ChevronRight, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const payrollSummary = [
  { month: 'Nov', gross: 28.4, net: 24.1 },
  { month: 'Dec', gross: 29.1, net: 24.8 },
  { month: 'Jan', gross: 30.2, net: 25.6 },
  { month: 'Feb', gross: 29.8, net: 25.2 },
  { month: 'Mar', gross: 31.5, net: 26.7 },
  { month: 'Apr', gross: 32.1, net: 27.2 },
];

const employees = [
  { id: 'pay-001', name: 'Rahul Kapoor', role: 'CEO', grade: 'L7', gross: '₹1,25,000', deductions: '₹18,500', net: '₹1,06,500', pf: '₹15,000', tds: '₹3,500', status: 'Processed' },
  { id: 'pay-002', name: 'Meera Joshi', role: 'HR Manager', grade: 'L5', gross: '₹65,000', deductions: '₹9,800', net: '₹55,200', pf: '₹7,800', tds: '₹2,000', status: 'Processed' },
  { id: 'pay-003', name: 'Suresh Kumar', role: 'Tech Lead', grade: 'L6', gross: '₹95,000', deductions: '₹14,200', net: '₹80,800', pf: '₹11,400', tds: '₹2,800', status: 'Processed' },
  { id: 'pay-004', name: 'Priya Desai', role: 'Flutter Dev', grade: 'L3', gross: '₹55,000', deductions: '₹8,250', net: '₹46,750', pf: '₹6,600', tds: '₹1,650', status: 'Processed' },
  { id: 'pay-005', name: 'Amit Shah', role: 'React Dev', grade: 'L3', gross: '₹58,000', deductions: '₹8,700', net: '₹49,300', pf: '₹6,960', tds: '₹1,740', status: 'Pending' },
  { id: 'pay-006', name: 'Neha Gupta', role: 'UI/UX Designer', grade: 'L3', gross: '₹48,000', deductions: '₹7,200', net: '₹40,800', pf: '₹5,760', tds: '₹1,440', status: 'Blocked' },
  { id: 'pay-007', name: 'Ravi Patel', role: 'QA Engineer', grade: 'L2', gross: '₹42,000', deductions: '₹6,300', net: '₹35,700', pf: '₹5,040', tds: '₹1,260', status: 'Pending' },
  { id: 'pay-008', name: 'Anita Rao', role: 'Project Manager', grade: 'L5', gross: '₹78,000', deductions: '₹11,700', net: '₹66,300', pf: '₹9,360', tds: '₹2,340', status: 'Processed' },
];

const blockers = [
  { id: 'blk-001', emp: 'Neha Gupta', issue: 'Bank account not verified', severity: 'High', action: 'Update bank details' },
  { id: 'blk-002', emp: 'Amit Shah', issue: 'Investment declaration pending', severity: 'Medium', action: 'Submit Form 12BB' },
  { id: 'blk-003', emp: 'Ravi Patel', issue: 'PAN not linked to Aadhaar', severity: 'High', action: 'Link PAN-Aadhaar' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Processed: { bg: 'bg-green-50', text: 'text-green-700' },
  Pending:   { bg: 'bg-amber-50', text: 'text-amber-700' },
  Blocked:   { bg: 'bg-red-50',   text: 'text-red-700' },
};

export default function HRMSPayrollPage() {
  const [activeTab, setActiveTab] = useState<'payroll' | 'compliance' | 'reimbursements'>('payroll');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Payroll</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Payroll & Compliance</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 Payroll Run · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Payroll report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Running April 2026 payroll...')}><Play size={14} /> Run Payroll</button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Gross Payroll', value: '₹32.1L', sub: 'April 2026', color: 'blue', icon: DollarSign },
            { label: 'Net Payroll', value: '₹27.2L', sub: 'After deductions', color: 'green', icon: TrendingUp },
            { label: 'Processed', value: '28', sub: 'of 32 employees', color: 'green', icon: CheckCircle2 },
            { label: 'Blockers', value: '3', sub: 'need resolution', color: 'red', icon: AlertCircle },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:  { bg: 'bg-blue-50',  text: 'text-blue-700',  badge: 'bg-blue-100 text-blue-600' },
              green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-600' },
              red:   { bg: 'bg-red-50',   text: 'text-red-700',   badge: 'bg-red-100 text-red-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['payroll', 'compliance', 'reimbursements'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'payroll' ? 'Payroll Register' : tab === 'compliance' ? 'Compliance & Blockers' : 'Reimbursements'}
            </button>
          ))}
        </div>

        {/* Payroll Register */}
        {activeTab === 'payroll' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Payroll Register — April 2026</h3>
              </div>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                  {['Employee', 'Grade', 'Gross', 'PF', 'TDS', 'Net', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {employees.map(emp => {
                    const sc = statusColors[emp.status];
                    return (
                      <tr key={emp.id} className="data-table-row">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-[10px] font-semibold">{emp.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            <div>
                              <Link href={`/hrms/payroll/${emp.id}`} className="text-sm font-medium text-gray-800 hover:text-blue-600">{emp.name}</Link>
                              <p className="text-[10px] text-gray-400">{emp.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className="status-badge bg-gray-100 text-gray-700 text-[10px]">{emp.grade}</span></td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-700">{emp.gross}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{emp.pf}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{emp.tds}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-800">{emp.net}</td>
                        <td className="px-4 py-3"><span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{emp.status}</span></td>
                        <td className="px-4 py-3">
                          <Link href={`/hrms/payroll/${emp.id}`} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-0.5">Slip <ChevronRight size={11} /></Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Payroll Trend (₹L)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={payrollSummary} barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="gross" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Gross" />
                  <Bar dataKey="net" fill="#10b981" radius={[3, 3, 0, 0]} name="Net" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Compliance Tab */}
        {activeTab === 'compliance' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Payroll Blockers</h3>
              <div className="space-y-3">
                {blockers.map(b => (
                  <div key={b.id} className="flex items-center justify-between p-4 border border-red-100 bg-red-50/30 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{b.emp}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{b.issue}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`status-badge text-[10px] ${b.severity === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{b.severity}</span>
                      <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Resolving: ${b.action}`)}>{b.action}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Statutory Compliance</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'PF Contribution', value: '₹1.82L', status: 'Filed', due: '15 May' },
                  { label: 'ESI Contribution', value: '₹24,500', status: 'Pending', due: '15 May' },
                  { label: 'TDS Deducted', value: '₹38,200', status: 'Filed', due: '07 May' },
                  { label: 'PT (Prof. Tax)', value: '₹9,600', status: 'Filed', due: '30 Apr' },
                  { label: 'LWF', value: '₹1,200', status: 'Pending', due: '30 Apr' },
                  { label: 'Gratuity Provision', value: '₹45,000', status: 'Provisioned', due: '—' },
                ].map((item, i) => (
                  <div key={i} className="border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="text-base font-bold text-gray-800 mt-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>{item.value}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`status-badge text-[10px] ${item.status === 'Filed' ? 'bg-green-50 text-green-700' : item.status === 'Provisioned' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{item.status}</span>
                      <span className="text-[10px] text-gray-400">Due: {item.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reimbursements Tab */}
        {activeTab === 'reimbursements' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Reimbursement Requests</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Add reimbursement form opened')}><Plus size={12} /> Add Request</button>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Type', 'Amount', 'Date', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { emp: 'Suresh Kumar', type: 'Travel', amount: '₹3,500', date: '10 Apr', status: 'Approved' },
                  { emp: 'Anita Rao', type: 'Internet', amount: '₹1,200', date: '11 Apr', status: 'Pending' },
                  { emp: 'Priya Desai', type: 'Mobile', amount: '₹800', date: '09 Apr', status: 'Approved' },
                  { emp: 'Amit Shah', type: 'Training', amount: '₹5,000', date: '08 Apr', status: 'Pending' },
                ].map((r, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 font-medium text-gray-800">{r.emp}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{r.type}</td>
                    <td className="px-5 py-3 text-sm font-semibold text-gray-700">{r.amount}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{r.date}</td>
                    <td className="px-5 py-3"><span className={`status-badge text-[10px] ${r.status === 'Approved' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{r.status}</span></td>
                    <td className="px-5 py-3">
                      {r.status === 'Pending' && (
                        <div className="flex items-center gap-1">
                          <button className="text-xs text-green-600 hover:text-green-700 font-medium" onClick={() => toast.success(`${r.emp}'s reimbursement approved`)}>Approve</button>
                          <span className="text-gray-300">·</span>
                          <button className="text-xs text-red-500 hover:text-red-600 font-medium" onClick={() => toast.error(`${r.emp}'s reimbursement rejected`)}>Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
