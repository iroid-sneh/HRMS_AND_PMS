'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Plus, Receipt, TrendingUp, CreditCard, FileText, Clock, CheckCircle, XCircle, X, Upload, AlertCircle } from 'lucide-react';

type RequestType = 'expense' | 'advance' | 'loan' | 'investment';

interface FinancialRequest {
  id: string;
  type: RequestType;
  title: string;
  amount: number;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Paid';
  description: string;
}

const requests: FinancialRequest[] = [
  { id: 'EXP-001', type: 'expense', title: 'Client Visit - Mumbai', amount: 3500, date: '05 Apr 2025', status: 'Pending', description: 'Travel and accommodation for client meeting on Apr 3' },
  { id: 'EXP-002', type: 'expense', title: 'Team Lunch - Sprint Completion', amount: 2200, date: '28 Mar 2025', status: 'Approved', description: 'Team celebration lunch after sprint completion' },
  { id: 'EXP-003', type: 'expense', title: 'Office Supplies', amount: 850, date: '15 Mar 2025', status: 'Paid', description: 'Stationery and printer cartridges' },
  { id: 'ADV-001', type: 'advance', title: 'Salary Advance - April', amount: 25000, date: '01 Apr 2025', status: 'Approved', description: 'Advance for medical emergency' },
  { id: 'LOAN-001', type: 'loan', title: 'Personal Loan', amount: 100000, date: '01 Mar 2025', status: 'Approved', description: 'Home renovation loan - 12 months EMI' },
  { id: 'INV-001', type: 'investment', title: 'Investment Declaration FY 2025-26', amount: 150000, date: '10 Apr 2025', status: 'Pending', description: '80C investments: PPF, ELSS, LIC' },
];

const typeConfig = {
  expense: { label: 'Expense Claim', icon: Receipt, color: 'bg-blue-100 text-blue-700', bgCard: 'bg-blue-50' },
  advance: { label: 'Salary Advance', icon: TrendingUp, color: 'bg-amber-100 text-amber-700', bgCard: 'bg-amber-50' },
  loan: { label: 'Employee Loan', icon: CreditCard, color: 'bg-purple-100 text-purple-700', bgCard: 'bg-purple-50' },
  investment: { label: 'Investment Declaration', icon: FileText, color: 'bg-green-100 text-green-700', bgCard: 'bg-green-50' },
};

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Pending: { color: 'text-amber-600 bg-amber-50', icon: Clock },
  Approved: { color: 'text-green-700 bg-green-50', icon: CheckCircle },
  Rejected: { color: 'text-red-600 bg-red-50', icon: XCircle },
  Paid: { color: 'text-blue-700 bg-blue-50', icon: CheckCircle },
};

const expenseCategories = ['Travel', 'Accommodation', 'Meals', 'Office Supplies', 'Training', 'Software', 'Other'];

export default function TeamMemberFinancialRequestsPage() {
  const [activeTab, setActiveTab] = useState<RequestType | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<RequestType>('expense');
  const [form, setForm] = useState({ title: '', amount: '', category: 'Travel', description: '', date: '', months: '12' });

  const filtered = activeTab === 'all' ? requests : requests.filter(r => r.type === activeTab);

  const totalPending = requests.filter(r => r.status === 'Pending').reduce((sum, r) => sum + r.amount, 0);
  const totalApproved = requests.filter(r => r.status === 'Approved').reduce((sum, r) => sum + r.amount, 0);

  const openForm = (type: RequestType) => {
    setFormType(type);
    setShowForm(true);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Financial Requests</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage expense claims, salary advances, loans, and investment declarations</p>
          </div>
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-4 gap-4">
          {(Object.entries(typeConfig) as [RequestType, typeof typeConfig.expense][]).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => openForm(key)}
              className={`${cfg.bgCard} rounded-xl p-5 text-left hover:shadow-sm transition-all border border-transparent hover:border-gray-200`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${cfg.color}`}>
                <cfg.icon size={20} />
              </div>
              <p className="text-sm font-semibold text-gray-900">{cfg.label}</p>
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <Plus size={11} />
                New Request
              </p>
            </button>
          ))}
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <p className="text-xs text-gray-500 mb-1">Pending Requests</p>
            <p className="text-2xl font-bold text-amber-600">₹{totalPending.toLocaleString('en-IN')}</p>
            <p className="text-xs text-gray-400 mt-1">{requests.filter(r => r.status === 'Pending').length} requests awaiting approval</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <p className="text-xs text-gray-500 mb-1">Approved Amount</p>
            <p className="text-2xl font-bold text-green-600">₹{totalApproved.toLocaleString('en-IN')}</p>
            <p className="text-xs text-gray-400 mt-1">{requests.filter(r => r.status === 'Approved').length} requests approved</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <p className="text-xs text-gray-500 mb-1">Active Loan EMI</p>
            <p className="text-2xl font-bold text-purple-600">₹8,333</p>
            <p className="text-xs text-gray-400 mt-1">Monthly deduction · 9 months remaining</p>
          </div>
        </div>

        {/* Tabs + Table */}
        <div className="bg-white rounded-xl border border-gray-100">
          <div className="flex border-b border-gray-100 px-5 pt-4">
            {[
              { key: 'all', label: 'All Requests' },
              { key: 'expense', label: 'Expense Claims' },
              { key: 'advance', label: 'Salary Advance' },
              { key: 'loan', label: 'Loans' },
              { key: 'investment', label: 'Investments' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as RequestType | 'all')}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors mr-1 ${
                  activeTab === tab.key
                    ? 'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Request</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((req) => {
                const cfg = typeConfig[req.type];
                const sCfg = statusConfig[req.status];
                const StatusIcon = sCfg.icon;
                return (
                  <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{req.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{req.id} · {req.description.substring(0, 50)}...</p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${cfg.color}`}>
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-semibold text-gray-900">₹{req.amount.toLocaleString('en-IN')}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{req.date}</td>
                    <td className="px-5 py-3.5">
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full w-fit ${sCfg.color}`}>
                        <StatusIcon size={12} />
                        {req.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* New Request Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">
                  New {typeConfig[formType].label}
                </h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                {formType === 'expense' && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Expense Title *</label>
                      <input type="text" placeholder="e.g., Client Visit - Mumbai" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">Category *</label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          {expenseCategories.map(c => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">Amount (₹) *</label>
                        <input type="number" placeholder="0.00" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Expense Date *</label>
                      <input type="date" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Description</label>
                      <textarea rows={3} placeholder="Provide details about the expense..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                    </div>
                    <div className="flex items-center gap-2 p-3 border border-dashed border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <Upload size={15} className="text-gray-400" />
                      <span className="text-xs text-gray-500">Upload receipts / bills</span>
                    </div>
                  </>
                )}
                {formType === 'advance' && (
                  <>
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-2">
                      <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-700">Salary advance is limited to 50% of monthly CTC. Repayment will be deducted from next month's salary.</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Amount Required (₹) *</label>
                      <input type="number" placeholder="Max: ₹30,000" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Reason *</label>
                      <textarea rows={3} placeholder="Reason for salary advance..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                    </div>
                  </>
                )}
                {formType === 'loan' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">Loan Amount (₹) *</label>
                        <input type="number" placeholder="0.00" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">Repayment Period *</label>
                        <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          {['6 months', '12 months', '18 months', '24 months'].map(m => <option key={m}>{m}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">Purpose *</label>
                      <textarea rows={3} placeholder="Purpose of loan..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                    </div>
                  </>
                )}
                {formType === 'investment' && (
                  <>
                    <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
                      <p className="text-xs text-green-700 font-medium">FY 2025-26 Investment Declaration</p>
                      <p className="text-xs text-green-600 mt-1">Declare your tax-saving investments under Section 80C, 80D, HRA, etc.</p>
                    </div>
                    {['Section 80C (PPF, ELSS, LIC)', 'Section 80D (Health Insurance)', 'HRA Exemption', 'Home Loan Interest (24b)', 'NPS (80CCD)'].map((section) => (
                      <div key={section}>
                        <label className="block text-xs font-medium text-gray-700 mb-1.5">{section}</label>
                        <input type="number" placeholder="₹ 0" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                    ))}
                  </>
                )}
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50">
                    Cancel
                  </button>
                  <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
