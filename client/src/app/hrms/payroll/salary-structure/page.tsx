'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Edit2, Trash2, DollarSign, Save, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface SalaryComponent {
  id: string;
  name: string;
  type: 'earning' | 'deduction';
  calcType: string;
  value: string;
  taxable: boolean;
  active: boolean;
}

const salaryComponents: SalaryComponent[] = [
  { id: 'sc1', name: 'Basic Salary', type: 'earning', calcType: '% of CTC', value: '50%', taxable: true, active: true },
  { id: 'sc2', name: 'HRA', type: 'earning', calcType: '% of Basic', value: '40%', taxable: false, active: true },
  { id: 'sc3', name: 'Special Allowance', type: 'earning', calcType: 'Fixed', value: '₹5,000', taxable: true, active: true },
  { id: 'sc4', name: 'Transport Allowance', type: 'earning', calcType: 'Fixed', value: '₹1,600', taxable: false, active: true },
  { id: 'sc5', name: 'Medical Allowance', type: 'earning', calcType: 'Fixed', value: '₹1,250', taxable: false, active: true },
  { id: 'sc6', name: 'Performance Bonus', type: 'earning', calcType: '% of Basic', value: '10%', taxable: true, active: true },
  { id: 'sc7', name: 'Provident Fund (PF)', type: 'deduction', calcType: '% of Basic', value: '12%', taxable: false, active: true },
  { id: 'sc8', name: 'ESI', type: 'deduction', calcType: '% of Gross', value: '0.75%', taxable: false, active: true },
  { id: 'sc9', name: 'Professional Tax', type: 'deduction', calcType: 'Fixed', value: '₹200', taxable: false, active: true },
  { id: 'sc10', name: 'TDS', type: 'deduction', calcType: 'As per slab', value: 'Variable', taxable: false, active: true },
];

const gradeStructures = [
  { grade: 'L1', title: 'Intern', ctcRange: '₹1.8L – ₹2.4L', basic: '50%', hra: '40%', special: '₹2,000', pf: '12%' },
  { grade: 'L2', title: 'Junior', ctcRange: '₹2.4L – ₹4.2L', basic: '50%', hra: '40%', special: '₹3,000', pf: '12%' },
  { grade: 'L3', title: 'Mid-Level', ctcRange: '₹4.2L – ₹7.2L', basic: '50%', hra: '40%', special: '₹5,000', pf: '12%' },
  { grade: 'L4', title: 'Senior', ctcRange: '₹7.2L – ₹12L', basic: '50%', hra: '40%', special: '₹8,000', pf: '12%' },
  { grade: 'L5', title: 'Lead', ctcRange: '₹12L – ₹18L', basic: '50%', hra: '40%', special: '₹12,000', pf: '12%' },
  { grade: 'L6', title: 'Senior Lead', ctcRange: '₹18L – ₹28L', basic: '50%', hra: '40%', special: '₹18,000', pf: '12%' },
  { grade: 'L7', title: 'Director+', ctcRange: '₹28L+', basic: '50%', hra: '40%', special: '₹25,000', pf: '12%' },
];

export default function SalaryStructurePage() {
  const [activeTab, setActiveTab] = useState<'components' | 'grades' | 'preview'>('components');
  const [previewCTC, setPreviewCTC] = useState('600000');

  const ctc = parseInt(previewCTC) || 600000;
  const basic = ctc * 0.5 / 12;
  const hra = basic * 0.4;
  const special = 5000;
  const transport = 1600;
  const medical = 1250;
  const grossMonthly = basic + hra + special + transport + medical;
  const pf = basic * 0.12;
  const esi = grossMonthly * 0.0075;
  const pt = 200;
  const totalDeductions = pf + esi + pt;
  const netMonthly = grossMonthly - totalDeductions;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/payroll" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Payroll / Salary Structure</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Salary Structure Builder</h1>
            <p className="text-sm text-gray-500 mt-0.5">Define salary components, grade structures, and preview payslips</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Structure saved as draft')}><Save size={14} /> Save Draft</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Salary structure published!')}><DollarSign size={14} /> Publish Structure</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['components', 'grades', 'preview'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'components' ? 'Salary Components' : tab === 'grades' ? 'Grade Structures' : 'Payslip Preview'}
            </button>
          ))}
        </div>

        {/* Components Tab */}
        {activeTab === 'components' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{salaryComponents.length} components configured</p>
              <button className="btn-primary text-sm" onClick={() => toast.success('Add component form opened')}><Plus size={14} /> Add Component</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Earnings */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-50 bg-green-50/50">
                  <h3 className="text-sm font-semibold text-green-700">Earnings</h3>
                </div>
                <div className="divide-y divide-gray-50">
                  {salaryComponents.filter(c => c.type === 'earning').map(comp => (
                    <div key={comp.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{comp.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-gray-400">{comp.calcType}: {comp.value}</span>
                          {comp.taxable && <span className="status-badge bg-amber-50 text-amber-700 text-[9px]">Taxable</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600" onClick={() => toast.success(`Edit ${comp.name}`)}><Edit2 size={13} /></button>
                        <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500" onClick={() => toast.error(`Delete ${comp.name}?`)}><Trash2 size={13} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deductions */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-50 bg-red-50/50">
                  <h3 className="text-sm font-semibold text-red-600">Deductions</h3>
                </div>
                <div className="divide-y divide-gray-50">
                  {salaryComponents.filter(c => c.type === 'deduction').map(comp => (
                    <div key={comp.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{comp.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{comp.calcType}: {comp.value}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600" onClick={() => toast.success(`Edit ${comp.name}`)}><Edit2 size={13} /></button>
                        <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500" onClick={() => toast.error(`Delete ${comp.name}?`)}><Trash2 size={13} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grade Structures Tab */}
        {activeTab === 'grades' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">7 grade levels configured</p>
              <button className="btn-primary text-sm" onClick={() => toast.success('Add grade form opened')}><Plus size={14} /> Add Grade</button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Grade', 'Title', 'CTC Range', 'Basic', 'HRA', 'Special Allowance', 'PF', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {gradeStructures.map((gs, i) => (
                    <tr key={i} className="data-table-row">
                      <td className="px-5 py-3"><span className="status-badge bg-blue-50 text-blue-700 text-[10px] font-bold">{gs.grade}</span></td>
                      <td className="px-5 py-3 text-sm font-medium text-gray-800">{gs.title}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{gs.ctcRange}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{gs.basic}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{gs.hra}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{gs.special}</td>
                      <td className="px-5 py-3 text-sm text-gray-600">{gs.pf}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600" onClick={() => toast.success(`Edit ${gs.grade} structure`)}><Edit2 size={13} /></button>
                          <button className="p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600" onClick={() => toast.success(`Preview ${gs.grade} payslip`)}><Eye size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Payslip Preview Tab */}
        {activeTab === 'preview' && (
          <div className="max-w-2xl space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Preview Salary Breakup</h3>
              <div className="flex items-center gap-3 mb-6">
                <label className="text-sm font-medium text-gray-600">Annual CTC (₹)</label>
                <input type="number" value={previewCTC} onChange={e => setPreviewCTC(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-40"
                  placeholder="600000" />
                <span className="text-xs text-gray-400">= ₹{(parseInt(previewCTC) / 100000).toFixed(1)}L per annum</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-2">Monthly Earnings</p>
                {[
                  { label: 'Basic Salary (50% of CTC/12)', amount: basic },
                  { label: 'HRA (40% of Basic)', amount: hra },
                  { label: 'Special Allowance', amount: special },
                  { label: 'Transport Allowance', amount: transport },
                  { label: 'Medical Allowance', amount: medical },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm font-medium text-gray-800">₹{Math.round(item.amount).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2 bg-green-50 rounded-lg px-3 mt-2">
                  <span className="text-sm font-semibold text-green-700">Gross Monthly</span>
                  <span className="text-sm font-bold text-green-700">₹{Math.round(grossMonthly).toLocaleString()}</span>
                </div>

                <p className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2 mt-4">Monthly Deductions</p>
                {[
                  { label: 'Provident Fund (12% of Basic)', amount: pf },
                  { label: 'ESI (0.75% of Gross)', amount: esi },
                  { label: 'Professional Tax', amount: pt },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm font-medium text-red-600">₹{Math.round(item.amount).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2 bg-red-50 rounded-lg px-3 mt-2">
                  <span className="text-sm font-semibold text-red-600">Total Deductions</span>
                  <span className="text-sm font-bold text-red-600">₹{Math.round(totalDeductions).toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between py-3 bg-blue-600 rounded-lg px-4 mt-4">
                  <span className="text-sm font-bold text-white">Net Monthly Take-Home</span>
                  <span className="text-lg font-bold text-white">₹{Math.round(netMonthly).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
