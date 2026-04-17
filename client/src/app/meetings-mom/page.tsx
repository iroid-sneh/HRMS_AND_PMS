'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { toast } from 'sonner';
import { Plus, Search, Calendar, Users, FileText, CheckCircle2, Clock, MessageSquare, ChevronRight, X, Edit2 } from 'lucide-react';

interface Meeting {
  id: string;
  title: string;
  type: 'Client Meeting' | 'Internal' | 'Sprint Planning' | 'Review' | 'Retrospective' | 'Standup';
  project: string;
  date: string;
  time: string;
  duration: string;
  participants: { name: string; avatar: string; role: string }[];
  agenda: string[];
  summary?: string;
  actionItems: { id: string; task: string; assignee: string; dueDate: string; done: boolean }[];
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

const meetings: Meeting[] = [
  {
    id: 'MTG-001', title: 'StyleNest - Sprint 12 Review & Demo', type: 'Client Meeting',
    project: 'StyleNest', date: '14 Apr 2026', time: '11:00 AM', duration: '90 min',
    status: 'Upcoming',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Amit Shah', avatar: 'AS', role: 'Tech Lead' },
      { name: 'Priya Desai', avatar: 'PD', role: 'Dev' },
      { name: 'StyleNest POC', avatar: 'SP', role: 'Client' },
    ],
    agenda: ['Sprint 12 demo - checkout flow', 'Review mobile app progress (72%)', 'Discuss CR-001 multi-language support', 'Next sprint planning'],
    actionItems: [
      { id: 'AI-001', task: 'Share checkout demo recording with client', assignee: 'Rahul Kapoor', dueDate: '15 Apr', done: false },
      { id: 'AI-002', task: 'Prepare CR-001 effort estimate document', assignee: 'Amit Shah', dueDate: '16 Apr', done: false },
    ],
  },
  {
    id: 'MTG-002', title: 'HealthSync - UAT Walkthrough Session', type: 'Client Meeting',
    project: 'HealthSync', date: '13 Apr 2026', time: '3:00 PM', duration: '60 min',
    status: 'Upcoming',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Priya Desai', avatar: 'PD', role: 'Dev' },
      { name: 'Suresh Kumar', avatar: 'SK', role: 'QA' },
      { name: 'HealthSync Team', avatar: 'HT', role: 'Client' },
    ],
    agenda: ['UAT test case walkthrough', 'Review build v1.8.0 feedback', 'Discuss go-live timeline', 'App Store submission checklist'],
    actionItems: [
      { id: 'AI-003', task: 'Send UAT test cases document to client', assignee: 'Suresh Kumar', dueDate: '14 Apr', done: false },
      { id: 'AI-004', task: 'Fix 2 critical UAT bugs before next session', assignee: 'Priya Desai', dueDate: '15 Apr', done: false },
    ],
  },
  {
    id: 'MTG-003', title: 'Weekly Project Status Standup', type: 'Internal',
    project: 'All Projects', date: '12 Apr 2026', time: '9:30 AM', duration: '30 min',
    status: 'Completed',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Amit Shah', avatar: 'AS', role: 'Dev' },
      { name: 'Priya Desai', avatar: 'PD', role: 'Dev' },
      { name: 'Divya Singh', avatar: 'DS', role: 'Dev' },
      { name: 'Suresh Kumar', avatar: 'SK', role: 'QA' },
    ],
    agenda: ['Sprint progress updates', 'Blocker discussion', 'Resource allocation review'],
    summary: 'Sprint 12 at 67% completion. Razorpay integration blocked - Amit to resolve by 14 Apr. HealthSync QA resource gap escalated. TruckNow GPS module delayed by 1 week due to SDK dependency.',
    actionItems: [
      { id: 'AI-005', task: 'Resolve Razorpay sandbox credentials issue', assignee: 'Amit Shah', dueDate: '14 Apr', done: false },
      { id: 'AI-006', task: 'Identify backup QA resource for HealthSync', assignee: 'Rahul Kapoor', dueDate: '13 Apr', done: true },
      { id: 'AI-007', task: 'Update TruckNow GPS timeline in project plan', assignee: 'Rahul Kapoor', dueDate: '12 Apr', done: true },
    ],
  },
  {
    id: 'MTG-004', title: 'TruckNow - GPS Module Technical Review', type: 'Internal',
    project: 'TruckNow', date: '11 Apr 2026', time: '2:00 PM', duration: '45 min',
    status: 'Completed',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Priya Desai', avatar: 'PD', role: 'Dev' },
      { name: 'Amit Shah', avatar: 'AS', role: 'Tech Lead' },
    ],
    agenda: ['GPS SDK dependency analysis', 'Alternative solutions evaluation', 'Timeline impact assessment'],
    summary: 'Google Maps Flutter SDK v2.5 still in beta. Decision: Use v2.4 with workaround for background tracking. Will add 1 week to GPS module delivery. Client informed.',
    actionItems: [
      { id: 'AI-008', task: 'Implement GPS background tracking with v2.4 workaround', assignee: 'Priya Desai', dueDate: '18 Apr', done: false },
      { id: 'AI-009', task: 'Send timeline update email to TruckNow client', assignee: 'Rahul Kapoor', dueDate: '12 Apr', done: true },
    ],
  },
  {
    id: 'MTG-005', title: 'FinEdge - Q2 Roadmap Planning', type: 'Client Meeting',
    project: 'FinEdge', date: '10 Apr 2026', time: '4:00 PM', duration: '120 min',
    status: 'Completed',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Amit Shah', avatar: 'AS', role: 'Tech Lead' },
      { name: 'FinEdge CTO', avatar: 'FC', role: 'Client' },
      { name: 'FinEdge PM', avatar: 'FP', role: 'Client' },
    ],
    agenda: ['Q1 delivery review', 'Q2 feature roadmap discussion', 'Analytics engine scope finalization', 'Phase 3 budget discussion'],
    summary: 'Q1 delivered successfully with 4.8/5 client rating. Q2 roadmap approved: Analytics Engine Phase 2, Mobile App, and API marketplace. Phase 3 budget of ₹18L approved pending board sign-off.',
    actionItems: [
      { id: 'AI-010', task: 'Prepare Q2 detailed project plan', assignee: 'Rahul Kapoor', dueDate: '15 Apr', done: false },
      { id: 'AI-011', task: 'Share Analytics Engine Phase 2 technical spec', assignee: 'Amit Shah', dueDate: '17 Apr', done: false },
      { id: 'AI-012', task: 'Send Phase 3 SOW for client review', assignee: 'Rahul Kapoor', dueDate: '20 Apr', done: false },
    ],
  },
  {
    id: 'MTG-006', title: 'Sprint 12 Retrospective', type: 'Retrospective',
    project: 'StyleNest', date: '20 Apr 2026', time: '5:00 PM', duration: '60 min',
    status: 'Upcoming',
    participants: [
      { name: 'Rahul Kapoor', avatar: 'RK', role: 'PM' },
      { name: 'Amit Shah', avatar: 'AS', role: 'Dev' },
      { name: 'Priya Desai', avatar: 'PD', role: 'Dev' },
      { name: 'Divya Singh', avatar: 'DS', role: 'Dev' },
      { name: 'Suresh Kumar', avatar: 'SK', role: 'QA' },
    ],
    agenda: ['What went well', 'What could be improved', 'Action items for Sprint 13', 'Team velocity review'],
    actionItems: [],
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Upcoming:  { bg: 'bg-blue-50',   text: 'text-blue-700' },
  Completed: { bg: 'bg-green-50',  text: 'text-green-700' },
  Cancelled: { bg: 'bg-gray-100',  text: 'text-gray-500' },
};

const typeColors: Record<string, { bg: string; text: string }> = {
  'Client Meeting':  { bg: 'bg-blue-50',   text: 'text-blue-700' },
  'Internal':        { bg: 'bg-gray-100',  text: 'text-gray-600' },
  'Sprint Planning': { bg: 'bg-violet-50', text: 'text-violet-700' },
  'Review':          { bg: 'bg-amber-50',  text: 'text-amber-700' },
  'Retrospective':   { bg: 'bg-green-50',  text: 'text-green-700' },
  'Standup':         { bg: 'bg-orange-50', text: 'text-orange-700' },
};

export default function MeetingsMOMPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterProject, setFilterProject] = useState('All');
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [actionDone, setActionDone] = useState<Record<string, boolean>>({});

  const filtered = meetings.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) || m.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
    const matchProject = filterProject === 'All' || m.project === filterProject;
    return matchSearch && matchStatus && matchProject;
  });

  const projects = ['All', ...Array.from(new Set(meetings.map(m => m.project)))];
  const statuses = ['All', 'Upcoming', 'Completed', 'Cancelled'];

  const allActionItems = meetings.flatMap(m => m.actionItems.map(ai => ({ ...ai, meeting: m.title, project: m.project })));
  const pendingActions = allActionItems.filter(ai => !ai.done && !actionDone[ai.id]);

  return (
    <AppLayout>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Meetings & MOM
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Meeting records, minutes of meeting & action items · All Projects</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Searching meeting history')}>
              <Search size={14} /> Search MOM
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('New meeting form opened')}>
              <Plus size={14} /> Schedule Meeting
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Meetings', value: meetings.length, sub: 'this month', icon: Calendar, color: 'blue' },
            { label: 'Upcoming', value: meetings.filter(m => m.status === 'Upcoming').length, sub: 'scheduled', icon: Clock, color: 'amber' },
            { label: 'Completed', value: meetings.filter(m => m.status === 'Completed').length, sub: 'with MOM', icon: CheckCircle2, color: 'green' },
            { label: 'Pending Actions', value: pendingActions.length, sub: 'action items open', icon: MessageSquare, color: 'red' },
          ].map((kpi, i) => {
            const KpiIcon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:  { badge: 'bg-blue-100',  text: 'text-blue-600' },
              amber: { badge: 'bg-amber-100', text: 'text-amber-600' },
              green: { badge: 'bg-green-100', text: 'text-green-600' },
              red:   { badge: 'bg-red-100',   text: 'text-red-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <KpiIcon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 tabular-nums" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search meetings..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          </div>
          <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white text-gray-700">
            {projects.map(p => <option key={p} value={p}>{p === 'All' ? 'All Projects' : p}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white text-gray-700">
            {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Meeting List */}
          <div className="md:col-span-2 space-y-3">
            {filtered.map(meeting => {
              const sc = statusColors[meeting.status] || statusColors['Upcoming'];
              const tc = typeColors[meeting.type] || typeColors['Internal'];
              const pendingCount = meeting.actionItems.filter(ai => !ai.done && !actionDone[ai.id]).length;
              return (
                <div
                  key={meeting.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedMeeting(meeting)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className={`status-badge text-[10px] ${tc.bg} ${tc.text}`}>{meeting.type}</span>
                        <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{meeting.status}</span>
                        <span className="text-xs text-blue-600 font-medium">{meeting.project}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800 mb-2">{meeting.title}</h3>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar size={11} />{meeting.date}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{meeting.time} · {meeting.duration}</span>
                        <span className="flex items-center gap-1"><Users size={11} />{meeting.participants.length} attendees</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {pendingCount > 0 && (
                        <span className="text-[10px] font-semibold bg-amber-100 text-amber-700 rounded-full px-1.5 py-0.5">
                          {pendingCount} actions
                        </span>
                      )}
                      <ChevronRight size={14} className="text-gray-300" />
                    </div>
                  </div>

                  {/* Participants */}
                  <div className="flex items-center gap-1.5 mt-3">
                    {meeting.participants.slice(0, 5).map((p, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center border-2 border-white -ml-1 first:ml-0" title={p.name}>
                        <span className="text-white text-[8px] font-semibold">{p.avatar}</span>
                      </div>
                    ))}
                    {meeting.participants.length > 5 && (
                      <span className="text-[10px] text-gray-400 ml-1">+{meeting.participants.length - 5}</span>
                    )}
                  </div>

                  {/* Agenda preview */}
                  {meeting.status === 'Upcoming' && (
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1.5">Agenda</p>
                      <div className="space-y-0.5">
                        {meeting.agenda.slice(0, 2).map((item, i) => (
                          <p key={i} className="text-xs text-gray-500">• {item}</p>
                        ))}
                        {meeting.agenda.length > 2 && (
                          <p className="text-xs text-gray-400">+{meeting.agenda.length - 2} more items</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* MOM Summary preview */}
                  {meeting.status === 'Completed' && meeting.summary && (
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">MOM Summary</p>
                      <p className="text-xs text-gray-500 line-clamp-2">{meeting.summary}</p>
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="py-12 text-center text-gray-400 text-sm bg-white rounded-xl border border-gray-100">
                No meetings match your filters
              </div>
            )}
          </div>

          {/* Action Items Panel */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Pending Actions
              </h3>
              <span className="text-xs font-semibold bg-amber-100 text-amber-700 rounded-full px-2 py-0.5">{pendingActions.length}</span>
            </div>
            <div className="space-y-3">
              {pendingActions.slice(0, 8).map(ai => (
                <div key={ai.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 hover:bg-blue-50/50 transition-colors">
                  <button
                    className="w-4 h-4 rounded border-2 border-gray-300 flex-shrink-0 mt-0.5 hover:border-green-500 transition-colors"
                    onClick={() => { setActionDone(prev => ({ ...prev, [ai.id]: true })); toast.success('Action item completed!'); }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-700 leading-snug">{ai.task}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-gray-400">{ai.assignee.split(' ')[0]}</span>
                      <span className="text-[10px] text-gray-300">·</span>
                      <span className="text-[10px] text-amber-600 font-medium">Due {ai.dueDate}</span>
                    </div>
                    <p className="text-[10px] text-blue-500 mt-0.5">{ai.project}</p>
                  </div>
                </div>
              ))}
              {pendingActions.length === 0 && (
                <div className="py-6 text-center">
                  <CheckCircle2 size={24} className="text-green-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-400">All action items completed!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Meeting Detail Drawer */}
      {selectedMeeting && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/20" onClick={() => setSelectedMeeting(null)} />
          <div className="w-full max-w-lg bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className={`status-badge text-[10px] ${typeColors[selectedMeeting.type]?.bg} ${typeColors[selectedMeeting.type]?.text}`}>{selectedMeeting.type}</span>
                <span className="text-xs font-mono text-gray-400">{selectedMeeting.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-ghost text-xs" onClick={() => toast.success('Editing meeting details')}>
                  <Edit2 size={12} /> Edit
                </button>
                <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400" onClick={() => setSelectedMeeting(null)}>
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>{selectedMeeting.title}</h2>
                <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap">
                  <span className="flex items-center gap-1"><Calendar size={11} />{selectedMeeting.date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{selectedMeeting.time} · {selectedMeeting.duration}</span>
                </div>
              </div>

              {/* Participants */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Participants ({selectedMeeting.participants.length})</p>
                <div className="space-y-2">
                  {selectedMeeting.participants.map((p, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[9px] font-semibold">{p.avatar}</span>
                      </div>
                      <span className="text-sm text-gray-700">{p.name}</span>
                      <span className="text-xs text-gray-400">· {p.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agenda */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Agenda</p>
                <div className="space-y-1.5">
                  {selectedMeeting.agenda.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-xs text-gray-400 font-mono mt-0.5">{i + 1}.</span>
                      <p className="text-sm text-gray-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOM Summary */}
              {selectedMeeting.summary && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Minutes of Meeting</p>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{selectedMeeting.summary}</p>
                  </div>
                </div>
              )}

              {/* Action Items */}
              {selectedMeeting.actionItems.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Action Items</p>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success('New action item added')}>
                      + Add
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedMeeting.actionItems.map(ai => {
                      const isDone = ai.done || actionDone[ai.id];
                      return (
                        <div key={ai.id} className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${isDone ? 'bg-green-50' : 'bg-gray-50'}`}>
                          <button
                            className={`w-4 h-4 rounded border-2 flex-shrink-0 mt-0.5 transition-colors flex items-center justify-center ${isDone ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-500'}`}
                            onClick={() => { setActionDone(prev => ({ ...prev, [ai.id]: !isDone })); toast.success(isDone ? 'Action item reopened' : 'Action item completed!'); }}
                          >
                            {isDone && <CheckCircle2 size={10} className="text-white" />}
                          </button>
                          <div className="flex-1">
                            <p className={`text-xs font-medium leading-snug ${isDone ? 'line-through text-gray-400' : 'text-gray-700'}`}>{ai.task}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] text-gray-400">{ai.assignee}</span>
                              <span className="text-[10px] text-gray-300">·</span>
                              <span className={`text-[10px] font-medium ${isDone ? 'text-green-600' : 'text-amber-600'}`}>
                                {isDone ? 'Done' : `Due ${ai.dueDate}`}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                {selectedMeeting.status === 'Upcoming' && (
                  <>
                    <button className="btn-primary text-sm flex-1" onClick={() => { toast.success('Meeting started'); setSelectedMeeting(null); }}>
                      Start Meeting
                    </button>
                    <button className="btn-secondary text-sm" onClick={() => toast.success('Meeting cancelled')}>
                      Cancel
                    </button>
                  </>
                )}
                {selectedMeeting.status === 'Completed' && (
                  <>
                    <button className="btn-secondary text-sm flex-1" onClick={() => toast.success('MOM downloaded as PDF')}>
                      <FileText size={14} /> Download MOM
                    </button>
                    <button className="btn-ghost text-sm" onClick={() => toast.success('MOM shared with participants')}>
                      Share
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
