import React, { useState } from 'react';
import { Search, Bell, Link as LinkIcon } from 'lucide-react';
import { NotificationHub } from './NotificationHub';
import { Notification } from '../types';
interface TopBarProps {
  notifications: Notification[];
  onMarkAllRead: () => void;
}
export function TopBar({ notifications, onMarkAllRead }: TopBarProps) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + '/self-service');
    // In a real app, show a toast here
    alert('Onboarding link copied to clipboard!');
  };
  return (
    <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-30 px-8 flex items-center justify-between">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search employees, documents..."
            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl pl-12 pr-4 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all outline-none" />
          
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={handleCopyLink}
          className="hidden md:flex items-center gap-2 apple-btn-secondary text-sm">
          
          <LinkIcon className="w-4 h-4" />
          Generate Onboarding Link
        </button>

        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 transition-colors relative">
            
            <Bell className="w-5 h-5" />
            {unreadCount > 0 &&
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            }
          </button>

          <NotificationHub
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
            notifications={notifications}
            onMarkAllRead={onMarkAllRead} />
          
        </div>

        <div className="h-8 w-px bg-gray-200"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-primary leading-tight">
              Admin User
            </p>
            <p className="text-xs text-text-muted">Super Admin</p>
          </div>
          <img
            src="https://i.pravatar.cc/150?u=admin"
            alt="Admin"
            className="w-10 h-10 rounded-xl object-cover border border-gray-100 shadow-sm group-hover:shadow-md transition-shadow" />
          
        </div>
      </div>
    </header>);

}