'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { BookOpen, Plus, Search, Download, Users, CheckCircle2, Play, Eye, Star, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const courses = [
  { id: 'C001', title: 'React 19 Fundamentals', category: 'Technical', instructor: 'Priya Desai', duration: '8h', enrolled: 18, completed: 12, rating: 4.5, status: 'Active', deadline: '30 Apr', type: 'Mandatory' },
  { id: 'C002', title: 'Agile & Scrum Mastery', category: 'Process', instructor: 'Anita Rao', duration: '6h', enrolled: 24, completed: 20, rating: 4.7, status: 'Active', deadline: '25 Apr', type: 'Mandatory' },
  { id: 'C003', title: 'Flutter Advanced Patterns', category: 'Technical', instructor: 'Suresh Kumar', duration: '12h', enrolled: 10, completed: 4, rating: 4.3, status: 'Active', deadline: '15 May', type: 'Optional' },
  { id: 'C004', title: 'Leadership Essentials', category: 'Soft Skills', instructor: 'Rahul Kapoor', duration: '4h', enrolled: 8, completed: 8, rating: 4.8, status: 'Completed', deadline: '10 Apr', type: 'Mandatory' },
  { id: 'C005', title: 'AWS Cloud Practitioner', category: 'Technical', instructor: 'External', duration: '20h', enrolled: 6, completed: 2, rating: 4.4, status: 'Active', deadline: '31 May', type: 'Optional' },
  { id: 'C006', title: 'Communication Skills', category: 'Soft Skills', instructor: 'HR Team', duration: '3h', enrolled: 32, completed: 28, rating: 4.2, status: 'Active', deadline: '20 Apr', type: 'Mandatory' },
];

const completionTrend = [
  { month: 'Oct', completed: 42 }, { month: 'Nov', completed: 56 }, { month: 'Dec', completed: 38 },
  { month: 'Jan', completed: 64 }, { month: 'Feb', completed: 72 }, { month: 'Mar', completed: 68 }, { month: 'Apr', completed: 74 },
];

const categoryData = [
  { name: 'Technical', value: 45, color: '#6366f1' },
  { name: 'Soft Skills', value: 28, color: '#22c55e' },
  { name: 'Process', value: 18, color: '#f59e0b' },
  { name: 'Compliance', value: 9, color: '#ef4444' },
];

const certifications = [
  { name: 'Arjun Mehta', cert: 'AWS Solutions Architect', issuer: 'Amazon', expiry: 'Mar 2027', status: 'Valid' },
  { name: 'Priya Desai', cert: 'Google Flutter Certified', issuer: 'Google', expiry: 'Dec 2026', status: 'Valid' },
  { name: 'Suresh Kumar', cert: 'PMP Certification', issuer: 'PMI', expiry: 'Jun 2026', status: 'Expiring Soon' },
  { name: 'Ravi Kumar', cert: 'ISTQB Foundation', issuer: 'ISTQB', expiry: 'Jan 2025', status: 'Expired' },
];

const typeColor: Record<string, string> = {
  Mandatory: 'bg-red-50 text-red-700',
  Optional: 'bg-gray-100 text-gray-600',
};
const statusColor: Record<string, string> = {
  Active: 'bg-blue-50 text-blue-700',
  Completed: 'bg-green-50 text-green-700',
};
const certStatusColor: Record<string, string> = {
  Valid: 'bg-green-50 text-green-700',
  'Expiring Soon': 'bg-amber-50 text-amber-700',
  Expired: 'bg-red-50 text-red-700',
};

export default function LearningDevelopmentPage() {
  const [activeTab, setActiveTab] = useState<'courses' | 'analytics' | 'certifications'>('courses');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || c.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const totalEnrolled = courses.reduce((s, c) => s + c.enrolled, 0);
  const totalCompleted = courses.reduce((s, c) => s + c.completed, 0);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Learning & Development</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Learning & Development</h1>
            <p className="text-sm text-gray-500 mt-0.5">{courses.length} courses · {totalEnrolled} enrollments · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/learning/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Add Course</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Courses', value: String(courses.filter(c => c.status === 'Active').length), sub: 'This month', icon: BookOpen, color: 'bg-blue-50 text-blue-700' },
            { label: 'Total Enrollments', value: String(totalEnrolled), sub: 'Across all courses', icon: Users, color: 'bg-violet-50 text-violet-700' },
            { label: 'Completion Rate', value: `${Math.round((totalCompleted / totalEnrolled) * 100)}%`, sub: `${totalCompleted} of ${totalEnrolled}`, icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
            { label: 'Avg Course Rating', value: '4.48', sub: 'Out of 5.0', icon: Star, color: 'bg-amber-50 text-amber-700' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center flex-shrink-0`}><Icon size={18} /></div>
                <div>
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['courses', 'analytics', 'certifications'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'courses' ? 'Course Library' : tab === 'analytics' ? 'Analytics' : 'Certifications'}
            </button>
          ))}
        </div>

        {activeTab === 'courses' && (
          <>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none">
                {['All', 'Technical', 'Soft Skills', 'Process', 'Compliance'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(course => (
                <div key={course.id} className="card hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeColor[course.type]}`}>{course.type}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor[course.status]}`}>{course.status}</span>
                      </div>
                      <Link href={`/hrms/learning/${course.id}`} className="font-semibold text-gray-800 hover:text-blue-600 transition-colors">{course.title}</Link>
                      <p className="text-xs text-gray-500 mt-0.5">{course.category} · {course.instructor} · {course.duration}</p>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-semibold text-gray-800">{course.rating}</span>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>{course.completed}/{course.enrolled} completed</span>
                      <span className="font-semibold">{Math.round((course.completed / course.enrolled) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(course.completed / course.enrolled) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><Calendar size={11} /> Due: {course.deadline}</span>
                    <div className="flex gap-2">
                      <Link href={`/hrms/learning/${course.id}`} className="btn-secondary text-xs"><Eye size={12} /> View</Link>
                      <button className="btn-primary text-xs" onClick={() => toast.success(`Reminder sent for "${course.title}"`)}><Play size={12} /> Remind</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Completions</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={completionTrend} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="completed" name="Completions" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">By Category</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div className="card overflow-hidden p-0">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Employee', 'Certification', 'Issuer', 'Expiry', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {certifications.map((cert, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{cert.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{cert.cert}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{cert.issuer}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{cert.expiry}</td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${certStatusColor[cert.status]}`}>{cert.status}</span></td>
                    <td className="px-4 py-3">
                      <Link href="/hrms/learning/certifications" className="text-xs text-blue-600 hover:underline">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
