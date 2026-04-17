'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AddJoinerPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', role: '', department: '', joiningDate: '',
    manager: '', employeeId: '', grade: '', branch: '', employmentType: '', notes: '',
  });

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('New joiner added successfully! Onboarding checklist created.');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/onboarding" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Onboarding / Add New Joiner</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add New Joiner</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Full Name *', field: 'name', type: 'text', placeholder: 'e.g. Rohan Trivedi', required: true },
                { label: 'Email Address *', field: 'email', type: 'email', placeholder: 'rohan@iroid.in', required: true },
                { label: 'Phone Number', field: 'phone', type: 'tel', placeholder: '+91 98765 43210', required: false },
                { label: 'Employee ID', field: 'employeeId', type: 'text', placeholder: 'e.g. EMP-0045', required: false },
              ].map(({ label, field, type, placeholder, required }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
                  <input type={type} required={required} value={(form as Record<string, string>)[field]} onChange={e => update(field, e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder={placeholder} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Job Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Role / Designation *</label>
                <select required value={form.role} onChange={e => update('role', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select role...</option>
                  <option>Flutter Developer</option><option>React Developer</option><option>UI/UX Designer</option>
                  <option>QA Engineer</option><option>DevOps Engineer</option><option>Project Manager</option>
                  <option>Backend Developer</option><option>HR Executive</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Department</label>
                <select value={form.department} onChange={e => update('department', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select department...</option>
                  <option>Engineering</option><option>Design</option><option>Quality</option>
                  <option>Delivery</option><option>Infrastructure</option><option>Human Resources</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Joining Date *</label>
                <input type="date" required value={form.joiningDate} onChange={e => update('joiningDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Reporting Manager</label>
                <select value={form.manager} onChange={e => update('manager', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select manager...</option>
                  <option>Rahul Kapoor</option><option>Meera Joshi</option><option>Suresh Kumar</option><option>Anita Rao</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Grade</label>
                <select value={form.grade} onChange={e => update('grade', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select grade...</option>
                  <option>L1</option><option>L2</option><option>L3</option><option>L4</option><option>L5</option><option>L6</option><option>L7</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Employment Type</label>
                <select value={form.employmentType} onChange={e => update('employmentType', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select type...</option>
                  <option>Full-Time</option><option>Part-Time</option><option>Contract</option><option>Intern</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Branch / Office</label>
                <select value={form.branch} onChange={e => update('branch', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select branch...</option>
                  <option>Ahmedabad HQ</option><option>Surat Office</option><option>Remote</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Notes</label>
              <textarea value={form.notes} onChange={e => update('notes', e.target.value)} rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                placeholder="Any special instructions or notes for onboarding..." />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link href="/hrms/onboarding" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Create Onboarding</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
