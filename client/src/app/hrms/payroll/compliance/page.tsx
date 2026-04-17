'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Download, CheckCircle2, AlertCircle, Clock, FileText, TrendingUp, DollarSign, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

const complianceSummary = [
  { month: 'Nov', pf: 98, esic: 100, tds: 95, pt: 100 },
  { month: 'Dec', pf: 100, esic: 100, tds: 98, pt: 100 },
  { month: 'Jan', pf: 100, esic: 97, tds: 100, pt: 100 },
  { month: 'Feb', pf: 97, esic: 100, tds: 100, pt: 100 },
  { month: 'Mar', pf: 100, esic: 100, tds: 98, pt: 100 },
  { month: 'Apr', pf: 95, esic: 100, tds: 92, pt: 100 },
];

const pfData = [
  { id: 'pf-001', emp: 'Rahul Kapoor', uan: 'UAN100234567', empContrib: '₹15,000', empContrib2: '₹15,000', total: '₹30,000', status: 'Filed' },
  { id: 'pf-002', emp: 'Meera Joshi', uan: 'UAN100234568', empContrib: '₹7,800', empContrib2: '₹7,800', total: '₹15,600', status: 'Filed' },
  { id: 'pf-003', emp: 'Suresh Kumar', uan: 'UAN100234569', empContrib: '₹11,400', empContrib2: '₹11,400', total: '₹22,800', status: 'Filed' },
  { id: 'pf-004', emp: 'Priya Desai', uan: 'UAN100234570', empContrib: '₹6,600', empContrib2: '₹6,600', total: '₹13,200', status: 'Filed' },
  { id: 'pf-005', emp: 'Amit Shah', uan: 'UAN100234571', empContrib: '₹6,960', empContrib2: '₹6,960', total: '₹13,920', status: 'Pending' },
  { id: 'pf-006', emp: 'Neha Gupta', uan: 'Not Linked', empContrib: '₹5,760', empContrib2: '₹5,760', total: '₹11,520', status: 'Blocked' },
];

const tdsData = [
  { id: 'tds-001', emp: 'Rahul Kapoor', pan: 'ABCPK1234D', grossSalary: '₹15,00,000', taxableIncome: '₹12,50,000', tdsDeducted: '₹42,000', form16: 'Generated', status: 'Filed' },
  { id: 'tds-002', emp: 'Meera Joshi', pan: 'DEFMJ5678E', grossSalary: '₹7,80,000', taxableIncome: '₹6,20,000', tdsDeducted: '₹24,000', form16: 'Generated', status: 'Filed' },
  { id: 'tds-003', emp: 'Suresh Kumar', pan: 'GHISK9012F', grossSalary: '₹11,40,000', taxableIncome: '₹9,80,000', tdsDeducted: '₹33,600', form16: 'Pending', status: 'Pending' },
  { id: 'tds-004', emp: 'Amit Shah', pan: 'Not Submitted', grossSalary: '₹6,96,000', taxableIncome: '—', tdsDeducted: '₹20,880', form16: '—', status: 'Blocked' },
];

const filingCalendar = [
  { compliance: 'PF Monthly Return (ECR)', dueDate: '15 Apr 2026', status: 'Due', amount: '₹1,06,040' },
  { compliance: 'ESIC Monthly Return', dueDate: '15 Apr 2026', status: 'Due', amount: '₹28,400' },
  { compliance: 'TDS Quarterly Return (Q4)', dueDate: '30 Apr 2026', status: 'Upcoming', amount: '₹1,20,480' },
  { compliance: 'PT Monthly Challan', dueDate: '30 Apr 2026', status: 'Upcoming', amount: '₹2,400' },
  { compliance: 'PF Monthly Return (ECR)', dueDate: '15 Mar 2026', status: 'Filed', amount: '₹1,02,800' },
  { compliance: 'ESIC Monthly Return', dueDate: '15 Mar 2026', status: 'Filed', amount: '₹27,600' },
  { compliance: 'Form 16 Generation', dueDate: '31 May 2026', status: 'Upcoming', amount: '—' },
];

const pieData = [
  { name: 'PF', value: 42, color: '#3b82f6' },
  { name: 'ESIC', value: 18, color: '#10b981' },
  { name: 'TDS', value: 32, color: '#f59e0b' },
  { name: 'PT', value: 8, color: '#8b5cf6' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Filed: { bg: 'bg-green-50', text: 'text-green-700' },
  Pending: { bg: 'bg-amber-50', text: 'text-amber-700' },
  Blocked: { bg: 'bg-red-50', text: 'text-red-700' },
  Due: { bg: 'bg-orange-50', text: 'text-orange-700' },
  Upcoming: { bg: 'bg-blue-50', text: 'text-blue-700' },
};

export default function PayrollCompliancePage() {
  const [activeTab, setActiveTab] = useState<'pf' | 'tds' | 'calendar'>('pf');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/payroll" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Payroll / Compliance</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Statutory Compliance</h1>
              <p className="text-sm text-gray-500 mt-0.5">PF · ESIC · TDS · PT · LWF — April 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Compliance report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('ECR file generated')}><FileText size={14} /> Generate ECR</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'PF Liability (Apr)', value: '₹1,06,040', sub: '21 employees', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'ESIC Liability (Apr)', value: '₹28,400', sub: '18 eligible', icon: Shield, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'TDS Deducted (Apr)', value: '₹1,20,480', sub: 'Q4 filing due', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Compliance Score', value: '96.2%', sub: '2 blockers', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Compliance Rate Trend (6 Months)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={complianceSummary}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis domain={[85, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="pf" name="PF" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="tds" name="TDS" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar dataKey="esic" name="ESIC" fill="#10b981" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Liability Breakup</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} /><span className="text-gray-600">{d.name}</span></div>
                  <span className="font-semibold text-gray-800">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['pf', 'tds', 'calendar'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'pf' ? 'PF / ESIC' : tab === 'tds' ? 'TDS / Form 16' : 'Filing Calendar'}
              </button>
            ))}
          </div>

          {activeTab === 'pf' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'UAN', 'Emp Contrib', 'Employer Contrib', 'Total', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {pfData.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.emp}</td>
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">{row.uan}</td>
                      <td className="px-4 py-3 text-gray-700">{row.empContrib}</td>
                      <td className="px-4 py-3 text-gray-700">{row.empContrib2}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.total}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>
                          {row.status === 'Filed' ? <CheckCircle2 size={11} /> : row.status === 'Blocked' ? <AlertCircle size={11} /> : <Clock size={11} />}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success(`PF challan downloaded for ${row.emp}`)}>Download</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'tds' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'PAN', 'Gross Salary', 'Taxable Income', 'TDS Deducted', 'Form 16', 'Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {tdsData.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.emp}</td>
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">{row.pan}</td>
                      <td className="px-4 py-3 text-gray-700">{row.grossSalary}</td>
                      <td className="px-4 py-3 text-gray-700">{row.taxableIncome}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.tdsDeducted}</td>
                      <td className="px-4 py-3">
                        {row.form16 === 'Generated' ? (
                          <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success('Form 16 downloaded')}>Download</button>
                        ) : <span className="text-xs text-gray-400">{row.form16}</span>}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="p-4 space-y-3">
              {filingCalendar.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${statusColors[item.status]?.bg}`}>
                      {item.status === 'Filed' ? <CheckCircle2 size={16} className="text-green-600" /> : item.status === 'Due' ? <AlertCircle size={16} className="text-orange-600" /> : <Clock size={16} className="text-blue-600" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.compliance}</p>
                      <p className="text-xs text-gray-500">Due: {item.dueDate} · Amount: {item.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[item.status]?.bg} ${statusColors[item.status]?.text}`}>{item.status}</span>
                    {item.status !== 'Filed' && (
                      <button className="btn-primary text-xs py-1" onClick={() => toast.success(`${item.compliance} filed successfully`)}>File Now</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
