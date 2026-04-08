import React, { useState } from 'react';
import {
  Building2,
  Bell,
  CalendarDays,
  Users,
  Shield,
  Save } from
'lucide-react';
export function Settings() {
  const [activeTab, setActiveTab] = useState('company');
  const tabs = [
  {
    id: 'company',
    label: 'Company Profile',
    icon: Building2
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell
  },
  {
    id: 'leave',
    label: 'Leave Policies',
    icon: CalendarDays
  },
  {
    id: 'departments',
    label: 'Departments',
    icon: Users
  }];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">Settings</h1>
          <p className="text-text-muted">
            Manage system configurations and preferences.
          </p>
        </div>
        <button className="apple-btn-primary flex items-center gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-2">
          {tabs.map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white text-primary shadow-sm border border-gray-100' : 'text-text-muted hover:bg-white/50 hover:text-primary'}`}>
            
              <tab.icon
              className={`w-5 h-5 ${activeTab === tab.id ? 'text-secondary' : ''}`} />
            
              {tab.label}
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 apple-card p-8 min-h-[500px]">
          {activeTab === 'notifications' &&
          <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h2 className="text-xl font-semibold text-primary mb-1">
                  Notification Preferences
                </h2>
                <p className="text-sm text-text-muted mb-6">
                  Configure which alerts are sent to HR and Super Admin.
                </p>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Milestones & Events
                  </h3>

                  {[
                {
                  id: 'internship',
                  label: 'Internship Ending Alerts',
                  desc: 'Critical alerts 7 days before an internship ends.',
                  defaultChecked: true
                },
                {
                  id: 'birthday',
                  label: 'Employee Birthdays',
                  desc: 'Daily digest of employee birthdays.',
                  defaultChecked: true
                },
                {
                  id: 'anniversary',
                  label: 'Work Anniversaries',
                  desc: 'Alerts for yearly work anniversaries.',
                  defaultChecked: true
                },
                {
                  id: 'joining',
                  label: 'Joining & Leaving',
                  desc: 'Alerts when employees join or leave.',
                  defaultChecked: true
                }].
                map((item) =>
                <div
                  key={item.id}
                  className="flex items-start justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                  
                      <div>
                        <p className="font-medium text-primary">{item.label}</p>
                        <p className="text-sm text-text-muted mt-1">
                          {item.desc}
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked={item.defaultChecked} />
                    
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                      </label>
                    </div>
                )}
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Leave Reminders Sequence
                  </h3>
                  <p className="text-sm text-text-muted mb-4">
                    Automated sequence for upcoming leaves.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                  '3 days before',
                  '2 days before',
                  '1 day before',
                  'On the same day'].
                  map((time, i) =>
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-alice rounded-xl border border-blue-100">
                    
                        <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
                    
                        <span className="text-sm font-medium text-primary">
                          {time}
                        </span>
                      </div>
                  )}
                  </div>
                </div>
              </div>
            </div>
          }

          {activeTab === 'company' &&
          <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h2 className="text-xl font-semibold text-primary mb-1">
                  Company Profile
                </h2>
                <p className="text-sm text-text-muted mb-6">
                  Basic information about your organization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Company Name
                  </label>
                  <input
                  type="text"
                  defaultValue="iRoid Solutions"
                  className="apple-input" />
                
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Website
                  </label>
                  <input
                  type="text"
                  defaultValue="https://iroid.com"
                  className="apple-input" />
                
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">
                    Address
                  </label>
                  <textarea
                  className="apple-input min-h-[100px]"
                  defaultValue="123 Tech Park, Silicon Valley" />
                
                </div>
              </div>
            </div>
          }

          {activeTab === 'leave' &&
          <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-primary mb-1">
                    Leave Policies
                  </h2>
                  <p className="text-sm text-text-muted mb-6">
                    Configure leave types, quotas, and working hours.
                  </p>
                </div>
                <button className="apple-btn-secondary text-sm">
                  + Add Leave Type
                </button>
              </div>

              <div className="space-y-4">
                {[
              {
                name: 'Sick Leave',
                quota: 12,
                carryForward: false
              },
              {
                name: 'Casual Leave',
                quota: 12,
                carryForward: false
              },
              {
                name: 'Privilege Leave',
                quota: 18,
                carryForward: true
              }].
              map((leave, i) =>
              <div
                key={i}
                className="p-5 border border-gray-100 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-secondary/30 transition-colors">
                
                    <div>
                      <h3 className="font-semibold text-primary">
                        {leave.name}
                      </h3>
                      <p className="text-sm text-text-muted mt-1">
                        Annual Quota: {leave.quota} days
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                      type="checkbox"
                      defaultChecked={leave.carryForward}
                      className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
                    
                        <span className="text-sm text-gray-600">
                          Carry Forward
                        </span>
                      </label>
                      <button className="text-sm text-secondary hover:text-primary font-medium">
                        Edit
                      </button>
                    </div>
                  </div>
              )}
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-primary mb-4">
                  Standard Working Hours
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Hours per Day
                    </label>
                    <input
                    type="number"
                    defaultValue="8"
                    className="apple-input" />
                  
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Days per Month
                    </label>
                    <input
                    type="number"
                    defaultValue="22"
                    className="apple-input" />
                  
                  </div>
                </div>
              </div>
            </div>
          }

          {activeTab === 'departments' &&
          <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-primary mb-1">
                    Departments & Designations
                  </h2>
                  <p className="text-sm text-text-muted mb-6">
                    Manage organizational structure and roles.
                  </p>
                </div>
                <button className="apple-btn-secondary text-sm">
                  + Add Department
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
              {
                name: 'Engineering',
                head: 'Alex Rivera',
                count: 24
              },
              {
                name: 'Design',
                head: 'Jordan Smith',
                count: 8
              },
              {
                name: 'HR',
                head: 'Taylor Swift',
                count: 4
              },
              {
                name: 'Sales',
                head: 'Sam Wilson',
                count: 12
              },
              {
                name: 'Marketing',
                head: 'David Kim',
                count: 6
              }].
              map((dept, i) =>
              <div
                key={i}
                className="p-5 border border-gray-100 rounded-2xl hover:shadow-apple transition-shadow bg-gray-50/30">
                
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-primary">
                        {dept.name}
                      </h3>
                      <span className="text-xs font-bold bg-alice text-primary px-2 py-1 rounded-md">
                        {dept.count} Emp
                      </span>
                    </div>
                    <p className="text-sm text-text-muted mb-4">
                      Head:{' '}
                      <span className="font-medium text-gray-700">
                        {dept.head}
                      </span>
                    </p>
                    <div className="flex gap-3">
                      <button className="text-xs font-medium text-secondary hover:text-primary">
                        Edit
                      </button>
                      <button className="text-xs font-medium text-red-500 hover:text-red-700">
                        Delete
                      </button>
                    </div>
                  </div>
              )}
              </div>

              <div className="pt-8 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-primary">
                    Designations
                  </h3>
                  <button className="text-sm text-secondary hover:text-primary font-medium">
                    + Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                'Senior Engineer',
                'Lead Designer',
                'HR Manager',
                'Account Executive',
                'Backend Intern',
                'Product Manager'].
                map((desig, i) =>
                <span
                  key={i}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 flex items-center gap-2">
                  
                      {desig}
                      <button className="text-gray-400 hover:text-red-500">
                        &times;
                      </button>
                    </span>
                )}
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>);

}