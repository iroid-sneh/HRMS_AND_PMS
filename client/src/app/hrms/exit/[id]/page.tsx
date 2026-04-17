'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Circle, Calendar, User, AlertCircle, DollarSign, MessageSquare, Download, Clock } from 'lucide-react';
import { toast } from 'sonner';

const exitEmployee = {
  id: 'ex-001', name: 'Divya Singh', role: 'iOS Developer', dept: 'Engineering',
  grade: 'L3', avatar: 'DS', color: 'from-rose-400 to-rose-600',
  resignDate: '10 Apr 2026', lastWorkingDay: '10 May 2026',
  reason: 'Better opportunity', noticePeriod: '30 days',
  manager: 'Suresh Kumar', status: 'In Progress',
  joinDate: '15 May 2023', employeeId: 'EMP-0010',
};

interface ChecklistTask {
  id: string;
  task: string;
  assignee: string;
  dueDate: string;
  completed: boolean;
}

interface ChecklistSection {
  category: string;
  tasks: ChecklistTask[];
}

const initialChecklist: ChecklistSection[] = [
  {
    category: 'HR',
    tasks: [
      { id: 'h1', task: 'Resignation acceptance letter issued', assignee: 'HR Team', dueDate: '12 Apr', completed: true },
      { id: 'h2', task: 'Exit interview scheduled', assignee: 'Meera Joshi', dueDate: '05 May', completed: true },
      { id: 'h3', task: 'F&F settlement initiated', assignee: 'HR Team', dueDate: '15 May', completed: false },
      { id: 'h4', task: 'Experience letter prepared', assignee: 'HR Team', dueDate: '12 May', completed: false },
      { id: 'h5', task: 'Relieving letter prepared', assignee: 'HR Team', dueDate: '12 May', completed: false },
    ],
  },
  {
    category: 'IT',
    tasks: [
      { id: 'it1', task: 'Laptop returned and inspected', assignee: 'IT Team', dueDate: '10 May', completed: false },
      { id: 'it2', task: 'Email access revoked', assignee: 'IT Team', dueDate: '10 May', completed: false },
      { id: 'it3', task: 'Jira & GitHub access removed', assignee: 'IT Team', dueDate: '10 May', completed: false },
      { id: 'it4', task: 'Data backup completed', assignee: 'IT Team', dueDate: '08 May', completed: false },
    ],
  },
  {
    category: 'Finance',
    tasks: [
      { id: 'f1', task: 'Pending reimbursements cleared', assignee: 'Finance', dueDate: '05 May', completed: true },
      { id: 'f2', task: 'Final salary calculated', assignee: 'Finance', dueDate: '12 May', completed: false },
      { id: 'f3', task: 'PF withdrawal form submitted', assignee: 'Divya Singh', dueDate: '10 May', completed: false },
      { id: 'f4', task: 'Gratuity calculated', assignee: 'Finance', dueDate: '12 May', completed: false },
    ],
  },
  {
    category: 'Manager',
    tasks: [
      { id: 'm1', task: 'Knowledge transfer document prepared', assignee: 'Divya Singh', dueDate: '05 May', completed: true },
      { id: 'm2', task: 'Handover to team member completed', assignee: 'Suresh Kumar', dueDate: '08 May', completed: false },
      { id: 'm3', task: 'Replacement hiring initiated', assignee: 'HR Team', dueDate: '15 Apr', completed: true },
    ],
  },
];

const ffSettlement = [
  { label: 'Basic Salary (10 days)', amount: 9677, type: 'earning' },
  { label: 'HRA (10 days)', amount: 3871, type: 'earning' },
  { label: 'Leave Encashment (5 days)', amount: 4839, type: 'earning' },
  { label: 'Gratuity', amount: 8500, type: 'earning' },
  { label: 'PF Deduction', amount: -2400, type: 'deduction' },
  { label: 'TDS', amount: -1200, type: 'deduction' },
  { label: 'Notice Period Recovery', amount: 0, type: 'deduction' },
];

const timeline = [
  { date: '10 Apr', event: 'Resignation submitted', done: true },
  { date: '12 Apr', event: 'Resignation accepted by HR', done: true },
  { date: '12 Apr', event: 'Exit process initiated', done: true },
  { date: '15 Apr', event: 'Replacement hiring started', done: true },
  { date: '05 May', event: 'Exit interview scheduled', done: false },
  { date: '08 May', event: 'Knowledge transfer deadline', done: false },
  { date: '10 May', event: 'Last working day', done: false },
  { date: '12 May', event: 'F&F settlement processing', done: false },
  { date: '15 May', event: 'Final documents issued', done: false },
];

export default function ExitDetailPage() {
  const [activeTab, setActiveTab] = useState<'checklist' | 'settlement' | 'timeline' | 'interview'>('checklist');
  const [checklist, setChecklist] = useState<ChecklistSection[]>(initialChecklist);

  const allTasks = checklist.flatMap(s => s.tasks);
  const completedCount = allTasks.filter(t => t.completed).length;
  const progress = Math.round((completedCount / allTasks.length) * 100);

  const toggleTask = (sectionIdx: number, taskId: string) => {
    setChecklist(prev => prev.map((section, si) => si === sectionIdx ? {
      ...section,
      tasks: section.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    } : section));
    toast.success('Task status updated');
  };

  const totalEarnings = ffSettlement.filter(i => i.type === 'earning').reduce((s, i) => s + i.amount, 0);
  const totalDeductions = Math.abs(ffSettlement.filter(i => i.type === 'deduction').reduce((s, i) => s + i.amount, 0));
  const netSettlement = totalEarnings - totalDeductions;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/exit" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Exit Management / Detail</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Exit: {exitEmployee.name}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Exit report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => toast.success('F&F pushed to payroll')}><DollarSign size={14} /> Push F&F to Payroll</button>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${exitEmployee.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xl font-semibold">{exitEmployee.avatar}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{exitEmployee.name}</h2>
                  <p className="text-sm text-gray-500">{exitEmployee.role} · {exitEmployee.dept} · Grade {exitEmployee.grade}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><User size={12} />Manager: {exitEmployee.manager}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={12} />Joined: {exitEmployee.joinDate}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><AlertCircle size={12} />Reason: {exitEmployee.reason}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="status-badge bg-blue-50 text-blue-700 block mb-2">{exitEmployee.status}</span>
                  <div className="text-2xl font-bold text-blue-600" style={{ fontFamily: 'Plus Jakarta Sans' }}>{progress}%</div>
                  <p className="text-xs text-gray-400">Checklist done</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-50">
                {[
                  { label: 'Employee ID', value: exitEmployee.employeeId },
                  { label: 'Resignation Date', value: exitEmployee.resignDate },
                  { label: 'Last Working Day', value: exitEmployee.lastWorkingDay },
                  { label: 'Notice Period', value: exitEmployee.noticePeriod },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">Exit Progress</span>
                  <span className="text-xs font-semibold text-blue-600">{completedCount}/{allTasks.length} tasks</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['checklist', 'settlement', 'timeline', 'interview'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'settlement' ? 'F&F Settlement' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Checklist Tab */}
        {activeTab === 'checklist' && (
          <div className="space-y-4">
            {checklist.map((section, si) => {
              const sectionDone = section.tasks.filter(t => t.completed).length;
              return (
                <div key={si} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-gray-50 bg-gray-50/50">
                    <h3 className="text-sm font-semibold text-gray-700">{section.category}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{sectionDone}/{section.tasks.length} done</span>
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(sectionDone / section.tasks.length) * 100}%` }} />
                      </div>
                    </div>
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

        {/* F&F Settlement Tab */}
        {activeTab === 'settlement' && (
          <div className="max-w-2xl space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50 bg-gray-50/50">
                <h3 className="text-sm font-semibold text-gray-700">Full & Final Settlement — {exitEmployee.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">Last Working Day: {exitEmployee.lastWorkingDay}</p>
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-2">Earnings</p>
                {ffSettlement.filter(i => i.type === 'earning').map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm font-medium text-gray-800">₹{item.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2 bg-green-50 rounded-lg px-3 mt-2">
                  <span className="text-sm font-semibold text-green-700">Total Earnings</span>
                  <span className="text-sm font-bold text-green-700">₹{totalEarnings.toLocaleString()}</span>
                </div>

                <p className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2 mt-4">Deductions</p>
                {ffSettlement.filter(i => i.type === 'deduction').map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className="text-sm font-medium text-red-600">{item.amount === 0 ? '—' : `₹${Math.abs(item.amount).toLocaleString()}`}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2 bg-red-50 rounded-lg px-3 mt-2">
                  <span className="text-sm font-semibold text-red-600">Total Deductions</span>
                  <span className="text-sm font-bold text-red-600">₹{totalDeductions.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between py-3 bg-blue-600 rounded-lg px-4 mt-4">
                  <span className="text-sm font-bold text-white">Net Settlement Amount</span>
                  <span className="text-lg font-bold text-white">₹{netSettlement.toLocaleString()}</span>
                </div>
              </div>
              <div className="px-5 py-4 border-t border-gray-50 flex items-center gap-2">
                <button className="btn-primary text-sm" onClick={() => toast.success('Settlement approved and sent to payroll')}>Approve Settlement</button>
                <button className="btn-secondary text-sm" onClick={() => toast.success('Settlement downloaded')}><Download size={14} /> Download</button>
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 max-w-xl">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Exit Timeline</h3>
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full mt-0.5 flex-shrink-0 ${item.done ? 'bg-green-500' : 'bg-gray-200'}`} />
                    {i < timeline.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-1" />}
                  </div>
                  <div className="flex-1 flex items-start justify-between">
                    <p className={`text-sm ${item.done ? 'text-gray-700' : 'text-gray-400'}`}>{item.event}</p>
                    <div className="flex items-center gap-1 ml-4 flex-shrink-0">
                      {item.done ? <CheckCircle2 size={13} className="text-green-500" /> : <Clock size={13} className="text-gray-300" />}
                      <span className="text-[10px] text-gray-400">{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Exit Interview Tab */}
        {activeTab === 'interview' && (
          <div className="max-w-2xl space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-700">Exit Interview</h3>
                <span className="status-badge bg-amber-50 text-amber-700 text-[10px]">Scheduled — 05 May 2026</span>
              </div>
              <div className="space-y-4">
                {[
                  { question: 'Primary reason for leaving?', answer: 'Better career opportunity with higher compensation' },
                  { question: 'How would you rate your overall experience at iRoid?', answer: '4/5 — Great culture and team' },
                  { question: 'What did you enjoy most about working here?', answer: 'Collaborative team environment and challenging projects' },
                  { question: 'What could we have done better?', answer: 'More structured career growth path and faster promotions' },
                  { question: 'Would you consider rejoining in the future?', answer: 'Yes, definitely open to it' },
                  { question: 'Would you recommend iRoid to others?', answer: 'Yes, highly recommend for freshers and mid-level engineers' },
                ].map((qa, i) => (
                  <div key={i} className="border border-gray-100 rounded-lg p-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Q{i + 1}. {qa.question}</p>
                    <p className="text-sm text-gray-700">{qa.answer}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Additional Comments</p>
                <textarea rows={3} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  placeholder="Add interviewer notes..." />
                <button className="btn-primary text-sm mt-3" onClick={() => toast.success('Interview notes saved')}>
                  <MessageSquare size={14} /> Save Notes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
