'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Users, Search, Star, CheckCircle2, Mail, BarChart2, Zap, X, Phone } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

const teamMembers = [
  {
    id: 1, name: 'Arjun Mehta', role: 'Senior Flutter Developer', avatar: 'AM',
    avatarColor: 'bg-blue-600', email: 'arjun.m@iroid.com', phone: '+91 98765 43210',
    status: 'Present', tasks: { done: 8, inProgress: 3, todo: 2 }, velocity: 18,
    performance: 88, skills: ['Flutter', 'Dart', 'Firebase'], joinDate: 'Jan 2023',
    currentProject: 'TruckNow App',
  },
  {
    id: 2, name: 'Sneha Patel', role: 'React Developer', avatar: 'SP',
    avatarColor: 'bg-violet-600', email: 'sneha.p@iroid.com', phone: '+91 98765 43211',
    status: 'WFH', tasks: { done: 6, inProgress: 4, todo: 1 }, velocity: 15,
    performance: 82, skills: ['React', 'TypeScript', 'Node.js'], joinDate: 'Mar 2023',
    currentProject: 'LogiTrack Admin',
  },
  {
    id: 3, name: 'Priya Sharma', role: 'UI/UX Designer', avatar: 'PS',
    avatarColor: 'bg-pink-600', email: 'priya.s@iroid.com', phone: '+91 98765 43212',
    status: 'Present', tasks: { done: 9, inProgress: 2, todo: 3 }, velocity: 14,
    performance: 91, skills: ['Figma', 'Prototyping', 'Design Systems'], joinDate: 'Jun 2022',
    currentProject: 'HealthSync Mobile',
  },
  {
    id: 4, name: 'Karan Verma', role: 'Backend Developer', avatar: 'KV',
    avatarColor: 'bg-green-600', email: 'karan.v@iroid.com', phone: '+91 98765 43213',
    status: 'Present', tasks: { done: 5, inProgress: 5, todo: 2 }, velocity: 12,
    performance: 79, skills: ['Node.js', 'PostgreSQL', 'AWS'], joinDate: 'Sep 2023',
    currentProject: 'StyleNest Backend',
  },
  {
    id: 5, name: 'Divya Rao', role: 'QA Engineer', avatar: 'DR',
    avatarColor: 'bg-amber-600', email: 'divya.r@iroid.com', phone: '+91 98765 43214',
    status: 'On Leave', tasks: { done: 7, inProgress: 3, todo: 1 }, velocity: 10,
    performance: 85, skills: ['Selenium', 'Appium', 'JIRA'], joinDate: 'Nov 2022',
    currentProject: 'TruckNow QA',
  },
  {
    id: 6, name: 'Rohit Nair', role: 'Flutter Developer', avatar: 'RN',
    avatarColor: 'bg-cyan-600', email: 'rohit.n@iroid.com', phone: '+91 98765 43215',
    status: 'Present', tasks: { done: 6, inProgress: 2, todo: 4 }, velocity: 13,
    performance: 80, skills: ['Flutter', 'BLoC', 'REST APIs'], joinDate: 'Feb 2024',
    currentProject: 'HealthSync Mobile',
  },
  {
    id: 7, name: 'Meera Joshi', role: 'React Native Developer', avatar: 'MJ',
    avatarColor: 'bg-rose-600', email: 'meera.j@iroid.com', phone: '+91 98765 43216',
    status: 'Present', tasks: { done: 4, inProgress: 4, todo: 3 }, velocity: 11,
    performance: 76, skills: ['React Native', 'Redux', 'GraphQL'], joinDate: 'Apr 2024',
    currentProject: 'StyleNest App',
  },
  {
    id: 8, name: 'Vikram Singh', role: 'DevOps Engineer', avatar: 'VS',
    avatarColor: 'bg-indigo-600', email: 'vikram.s@iroid.com', phone: '+91 98765 43217',
    status: 'WFH', tasks: { done: 3, inProgress: 2, todo: 1 }, velocity: 8,
    performance: 83, skills: ['Docker', 'Kubernetes', 'CI/CD'], joinDate: 'Jul 2023',
    currentProject: 'Infrastructure',
  },
];

const radarData = [
  { subject: 'Velocity', A: 88 }, { subject: 'Quality', A: 82 },
  { subject: 'Attendance', A: 90 }, { subject: 'Collaboration', A: 85 },
  { subject: 'Delivery', A: 79 },
];

const statusConfig: Record<string, string> = {
  Present: 'bg-green-100 text-green-700',
  WFH: 'bg-blue-100 text-blue-700',
  'On Leave': 'bg-amber-100 text-amber-700',
};

export default function MyTeamPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [view, setView] = useState<'cards' | 'table'>('cards');
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);
  const [activeDetailTab, setActiveDetailTab] = useState<'overview' | 'performance' | 'tasks'>('overview');

  const filtered = teamMembers.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Team</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team iRoid Alpha · {teamMembers.length} members</p>
          </div>
          <Link href="/team-leader/dashboard" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
            ← Dashboard
          </Link>
        </div>

        {/* Team Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Members', value: '10', icon: Users, color: 'bg-blue-50 text-blue-700' },
            { label: 'Present Today', value: '7', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
            { label: 'Avg Performance', value: '83%', icon: Star, color: 'bg-amber-50 text-amber-700' },
            { label: 'Sprint Velocity', value: '42 pts', icon: Zap, color: 'bg-violet-50 text-violet-700' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${kpi.color} flex items-center justify-center flex-shrink-0`}>
                <kpi.icon size={18} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                <div className="text-xs text-gray-500">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search members..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Present', 'WFH', 'On Leave'].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${statusFilter === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {(['cards', 'table'] as const).map(v => (
              <button key={v} onClick={() => setView(v)} className={`text-xs px-3 py-1 rounded-md font-medium transition-colors ${view === v ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500'}`}>
                {v === 'cards' ? 'Cards' : 'Table'}
              </button>
            ))}
          </div>
        </div>

        {/* Team Cards */}
        {view === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(member => (
              <div key={member.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${member.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                      {member.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.role}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[member.status]}`}>{member.status}</span>
                </div>

                <div className="text-xs text-gray-500 mb-3">{member.currentProject}</div>

                {/* Task Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Tasks</span>
                    <span>{member.tasks.done}/{member.tasks.done + member.tasks.inProgress + member.tasks.todo}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${(member.tasks.done / (member.tasks.done + member.tasks.inProgress + member.tasks.todo)) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Performance */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    <span className="text-xs font-semibold text-gray-700">{member.performance}%</span>
                    <span className="text-xs text-gray-400">performance</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap size={12} className="text-violet-500" />
                    <span className="text-xs font-semibold text-gray-700">{member.velocity} pts</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {member.skills.map(skill => (
                    <span key={skill} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{skill}</span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <button onClick={() => { setSelectedMember(member); setActiveDetailTab('overview'); }}
                    className="flex-1 flex items-center justify-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors py-1.5 hover:bg-blue-50 rounded-lg">
                    <Users size={12} /> View
                  </button>
                  <div className="w-px h-4 bg-gray-200" />
                  <button onClick={() => { setSelectedMember(member); setActiveDetailTab('performance'); }}
                    className="flex-1 flex items-center justify-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors py-1.5 hover:bg-blue-50 rounded-lg">
                    <BarChart2 size={12} /> Performance
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Table View */}
        {view === 'table' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Member', 'Role', 'Status', 'Tasks', 'Performance', 'Velocity', 'Project', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(member => (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${member.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>{member.avatar}</div>
                        <span className="font-medium text-gray-900">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{member.role}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusConfig[member.status]}`}>{member.status}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-xs">{member.tasks.done} done · {member.tasks.inProgress} WIP</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: `${member.performance}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700">{member.performance}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-700">{member.velocity} pts</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{member.currentProject}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => { setSelectedMember(member); setActiveDetailTab('overview'); }}
                        className="text-xs text-blue-600 hover:underline">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Team Radar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Team Performance Radar</h3>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width={240} height={200}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <Radar name="Team" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex-1 grid grid-cols-2 gap-3">
              {[
                { label: 'Velocity Score', value: '88%', color: 'text-blue-600' },
                { label: 'Code Quality', value: '82%', color: 'text-green-600' },
                { label: 'Attendance Rate', value: '90%', color: 'text-amber-600' },
                { label: 'Collaboration', value: '85%', color: 'text-violet-600' },
                { label: 'On-time Delivery', value: '79%', color: 'text-cyan-600' },
              ].map(m => (
                <div key={m.label} className="bg-gray-50 rounded-xl p-3">
                  <div className={`text-xl font-bold ${m.color}`}>{m.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${selectedMember.avatarColor} flex items-center justify-center text-white text-sm font-bold`}>
                  {selectedMember.avatar}
                </div>
                <div>
                  <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{selectedMember.name}</h2>
                  <p className="text-xs text-gray-500">{selectedMember.role}</p>
                </div>
              </div>
              <button onClick={() => setSelectedMember(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 px-6">
              {(['overview', 'performance', 'tasks'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveDetailTab(tab)}
                  className={`px-4 py-3 text-sm font-medium capitalize transition-colors ${activeDetailTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="px-6 py-5">
              {activeDetailTab === 'overview' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusConfig[selectedMember.status]}`}>{selectedMember.status}</span>
                    <span className="text-xs text-gray-500">Since {selectedMember.joinDate}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-0.5">Email</p>
                      <p className="text-sm font-medium text-gray-800 truncate">{selectedMember.email}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-0.5">Phone</p>
                      <p className="text-sm font-medium text-gray-800">{selectedMember.phone}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-0.5">Current Project</p>
                      <p className="text-sm font-medium text-gray-800">{selectedMember.currentProject}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-0.5">Sprint Velocity</p>
                      <p className="text-sm font-medium text-gray-800">{selectedMember.velocity} pts</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMember.skills.map(skill => (
                        <span key={skill} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <a href={`mailto:${selectedMember.email}`} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                      <Mail size={14} /> Send Email
                    </a>
                    <a href={`tel:${selectedMember.phone}`} className="flex-1 flex items-center justify-center gap-1.5 border border-gray-200 text-gray-700 text-sm font-medium py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                      <Phone size={14} /> Call
                    </a>
                  </div>
                </div>
              )}

              {activeDetailTab === 'performance' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Performance Score', value: `${selectedMember.performance}%`, color: 'text-amber-600', bg: 'bg-amber-50' },
                      { label: 'Tasks Done', value: String(selectedMember.tasks.done), color: 'text-green-600', bg: 'bg-green-50' },
                      { label: 'In Progress', value: String(selectedMember.tasks.inProgress), color: 'text-blue-600', bg: 'bg-blue-50' },
                    ].map(k => (
                      <div key={k.label} className={`${k.bg} rounded-xl p-3 text-center`}>
                        <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{k.label}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-3">Performance Breakdown</p>
                    {[
                      { label: 'Code Quality', value: 82 },
                      { label: 'On-time Delivery', value: selectedMember.performance },
                      { label: 'Collaboration', value: 85 },
                      { label: 'Sprint Velocity', value: Math.round((selectedMember.velocity / 20) * 100) },
                    ].map(item => (
                      <div key={item.label} className="mb-3">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>{item.label}</span>
                          <span className="font-medium">{item.value}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${item.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeDetailTab === 'tasks' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: 'Done', value: selectedMember.tasks.done, color: 'text-green-600', bg: 'bg-green-50' },
                      { label: 'In Progress', value: selectedMember.tasks.inProgress, color: 'text-blue-600', bg: 'bg-blue-50' },
                      { label: 'To Do', value: selectedMember.tasks.todo, color: 'text-gray-600', bg: 'bg-gray-50' },
                    ].map(k => (
                      <div key={k.label} className={`${k.bg} rounded-xl p-3 text-center`}>
                        <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{k.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs text-gray-500 text-center">View full task list in the Task Management screen</p>
                    <Link href="/team-leader/tasks" className="block text-center mt-2 text-xs text-blue-600 hover:underline font-medium">
                      Go to Task Management →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
