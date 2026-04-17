'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Circle, User, Calendar, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';

const joiner = {
  id: 'ob-001', name: 'Rohan Trivedi', role: 'Flutter Developer', dept: 'Engineering',
  joiningDate: '15 Apr 2026', manager: 'Suresh Kumar', email: 'rohan.t@iroid.in',
  phone: '+91 98765 11111', grade: 'L3', branch: 'Ahmedabad HQ', employeeId: 'EMP-0045',
  avatar: 'RT', color: 'from-blue-400 to-blue-600',
};

const checklistSections = [
  {
    category: 'Pre-Joining',
    tasks: [
      { id: 't1', task: 'Offer letter sent', completed: true, assignee: 'HR Team', dueDate: '10 Apr' },
      { id: 't2', task: 'Background verification initiated', completed: true, assignee: 'HR Team', dueDate: '12 Apr' },
      { id: 't3', task: 'Document collection (ID, certificates)', completed: true, assignee: 'Rohan Trivedi', dueDate: '14 Apr' },
      { id: 't4', task: 'System access request submitted', completed: true, assignee: 'IT Team', dueDate: '14 Apr' },
    ],
  },
  {
    category: 'Day 1',
    tasks: [
      { id: 't5', task: 'Welcome kit provided', completed: true, assignee: 'HR Team', dueDate: '15 Apr' },
      { id: 't6', task: 'ID card & access card issued', completed: true, assignee: 'Admin', dueDate: '15 Apr' },
      { id: 't7', task: 'Laptop setup completed', completed: true, assignee: 'IT Team', dueDate: '15 Apr' },
      { id: 't8', task: 'Email account created', completed: false, assignee: 'IT Team', dueDate: '15 Apr' },
      { id: 't9', task: 'Team introduction done', completed: false, assignee: 'Manager', dueDate: '15 Apr' },
    ],
  },
  {
    category: 'Week 1',
    tasks: [
      { id: 't10', task: 'HR policy briefing', completed: false, assignee: 'HR Team', dueDate: '19 Apr' },
      { id: 't11', task: 'Tool access (Jira, Slack, GitHub)', completed: false, assignee: 'IT Team', dueDate: '17 Apr' },
      { id: 't12', task: 'Project overview session', completed: false, assignee: 'Manager', dueDate: '19 Apr' },
    ],
  },
];

export default function OnboardingDetailPage() {
  const [tasks, setTasks] = useState(checklistSections);
  const [activeTab, setActiveTab] = useState<'checklist' | 'profile' | 'timeline'>('checklist');

  const totalTasks = tasks.flatMap(s => s.tasks).length;
  const completedTasks = tasks.flatMap(s => s.tasks).filter(t => t.completed).length;
  const progress = Math.round((completedTasks / totalTasks) * 100);

  const toggleTask = (sectionIdx: number, taskId: string) => {
    setTasks(prev => prev.map((section, si) => si === sectionIdx ? {
      ...section,
      tasks: section.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    } : section));
    toast.success('Task status updated');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-3">
          <Link href="/hrms/onboarding" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Onboarding / Detail</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Onboarding: {joiner.name}</h1>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${joiner.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xl font-semibold">{joiner.avatar}</span>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{joiner.name}</h2>
              <p className="text-sm text-gray-500">{joiner.role} · {joiner.dept}</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1 text-xs text-gray-500"><Mail size={12} />{joiner.email}</div>
                <div className="flex items-center gap-1 text-xs text-gray-500"><Phone size={12} />{joiner.phone}</div>
                <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={12} />Joining: {joiner.joiningDate}</div>
                <div className="flex items-center gap-1 text-xs text-gray-500"><User size={12} />Manager: {joiner.manager}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600" style={{ fontFamily: 'Plus Jakarta Sans' }}>{progress}%</div>
              <p className="text-xs text-gray-500">Completed</p>
              <div className="w-24 bg-gray-100 rounded-full h-2 mt-2">
                <div className={`h-2 rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['checklist', 'profile', 'timeline'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'checklist' && (
          <div className="space-y-4">
            {tasks.map((section, si) => {
              const sectionCompleted = section.tasks.filter(t => t.completed).length;
              return (
                <div key={si} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-gray-50 bg-gray-50/50">
                    <h3 className="text-sm font-semibold text-gray-700">{section.category}</h3>
                    <span className="text-xs text-gray-500">{sectionCompleted}/{section.tasks.length} completed</span>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {section.tasks.map(task => (
                      <div key={task.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                        <button onClick={() => toggleTask(si, task.id)} className="flex-shrink-0">
                          {task.completed
                            ? <CheckCircle2 size={18} className="text-green-500" />
                            : <Circle size={18} className="text-gray-300 hover:text-blue-400" />}
                        </button>
                        <div className="flex-1">
                          <p className={`text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{task.task}</p>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="text-[10px] text-gray-400">Assignee: {task.assignee}</span>
                            <span className="text-[10px] text-gray-400">Due: {task.dueDate}</span>
                          </div>
                        </div>
                        {!task.completed && (
                          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toggleTask(si, task.id)}>Mark Done</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Employee Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'Employee ID', value: joiner.employeeId },
                { label: 'Grade', value: joiner.grade },
                { label: 'Branch', value: joiner.branch },
                { label: 'Department', value: joiner.dept },
                { label: 'Reporting Manager', value: joiner.manager },
                { label: 'Joining Date', value: joiner.joiningDate },
              ].map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Onboarding Timeline</h3>
            <div className="space-y-4">
              {[
                { date: '08 Apr', event: 'Offer letter sent', done: true },
                { date: '10 Apr', event: 'Background verification initiated', done: true },
                { date: '14 Apr', event: 'Documents collected', done: true },
                { date: '15 Apr', event: 'Day 1 — Joined office', done: true },
                { date: '15 Apr', event: 'Welcome kit & ID card issued', done: true },
                { date: '17 Apr', event: 'Tool access setup', done: false },
                { date: '19 Apr', event: 'HR policy briefing', done: false },
                { date: '30 Apr', event: '30-day check-in', done: false },
              ].map((item, i, arr) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 ${item.done ? 'bg-green-500' : 'bg-gray-300'}`} />
                    {i < arr.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-1" />}
                  </div>
                  <div>
                    <p className={`text-sm ${item.done ? 'text-gray-700' : 'text-gray-400'}`}>{item.event}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
