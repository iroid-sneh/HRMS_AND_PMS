'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Bell, CheckCircle, Clock, AlertCircle, Trash2, Search, ChevronRight, Star, Calendar, Users, DollarSign, FileText, Zap, Heart, BookOpen } from 'lucide-react';

interface Notification {
  id: string;
  type: 'approval' | 'reminder' | 'alert' | 'info' | 'success';
  category: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionLabel?: string;
  actionHref?: string;
}

const notifications: Notification[] = [
  { id: '1', type: 'approval', category: 'Leave', title: 'Leave Request Pending', message: 'Arjun Mehta has requested 2 days leave (Apr 14-15). Awaiting your approval.', time: '5 min ago', read: false, actionLabel: 'Review', actionHref: '/team-leader/leave-approvals' },
  { id: '2', type: 'alert', category: 'Sprint', title: 'Sprint Deadline Tomorrow', message: 'Sprint 12 ends tomorrow. 3 tasks are still in progress. Review sprint board.', time: '30 min ago', read: false, actionLabel: 'View Sprint', actionHref: '/team-member/sprint-board' },
  { id: '3', type: 'reminder', category: 'Timesheet', title: 'Timesheet Submission Due', message: 'Your weekly timesheet for Apr 7-11 is pending submission. Submit before EOD.', time: '1 hour ago', read: false, actionLabel: 'Submit Now', actionHref: '/team-member/timesheet' },
  { id: '4', type: 'success', category: 'Performance', title: 'Performance Review Completed', message: 'Your Q1 2025 performance review has been completed. Score: 87/100. View your results.', time: '2 hours ago', read: false, actionLabel: 'View Results', actionHref: '/team-member/performance' },
  { id: '5', type: 'info', category: 'Learning', title: 'New Course Assigned', message: 'You have been assigned "Advanced React Patterns" course. Complete by Apr 30.', time: '3 hours ago', read: true, actionLabel: 'Start Course', actionHref: '/team-member/learning' },
  { id: '6', type: 'approval', category: 'Expense', title: 'Expense Claim Approved', message: 'Your expense claim EXP-002 (₹2,200) for Team Lunch has been approved by Finance.', time: '5 hours ago', read: true },
  { id: '7', type: 'alert', category: 'Milestone', title: 'Milestone Delay Risk', message: 'Milestone "API Integration" is at risk of delay. 5 tasks overdue. Immediate action needed.', time: '1 day ago', read: true, actionLabel: 'View Milestone', actionHref: '/project-management/milestones' },
  { id: '8', type: 'reminder', category: 'HR', title: 'Profile Completion Reminder', message: 'Your profile is 60% complete. Please update Bank & Statutory details to complete your profile.', time: '1 day ago', read: true, actionLabel: 'Update Profile', actionHref: '/team-member/profile' },
  { id: '9', type: 'info', category: 'Engagement', title: 'New Poll: Office Lunch Preferences', message: 'HR has created a new poll. Share your lunch preferences for the upcoming team event.', time: '2 days ago', read: true },
  { id: '10', type: 'success', category: 'Payroll', title: 'Payslip Available', message: 'Your payslip for March 2025 is now available. Download from My Documents.', time: '3 days ago', read: true, actionLabel: 'Download', actionHref: '/team-member/documents' },
  { id: '11', type: 'reminder', category: 'Certification', title: 'Certification Expiring Soon', message: 'Your AWS Solutions Architect certification expires in 30 days. Renew to maintain your profile.', time: '3 days ago', read: true },
  { id: '12', type: 'info', category: 'Announcement', title: 'Company Holiday: Apr 14', message: 'Office will be closed on April 14, 2025 (Dr. Ambedkar Jayanti). Enjoy the long weekend!', time: '4 days ago', read: true },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  approval: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  reminder: { icon: Bell, color: 'text-blue-600', bg: 'bg-blue-50' },
  alert: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  info: { icon: FileText, color: 'text-gray-600', bg: 'bg-gray-50' },
  success: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
};

const categoryIcons: Record<string, React.ElementType> = {
  Leave: Calendar,
  Sprint: Zap,
  Timesheet: Clock,
  Performance: Star,
  Learning: BookOpen,
  Expense: DollarSign,
  Milestone: AlertCircle,
  HR: Users,
  Engagement: Heart,
  Payroll: DollarSign,
  Certification: CheckCircle,
  Announcement: Bell,
};

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notification[]>(notifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');

  const unreadCount = notifs.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifs(notifs.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotif = (id: string) => {
    setNotifs(notifs.filter(n => n.id !== id));
  };

  const categories = ['all', ...Array.from(new Set(notifications.map(n => n.category)))];

  const filtered = notifs.filter(n => {
    const matchFilter = filter === 'all' || !n.read;
    const matchCat = categoryFilter === 'all' || n.category === categoryFilter;
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.message.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchCat && matchSearch;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50"
              >
                <CheckCircle size={15} />
                Mark All Read
              </button>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Unread', count: notifs.filter(n => !n.read).length, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Pending Approvals', count: notifs.filter(n => n.type === 'approval' && !n.read).length, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Alerts', count: notifs.filter(n => n.type === 'alert').length, color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Reminders', count: notifs.filter(n => n.type === 'reminder').length, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-4`}>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
              <p className="text-xs text-gray-600 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {[
              { key: 'all', label: 'All' },
              { key: 'unread', label: `Unread (${unreadCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as 'all' | 'unread')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>
            ))}
          </select>
        </div>

        {/* Notification List */}
        <div className="space-y-2">
          {filtered.map((notif) => {
            const cfg = typeConfig[notif.type];
            const TypeIcon = cfg.icon;
            const CatIcon = categoryIcons[notif.category] || Bell;
            return (
              <div
                key={notif.id}
                className={`bg-white rounded-xl border transition-all ${
                  !notif.read ? 'border-blue-100 shadow-sm' : 'border-gray-100'
                }`}
              >
                <div className="flex items-start gap-4 p-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                    <TypeIcon size={18} className={cfg.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                            <CatIcon size={11} />
                            {notif.category}
                          </span>
                          {!notif.read && (
                            <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                          )}
                        </div>
                        <p className={`text-sm font-semibold ${notif.read ? 'text-gray-700' : 'text-gray-900'}`}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{notif.message}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-400">{notif.time}</span>
                          {notif.actionLabel && (
                            <button
                              onClick={() => markRead(notif.id)}
                              className="text-xs font-medium text-blue-600 hover:underline flex items-center gap-1"
                            >
                              {notif.actionLabel}
                              <ChevronRight size={11} />
                            </button>
                          )}
                          {!notif.read && (
                            <button
                              onClick={() => markRead(notif.id)}
                              className="text-xs text-gray-400 hover:text-gray-600"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => deleteNotif(notif.id)}
                        className="p-1.5 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <Bell size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-500">No notifications found</p>
              <p className="text-xs text-gray-400 mt-1">You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
