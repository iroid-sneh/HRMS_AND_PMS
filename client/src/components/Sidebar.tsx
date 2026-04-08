import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  Settings,
  ChevronLeft,
  ChevronRight } from
'lucide-react';
interface SidebarProps {
  isCollapsed: boolean;
  toggleCollapse: () => void;
}
export function Sidebar({ isCollapsed, toggleCollapse }: SidebarProps) {
  const navItems = [
  {
    path: '/',
    icon: LayoutDashboard,
    label: 'Dashboard'
  },
  {
    path: '/joinees',
    icon: UserPlus,
    label: 'Upcoming Joinees'
  },
  {
    path: '/employees',
    icon: Users,
    label: 'Employee List'
  },
  {
    path: '/leave',
    icon: CalendarDays,
    label: 'Leave Portal'
  },
  {
    path: '/settings',
    icon: Settings,
    label: 'Settings'
  }];

  return (
    <motion.aside
      initial={false}
      animate={{
        width: isCollapsed ? 80 : 260
      }}
      className="bg-white border-r border-gray-100 h-screen sticky top-0 flex flex-col z-20 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]">
      
      <div className="h-20 flex items-center justify-between px-6 border-b border-gray-50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="text-white font-bold text-lg">i</span>
          </div>
          <AnimatePresence mode="wait">
            {!isCollapsed &&
            <motion.span
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -10
              }}
              className="font-bold text-xl text-primary whitespace-nowrap">
              
                iRoid HRMS
              </motion.span>
            }
          </AnimatePresence>
        </div>
      </div>

      <div className="flex-1 py-6 px-4 flex flex-col gap-2 overflow-y-auto hide-scrollbar">
        {navItems.map((item) =>
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group relative
              ${isActive ? 'bg-alice text-primary font-medium shadow-sm' : 'text-text-muted hover:bg-gray-50 hover:text-primary'}
            `}>
          
            {({ isActive }) =>
          <>
                <item.icon
              className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-primary' : 'text-text-muted group-hover:text-primary'}`} />
            

                {!isCollapsed &&
            <span className="whitespace-nowrap">{item.label}</span>
            }

                {/* Tooltip for collapsed state */}
                {isCollapsed &&
            <div className="absolute left-full ml-4 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
                    {item.label}
                  </div>
            }
              </>
          }
          </NavLink>
        )}
      </div>

      <div className="p-4 border-t border-gray-50">
        <button
          onClick={toggleCollapse}
          className="w-full flex items-center justify-center p-3 rounded-xl hover:bg-gray-50 text-text-muted transition-colors">
          
          {isCollapsed ?
          <ChevronRight className="w-5 h-5" /> :

          <ChevronLeft className="w-5 h-5" />
          }
        </button>
      </div>
    </motion.aside>);

}
// Need to import AnimatePresence for the sidebar
import { AnimatePresence } from 'framer-motion';