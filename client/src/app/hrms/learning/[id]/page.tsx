'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Play, BookOpen, Users, Star, Clock, CheckCircle2, Plus } from 'lucide-react';
import { toast } from 'sonner';

const course = {
  id: 'c001', title: 'Flutter Advanced — State Management', category: 'Technical',
  instructor: 'Suresh Kumar', duration: '8h', enrolled: 6, completed: 4, rating: 4.7,
  status: 'Active', type: 'Internal',
  description: 'Deep dive into Flutter state management patterns including BLoC, Provider, Riverpod, and GetX. Learn when to use each pattern and best practices for scalable Flutter apps.',
  objectives: ['Understand BLoC architecture', 'Implement Provider pattern', 'Use Riverpod for complex state', 'Apply GetX for reactive programming'],
  modules: [
    { id: 'm1', title: 'Introduction to State Management', duration: '45m', completed: true },
    { id: 'm2', title: 'Provider Pattern Deep Dive', duration: '60m', completed: true },
    { id: 'm3', title: 'BLoC Architecture', duration: '90m', completed: true },
    { id: 'm4', title: 'BLoC Pattern Deep Dive', duration: '75m', completed: false },
    { id: 'm5', title: 'Riverpod — Modern State Management', duration: '60m', completed: false },
    { id: 'm6', title: 'GetX for Reactive Programming', duration: '45m', completed: false },
    { id: 'm7', title: 'Choosing the Right Pattern', duration: '30m', completed: false },
    { id: 'm8', title: 'Final Project & Assessment', duration: '45m', completed: false },
  ],
};

const enrolledLearners = [
  { name: 'Priya Desai', progress: 75, lastAccessed: '11 Apr' },
  { name: 'Amit Shah', progress: 50, lastAccessed: '10 Apr' },
  { name: 'Kiran Mehta', progress: 100, lastAccessed: '09 Apr' },
  { name: 'Divya Singh', progress: 100, lastAccessed: '08 Apr' },
  { name: 'Ravi Patel', progress: 25, lastAccessed: '07 Apr' },
  { name: 'Sanjay Verma', progress: 0, lastAccessed: 'Not started' },
];

export default function CourseDetailPage() {
  const [activeTab, setActiveTab] = useState<'content' | 'learners' | 'reviews'>('content');
  const completedModules = course.modules.filter(m => m.completed).length;
  const progress = Math.round((completedModules / course.modules.length) * 100);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-3">
          <Link href="/hrms/learning" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Learning & Development / Course</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{course.title}</h1>
          </div>
          <button className="btn-primary text-sm" onClick={() => toast.success('Resuming course...')}><Play size={14} /> Resume Course</button>
        </div>

        {/* Course Header */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <BookOpen size={28} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{course.category} · {course.type} · by {course.instructor}</p>
                  <p className="text-sm text-gray-600 mt-2 max-w-2xl">{course.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Clock size={12} />{course.duration}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Users size={12} />{course.enrolled} enrolled</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Star size={12} className="text-amber-400 fill-amber-400" />{course.rating}</div>
                    <span className="status-badge bg-green-50 text-green-700 text-[10px]">{course.status}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600" style={{ fontFamily: 'Plus Jakarta Sans' }}>{progress}%</div>
                  <p className="text-xs text-gray-500">Your Progress</p>
                  <div className="w-24 bg-gray-100 rounded-full h-2 mt-2">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['content', 'learners', 'reviews'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'content' ? 'Course Content' : tab === 'learners' ? 'Enrolled Learners' : 'Reviews'}
            </button>
          ))}
        </div>

        {/* Course Content */}
        {activeTab === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Course Modules</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {course.modules.map((module, i) => (
                  <div key={module.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${module.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
                      {module.completed ? <CheckCircle2 size={14} className="text-green-600" /> : <span className="text-xs text-gray-500">{i + 1}</span>}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm ${module.completed ? 'text-gray-500 line-through' : 'text-gray-700'}`}>{module.title}</p>
                    </div>
                    <span className="text-xs text-gray-400">{module.duration}</span>
                    {!module.completed && (
                      <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Starting: ${module.title}`)}>Start</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Learning Objectives</h3>
              <div className="space-y-2">
                {course.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-600">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Learners */}
        {activeTab === 'learners' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>Enrolled Learners ({enrolledLearners.length})</h3>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Learner', 'Progress', 'Last Accessed', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {enrolledLearners.map((l, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[10px] font-semibold">{l.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-800">{l.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${l.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${l.progress}%` }} />
                        </div>
                        <span className="text-xs text-gray-500">{l.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-500">{l.lastAccessed}</td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${l.progress === 100 ? 'bg-green-50 text-green-700' : l.progress === 0 ? 'bg-gray-100 text-gray-600' : 'bg-blue-50 text-blue-700'}`}>
                        {l.progress === 100 ? 'Completed' : l.progress === 0 ? 'Not Started' : 'In Progress'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">Course Reviews</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Add review form opened')}><Plus size={12} /> Add Review</button>
            </div>
            {[
              { name: 'Priya Desai', rating: 5, comment: 'Excellent course! The BLoC section was very detailed and practical.', date: '10 Apr' },
              { name: 'Kiran Mehta', rating: 4, comment: 'Great content. Would love more real-world project examples.', date: '09 Apr' },
              { name: 'Divya Singh', rating: 5, comment: 'Best Flutter course I have taken. Suresh explains concepts very clearly.', date: '08 Apr' },
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-semibold">{review.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{review.name}</p>
                      <p className="text-[10px] text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(s => <Star key={s} size={13} className={s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />)}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
