'use client';
import React from 'react';
import { ShieldAlert, ChevronRight } from 'lucide-react';

// Backend integration point: GET /api/payroll/blockers
const blockers = [
  { id: 'pb-001', name: 'Tanvi Desai', issue: 'Missing PAN', severity: 'high' },
  { id: 'pb-002', name: 'Mohit Rao', issue: 'Bank details incomplete', severity: 'high' },
  { id: 'pb-003', name: 'Saurabh Gupta', issue: 'Aadhaar not uploaded', severity: 'medium' },
  { id: 'pb-004', name: 'Pooja Singh', issue: 'Tax declaration pending', severity: 'medium' },
  { id: 'pb-005', name: 'Ritesh Kumar', issue: 'PF nomination missing', severity: 'low' },
  { id: 'pb-006', name: 'Anjali Bhatt', issue: 'Form 12BB not submitted', severity: 'low' },
];

const severityConfig: Record<string, { dot: string; text: string }> = {
  high:   { dot: 'bg-red-500',   text: 'text-red-600' },
  medium: { dot: 'bg-amber-500', text: 'text-amber-600' },
  low:    { dot: 'bg-blue-400',  text: 'text-blue-600' },
};

export default function PayrollBlockerPanel() {
  return (
    <div className="bg-white rounded-xl border border-red-100 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-red-50 bg-red-50/50 rounded-t-xl">
        <div className="flex items-center gap-2">
          <ShieldAlert size={16} className="text-red-500" />
          <h3 className="text-sm font-semibold text-red-800" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Payroll Blockers
          </h3>
          <span className="text-xs font-semibold bg-red-100 text-red-700 rounded-full px-2 py-0.5">{blockers.length}</span>
        </div>
        <button className="flex items-center gap-1 text-xs text-red-600 font-medium hover:text-red-700">
          Resolve all <ChevronRight size={12} />
        </button>
      </div>
      <div className="divide-y divide-gray-50">
        {blockers.map((b) => {
          const sc = severityConfig[b.severity];
          return (
            <div key={b.id} className="flex items-center justify-between px-5 py-2.5 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-[9px] font-bold text-gray-500">
                    {b.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-700">{b.name}</p>
                  <p className="text-[10px] text-gray-400">{b.issue}</p>
                </div>
              </div>
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${sc.dot}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}