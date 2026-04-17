'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const teamMembers = [
  { id: 'emp-001', name: 'Arjun Sharma', role: 'Project Manager' },
  { id: 'emp-002', name: 'Priya Mehta', role: 'Backend Developer' },
  { id: 'emp-003', name: 'Sneha Patil', role: 'Flutter Developer' },
  { id: 'emp-004', name: 'Karan Joshi', role: 'Frontend Developer' },
  { id: 'emp-005', name: 'Divya Nair', role: 'QA Engineer' },
  { id: 'emp-006', name: 'Rohan Verma', role: 'UI/UX Designer' },
  { id: 'emp-007', name: 'Amit Shah', role: 'Backend Developer' },
  { id: 'emp-008', name: 'Suresh Kumar', role: 'DevOps Engineer' },
];

const clients = ['TruckNow Logistics', 'LogiTrack Inc.', 'TechMed Inc.', 'StyleNest Pvt Ltd', 'FinEdge Capital', 'SalesForge Ltd', 'Internal', 'NexaShop Pvt Ltd', 'EduTrack Systems', 'CareLink Health'];

export default function NewProjectPage() {
  const [form, setForm] = useState({
    name: '', client: '', type: 'Fixed Price', pm: '', startDate: '', endDate: '',
    totalValue: '', description: '', platforms: [] as string[], status: 'Planning',
  });
  const [selectedTeam, setSelectedTeam] = useState<string[]>([]);
  const [milestones, setMilestones] = useState([{ title: '', dueDate: '', value: '' }]);

  const handleChange = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const togglePlatform = (p: string) => {
    setForm(prev => ({
      ...prev,
      platforms: prev.platforms.includes(p) ? prev.platforms.filter(x => x !== p) : [...prev.platforms, p],
    }));
  };

  const toggleTeam = (id: string) => {
    setSelectedTeam(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const addMilestone = () => setMilestones(prev => [...prev, { title: '', dueDate: '', value: '' }]);
  const removeMilestone = (i: number) => setMilestones(prev => prev.filter((_, idx) => idx !== i));
  const updateMilestone = (i: number, field: string, value: string) => {
    setMilestones(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: value } : m));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.client || !form.pm) { toast.error('Please fill all required fields'); return; }
    toast.success(`Project "${form.name}" created successfully!`);
  };

  const platforms = ['Flutter', 'iOS', 'Android', 'Frontend', 'Backend', 'QA', 'Design', 'DevOps'];

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/project-management/projects" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>New Project</h1>
            <p className="text-sm text-gray-500 mt-0.5">Create a new project and assign team members</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Project Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Project Name <span className="text-red-500">*</span></label>
                <input type="text" value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="e.g. TruckNow Flutter App"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Client <span className="text-red-500">*</span></label>
                <select value={form.client} onChange={e => handleChange('client', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select client...</option>
                  {clients.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Project Manager <span className="text-red-500">*</span></label>
                <select value={form.pm} onChange={e => handleChange('pm', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select PM...</option>
                  {teamMembers.filter(m => m.role === 'Project Manager' || true).map(m => <option key={m.id}>{m.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Project Type</label>
                <select value={form.type} onChange={e => handleChange('type', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {['Fixed Price', 'Retainer', 'Hourly', 'Internal'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={e => handleChange('status', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {['Planning', 'Active', 'On Hold', 'Completed'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
                <input type="date" value={form.startDate} onChange={e => handleChange('startDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
                <input type="date" value={form.endDate} onChange={e => handleChange('endDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Total Project Value (₹)</label>
                <input type="text" value={form.totalValue} onChange={e => handleChange('totalValue', e.target.value)} placeholder="e.g. 8,40,000"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={e => handleChange('description', e.target.value)} rows={3} placeholder="Brief project description..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" />
              </div>
            </div>
          </div>

          {/* Platforms */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Platforms / Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {platforms.map(p => (
                <button key={p} type="button" onClick={() => togglePlatform(p)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${form.platforms.includes(p) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Members</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {teamMembers.map(m => (
                <label key={m.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${selectedTeam.includes(m.id) ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}`}>
                  <input type="checkbox" checked={selectedTeam.includes(m.id)} onChange={() => toggleTeam(m.id)} className="w-4 h-4 text-blue-600 rounded" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.role}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Initial Milestones</h2>
              <button type="button" onClick={addMilestone} className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 bg-blue-50 rounded-lg">
                <Plus size={13} /> Add Milestone
              </button>
            </div>
            <div className="space-y-3">
              {milestones.map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <input type="text" value={m.title} onChange={e => updateMilestone(i, 'title', e.target.value)} placeholder={`Milestone ${i + 1} title`}
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <input type="date" value={m.dueDate} onChange={e => updateMilestone(i, 'dueDate', e.target.value)}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  <input type="text" value={m.value} onChange={e => updateMilestone(i, 'value', e.target.value)} placeholder="Value ₹"
                    className="w-28 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                  {milestones.length > 1 && (
                    <button type="button" onClick={() => removeMilestone(i)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><X size={14} /></button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pb-6">
            <Link href="/project-management/projects" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Create Project</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
