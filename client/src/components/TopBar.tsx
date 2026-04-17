'use client';
import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Settings, HelpCircle } from 'lucide-react';

interface TopbarProps {
  sidebarCollapsed: boolean;
}

export default function Topbar({ sidebarCollapsed }: TopbarProps) {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header
      className={`fixed top-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 z-30 transition-all duration-300 ${
        sidebarCollapsed ? 'left-16' : 'left-60'
      }`}
    >
      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search employees, projects, milestones… (⌘K)"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Company */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
          <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">iR</span>
          </div>
          <span className="text-xs font-medium text-gray-700">iRoid Solutions</span>
          <ChevronDown size={12} className="text-gray-400" />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Settings */}
        <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
          <Settings size={18} />
        </button>

        {/* Help */}
        <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
          <HelpCircle size={18} />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-200 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-white text-xs font-semibold">RK</span>
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-gray-800">Rahul Kapoor</p>
            <p className="text-[10px] text-gray-400">Super Admin</p>
          </div>
          <ChevronDown size={12} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}