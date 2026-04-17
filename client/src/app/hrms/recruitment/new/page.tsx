'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { toast } from 'sonner';

export default function AddCandidatePage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', role: '', department: '', experience: '',
    currentSalary: '', expectedSalary: '', noticePeriod: '', source: '',
    location: '', skills: '', linkedIn: '', notes: '', stage: 'Applied',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Candidate added successfully!');
  };

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/recruitment" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Recruitment / Add Candidate</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add New Candidate</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name *</label>
                <input type="text" required value={form.name} onChange={e => update('name', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. Priya Sharma" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address *</label>
                <input type="email" required value={form.email} onChange={e => update('email', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="priya@example.com" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Phone Number</label>
                <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Current Location</label>
                <input type="text" value={form.location} onChange={e => update('location', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="Ahmedabad, Gujarat" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">LinkedIn Profile</label>
                <input type="url" value={form.linkedIn} onChange={e => update('linkedIn', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="https://linkedin.com/in/..." />
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Job Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Applied Role *</label>
                <select required value={form.role} onChange={e => update('role', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select role...</option>
                  <option>Flutter Developer</option>
                  <option>React Developer</option>
                  <option>UI/UX Designer</option>
                  <option>QA Engineer</option>
                  <option>DevOps Engineer</option>
                  <option>Project Manager</option>
                  <option>Backend Developer</option>
                  <option>iOS Developer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Department</label>
                <select value={form.department} onChange={e => update('department', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select department...</option>
                  <option>Engineering</option>
                  <option>Design</option>
                  <option>Quality</option>
                  <option>Delivery</option>
                  <option>Infrastructure</option>
                  <option>Human Resources</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Total Experience</label>
                <input type="text" value={form.experience} onChange={e => update('experience', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. 3 years" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Notice Period</label>
                <select value={form.noticePeriod} onChange={e => update('noticePeriod', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select...</option>
                  <option>Immediate</option>
                  <option>15 days</option>
                  <option>30 days</option>
                  <option>45 days</option>
                  <option>60 days</option>
                  <option>90 days</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Current CTC</label>
                <input type="text" value={form.currentSalary} onChange={e => update('currentSalary', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. ₹8L" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Expected CTC</label>
                <input type="text" value={form.expectedSalary} onChange={e => update('expectedSalary', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. ₹10L" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Source</label>
                <select value={form.source} onChange={e => update('source', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select source...</option>
                  <option>LinkedIn</option>
                  <option>Naukri</option>
                  <option>Indeed</option>
                  <option>Referral</option>
                  <option>Company Website</option>
                  <option>Campus Placement</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Pipeline Stage</label>
                <select value={form.stage} onChange={e => update('stage', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option>Applied</option>
                  <option>Screening</option>
                  <option>Practical</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Hired</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Key Skills</label>
              <input type="text" value={form.skills} onChange={e => update('skills', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. Flutter, Dart, Firebase, REST APIs" />
            </div>
          </div>

          {/* Resume Upload */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Resume & Documents</h2>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer" onClick={() => toast.info('File upload dialog opened')}>
              <Upload size={24} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm font-medium text-gray-600">Click to upload resume</p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX up to 5MB</p>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Internal Notes</h2>
            <textarea value={form.notes} onChange={e => update('notes', e.target.value)} rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              placeholder="Add any internal notes about this candidate..." />
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link href="/hrms/recruitment" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5">
              <Save size={14} /> Save Candidate
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
