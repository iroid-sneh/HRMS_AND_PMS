'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, FolderKanban, Milestone, UserCircle, Shield, ChevronLeft, ChevronRight, Bell, Settings, LogOut, Building2, CalendarDays, Briefcase, HelpCircle, UserSearch, DollarSign, Star, Zap, BarChart2, MessageSquare, ChevronDown, GitBranch, AlertTriangle, TrendingUp, Calendar, FileText, ListChecks, Kanban, Layers, PieChart, Package, Clock, Target, BookOpen, Heart, UserMinus, UserPlus, Network, Wallet, Ticket, Boxes, Bug, Award, Flag, Receipt, CheckSquare, Megaphone, Activity, Users2, ShieldAlert, LineChart, HeartHandshake, Timer, Code2, CreditCard, Crown, LayoutGrid } from 'lucide-react';

interface NavItem {
  href: string;
  icon: React.ElementType;
  label: string;
  badge: string | null;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: 'CEO',
    items: [
      { href: '/ceo/dashboard', icon: Crown, label: 'CEO Dashboard', badge: null },
      { href: '/ceo/reports', icon: BarChart2, label: 'CEO Reports', badge: null },
    ],
  },
  {
    label: 'PMS',
    items: [
      { href: '/pms/dashboard', icon: LayoutGrid, label: 'PMS Dashboard', badge: null },
      { href: '/pms/reports', icon: PieChart, label: 'PMS Reports', badge: null },
    ],
  },
  {
    label: 'Overview',
    items: [
      { href: '/executive-dashboard', icon: LayoutDashboard, label: 'Executive Dashboard', badge: null },
      { href: '/project-portfolio-dashboard', icon: FolderKanban, label: 'Project Portfolio', badge: '3' },
      { href: '/notifications', icon: Bell, label: 'Notifications', badge: '4' },
    ],
  },
  {
    label: 'Team Member',
    items: [
      { href: '/team-member/dashboard', icon: Code2, label: 'Dev Dashboard', badge: null },
      { href: '/team-member/my-tasks', icon: ListChecks, label: 'My Tasks', badge: '5' },
      { href: '/team-member/sprint-board', icon: Zap, label: 'Sprint Board', badge: null },
      { href: '/team-member/timesheet', icon: Timer, label: 'Timesheet', badge: '1' },
      { href: '/team-member/leave-request', icon: CalendarDays, label: 'Leave Request', badge: null },
      { href: '/team-member/attendance', icon: Activity, label: 'My Attendance', badge: null },
      { href: '/team-member/performance', icon: Star, label: 'Performance', badge: '1' },
      { href: '/team-member/learning', icon: BookOpen, label: 'Learning & Courses', badge: null },
      { href: '/team-member/profile', icon: UserCircle, label: 'My Profile', badge: null },
      { href: '/team-member/documents', icon: FileText, label: 'My Documents', badge: null },
      { href: '/team-member/helpdesk', icon: Ticket, label: 'Helpdesk', badge: '2' },
      { href: '/team-member/financial-requests', icon: CreditCard, label: 'Financial Requests', badge: '1' },
    ],
  },
  {
    label: 'Team Leader',
    items: [
      { href: '/team-leader/dashboard', icon: Users2, label: 'TL Dashboard', badge: null },
      { href: '/team-leader/my-team', icon: Users, label: 'My Team', badge: null },
      { href: '/team-leader/tasks', icon: ListChecks, label: 'Task Management', badge: '14' },
      { href: '/team-leader/sprint-board', icon: Zap, label: 'Sprint Board', badge: '1' },
      { href: '/team-leader/attendance', icon: CalendarDays, label: 'Attendance Oversight', badge: null },
      { href: '/team-leader/leave-approvals', icon: Calendar, label: 'Leave Approvals', badge: '3' },
      { href: '/team-leader/performance', icon: Star, label: 'Performance Tracking', badge: '4' },
      { href: '/team-leader/timesheets', icon: Timer, label: 'Timesheet Management', badge: '4' },
      { href: '/team-leader/reports', icon: BarChart2, label: 'Team Reports', badge: null },
    ],
  },
  {
    label: 'HR Manager',
    items: [
      { href: '/hr-manager/dashboard', icon: HeartHandshake, label: 'HR Dashboard', badge: null },
      { href: '/hr-manager/employee-directory', icon: Users, label: 'Employee Directory', badge: null },
      { href: '/hr-manager/recruitment-oversight', icon: UserSearch, label: 'Recruitment Oversight', badge: '6' },
      { href: '/hr-manager/onboarding-management', icon: UserPlus, label: 'Onboarding Management', badge: '3' },
      { href: '/hr-manager/attendance-management', icon: CalendarDays, label: 'Attendance Management', badge: '2' },
      { href: '/hr-manager/leave-approvals', icon: Calendar, label: 'Leave Approvals', badge: '5' },
      { href: '/hr-manager/payroll-processing', icon: DollarSign, label: 'Payroll Processing', badge: null },
      { href: '/hr-manager/performance-management', icon: Star, label: 'Performance Management', badge: '8' },
      { href: '/hr-manager/learning-development', icon: BookOpen, label: 'Learning & Development', badge: null },
      { href: '/hr-manager/employee-engagement', icon: Heart, label: 'Employee Engagement', badge: '2' },
      { href: '/hr-manager/exit-management', icon: UserMinus, label: 'Exit Management', badge: '4' },
      { href: '/hr-manager/hr-analytics', icon: LineChart, label: 'HR Analytics', badge: null },
    ],
  },
  {
    label: 'Project Manager',
    items: [
      { href: '/project-management/pm-dashboard', icon: Activity, label: 'PM Dashboard', badge: null },
      { href: '/project-management/project-health', icon: ShieldAlert, label: 'Project Health', badge: '5' },
      { href: '/project-management/resource-planning', icon: Users2, label: 'Resource Planning', badge: null },
      { href: '/project-management/sprint-planning', icon: Zap, label: 'Sprint Planning', badge: '1' },
      { href: '/project-management/stakeholders', icon: Building2, label: 'Stakeholders', badge: '2' },
      { href: '/project-management/risk-register', icon: AlertTriangle, label: 'Risk Register', badge: '4' },
      { href: '/project-management/internal-projects', icon: Briefcase, label: 'Internal Projects', badge: null },
      { href: '/project-management/pm-analytics', icon: LineChart, label: 'PM Analytics', badge: null },
    ],
  },
  {
    label: 'Project Management',
    items: [
      { href: '/project-management/projects', icon: FileText, label: 'Projects', badge: '12' },
      { href: '/project-management/milestones', icon: Target, label: 'Milestones', badge: '5' },
      { href: '/project-management/tasks', icon: ListChecks, label: 'Tasks', badge: '14' },
      { href: '/project-management/kanban', icon: Kanban, label: 'Kanban Board', badge: null },
      { href: '/project-management/backlog', icon: Layers, label: 'Backlog', badge: '14' },
      { href: '/project-management/sprints', icon: Zap, label: 'Sprint Management', badge: '1' },
      { href: '/gantt-timeline', icon: Calendar, label: 'Gantt & Timeline', badge: null },
      { href: '/project-management/bug-tracker', icon: Bug, label: 'Bug Tracker', badge: '5' },
      { href: '/project-management/change-requests', icon: GitBranch, label: 'Change Requests', badge: '2' },
      { href: '/project-management/meetings', icon: MessageSquare, label: 'Meetings & MOM', badge: '3' },
      { href: '/risk-issue-tracker', icon: AlertTriangle, label: 'Risk & Issues', badge: '5' },
      { href: '/project-management/reports', icon: PieChart, label: 'Reports & Analytics', badge: null },
    ],
  },
  {
    label: 'Delivery',
    items: [
      { href: '/master-milestone-screen', icon: Milestone, label: 'Master Milestones', badge: '5' },
      { href: '/agile-sprint', icon: Zap, label: 'Agile & Sprints', badge: '2' },
      { href: '/project-management/build-release', icon: Package, label: 'Build & Release', badge: '3' },
      { href: '/resource-allocation', icon: BarChart2, label: 'Resource Allocation', badge: null },
      { href: '/project-management/time-tracking', icon: Clock, label: 'Time Tracking', badge: null },
      { href: '/project-management/budget-tracking', icon: TrendingUp, label: 'Budget Tracking', badge: null },
    ],
  },
  {
    label: 'Clients',
    items: [
      { href: '/project-management/clients', icon: Building2, label: 'Client Accounts', badge: null },
      { href: '/client-portal', icon: Briefcase, label: 'Client Portal', badge: null },
    ],
  },
  {
    label: 'HRMS',
    items: [
      { href: '/hrms/recruitment', icon: UserSearch, label: 'Recruitment', badge: '6' },
      { href: '/hrms/onboarding', icon: UserPlus, label: 'Onboarding', badge: '3' },
      { href: '/hrms/employees', icon: Users, label: 'Employee Directory', badge: null },
      { href: '/hrms/employees/org-chart', icon: Network, label: 'Org Chart', badge: null },
      { href: '/hrms/attendance', icon: CalendarDays, label: 'Attendance & Leave', badge: null },
      { href: '/hrms/attendance/leave-balance', icon: Calendar, label: 'Leave Balance', badge: null },
      { href: '/hrms/attendance/holiday-calendar', icon: Flag, label: 'Holiday Calendar', badge: null },
      { href: '/hrms/payroll', icon: DollarSign, label: 'Payroll', badge: null },
      { href: '/hrms/payroll/salary-structure', icon: Wallet, label: 'Salary Structure', badge: null },
      { href: '/hrms/payroll/compliance', icon: Shield, label: 'Compliance', badge: null },
      { href: '/hrms/payroll/reimbursements', icon: Receipt, label: 'Reimbursements', badge: '3' },
      { href: '/hrms/performance', icon: Star, label: 'Performance & KRA', badge: '8' },
      { href: '/hrms/performance/goals', icon: Target, label: 'Goals & KRA Setup', badge: null },
      { href: '/hrms/performance/awards', icon: Award, label: 'Awards & Leaderboard', badge: null },
      { href: '/hrms/learning', icon: BookOpen, label: 'Learning & Development', badge: null },
      { href: '/hrms/learning/certifications', icon: CheckSquare, label: 'Certifications', badge: null },
      { href: '/hrms/engagement', icon: Heart, label: 'Engagement', badge: '2' },
      { href: '/hrms/engagement/announcements', icon: Megaphone, label: 'Announcements', badge: null },
      { href: '/hrms/engagement/helpdesk', icon: Ticket, label: 'Helpdesk', badge: '4' },
      { href: '/hrms/engagement/assets', icon: Boxes, label: 'Asset Management', badge: null },
      { href: '/hrms/exit', icon: UserMinus, label: 'Exit Management', badge: '1' },
    ],
  },
  {
    label: 'People',
    items: [
      { href: '/employee-manager-self-service-portal', icon: UserCircle, label: 'Self Service', badge: '2' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { href: '/super-admin-panel', icon: Shield, label: 'Super Admin', badge: null },
      { href: '/settings', icon: Settings, label: 'Settings', badge: null },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(['Overview', 'Project Manager', 'Project Management', 'Delivery', 'Clients', 'HRMS', 'People', 'Administration']));

  const toggleGroup = (label: string) => {
    const next = new Set(expandedGroups);
    if (next.has(label)) { next.delete(label); } else { next.add(label); }
    setExpandedGroups(next);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-white border-r border-gray-100 shadow-sm flex flex-col z-40 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-gray-100">
        <img
          src="/images/iRoidLogo.svg"
          alt="iRoid"
          className={collapsed ? 'h-7 w-auto' : 'h-9 w-auto'}
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-4">
        {navGroups.map((group) => {
          const isExpanded = expandedGroups.has(group.label);
          return (
            <div key={`group-${group.label}`}>
              {!collapsed && (
                <button
                  className="flex items-center justify-between w-full px-3 mb-1 group"
                  onClick={() => toggleGroup(group.label)}
                >
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                    {group.label}
                  </p>
                  <ChevronDown
                    size={12}
                    className={`text-gray-300 group-hover:text-gray-400 transition-transform ${isExpanded ? '' : '-rotate-90'}`}
                  />
                </button>
              )}
              {(collapsed || isExpanded) && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                    return (
                      <Link
                        key={`nav-${item.href}-${item.label}`}
                        href={item.href}
                        title={collapsed ? item.label : undefined}
                        className={`sidebar-nav-item ${isActive ? 'active' : 'text-gray-600'} ${collapsed ? 'justify-center px-0' : ''}`}
                      >
                        <item.icon size={18} className="flex-shrink-0" />
                        {!collapsed && (
                          <span className="flex-1 text-sm">{item.label}</span>
                        )}
                        {!collapsed && item.badge && (
                          <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-100 p-2 space-y-0.5">
        <button
          className={`sidebar-nav-item text-gray-600 w-full ${collapsed ? 'justify-center px-0' : ''}`}
          title={collapsed ? 'Notifications' : undefined}
        >
          <Bell size={18} />
          {!collapsed && <span className="flex-1 text-sm">Notifications</span>}
          {!collapsed && <span className="text-[10px] font-semibold bg-amber-100 text-amber-700 rounded-full px-1.5 py-0.5">4</span>}
        </button>
        <button
          className={`sidebar-nav-item text-gray-600 w-full ${collapsed ? 'justify-center px-0' : ''}`}
          title={collapsed ? 'Help' : undefined}
        >
          <HelpCircle size={18} />
          {!collapsed && <span className="text-sm">Help & Support</span>}
        </button>

        {/* User */}
        <div className={`flex items-center gap-3 mt-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">RK</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">Rahul Kapoor</p>
              <p className="text-[10px] text-gray-400 truncate">Super Admin</p>
            </div>
          )}
          {!collapsed && <LogOut size={14} className="text-gray-400 flex-shrink-0" />}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-50"
      >
        {collapsed ? <ChevronRight size={12} className="text-gray-500" /> : <ChevronLeft size={12} className="text-gray-500" />}
      </button>
    </aside>
  );
}