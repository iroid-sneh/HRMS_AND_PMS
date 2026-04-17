'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Download, CheckCircle2, XCircle, Clock, DollarSign, Receipt, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const claims = [
  { id: 'exp-001', emp: 'Rahul Kapoor', category: 'Travel', description: 'Client visit to Mumbai — flight + hotel', amount: '₹18,500', submittedOn: '10 Apr 2026', approvedBy: 'Finance', status: 'Approved', receipt: true },
  { id: 'exp-002', emp: 'Meera Joshi', category: 'Internet', description: 'Home broadband — March 2026', amount: '₹1,200', submittedOn: '05 Apr 2026', approvedBy: null, status: 'Pending', receipt: true },
  { id: 'exp-003', emp: 'Suresh Kumar', category: 'Training', description: 'AWS certification exam fee', amount: '₹12,000', submittedOn: '08 Apr 2026', approvedBy: 'Rahul Kapoor', status: 'Approved', receipt: true },
  { id: 'exp-004', emp: 'Priya Desai', category: 'Office Purchase', description: 'Keyboard and mouse for WFH setup', amount: '₹3,800', submittedOn: '09 Apr 2026', approvedBy: null, status: 'Pending', receipt: false },
  { id: 'exp-005', emp: 'Amit Shah', category: 'Travel', description: 'Local travel for client demo', amount: '₹850', submittedOn: '11 Apr 2026', approvedBy: null, status: 'Pending', receipt: true },
  { id: 'exp-006', emp: 'Neha Gupta', category: 'Meals', description: 'Team lunch — project kickoff', amount: '₹2,400', submittedOn: '07 Apr 2026', approvedBy: 'Finance', status: 'Rejected', receipt: true },
  { id: 'exp-007', emp: 'Ravi Patel', category: 'Internet', description: 'Home broadband — March 2026', amount: '₹1,200', submittedOn: '06 Apr 2026', approvedBy: 'Finance', status: 'Approved', receipt: true },
];

const loans = [
  { id: 'loan-001', emp: 'Priya Desai', type: 'Salary Advance', amount: '₹20,000', disbursed: '01 Mar 2026', emi: '₹5,000/mo', remaining: '₹15,000', installments: '3 left', status: 'Active' },
  { id: 'loan-002', emp: 'Ravi Patel', type: 'Personal Loan', amount: '₹50,000', disbursed: '01 Jan 2026', emi: '₹5,000/mo', remaining: '₹30,000', installments: '6 left', status: 'Active' },
  { id: 'loan-003', emp: 'Amit Shah', type: 'Salary Advance', amount: '₹10,000', disbursed: '01 Feb 2026', emi: '₹5,000/mo', remaining: '₹0', installments: 'Closed', status: 'Closed' },
];

const monthlyData = [
  { month: 'Nov', travel: 22000, internet: 8400, training: 15000, other: 5600 },
  { month: 'Dec', travel: 18000, internet: 8400, training: 0, other: 4200 },
  { month: 'Jan', travel: 31000, internet: 8400, training: 12000, other: 6800 },
  { month: 'Feb', travel: 14000, internet: 8400, training: 0, other: 3200 },
  { month: 'Mar', travel: 25000, internet: 8400, training: 0, other: 7400 },
  { month: 'Apr', travel: 19350, internet: 2400, training: 12000, other: 6200 },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Approved: { bg: 'bg-green-50', text: 'text-green-700' },
  Pending: { bg: 'bg-amber-50', text: 'text-amber-700' },
  Rejected: { bg: 'bg-red-50', text: 'text-red-700' },
  Active: { bg: 'bg-blue-50', text: 'text-blue-700' },
  Closed: { bg: 'bg-gray-100', text: 'text-gray-600' },
};

const categoryColors: Record<string, string> = {
  Travel: 'bg-blue-100 text-blue-700',
  Internet: 'bg-cyan-100 text-cyan-700',
  Training: 'bg-violet-100 text-violet-700',
  'Office Purchase': 'bg-orange-100 text-orange-700',
  Meals: 'bg-green-100 text-green-700',
};

export default function ReimbursementsPage() {
  const [activeTab, setActiveTab] = useState<'claims' | 'loans' | 'analytics'>('claims');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: 'Travel', description: '', amount: '', date: '' });

  const handleSubmit = () => {
    if (!form.description || !form.amount) { toast.error('Please fill all required fields'); return; }
    toast.success('Expense claim submitted successfully');
    setShowForm(false);
    setForm({ category: 'Travel', description: '', amount: '', date: '' });
  };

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
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Payroll / Reimbursements</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Reimbursements & Loans</h1>
              <p className="text-sm text-gray-500 mt-0.5">Expense claims · Salary advances · Employee loans</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> New Claim</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Pending Claims', value: '3', sub: '₹5,850 total', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Approved (Apr)', value: '4', sub: '₹33,900 paid', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Active Loans', value: '2', sub: '₹45,000 outstanding', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Monthly Expense', value: '₹39,950', sub: 'Apr 2026', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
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

        {/* New Claim Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Submit Expense Claim</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Category *</label>
                <select className="input-field text-sm" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {['Travel', 'Internet', 'Training', 'Office Purchase', 'Meals', 'Other'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Amount (₹) *</label>
                <input className="input-field text-sm" placeholder="e.g. 2500" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Expense Date *</label>
                <input type="date" className="input-field text-sm" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description *</label>
                <input className="input-field text-sm" placeholder="Brief description of expense" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleSubmit}>Submit Claim</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['claims', 'loans', 'analytics'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'claims' ? 'Expense Claims' : tab === 'loans' ? 'Loans & Advances' : 'Analytics'}
              </button>
            ))}
          </div>

          {activeTab === 'claims' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'Category', 'Description', 'Amount', 'Submitted', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {claims.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.emp}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[row.category] || 'bg-gray-100 text-gray-600'}`}>{row.category}</span></td>
                      <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate">{row.description}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.amount}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.submittedOn}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>
                          {row.status === 'Approved' ? <CheckCircle2 size={11} /> : row.status === 'Rejected' ? <XCircle size={11} /> : <Clock size={11} />}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {row.status === 'Pending' && (
                          <div className="flex items-center gap-1">
                            <button className="text-xs text-green-600 hover:underline" onClick={() => toast.success(`Claim approved for ${row.emp}`)}>Approve</button>
                            <span className="text-gray-300">·</span>
                            <button className="text-xs text-red-500 hover:underline" onClick={() => toast.error(`Claim rejected for ${row.emp}`)}>Reject</button>
                          </div>
                        )}
                        {row.status !== 'Pending' && <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success('Receipt downloaded')}>View Receipt</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'loans' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'Type', 'Loan Amount', 'Disbursed', 'EMI', 'Outstanding', 'Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loans.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.emp}</td>
                      <td className="px-4 py-3 text-gray-600">{row.type}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.amount}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.disbursed}</td>
                      <td className="px-4 py-3 text-gray-700">{row.emi}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.remaining}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Monthly Expense Breakdown</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
                  <Bar dataKey="travel" name="Travel" fill="#3b82f6" stackId="a" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="internet" name="Internet" fill="#10b981" stackId="a" />
                  <Bar dataKey="training" name="Training" fill="#8b5cf6" stackId="a" />
                  <Bar dataKey="other" name="Other" fill="#f59e0b" stackId="a" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
