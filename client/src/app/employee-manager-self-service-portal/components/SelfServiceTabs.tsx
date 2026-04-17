'use client';
import React, { useState } from 'react';
import EmployeeView from './EmployeeView';
import ManagerView from './ManagerView';

const tabs = [
  { id: 'employee', label: 'My Dashboard', sub: 'Priya Mehta · UI/UX Designer' },
  { id: 'manager', label: 'Manager View', sub: 'Arjun Sharma · Team Lead' },
];

export default function SelfServiceTabs() {
  const [active, setActive] = useState<'employee' | 'manager'>('employee');

  return (
    <div>
      {/* Tab Switcher */}
      <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
        {tabs.map((tab) => (
          <button
            key={`tab-${tab.id}`}
            onClick={() => setActive(tab.id as 'employee' | 'manager')}
            className={`flex flex-col items-start px-5 py-2.5 rounded-lg transition-all duration-200 ${
              active === tab.id
                ? 'bg-white shadow-sm text-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-sm font-semibold">{tab.label}</span>
            <span className="text-[10px] text-gray-400">{tab.sub}</span>
          </button>
        ))}
      </div>

      {active === 'employee' ? <EmployeeView /> : <ManagerView />}
    </div>
  );
}