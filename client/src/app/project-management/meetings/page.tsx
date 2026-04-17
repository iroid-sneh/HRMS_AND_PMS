'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';

import { Plus, Download, MessageSquare, CheckCircle2, Clock, Users } from 'lucide-react';
import { toast } from 'sonner';

const meetings = [
  {
    id: 'mtg-001', title: 'TruckNow Sprint Review & Planning', project: 'TruckNow – Flutter App', projectId: 'proj-001', type: 'Sprint Review', date: '11 Apr 2026', time: '10:00 AM', duration: '90 min',
    participants: ['Anita Rao', 'Suresh Kumar', 'Priya Desai', 'Ravi Patel'],
    agenda: 'Review Sprint 8 deliverables. Plan Sprint 9 scope. Discuss GPS tracking module blockers.',
    summary: 'Sprint 8 completed with 85% story points. GPS module delayed by 2 days due to Google Maps API quota. Sprint 9 planned with 42 story points.',
    actionItems: [
      { task: 'Increase Google Maps API quota', owner: 'Suresh Kumar', due: '13 Apr 2026', done: false },
      { task: 'Update Sprint 9 backlog in system', owner: 'Anita Rao', due: '12 Apr 2026', done: true },
      { task: 'Fix GPS background service crash', owner: 'Priya Desai', due: '15 Apr 2026', done: false },
    ],
  },
  {
    id: 'mtg-002', title: 'StyleNest Client Feedback Call', project: 'StyleNest E-commerce', projectId: 'proj-004', type: 'Client Meeting', date: '10 Apr 2026', time: '3:00 PM', duration: '60 min',
    participants: ['Anita Rao', 'Meera Kapoor', 'Karan Joshi'],
    agenda: 'Review v2.4.1 build feedback. Discuss multi-currency CR. Timeline for next milestone.',
    summary: 'Client satisfied with checkout flow. Approved multi-currency CR. Requested push notifications as new CR. Next milestone deadline extended to May 15.',
    actionItems: [
      { task: 'Submit multi-currency CR for approval', owner: 'Anita Rao', due: '11 Apr 2026', done: true },
      { task: 'Create push notification CR', owner: 'Karan Joshi', due: '12 Apr 2026', done: false },
      { task: 'Update milestone date to May 15', owner: 'Anita Rao', due: '11 Apr 2026', done: true },
    ],
  },
  {
    id: 'mtg-003', title: 'Monthly All-Hands — April 2026', project: 'Internal', projectId: null, type: 'All-Hands', date: '08 Apr 2026', time: '11:00 AM', duration: '120 min',
    participants: ['Rahul Kapoor', 'Meera Joshi', 'Anita Rao', 'Suresh Kumar', 'All Team'],
    agenda: 'Company updates. Q1 performance review. Q2 goals. Team recognition. Open Q&A.',
    summary: 'Q1 revenue target achieved at 108%. 3 new clients onboarded. Priya Desai awarded Employee of the Month. Q2 target set at ₹45L. New leave policy announced.',
    actionItems: [
      { task: 'Share Q2 goals document with team', owner: 'Rahul Kapoor', due: '10 Apr 2026', done: true },
      { task: 'Update leave policy in HR portal', owner: 'Meera Joshi', due: '15 Apr 2026', done: false },
    ],
  },
];

const typeColors: Record<string, string> = {
  'Sprint Review': 'bg-blue-100 text-blue-700',
  'Client Meeting': 'bg-green-100 text-green-700',
  'All-Hands': 'bg-violet-100 text-violet-700',
  'Internal': 'bg-gray-100 text-gray-600',
  'Standup': 'bg-cyan-100 text-cyan-700',
};

export default function MeetingsMOMPage() {
  const [selected, setSelected] = useState<string>(meetings[0].id);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', project: '', type: 'Client Meeting', date: '', time: '', agenda: '' });
  const [actionDone, setActionDone] = useState<Record<string, boolean>>({});

  const selectedMtg = meetings.find(m => m.id === selected)!;

  const handleCreate = () => {
    if (!form.title || !form.date) { toast.error('Please fill required fields'); return; }
    toast.success('Meeting created and invites sent');
    setShowForm(false);
    setForm({ title: '', project: '', type: 'Client Meeting', date: '', time: '', agenda: '' });
  };

  const toggleAction = (key: string) => {
    setActionDone(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success('Action item updated');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Project Management / Meetings & MOM</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Meetings & MOM</h1>
            <p className="text-sm text-gray-500 mt-0.5">3 meetings · 8 action items · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('MOM exported')}><Download size={14} /> Export MOM</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> New Meeting</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Meetings (Apr)', value: '3', sub: 'Recorded', icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Action Items', value: '8', sub: '3 completed', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Pending Actions', value: '5', sub: 'Across meetings', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Participants', value: '12', sub: 'Unique attendees', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* New Meeting Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Schedule Meeting</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Meeting Title *</label>
                <input className="input-field text-sm" placeholder="e.g. Sprint Review — Week 15" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Project</label>
                <input className="input-field text-sm" placeholder="Project name or Internal" value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Meeting Type</label>
                <select className="input-field text-sm" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  {['Client Meeting', 'Sprint Review', 'All-Hands', 'Standup', 'Internal', 'Other'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Date *</label>
                <input type="date" className="input-field text-sm" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Time</label>
                <input type="time" className="input-field text-sm" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">Agenda</label>
                <textarea className="input-field text-sm h-20 resize-none" placeholder="Meeting agenda and discussion points..." value={form.agenda} onChange={e => setForm({ ...form, agenda: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleCreate}>Create Meeting</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Meeting List */}
          <div className="space-y-3">
            {meetings.map(mtg => (
              <button key={mtg.id} onClick={() => setSelected(mtg.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${selected === mtg.id ? 'border-blue-300 bg-blue-50/40 shadow-sm' : 'border-gray-100 bg-white hover:bg-gray-50/50'}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[mtg.type] || 'bg-gray-100 text-gray-600'}`}>{mtg.type}</span>
                  <span className="text-xs text-gray-400">{mtg.date}</span>
                </div>
                <p className="font-semibold text-gray-900 text-sm">{mtg.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{mtg.project}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={11} />{mtg.time} · {mtg.duration}</span>
                  <span className="flex items-center gap-1"><Users size={11} />{mtg.participants.length}</span>
                </div>
              </button>
            ))}
          </div>

          {/* MOM Detail */}
          {selectedMtg && (
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[selectedMtg.type] || 'bg-gray-100 text-gray-600'}`}>{selectedMtg.type}</span>
                  <span className="text-xs text-gray-400">{selectedMtg.date} · {selectedMtg.time} · {selectedMtg.duration}</span>
                </div>
                <h2 className="text-lg font-semibold text-gray-900">{selectedMtg.title}</h2>
                <p className="text-sm text-blue-600">{selectedMtg.project}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Participants</p>
                <div className="flex flex-wrap gap-2">
                  {selectedMtg.participants.map(p => (
                    <span key={p} className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{p}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Agenda</p>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedMtg.agenda}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Meeting Summary / MOM</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700 leading-relaxed">{selectedMtg.summary}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Action Items ({selectedMtg.actionItems.length})</p>
                <div className="space-y-2">
                  {selectedMtg.actionItems.map((item, i) => {
                    const key = `${selectedMtg.id}-${i}`;
                    const isDone = actionDone[key] ?? item.done;
                    return (
                      <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${isDone ? 'border-green-100 bg-green-50/30' : 'border-gray-100'}`}>
                        <button onClick={() => toggleAction(key)} className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${isDone ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}`}>
                          {isDone && <CheckCircle2 size={12} className="text-white" />}
                        </button>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${isDone ? 'line-through text-gray-400' : 'text-gray-900'}`}>{item.task}</p>
                          <p className="text-xs text-gray-400 mt-0.5">Owner: {item.owner} · Due: {item.due}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <button className="mt-3 text-xs text-blue-600 hover:underline flex items-center gap-1" onClick={() => toast.success('Action item added')}>
                  <Plus size={12} /> Add Action Item
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
