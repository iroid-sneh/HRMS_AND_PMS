'use client';
import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { Bell, HelpCircle, LogOut, ChevronDown } from 'lucide-react';
import { Toaster } from 'sonner';

export default function ClientPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Client Topbar — no sidebar, clean branded experience */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 shadow-sm flex items-center px-6 gap-4 z-40">
        <div className="flex items-center gap-2.5">
          <AppLogo size={30} />
          <div>
            <span className="font-semibold text-gray-900 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              iRoidHRMS
            </span>
            <span className="text-gray-300 mx-2">|</span>
            <span className="text-xs text-gray-500">Client Portal</span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {/* Project Switcher */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
            <div className="w-4 h-4 rounded bg-blue-600 flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">TN</span>
            </div>
            <span className="text-xs font-medium text-gray-700">TruckNow – Flutter App</span>
            <ChevronDown size={12} className="text-gray-400" />
          </div>

          <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
            <HelpCircle size={18} />
          </button>

          <div className="flex items-center gap-2 pl-3 border-l border-gray-200 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center">
              <span className="text-white text-xs font-semibold">VK</span>
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold text-gray-800">Vikram Khanna</p>
              <p className="text-[10px] text-gray-400">TruckNow Logistics</p>
            </div>
            <ChevronDown size={12} className="text-gray-400" />
          </div>

          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-red-500 transition-colors" title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <main className="pt-16 min-h-screen">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 py-6">
          {children}
        </div>
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}