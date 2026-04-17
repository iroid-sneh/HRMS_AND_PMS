'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Download, Play, CheckCircle2, AlertCircle, DollarSign, FileText, TrendingUp } from 'lucide-react';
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
  { id: 'pay-001', name: 'Rahul Kapoor', role: 'CEO', grade: 'L7', gross: '₹1,25,000', deductions: '₹18,500', net: '₹1,06,500', pf: '₹15,000', tds: '₹3,500', status: 'Processed', payslip: true },
  { id: 'pay-002', name: 'Meera Joshi', role: 'HR Manager', grade: 'L5', gross: '₹65,000', deductions: '₹9,800', net: '₹55,200', pf: '₹7,800', tds: '₹2,000', status: 'Processed', payslip: true },
  { id: 'pay-003', name: 'Suresh Kumar', role: 'Tech Lead', grade: 'L6', gross: '₹95,000', deductions: '₹14,200', net: '₹80,800', pf: '₹11,400', tds: '₹2,800', status: 'Processed', payslip: true },
  { id: 'pay-004', name: 'Priya Desai', role: 'Flutter Dev', grade: 'L3', gross: '₹55,000', deductions: '₹8,250', net: '₹46,750', pf: '₹6,600', tds: '₹1,650', status: 'Processed', payslip: true },
  { id: 'pay-005', name: 'Amit Shah', role: 'React Dev', grade: 'L3', gross: '₹58,000', deductions: '₹8,700', net: '₹49,300', pf: '₹6,960', tds: '₹1,740', status: 'Pending', payslip: false },
  { id: 'pay-006', name: 'Neha Gupta', role: 'UI/UX Designer', grade: 'L3', gross: '₹48,000', deductions: '₹7,200', net: '₹40,800', pf: '₹5,760', tds: '₹1,440', status: 'Blocked', payslip: false },
  { id: 'pay-007', name: 'Ravi Patel', role: 'QA Engineer', grade: 'L2', gross: '₹42,000', deductions: '₹6,300', net: '₹35,700', pf: '₹5,040', tds: '₹1,260', status: 'Pending', payslip: false },
  { id: 'pay-008', name: 'Anita Rao', role: 'Project Manager', grade: 'L5', gross: '₹78,000', deductions: '₹11,700', net: '₹66,300', pf: '₹9,360', tds: '₹2,340', status: 'Processed', payslip: true },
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

export default function PayrollPage() {
  const [activeTab, setActiveTab] = useState<'payroll' | 'compliance' | 'reimbursements'>('payroll');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Payroll & Compliance
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 Payroll Run · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Payroll report exported')}>
              <Download size={14} /> Export
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Running April 2026 payroll...')}>
              <Play size={14} /> Run Payroll
            </button>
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
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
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
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'payroll' ? 'Payroll Register' : tab === 'compliance' ? 'Compliance' : 'Reimbursements'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-5">
            {activeTab === 'payroll' && (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-50">
                  <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>April 2026 Payroll Register</h3>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                      <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross</th>
                      <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">PF</th>
                      <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">TDS</th>
                      <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Net</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payslip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {employees.map(emp => {
                      const sc = statusColors[emp.status] || statusColors['Pending'];
                      return (
                        <tr key={emp.id} className="data-table-row">
                          <td className="px-5 py-3">
                            <p className="font-medium text-gray-800">{emp.name}</p>
                            <p className="text-[10px] text-gray-400">{emp.role} · {emp.grade}</p>
                          </td>
                          <td className="px-3 py-3 text-right font-medium text-gray-700 tabular-nums">{emp.gross}</td>
                          <td className="px-3 py-3 text-right text-gray-600 tabular-nums">{emp.pf}</td>
                          <td className="px-3 py-3 text-right text-gray-600 tabular-nums">{emp.tds}</td>
                          <td className="px-3 py-3 text-right font-semibold text-gray-900 tabular-nums">{emp.net}</td>
                          <td className="px-3 py-3">
                            <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{emp.status}</span>
                          </td>
                          <td className="px-3 py-3">
                            {emp.payslip ? (
                              <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Downloading ${emp.name}'s payslip`)}>
                                <FileText size={12} /> Download
                              </button>
                            ) : (
                              <span className="text-xs text-gray-400">Not ready</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-5" style={{ fontFamily: 'Plus Jakarta Sans' }}>Statutory Compliance — April 2026</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'PF Contribution', value: '₹2,85,000', due: '15 May', status: 'Pending', desc: 'Employee + Employer' },
                    { label: 'ESIC', value: '₹48,500', due: '15 May', status: 'Pending', desc: '3.25% of gross' },
                    { label: 'TDS (Salary)', value: '₹1,12,000', due: '07 May', status: 'Pending', desc: 'Form 24Q' },
                    { label: 'Professional Tax', value: '₹6,400', due: '30 Apr', status: 'Filed', desc: 'State PT' },
                    { label: 'LWF', value: '₹3,200', due: '30 Apr', status: 'Filed', desc: 'Labour Welfare Fund' },
                    { label: 'Form 16', value: '32 employees', due: '15 Jun', status: 'Upcoming', desc: 'Annual TDS cert' },
                  ].map((item, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{item.label}</p>
                        <span className={`status-badge text-[10px] ${item.status === 'Filed' ? 'bg-green-50 text-green-700' : item.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{item.value}</p>
                      <p className="text-[10px] text-gray-400 mt-1">{item.desc}</p>
                      <p className="text-[10px] text-gray-500 mt-1">Due: {item.due}</p>
                      {item.status === 'Pending' && (
                        <button className="mt-2 text-xs text-blue-600 font-medium hover:text-blue-700" onClick={() => toast.success(`Filing ${item.label}...`)}>
                          File Now →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reimbursements' && (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Reimbursement Requests</h3>
                  <button className="btn-primary text-xs" onClick={() => toast.success('New reimbursement form opened')}>+ New Claim</button>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="text-right px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { emp: 'Suresh Kumar', cat: 'Travel', amount: '₹4,500', date: '10 Apr', status: 'Pending' },
                      { emp: 'Priya Desai', cat: 'Internet', amount: '₹1,200', date: '08 Apr', status: 'Approved' },
                      { emp: 'Amit Shah', cat: 'Equipment', amount: '₹8,000', date: '05 Apr', status: 'Pending' },
                      { emp: 'Ravi Patel', cat: 'Training', amount: '₹3,500', date: '01 Apr', status: 'Approved' },
                      { emp: 'Kiran Mehta', cat: 'Travel', amount: '₹2,800', date: '11 Apr', status: 'Rejected' },
                    ].map((r, i) => {
                      const sc = statusColors[r.status] || statusColors['Pending'];
                      return (
                        <tr key={i} className="data-table-row">
                          <td className="px-5 py-3 font-medium text-gray-800">{r.emp}</td>
                          <td className="px-3 py-3 text-gray-600">{r.cat}</td>
                          <td className="px-3 py-3 text-right font-semibold text-gray-700 tabular-nums">{r.amount}</td>
                          <td className="px-3 py-3 text-gray-500">{r.date}</td>
                          <td className="px-3 py-3">
                            <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{r.status}</span>
                          </td>
                          <td className="px-3 py-3">
                            {r.status === 'Pending' && (
                              <div className="flex items-center gap-1">
                                <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600" onClick={() => toast.success(`${r.emp}'s claim approved`)}>
                                  <CheckCircle2 size={13} />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="space-y-5">
            {/* Payroll Trend Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Payroll Trend (₹L)</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={payrollSummary} barSize={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="gross" fill="#bfdbfe" radius={[3, 3, 0, 0]} name="Gross" />
                  <Bar dataKey="net" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Net" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Payroll Blockers */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Payroll Blockers</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {blockers.map(b => (
                  <div key={b.id} className="px-5 py-3">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-gray-800">{b.emp}</p>
                      <span className={`status-badge text-[10px] ${b.severity === 'High' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>{b.severity}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{b.issue}</p>
                    <button className="text-[10px] text-blue-600 font-medium mt-1 hover:text-blue-700" onClick={() => toast.info(b.action)}>
                      {b.action} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
