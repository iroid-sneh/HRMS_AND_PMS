'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Play, CheckCircle2, Star, Award, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Course {
  id: number;
  title: string;
  provider: string;
  category: string;
  duration: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Not Started' | 'Assigned';
  rating: number;
  dueDate?: string;
  thumbnail: string;
  alt: string;
}

const courses: Course[] = [
{ id: 1, title: 'Advanced TypeScript Patterns', provider: 'Udemy', category: 'Frontend', duration: '12h', progress: 75, status: 'In Progress', rating: 4.8, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1712b5032-1772911535351.png", alt: 'TypeScript code on a dark screen with type annotations' },
{ id: 2, title: 'AWS Solutions Architect – Associate', provider: 'AWS Training', category: 'Cloud', duration: '40h', progress: 65, status: 'In Progress', rating: 4.9, dueDate: 'Jun 30', thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1d2d4e80c-1766864732081.png", alt: 'Cloud infrastructure diagram with AWS services connected' },
{ id: 3, title: 'React 19 – New Features Deep Dive', provider: 'Frontend Masters', category: 'Frontend', duration: '8h', progress: 100, status: 'Completed', rating: 4.7, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_158fffd9f-1775733695525.png", alt: 'React component code displayed on a laptop screen' },
{ id: 4, title: 'Docker & Kubernetes Fundamentals', provider: 'Pluralsight', category: 'DevOps', duration: '20h', progress: 100, status: 'Completed', rating: 4.6, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1d97a9f9b-1772767370602.png", alt: 'Container ship representing Docker containerization concept' },
{ id: 5, title: 'System Design for Developers', provider: 'Educative', category: 'Architecture', duration: '15h', progress: 0, status: 'Assigned', rating: 4.9, dueDate: 'May 31', thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1bb77b4dc-1772717766346.png", alt: 'System architecture diagram with microservices and databases' },
{ id: 6, title: 'PostgreSQL Performance Tuning', provider: 'Udemy', category: 'Backend', duration: '10h', progress: 0, status: 'Not Started', rating: 4.5, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_11e86f5ba-1772716652203.png", alt: 'Database server room with rows of storage equipment' },
{ id: 7, title: 'Agile & Scrum Practitioner', provider: 'Coursera', category: 'Soft Skills', duration: '6h', progress: 100, status: 'Completed', rating: 4.4, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_128cd6996-1772161105479.png", alt: 'Team working together on a sprint board with sticky notes' },
{ id: 8, title: 'GraphQL API Design', provider: 'Apollo', category: 'Backend', duration: '8h', progress: 20, status: 'In Progress', rating: 4.6, thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_13e501002-1772134833512.png", alt: 'API documentation and GraphQL schema on a developer screen' }];


const certifications = [
{ name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Jan 2025', expiry: 'Jan 2028', status: 'Active' },
{ name: 'Scrum Master Certified', issuer: 'Scrum Alliance', date: 'Sep 2024', expiry: 'Sep 2026', status: 'Active' },
{ name: 'Google Cloud Associate', issuer: 'Google', date: 'Mar 2023', expiry: 'Mar 2025', status: 'Expiring Soon' }];


const learningProgress = [
{ month: 'Nov', hours: 8 },
{ month: 'Dec', hours: 12 },
{ month: 'Jan', hours: 15 },
{ month: 'Feb', hours: 10 },
{ month: 'Mar', hours: 18 },
{ month: 'Apr', hours: 6 }];


const statusConfig: Record<string, {color: string;bg: string;}> = {
  Completed: { color: 'text-green-700', bg: 'bg-green-100' },
  'In Progress': { color: 'text-blue-700', bg: 'bg-blue-100' },
  Assigned: { color: 'text-amber-700', bg: 'bg-amber-100' },
  'Not Started': { color: 'text-gray-600', bg: 'bg-gray-100' }
};

const categories = ['All', 'Frontend', 'Backend', 'Cloud', 'DevOps', 'Architecture', 'Soft Skills'];

export default function LearningPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<'courses' | 'certifications'>('courses');

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.provider.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || c.category === category;
    return matchSearch && matchCat;
  });

  const completed = courses.filter((c) => c.status === 'Completed').length;
  const inProgress = courses.filter((c) => c.status === 'In Progress').length;
  const totalHours = courses.filter((c) => c.status === 'Completed').reduce((s, c) => s + parseInt(c.duration), 0);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learning & Development</h1>
            <p className="text-sm text-gray-500 mt-0.5">Your courses, certifications, and learning progress</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
          { label: 'Courses Completed', value: completed, color: 'text-green-700', bg: 'bg-green-50' },
          { label: 'In Progress', value: inProgress, color: 'text-blue-700', bg: 'bg-blue-50' },
          { label: 'Hours Learned', value: `${totalHours}h`, color: 'text-violet-700', bg: 'bg-violet-50' },
          { label: 'Certifications', value: certifications.length, color: 'text-amber-700', bg: 'bg-amber-50' }].
          map((s) =>
          <div key={s.label} className={`rounded-xl p-4 ${s.bg}`}>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          )}
        </div>

        {/* Learning Hours Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Monthly Learning Hours</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={learningProgress} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="hours" fill="#8b5cf6" name="Hours" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['courses', 'certifications'] as const).map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            
              {tab === 'courses' ? 'My Courses' : 'Certifications'}
            </button>
          )}
        </div>

        {activeTab === 'courses' &&
        <>
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) =>
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${category === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                
                    {cat}
                  </button>
              )}
              </div>
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((course) => {
              const cfg = statusConfig[course.status];
              return (
                <div key={course.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="relative">
                      <img src={course.thumbnail} alt={course.alt} className="w-full h-36 object-cover" />
                      <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                        {course.status}
                      </span>
                      {course.dueDate &&
                    <span className="absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                          Due {course.dueDate}
                        </span>
                    }
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-800 leading-snug">{course.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{course.provider} · {course.duration}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star size={11} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs text-gray-600">{course.rating}</span>
                        <span className="text-xs text-gray-400 ml-1">· {course.category}</span>
                      </div>
                      {course.progress > 0 &&
                    <div className="mt-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-gray-400">Progress</span>
                            <span className="text-[10px] font-bold text-gray-600">{course.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                          className={`h-full rounded-full ${course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                          style={{ width: `${course.progress}%` }} />
                        
                          </div>
                        </div>
                    }
                      <button className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-colors ${course.status === 'Completed' ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                        {course.status === 'Completed' ? <><CheckCircle2 size={13} /> View Certificate</> : <><Play size={13} /> {course.progress > 0 ? 'Continue' : 'Start'}</>}
                      </button>
                    </div>
                  </div>);

            })}
            </div>
          </>
        }

        {activeTab === 'certifications' &&
        <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">My Certifications</h3>
            <div className="space-y-3">
              {certifications.map((cert, i) =>
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${cert.status === 'Active' ? 'bg-green-100' : 'bg-amber-100'}`}>
                    <Award size={20} className={cert.status === 'Active' ? 'text-green-600' : 'text-amber-600'} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{cert.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{cert.issuer} · Issued {cert.date} · Expires {cert.expiry}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cert.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {cert.status}
                  </span>
                </div>
            )}
            </div>
          </div>
        }
      </div>
    </AppLayout>);

}