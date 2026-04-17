'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

const projects = [
  { id: 'proj-001', name: 'TruckNow – Flutter App' },
  { id: 'proj-002', name: 'LogiTrack Admin Panel' },
  { id: 'proj-003', name: 'HealthSync Mobile' },
  { id: 'proj-004', name: 'StyleNest E-commerce' },
  { id: 'proj-005', name: 'FinEdge Analytics Dashboard' },
];

const milestones = ['GPS Tracking Module', 'Driver Management Module', 'Testing & QA', 'Deployment', 'Patient Dashboard', 'Checkout Flow'];
const teamMembers = ['Arjun Sharma', 'Priya Mehta', 'Sneha Patil', 'Karan Joshi', 'Divya Nair', 'Rohan Verma', 'Amit Shah'];

export default function NewTaskPage() {
  const [form, setForm] = useState({
    title: '', project: '', milestone: '', assignee: '', type: 'Feature',
    priority: 'Medium', status: 'Todo', estimatedHours: '', dueDate: '', description: '',
  });

  const handleChange = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.project || !form.assignee) { toast.error('Please fill all required fields'); return; }
    toast.success(`Task "${form.title}" created!`);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-2xl">
        <div className="flex items-center gap-3">
          <Link href="/project-management/tasks" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"><ArrowLeft size={18} /></Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>New Task</h1>
            <p className="text-sm text-gray-500 mt-0.5">Create a task and assign it to a team member</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Task Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Title <span className="text-red-500">*</span></label>
                <input type="text" value={form.title} onChange={e => handleChange('title', e.target.value)} placeholder="e.g. Implement Google Maps integration"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Project <span className="text-red-500">*</span></label>
                <select value={form.project} onChange={e => handleChange('project', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  <option value="">Select project...</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Milestone</label>
                <select value={form.milestone} onChange={e => handleChange('milestone', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  <option value="">Select milestone...</option>
                  {milestones.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Assignee <span className="text-red-500">*</span></label>
                <select value={form.assignee} onChange={e => handleChange('assignee', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  <option value="">Select assignee...</option>
                  {teamMembers.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Type</label>
                <select value={form.type} onChange={e => handleChange('type', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  {['Feature', 'Bug', 'Testing', 'DevOps', 'Design', 'Documentation'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                <select value={form.priority} onChange={e => handleChange('priority', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={e => handleChange('status', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                  {['Todo', 'In Progress', 'Review', 'Done', 'Blocked'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Estimated Hours</label>
                <input type="number" value={form.estimatedHours} onChange={e => handleChange('estimatedHours', e.target.value)} placeholder="e.g. 8"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => handleChange('dueDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={e => handleChange('description', e.target.value)} rows={3} placeholder="Task details and acceptance criteria..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pb-6">
            <Link href="/project-management/tasks" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Create Task</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
