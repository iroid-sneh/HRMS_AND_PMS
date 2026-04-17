'use client';
import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

// Backend integration point: GET /api/super-admin/trial-expiry
const trials = [
  { id: 'trial-001', company: 'Nexus Digital Pvt Ltd', plan: 'Growth', expiresIn: 1, users: 12 },
  { id: 'trial-002', company: 'CloudPeak Solutions', plan: 'Core', expiresIn: 2, users: 6 },
  { id: 'trial-003', company: 'BrightMind Tech', plan: 'Premium', expiresIn: 3, users: 21 },
  { id: 'trial-004', company: 'Apex Softworks', plan: 'Core', expiresIn: 7, users: 8 },
  { id: 'trial-005', company: 'InnovateBD Labs', plan: 'Growth', expiresIn: 10, users: 15 },
];

export default function TrialExpiryAlerts() {
  return (
    <div className="bg-white rounded-xl border border-amber-100 shadow-sm">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-amber-50 bg-amber-50/40 rounded-t-xl">
        <Clock size={15} className="text-amber-600" />
        <h3 className="text-sm font-semibold text-amber-800" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Trial Expiry Watch
        </h3>
        <span className="ml-auto text-xs font-semibold bg-amber-100 text-amber-700 rounded-full px-2 py-0.5">
          {trials?.length} active
        </span>
      </div>
      <div className="divide-y divide-gray-50">
        {trials?.map((t) => (
          <div key={t?.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50/50 transition-colors">
            <div>
              <p className="text-xs font-semibold text-gray-700 max-w-[150px] truncate">{t?.company}</p>
              <p className="text-[10px] text-gray-400">{t?.plan} · {t?.users} users</p>
            </div>
            <div className="text-right">
              <p className={`text-xs font-bold tabular-nums ${t?.expiresIn <= 2 ? 'text-red-600' : t?.expiresIn <= 5 ? 'text-amber-600' : 'text-gray-500'}`}>
                {t?.expiresIn}d left
              </p>
              {t?.expiresIn <= 2 && <AlertTriangle size={10} className="text-red-500 ml-auto mt-0.5" />}
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-gray-50">
        <button className="w-full text-xs text-amber-700 font-medium hover:text-amber-800 transition-colors text-center">
          Send renewal reminders to all →
        </button>
      </div>
    </div>
  );
}