'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Users, Clock, TrendingUp, AlertCircle, ChevronRight, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const teamMembers = [
  { id: 'res-001', name: 'Suresh Kumar', role: 'Tech Lead', avatar: 'SK', color: 'from-blue-400 to-blue-600', projects: 3, milestones: 5, tasks: { assigned: 18, completed: 12, remaining: 6 }, hours: { estimated: 120, spent: 78, remaining: 42 }, utilization: 92, freeDate: 'May 15', status: 'Overloaded', allocation: [{ project: 'StyleNest', pct: 40 }, { project: 'HealthSync', pct: 35 }, { project: 'TruckNow', pct: 25 }] },
  { id: 'res-002', name: 'Priya Desai', role: 'Flutter Dev', avatar: 'PD', color: 'from-cyan-400 to-cyan-600', projects: 2, milestones: 3, tasks: { assigned: 14, completed: 9, remaining: 5 }, hours: { estimated: 80, spent: 52, remaining: 28 }, utilization: 78, freeDate: 'Apr 28', status: 'Optimal', allocation: [{ project: 'HealthSync', pct: 60 }, { project: 'TruckNow', pct: 40 }] },
  { id: 'res-003', name: 'Amit Shah', role: 'React Dev', avatar: 'AS', color: 'from-indigo-400 to-indigo-600', projects: 2, milestones: 4, tasks: { assigned: 16, completed: 10, remaining: 6 }, hours: { estimated: 100, spent: 65, remaining: 35 }, utilization: 85, freeDate: 'May 05', status: 'Optimal', allocation: [{ project: 'StyleNest', pct: 55 }, { project: 'FinEdge', pct: 45 }] },
  { id: 'res-004', name: 'Neha Gupta', role: 'UI/UX Designer', avatar: 'NG', color: 'from-pink-400 to-pink-600', projects: 3, milestones: 4, tasks: { assigned: 12, completed: 8, remaining: 4 }, hours: { estimated: 70, spent: 45, remaining: 25 }, utilization: 68, freeDate: 'Apr 22', status: 'Available', allocation: [{ project: 'StyleNest', pct: 35 }, { project: 'HealthSync', pct: 35 }, { project: 'FinEdge', pct: 30 }] },
  { id: 'res-005', name: 'Ravi Patel', role: 'QA Engineer', avatar: 'RP', color: 'from-orange-400 to-orange-600', projects: 2, milestones: 3, tasks: { assigned: 20, completed: 14, remaining: 6 }, hours: { estimated: 90, spent: 60, remaining: 30 }, utilization: 75, freeDate: 'Apr 30', status: 'Optimal', allocation: [{ project: 'StyleNest', pct: 50 }, { project: 'TruckNow', pct: 50 }] },
  { id: 'res-006', name: 'Kiran Mehta', role: 'Backend Dev', avatar: 'KM', color: 'from-amber-400 to-amber-600', projects: 1, milestones: 2, tasks: { assigned: 10, completed: 7, remaining: 3 }, hours: { estimated: 60, spent: 38, remaining: 22 }, utilization: 55, freeDate: 'Apr 20', status: 'Available', allocation: [{ project: 'TruckNow', pct: 100 }] },
  { id: 'res-007', name: 'Divya Singh', role: 'iOS Dev', avatar: 'DS', color: 'from-rose-400 to-rose-600', projects: 0, milestones: 0, tasks: { assigned: 0, completed: 0, remaining: 0 }, hours: { estimated: 0, spent: 0, remaining: 0 }, utilization: 0, freeDate: 'Now', status: 'On Leave', allocation: [] },
  { id: 'res-008', name: 'Sanjay Verma', role: 'DevOps', avatar: 'SV', color: 'from-lime-400 to-lime-600', projects: 2, milestones: 2, tasks: { assigned: 8, completed: 5, remaining: 3 }, hours: { estimated: 50, spent: 32, remaining: 18 }, utilization: 62, freeDate: 'Apr 25', status: 'Available', allocation: [{ project: 'Internal', pct: 60 }, { project: 'HealthSync', pct: 40 }] },
];

const utilizationData = teamMembers.map(m => ({
  name: m.name.split(' ')[0],
  utilization: m.utilization,
  fill: m.utilization >= 90 ? '#ef4444' : m.utilization >= 70 ? '#3b82f6' : '#22c55e',
}));

const statusColors: Record<string, { bg: string; text: string }> = {
  Overloaded: { bg: 'bg-red-50',    text: 'text-red-700' },
  Optimal:    { bg: 'bg-blue-50',   text: 'text-blue-700' },
  Available:  { bg: 'bg-green-50',  text: 'text-green-700' },
  'On Leave': { bg: 'bg-amber-50',  text: 'text-amber-700' },
};

export default function ResourceAllocationPage() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const selected = teamMembers.find(m => m.id === selectedMember);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Resource Allocation & Capacity
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Team workload, utilization & free date forecast · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.info('Capacity planning view')}>
              <Calendar size={14} /> Capacity Plan
            </button>
            <button className="btn-primary text-sm" onClick={() => toast.success('Allocate resource dialog opened')}>
              <Users size={14} /> Allocate Resource
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Avg Utilization', value: '69%', sub: 'team average', color: 'blue', icon: TrendingUp },
            { label: 'Overloaded', value: '1', sub: 'member > 90%', color: 'red', icon: AlertCircle },
            { label: 'Available', value: '3', sub: 'members < 70%', color: 'green', icon: Users },
            { label: 'Total Hours Remaining', value: '209h', sub: 'across all projects', color: 'violet', icon: Clock },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              red:    { bg: 'bg-red-50',    text: 'text-red-700',    badge: 'bg-red-100 text-red-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={c.text} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Workload Table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Workload</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {teamMembers.map(member => {
                const sc = statusColors[member.status] || statusColors['Available'];
                const isSelected = selectedMember === member.id;
                return (
                  <div key={member.id}>
                    <div
                      className={`flex items-center gap-4 px-5 py-3 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/40' : 'hover:bg-gray-50'}`}
                      onClick={() => setSelectedMember(isSelected ? null : member.id)}
                    >
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white text-xs font-semibold">{member.avatar}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-800">{member.name}</p>
                          <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>{member.status}</span>
                        </div>
                        <p className="text-[10px] text-gray-400">{member.role} · {member.projects} projects · {member.milestones} milestones</p>
                      </div>
                      <div className="hidden md:flex items-center gap-6 flex-shrink-0">
                        <div className="text-center">
                          <p className="text-sm font-semibold text-gray-700 tabular-nums">{member.tasks.remaining}</p>
                          <p className="text-[9px] text-gray-400">Tasks Left</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-semibold text-gray-700 tabular-nums">{member.hours.remaining}h</p>
                          <p className="text-[9px] text-gray-400">Hours Left</p>
                        </div>
                        <div className="text-center">
                          <p className={`text-sm font-semibold tabular-nums ${member.utilization >= 90 ? 'text-red-600' : member.utilization >= 70 ? 'text-blue-600' : 'text-green-600'}`}>
                            {member.utilization}%
                          </p>
                          <p className="text-[9px] text-gray-400">Utilization</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-semibold text-gray-700">{member.freeDate}</p>
                          <p className="text-[9px] text-gray-400">Free Date</p>
                        </div>
                      </div>
                      <ChevronRight size={14} className={`text-gray-400 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                    </div>

                    {/* Expanded Allocation */}
                    {isSelected && member.allocation.length > 0 && (
                      <div className="px-5 pb-4 bg-blue-50/20">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Project Allocation</p>
                        <div className="space-y-2">
                          {member.allocation.map((alloc, i) => (
                            <div key={i}>
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="text-xs text-gray-600">{alloc.project}</span>
                                <span className="text-xs font-semibold text-gray-700">{alloc.pct}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-blue-500" style={{ width: `${alloc.pct}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                        <button className="mt-3 text-xs text-blue-600 font-medium hover:text-blue-700" onClick={() => toast.success(`Editing allocation for ${member.name}`)}>
                          Edit Allocation →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel */}
          <div className="space-y-5">
            {/* Utilization Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Utilization Heatmap</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={utilizationData} layout="vertical" barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} width={50} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Utilization']} contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e5e7eb' }} />
                  <Bar dataKey="utilization" radius={[0, 4, 4, 0]}>
                    {utilizationData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                {[{ color: 'bg-red-500', label: 'Overloaded (>90%)' }, { color: 'bg-blue-500', label: 'Optimal (70-90%)' }, { color: 'bg-green-500', label: 'Available (<70%)' }].map((l, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                    <span className="text-[10px] text-gray-500">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Free Date Forecast */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>Free Date Forecast</h3>
              <div className="space-y-2.5">
                {teamMembers.filter(m => m.status !== 'On Leave').sort((a, b) => a.utilization - b.utilization).map(m => (
                  <div key={m.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white text-[9px] font-semibold">{m.avatar}</span>
                      </div>
                      <span className="text-xs text-gray-700">{m.name.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${m.utilization >= 90 ? 'bg-red-500' : m.utilization >= 70 ? 'bg-blue-500' : 'bg-green-500'}`} style={{ width: `${m.utilization}%` }} />
                      </div>
                      <span className="text-xs font-medium text-gray-600 w-12 text-right">{m.freeDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
