'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { BookOpen, Plus, Search, Star, Clock, Users, Award, Download, Play } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const courses = [
  { id: 'c001', title: 'Flutter Advanced — State Management', category: 'Technical', instructor: 'Suresh Kumar', duration: '8h', enrolled: 6, completed: 4, rating: 4.7, status: 'Active', type: 'Internal' },
  { id: 'c002', title: 'Agile & Scrum Certification Prep', category: 'Management', instructor: 'Anita Rao', duration: '12h', enrolled: 8, completed: 3, rating: 4.5, status: 'Active', type: 'Internal' },
  { id: 'c003', title: 'AWS Solutions Architect', category: 'Cloud', instructor: 'External', duration: '40h', enrolled: 3, completed: 1, rating: 4.8, status: 'Active', type: 'External' },
  { id: 'c004', title: 'Leadership & Communication', category: 'Soft Skills', instructor: 'Meera Joshi', duration: '6h', enrolled: 12, completed: 10, rating: 4.6, status: 'Completed', type: 'Internal' },
  { id: 'c005', title: 'React 19 — New Features', category: 'Technical', instructor: 'Amit Shah', duration: '5h', enrolled: 5, completed: 2, rating: 4.4, status: 'Active', type: 'Internal' },
  { id: 'c006', title: 'Figma Advanced Prototyping', category: 'Design', instructor: 'Neha Gupta', duration: '4h', enrolled: 4, completed: 4, rating: 4.9, status: 'Completed', type: 'Internal' },
];

const myLearning = [
  { course: 'Flutter Advanced — State Management', progress: 75, lastAccessed: '11 Apr', nextLesson: 'BLoC Pattern Deep Dive' },
  { course: 'AWS Solutions Architect', progress: 30, lastAccessed: '09 Apr', nextLesson: 'EC2 & Auto Scaling' },
  { course: 'Agile & Scrum Certification Prep', progress: 50, lastAccessed: '08 Apr', nextLesson: 'Sprint Planning Techniques' },
];

const certifications = [
  { emp: 'Suresh Kumar', cert: 'AWS Certified Developer', issuer: 'Amazon', date: 'Mar 2026', expiry: 'Mar 2029' },
  { emp: 'Anita Rao', cert: 'PMP Certification', issuer: 'PMI', date: 'Jan 2026', expiry: 'Jan 2029' },
  { emp: 'Sanjay Verma', cert: 'Kubernetes Administrator (CKA)', issuer: 'CNCF', date: 'Feb 2026', expiry: 'Feb 2028' },
  { emp: 'Priya Desai', cert: 'Google Flutter Developer', issuer: 'Google', date: 'Apr 2026', expiry: 'Apr 2028' },
];

export default function LearningDevelopmentPage() {
  const [activeTab, setActiveTab] = useState<'courses' | 'mylearning' | 'certifications'>('courses');
  const [search, setSearch] = useState('');

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HRMS / Learning & Development</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Learning & Development</h1>
            <p className="text-sm text-gray-500 mt-0.5">6 active courses · 32 enrolled learners · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('L&D report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/learning/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Add Course</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Courses', value: '6', sub: 'This quarter', color: 'blue', icon: BookOpen },
            { label: 'Total Enrolled', value: '38', sub: 'Across all courses', color: 'green', icon: Users },
            { label: 'Avg Completion', value: '68%', sub: 'Completion rate', color: 'amber', icon: Clock },
            { label: 'Certifications', value: '4', sub: 'This year', color: 'violet', icon: Award },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
              blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100 text-blue-600' },
              green:  { bg: 'bg-green-50',  text: 'text-green-700',  badge: 'bg-green-100 text-green-600' },
              amber:  { bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100 text-amber-600' },
              violet: { bg: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-100 text-violet-600' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['courses', 'mylearning', 'certifications'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'courses' ? 'Course Library' : tab === 'mylearning' ? 'My Learning' : 'Certifications'}
            </button>
          ))}
        </div>

        {/* Course Library */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            <div className="relative max-w-64">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(course => (
                <div key={course.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <BookOpen size={18} className="text-blue-600" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`status-badge text-[10px] ${course.type === 'Internal' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700'}`}>{course.type}</span>
                    </div>
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 leading-tight">{course.title}</h4>
                  <p className="text-[10px] text-gray-400 mt-1">{course.category} · {course.instructor}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Clock size={11} />{course.duration}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Users size={11} />{course.enrolled} enrolled</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Star size={11} className="text-amber-400 fill-amber-400" />{course.rating}</div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-gray-400">Completion</span>
                      <span className="text-[10px] text-gray-500">{course.completed}/{course.enrolled}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(course.completed / course.enrolled) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <Link href={`/hrms/learning/${course.id}`} className="btn-primary text-xs flex-1 text-center flex items-center justify-center gap-1"><Play size={11} /> View Course</Link>
                    <button className="btn-secondary text-xs" onClick={() => toast.success(`Enrolled in ${course.title}`)}>Enroll</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Learning */}
        {activeTab === 'mylearning' && (
          <div className="space-y-4">
            {myLearning.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800">{item.course}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Next: {item.nextLesson}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Last accessed: {item.lastAccessed}</p>
                  </div>
                  <button className="btn-primary text-xs" onClick={() => toast.success(`Resuming ${item.course}`)}><Play size={11} /> Resume</button>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Progress</span>
                    <span className="text-xs font-semibold text-blue-600">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {activeTab === 'certifications' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Certifications</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Add certification form opened')}><Plus size={12} /> Add Certification</button>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Certification', 'Issuer', 'Issued', 'Expiry', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {certifications.map((cert, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 font-medium text-gray-800">{cert.emp}</td>
                    <td className="px-5 py-3 text-sm text-gray-700">{cert.cert}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{cert.issuer}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{cert.date}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{cert.expiry}</td>
                    <td className="px-5 py-3"><span className="status-badge bg-green-50 text-green-700 text-[10px]">Active</span></td>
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
