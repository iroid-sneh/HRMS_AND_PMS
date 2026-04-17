'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const projects = [
  { id: 'proj-001', name: 'TruckNow – Flutter App' },
  { id: 'proj-002', name: 'LogiTrack Admin Panel' },
  { id: 'proj-003', name: 'HealthSync Mobile' },
  { id: 'proj-004', name: 'StyleNest E-commerce' },
  { id: 'proj-005', name: 'FinEdge Analytics Dashboard' },
];

const teamMembers = ['Arjun Sharma', 'Priya Mehta', 'Sneha Patil', 'Karan Joshi', 'Divya Nair', 'Rohan Verma'];

export default function NewMilestonePage() {
  const [form, setForm] = useState({ title: '', project: '', dueDate: '', value: '', priority: 'High', description: '', owner: '' });
  const [tasks, setTasks] = useState([{ title: '', assignee: '', hours: '', priority: 'Medium' }]);

  const handleChange = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));
  const addTask = () => setTasks(prev => [...prev, { title: '', assignee: '', hours: '', priority: 'Medium' }]);
  const removeTask = (i: number) => setTasks(prev => prev.filter((_, idx) => idx !== i));
  const updateTask = (i: number, field: string, value: string) => setTasks(prev => prev.map((t, idx) => idx === i ? { ...t, [field]: value } : t));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.project) { toast.error('Please fill all required fields'); return; }
    toast.success(`Milestone "${form.title}" created!`);
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/project-management/milestones" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"><ArrowLeft size={18} /></Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>New Milestone</h1>
            <p className="text-sm text-gray-500 mt-0.5">Add a delivery milestone to a project</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Milestone Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Milestone Title <span className="text-red-500">*</span></label>
                <input type="text" value={form.title} onChange={e => handleChange('title', e.target.value)} placeholder="e.g. GPS Tracking Module"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Project <span className="text-red-500">*</span></label>
                <select value={form.project} onChange={e => handleChange('project', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select project...</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Milestone Owner</label>
                <select value={form.owner} onChange={e => handleChange('owner', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select owner...</option>
                  {teamMembers.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => handleChange('dueDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Milestone Value (₹)</label>
                <input type="text" value={form.value} onChange={e => handleChange('value', e.target.value)} placeholder="e.g. 1,20,000"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                <select value={form.priority} onChange={e => handleChange('priority', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={e => handleChange('description', e.target.value)} rows={3} placeholder="Milestone scope and deliverables..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Tasks</h2>
              <button type="button" onClick={addTask} className="flex items-center gap-1 text-xs font-medium text-blue-600 px-3 py-1.5 bg-blue-50 rounded-lg hover:bg-blue-100">
                <Plus size={13} /> Add Task
              </button>
            </div>
            <div className="space-y-3">
              {tasks.map((t, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input type="text" value={t.title} onChange={e => updateTask(i, 'title', e.target.value)} placeholder={`Task ${i + 1}`}
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <select value={t.assignee} onChange={e => updateTask(i, 'assignee', e.target.value)}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                    <option value="">Assignee</option>
                    {teamMembers.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <input type="number" value={t.hours} onChange={e => updateTask(i, 'hours', e.target.value)} placeholder="Hrs"
                    className="w-20 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <select value={t.priority} onChange={e => updateTask(i, 'priority', e.target.value)}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                    {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                  </select>
                  {tasks.length > 1 && <button type="button" onClick={() => removeTask(i)} className="p-2 text-gray-400 hover:text-red-500"><X size={14} /></button>}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pb-6">
            <Link href="/project-management/milestones" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Create Milestone</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
