'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Edit2, CheckCircle2, Clock, AlertTriangle, XCircle, Plus, Send, Paperclip, MessageSquare, Timer, ChevronDown, User, Calendar, Tag, Flag, GitBranch, Trash2, Check, Play } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


interface SubTask {
  id: string;
  title: string;
  assignee: string;
  status: 'Todo' | 'In Progress' | 'Done';
  estimatedHours: number;
}

interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  isInternal: boolean;
}

interface TimeLog {
  id: string;
  date: string;
  hours: number;
  note: string;
  loggedBy: string;
  avatar: string;
}

interface Activity {
  id: string;
  action: string;
  user: string;
  avatar: string;
  timestamp: string;
  type: 'status' | 'assign' | 'comment' | 'time' | 'create' | 'edit';
}

const taskData: Record<string, {
  id: string; title: string; description: string; project: string; projectId: string;
  milestone: string; assignee: string; assigneeAvatar: string; reporter: string; reporterAvatar: string;
  priority: 'High' | 'Medium' | 'Low'; status: 'Todo' | 'In Progress' | 'Done' | 'Blocked' | 'Review';
  type: string; platform: string; estimatedHours: number; loggedHours: number; remainingHours: number;
  dueDate: string; createdDate: string; tags: string[]; subtasks: SubTask[];
  comments: Comment[]; timeLogs: TimeLog[]; activity: Activity[];
}> = {
  'task-001': {
    id: 'task-001', title: 'Set up Flutter project structure', description: 'Initialize the Flutter project with proper folder structure, state management setup (Riverpod), routing configuration (GoRouter), and base theme setup. Include environment configuration for dev/staging/prod environments.',
    project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'Flutter App – Core Features',
    assignee: 'Sneha Patil', assigneeAvatar: 'SP', reporter: 'Arjun Sharma', reporterAvatar: 'AS',
    priority: 'High', status: 'Done', type: 'Feature', platform: 'Flutter',
    estimatedHours: 4, loggedHours: 4, remainingHours: 0,
    dueDate: '10 Mar 2026', createdDate: '01 Mar 2026',
    tags: ['setup', 'architecture', 'flutter'],
    subtasks: [
      { id: 'st-001', title: 'Initialize Flutter project with Riverpod', assignee: 'Sneha Patil', status: 'Done', estimatedHours: 1 },
      { id: 'st-002', title: 'Configure GoRouter for navigation', assignee: 'Sneha Patil', status: 'Done', estimatedHours: 1 },
      { id: 'st-003', title: 'Set up base theme and design tokens', assignee: 'Sneha Patil', status: 'Done', estimatedHours: 1 },
      { id: 'st-004', title: 'Configure environment files (dev/staging/prod)', assignee: 'Sneha Patil', status: 'Done', estimatedHours: 1 },
    ],
    comments: [
      { id: 'c-001', author: 'Arjun Sharma', avatar: 'AS', text: 'Please make sure to follow the folder structure from our internal template. Reference the HealthSync project for patterns.', timestamp: '01 Mar 2026, 10:30 AM', isInternal: true },
      { id: 'c-002', author: 'Sneha Patil', avatar: 'SP', text: 'Done! Used Riverpod for state management and GoRouter for navigation. Folder structure follows feature-first architecture. PR raised for review.', timestamp: '09 Mar 2026, 04:15 PM', isInternal: false },
      { id: 'c-003', author: 'Arjun Sharma', avatar: 'AS', text: 'Reviewed and approved. Merging to main. Great work!', timestamp: '10 Mar 2026, 11:00 AM', isInternal: false },
    ],
    timeLogs: [
      { id: 'tl-001', date: '08 Mar 2026', hours: 2, note: 'Project init, Riverpod setup, GoRouter config', loggedBy: 'Sneha Patil', avatar: 'SP' },
      { id: 'tl-002', date: '09 Mar 2026', hours: 2, note: 'Theme setup, environment config, PR raised', loggedBy: 'Sneha Patil', avatar: 'SP' },
    ],
    activity: [
      { id: 'act-001', action: 'created this task', user: 'Arjun Sharma', avatar: 'AS', timestamp: '01 Mar 2026, 09:00 AM', type: 'create' },
      { id: 'act-002', action: 'assigned to Sneha Patil', user: 'Arjun Sharma', avatar: 'AS', timestamp: '01 Mar 2026, 09:01 AM', type: 'assign' },
      { id: 'act-003', action: 'changed status to In Progress', user: 'Sneha Patil', avatar: 'SP', timestamp: '08 Mar 2026, 09:30 AM', type: 'status' },
      { id: 'act-004', action: 'logged 2h on this task', user: 'Sneha Patil', avatar: 'SP', timestamp: '08 Mar 2026, 06:00 PM', type: 'time' },
      { id: 'act-005', action: 'logged 2h on this task', user: 'Sneha Patil', avatar: 'SP', timestamp: '09 Mar 2026, 06:00 PM', type: 'time' },
      { id: 'act-006', action: 'changed status to Done', user: 'Arjun Sharma', avatar: 'AS', timestamp: '10 Mar 2026, 11:00 AM', type: 'status' },
    ],
  },
  'task-002': {
    id: 'task-002', title: 'Implement Google Maps integration', description: 'Integrate Google Maps SDK into the Flutter app for real-time vehicle tracking. Implement custom map markers for trucks, route polylines, and live location updates via WebSocket. Handle permissions for location access on both iOS and Android.',
    project: 'TruckNow – Flutter App', projectId: 'proj-001', milestone: 'GPS Tracking Module',
    assignee: 'Karan Joshi', assigneeAvatar: 'KJ', reporter: 'Arjun Sharma', reporterAvatar: 'AS',
    priority: 'High', status: 'In Progress', type: 'Feature', platform: 'Flutter',
    estimatedHours: 16, loggedHours: 8, remainingHours: 8,
    dueDate: '12 Apr 2026', createdDate: '25 Mar 2026',
    tags: ['maps', 'gps', 'flutter', 'realtime'],
    subtasks: [
      { id: 'st-005', title: 'Add Google Maps SDK dependency', assignee: 'Karan Joshi', status: 'Done', estimatedHours: 1 },
      { id: 'st-006', title: 'Implement map view with custom markers', assignee: 'Karan Joshi', status: 'Done', estimatedHours: 4 },
      { id: 'st-007', title: 'Add route polyline rendering', assignee: 'Karan Joshi', status: 'In Progress', estimatedHours: 4 },
      { id: 'st-008', title: 'Handle iOS/Android location permissions', assignee: 'Karan Joshi', status: 'In Progress', estimatedHours: 3 },
      { id: 'st-009', title: 'Write unit tests for map service', assignee: 'Karan Joshi', status: 'Todo', estimatedHours: 4 },
    ],
    comments: [
      { id: 'c-004', author: 'Arjun Sharma', avatar: 'AS', text: 'Use Google Maps Flutter plugin v2.x. Make sure to handle the case where location permission is denied gracefully.', timestamp: '25 Mar 2026, 10:00 AM', isInternal: true },
      { id: 'c-005', author: 'Karan Joshi', avatar: 'KJ', text: 'Map view and custom markers done. Working on route polylines now. Facing some issues with the polyline decoder — will resolve by tomorrow.', timestamp: '08 Apr 2026, 05:30 PM', isInternal: false },
    ],
    timeLogs: [
      { id: 'tl-003', date: '01 Apr 2026', hours: 3, note: 'SDK setup, map view implementation', loggedBy: 'Karan Joshi', avatar: 'KJ' },
      { id: 'tl-004', date: '03 Apr 2026', hours: 3, note: 'Custom markers, clustering logic', loggedBy: 'Karan Joshi', avatar: 'KJ' },
      { id: 'tl-005', date: '08 Apr 2026', hours: 2, note: 'Route polyline work started', loggedBy: 'Karan Joshi', avatar: 'KJ' },
    ],
    activity: [
      { id: 'act-007', action: 'created this task', user: 'Arjun Sharma', avatar: 'AS', timestamp: '25 Mar 2026, 09:00 AM', type: 'create' },
      { id: 'act-008', action: 'assigned to Karan Joshi', user: 'Arjun Sharma', avatar: 'AS', timestamp: '25 Mar 2026, 09:01 AM', type: 'assign' },
      { id: 'act-009', action: 'changed status to In Progress', user: 'Karan Joshi', avatar: 'KJ', timestamp: '01 Apr 2026, 09:30 AM', type: 'status' },
    ],
  },
};

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType; label: string }> = {
  'Done':        { bg: 'bg-green-50',   text: 'text-green-700',   icon: CheckCircle2, label: 'Done' },
  'In Progress': { bg: 'bg-blue-50',    text: 'text-blue-700',    icon: Play,         label: 'In Progress' },
  'Todo':        { bg: 'bg-gray-100',   text: 'text-gray-600',    icon: Clock,        label: 'Todo' },
  'Blocked':     { bg: 'bg-red-50',     text: 'text-red-700',     icon: XCircle,      label: 'Blocked' },
  'Review':      { bg: 'bg-violet-50',  text: 'text-violet-700',  icon: AlertTriangle, label: 'Review' },
};

const priorityConfig: Record<string, { bg: string; text: string }> = {
  'High':   { bg: 'bg-red-100',   text: 'text-red-700' },
  'Medium': { bg: 'bg-amber-100', text: 'text-amber-700' },
  'Low':    { bg: 'bg-gray-100',  text: 'text-gray-600' },
};

const typeConfig: Record<string, string> = {
  'Feature': 'bg-blue-100 text-blue-700',
  'Bug':     'bg-red-100 text-red-700',
  'Testing': 'bg-violet-100 text-violet-700',
  'DevOps':  'bg-cyan-100 text-cyan-700',
};

const activityIcon: Record<string, { bg: string; icon: React.ElementType }> = {
  'create':  { bg: 'bg-blue-100',   icon: Plus },
  'status':  { bg: 'bg-green-100',  icon: CheckCircle2 },
  'assign':  { bg: 'bg-violet-100', icon: User },
  'comment': { bg: 'bg-gray-100',   icon: MessageSquare },
  'time':    { bg: 'bg-amber-100',  icon: Timer },
  'edit':    { bg: 'bg-orange-100', icon: Edit2 },
};

export default function TaskDetailPage() {
  const params = useParams();
  const id = (params?.id as string) || 'task-002';
  const task = taskData[id] || taskData['task-002'];

  const [activeTab, setActiveTab] = useState<'overview' | 'subtasks' | 'comments' | 'timelog' | 'activity'>('overview');
  const [newComment, setNewComment] = useState('');
  const [logHours, setLogHours] = useState('');
  const [logNote, setLogNote] = useState('');
  const [logDate, setLogDate] = useState('');
  const [showLogForm, setShowLogForm] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(task.status);
  const [subtasks, setSubtasks] = useState(task.subtasks);
  const [newSubtask, setNewSubtask] = useState('');
  const [showAddSubtask, setShowAddSubtask] = useState(false);

  const statusCfg = statusConfig[currentStatus];
  const StatusIcon = statusCfg.icon;

  const totalSubtaskHours = subtasks.reduce((s, t) => s + t.estimatedHours, 0);
  const doneSubtasks = subtasks.filter(s => s.status === 'Done').length;

  const handleStatusChange = (newStatus: typeof currentStatus) => {
    setCurrentStatus(newStatus);
    toast.success(`Status updated to "${newStatus}"`);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    toast.success('Comment added');
    setNewComment('');
  };

  const handleLogTime = () => {
    if (!logHours || parseFloat(logHours) <= 0) { toast.error('Enter valid hours'); return; }
    toast.success(`${logHours}h logged successfully`);
    setLogHours(''); setLogNote(''); setLogDate(''); setShowLogForm(false);
  };

  const handleToggleSubtask = (stId: string) => {
    setSubtasks(prev => prev.map(s => s.id === stId ? { ...s, status: s.status === 'Done' ? 'Todo' : 'Done' } : s));
    toast.success('Subtask updated');
  };

  const handleAddSubtask = () => {
    if (!newSubtask.trim()) return;
    setSubtasks(prev => [...prev, { id: `st-new-${Date.now()}`, title: newSubtask, assignee: task.assignee, status: 'Todo', estimatedHours: 2 }]);
    setNewSubtask(''); setShowAddSubtask(false);
    toast.success('Subtask added');
  };

  const progressPct = task.estimatedHours > 0 ? Math.round((task.loggedHours / task.estimatedHours) * 100) : 0;

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link href="/project-management/projects" className="hover:text-blue-600 transition-colors">Projects</Link>
          <span>/</span>
          <Link href={`/project-management/projects/${task.projectId}`} className="hover:text-blue-600 transition-colors">{task.project}</Link>
          <span>/</span>
          <Link href="/project-management/tasks" className="hover:text-blue-600 transition-colors">Tasks</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{task.id.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-5">
            {/* Header */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeConfig[task.type] || 'bg-gray-100 text-gray-600'}`}>{task.type}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityConfig[task.priority].bg} ${priorityConfig[task.priority].text}`}>
                    <Flag size={10} className="inline mr-1" />{task.priority}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-700">{task.platform}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => toast.success('Edit mode')} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => toast.error('Task deleted')} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <h1 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{task.title}</h1>
              <p className="text-sm text-gray-600 leading-relaxed">{task.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {task.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">#{tag}</span>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex border-b border-gray-100 overflow-x-auto">
                {(['overview', 'subtasks', 'comments', 'timelog', 'activity'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors border-b-2 ${
                      activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab === 'timelog' ? 'Time Log' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {tab === 'subtasks' && <span className="ml-1.5 text-xs bg-gray-100 text-gray-600 rounded-full px-1.5 py-0.5">{subtasks.length}</span>}
                    {tab === 'comments' && <span className="ml-1.5 text-xs bg-gray-100 text-gray-600 rounded-full px-1.5 py-0.5">{task.comments.length}</span>}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-gray-700">Time Progress</span>
                        <span className="text-gray-500">{task.loggedHours}h / {task.estimatedHours}h</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${progressPct > 100 ? 'bg-red-500' : progressPct > 80 ? 'bg-amber-500' : 'bg-blue-500'}`}
                          style={{ width: `${Math.min(progressPct, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>{progressPct}% time used</span>
                        <span>{task.remainingHours}h remaining</span>
                      </div>
                    </div>

                    {/* Subtask progress */}
                    <div>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-gray-700">Subtask Completion</span>
                        <span className="text-gray-500">{doneSubtasks}/{subtasks.length} done</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${subtasks.length > 0 ? (doneSubtasks / subtasks.length) * 100 : 0}%` }} />
                      </div>
                    </div>

                    {/* Recent comments preview */}
                    {task.comments.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Latest Comment</p>
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">{task.comments[task.comments.length - 1].avatar}</div>
                            <span className="text-xs font-medium text-gray-700">{task.comments[task.comments.length - 1].author}</span>
                            <span className="text-xs text-gray-400">{task.comments[task.comments.length - 1].timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-600">{task.comments[task.comments.length - 1].text}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Subtasks Tab */}
                {activeTab === 'subtasks' && (
                  <div className="space-y-2">
                    {subtasks.map(st => (
                      <div key={st.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors group">
                        <button onClick={() => handleToggleSubtask(st.id)} className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${st.status === 'Done' ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-blue-400'}`}>
                          {st.status === 'Done' && <Check size={12} className="text-white" />}
                        </button>
                        <span className={`flex-1 text-sm ${st.status === 'Done' ? 'line-through text-gray-400' : 'text-gray-700'}`}>{st.title}</span>
                        <span className="text-xs text-gray-400">{st.estimatedHours}h</span>
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{st.assignee.split(' ').map(n => n[0]).join('')}</div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${st.status === 'Done' ? 'bg-green-50 text-green-700' : st.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{st.status}</span>
                      </div>
                    ))}

                    {showAddSubtask ? (
                      <div className="flex gap-2 mt-2">
                        <input
                          value={newSubtask} onChange={e => setNewSubtask(e.target.value)}
                          placeholder="Subtask title..."
                          className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onKeyDown={e => e.key === 'Enter' && handleAddSubtask()}
                        />
                        <button onClick={handleAddSubtask} className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Add</button>
                        <button onClick={() => setShowAddSubtask(false)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors">Cancel</button>
                      </div>
                    ) : (
                      <button onClick={() => setShowAddSubtask(true)} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 mt-2 transition-colors">
                        <Plus size={14} /> Add subtask
                      </button>
                    )}

                    <div className="pt-2 border-t border-gray-100 flex justify-between text-xs text-gray-500">
                      <span>{doneSubtasks} of {subtasks.length} completed</span>
                      <span>Total: {totalSubtaskHours}h estimated</span>
                    </div>
                  </div>
                )}

                {/* Comments Tab */}
                {activeTab === 'comments' && (
                  <div className="space-y-4">
                    {task.comments.map(c => (
                      <div key={c.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">{c.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-gray-800">{c.author}</span>
                            {c.isInternal && <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">Internal</span>}
                            <span className="text-xs text-gray-400">{c.timestamp}</span>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">{c.text}</div>
                        </div>
                      </div>
                    ))}

                    {/* Add comment */}
                    <div className="flex gap-3 pt-2 border-t border-gray-100">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">RK</div>
                      <div className="flex-1">
                        <textarea
                          value={newComment} onChange={e => setNewComment(e.target.value)}
                          placeholder="Add a comment..."
                          rows={3}
                          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                        <div className="flex justify-between items-center mt-2">
                          <button className="text-gray-400 hover:text-gray-600 transition-colors"><Paperclip size={16} /></button>
                          <button onClick={handleAddComment} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                            <Send size={13} /> Post
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Time Log Tab */}
                {activeTab === 'timelog' && (
                  <div className="space-y-3">
                    {/* Summary */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {[
                        { label: 'Estimated', value: `${task.estimatedHours}h`, color: 'text-gray-700', bg: 'bg-gray-50' },
                        { label: 'Logged', value: `${task.loggedHours}h`, color: 'text-blue-700', bg: 'bg-blue-50' },
                        { label: 'Remaining', value: `${task.remainingHours}h`, color: task.remainingHours < 0 ? 'text-red-700' : 'text-green-700', bg: task.remainingHours < 0 ? 'bg-red-50' : 'bg-green-50' },
                      ].map(s => (
                        <div key={s.label} className={`${s.bg} rounded-lg p-3 text-center`}>
                          <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                          <p className="text-xs text-gray-500">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    {task.timeLogs.map(tl => (
                      <div key={tl.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-xs font-semibold flex-shrink-0">{tl.avatar}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{tl.loggedBy}</p>
                          <p className="text-xs text-gray-500">{tl.note}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-blue-700">{tl.hours}h</p>
                          <p className="text-xs text-gray-400">{tl.date}</p>
                        </div>
                      </div>
                    ))}

                    {showLogForm ? (
                      <div className="border border-blue-200 rounded-lg p-4 bg-blue-50 space-y-3">
                        <p className="text-sm font-semibold text-gray-800">Log Time</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-gray-500 mb-1 block">Hours *</label>
                            <input type="number" value={logHours} onChange={e => setLogHours(e.target.value)} placeholder="e.g. 2.5" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                          </div>
                          <div>
                            <label className="text-xs text-gray-500 mb-1 block">Date</label>
                            <input type="date" value={logDate} onChange={e => setLogDate(e.target.value)} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-gray-500 mb-1 block">Work Note</label>
                          <input value={logNote} onChange={e => setLogNote(e.target.value)} placeholder="What did you work on?" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                        </div>
                        <div className="flex gap-2">
                          <button onClick={handleLogTime} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Log Time</button>
                          <button onClick={() => setShowLogForm(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-white transition-colors">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => setShowLogForm(true)} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors">
                        <Timer size={14} /> Log time
                      </button>
                    )}
                  </div>
                )}

                {/* Activity Tab */}
                {activeTab === 'activity' && (
                  <div className="space-y-3">
                    {task.activity.map(act => {
                      const cfg = activityIcon[act.type];
                      const Icon = cfg.icon;
                      return (
                        <div key={act.id} className="flex items-start gap-3">
                          <div className={`w-7 h-7 rounded-full ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                            <Icon size={13} className="text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">
                              <span className="font-semibold">{act.user}</span> {act.action}
                            </p>
                            <p className="text-xs text-gray-400">{act.timestamp}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Status */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Status</p>
              <div className="relative group">
                <button className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium w-full ${statusCfg.bg} ${statusCfg.text}`}>
                  <StatusIcon size={14} />
                  {currentStatus}
                  <ChevronDown size={12} className="ml-auto" />
                </button>
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 hidden group-hover:block">
                  {Object.entries(statusConfig).map(([s, cfg]) => {
                    const Icon = cfg.icon;
                    return (
                      <button key={s} onClick={() => handleStatusChange(s as typeof currentStatus)} className={`flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${cfg.text}`}>
                        <Icon size={13} /> {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Details</p>
              {[
                { label: 'Assignee', value: task.assignee, icon: User },
                { label: 'Reporter', value: task.reporter, icon: User },
                { label: 'Due Date', value: task.dueDate, icon: Calendar },
                { label: 'Created', value: task.createdDate, icon: Calendar },
                { label: 'Milestone', value: task.milestone, icon: GitBranch },
                { label: 'Project', value: task.project, icon: Tag },
              ].map(d => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="flex items-start gap-2">
                    <Icon size={13} className="text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">{d.label}</p>
                      <p className="text-sm font-medium text-gray-700">{d.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Time Summary */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Time Tracking</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Estimated</span>
                  <span className="font-semibold text-gray-800">{task.estimatedHours}h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Logged</span>
                  <span className="font-semibold text-blue-700">{task.loggedHours}h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Remaining</span>
                  <span className={`font-semibold ${task.remainingHours < 0 ? 'text-red-600' : 'text-green-600'}`}>{task.remainingHours}h</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
                  <div className={`h-full rounded-full ${progressPct > 100 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(progressPct, 100)}%` }} />
                </div>
              </div>
              <button onClick={() => setActiveTab('timelog')} className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 transition-colors">
                <Timer size={12} /> Log Time
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quick Actions</p>
              <div className="space-y-2">
                <button onClick={() => toast.success('Assigned to you')} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors flex items-center gap-2">
                  <User size={13} className="text-gray-400" /> Assign to me
                </button>
                <button onClick={() => toast.success('Marked as blocked')} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-700 transition-colors flex items-center gap-2">
                  <XCircle size={13} className="text-gray-400" /> Mark as Blocked
                </button>
                <button onClick={() => toast.success('Duplicate created')} className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors flex items-center gap-2">
                  <Plus size={13} className="text-gray-400" /> Duplicate Task
                </button>
                <Link href="/project-management/tasks" className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors flex items-center gap-2">
                  <ArrowLeft size={13} className="text-gray-400" /> Back to Tasks
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
