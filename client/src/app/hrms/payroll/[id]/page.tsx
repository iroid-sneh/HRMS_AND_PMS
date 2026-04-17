'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { toast } from 'sonner';

const payslip = {
  id: 'pay-001', name: 'Rahul Kapoor', role: 'CEO', grade: 'L7',
  employeeId: 'EMP-0001', department: 'Management', branch: 'Ahmedabad HQ',
  pan: 'ABCDE1234F', bankAccount: 'HDFC ****4321', month: 'April 2026',
  workingDays: 26, presentDays: 26, lopDays: 0,
  earnings: [
    { label: 'Basic Salary', amount: 62500 },
    { label: 'HRA', amount: 25000 },
    { label: 'Special Allowance', amount: 20000 },
    { label: 'Transport Allowance', amount: 5000 },
    { label: 'Medical Allowance', amount: 5000 },
    { label: 'Performance Bonus', amount: 7500 },
  ],
  deductions: [
    { label: 'Provident Fund (PF)', amount: 15000 },
    { label: 'TDS (Income Tax)', amount: 3500 },
  ],
};

const totalEarnings = payslip?.earnings?.reduce((sum, e) => sum + e?.amount, 0);
const totalDeductions = payslip?.deductions?.reduce((sum, d) => sum + d?.amount, 0);
const netPay = totalEarnings - totalDeductions;

export default function PayslipPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/payroll" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Payroll / Payslip</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Payslip — {payslip?.month}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast?.success('Printing payslip...')}><Printer size={14} /> Print</button>
            <button className="btn-primary text-sm" onClick={() => toast?.success('Payslip downloaded')}><Download size={14} /> Download PDF</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-5 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>iRoid Solutions Pvt Ltd</h2>
                <p className="text-blue-200 text-sm mt-0.5">42, Satellite Road, Ahmedabad - 380015</p>
                <p className="text-blue-200 text-sm">GSTIN: 24AABCI1234F1Z5</p>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-xs uppercase tracking-wider">Payslip</p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans' }}>{payslip?.month}</p>
              </div>
            </div>
          </div>

          {/* Employee Info */}
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Employee Name', value: payslip?.name },
                { label: 'Employee ID', value: payslip?.employeeId },
                { label: 'Designation', value: payslip?.role },
                { label: 'Department', value: payslip?.department },
                { label: 'Grade', value: payslip?.grade },
                { label: 'Branch', value: payslip?.branch },
                { label: 'PAN', value: payslip?.pan },
                { label: 'Bank Account', value: payslip?.bankAccount },
              ]?.map((item, i) => (
                <div key={i}>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item?.label}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{item?.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance Summary */}
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Working Days', value: payslip?.workingDays },
                { label: 'Days Present', value: payslip?.presentDays },
                { label: 'LOP Days', value: payslip?.lopDays },
              ]?.map((item, i) => (
                <div key={i} className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Plus Jakarta Sans' }}>{item?.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item?.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Earnings & Deductions */}
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Earnings</h3>
                <div className="space-y-2">
                  {payslip?.earnings?.map((e, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                      <span className="text-sm text-gray-600">{e?.label}</span>
                      <span className="text-sm font-medium text-gray-800">₹{e?.amount?.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2 bg-green-50 rounded-lg px-3 mt-2">
                    <span className="text-sm font-semibold text-green-700">Total Earnings</span>
                    <span className="text-sm font-bold text-green-700">₹{totalEarnings?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Deductions</h3>
                <div className="space-y-2">
                  {payslip?.deductions?.map((d, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                      <span className="text-sm text-gray-600">{d?.label}</span>
                      <span className="text-sm font-medium text-red-600">-₹{d?.amount?.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-2 bg-red-50 rounded-lg px-3 mt-2">
                    <span className="text-sm font-semibold text-red-700">Total Deductions</span>
                    <span className="text-sm font-bold text-red-700">-₹{totalDeductions?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Pay */}
            <div className="mt-6 p-4 bg-blue-600 rounded-xl text-white flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Net Pay (Take Home)</p>
                <p className="text-2xl font-bold mt-0.5" style={{ fontFamily: 'Plus Jakarta Sans' }}>₹{netPay?.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-xs">Payment Mode</p>
                <p className="text-white font-semibold mt-0.5">Bank Transfer</p>
                <p className="text-blue-200 text-xs mt-0.5">Credited on 30 Apr 2026</p>
              </div>
            </div>
          </div>

          <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 text-center">This is a computer-generated payslip and does not require a signature. For queries, contact hr@iroid.in</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
