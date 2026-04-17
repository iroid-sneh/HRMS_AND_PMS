'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { toast } from 'sonner';

export default function AddEmployeePage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', role: '', department: '', grade: '',
    branch: '', employmentType: '', joiningDate: '', reportingTo: '',
    employeeId: '', pan: '', aadhaar: '', bankAccount: '', ifsc: '',
    address: '', emergencyContact: '', emergencyPhone: '',
  });

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Employee added successfully!');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/employees" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Employee Directory / Add Employee</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add New Employee</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Full Name *', field: 'name', type: 'text', placeholder: 'e.g. Priya Desai', required: true },
                { label: 'Email Address *', field: 'email', type: 'email', placeholder: 'priya@iroid.in', required: true },
                { label: 'Phone Number', field: 'phone', type: 'tel', placeholder: '+91 98765 43210', required: false },
                { label: 'Employee ID', field: 'employeeId', type: 'text', placeholder: 'e.g. EMP-0013', required: false },
                { label: 'PAN Number', field: 'pan', type: 'text', placeholder: 'ABCDE1234F', required: false },
                { label: 'Aadhaar Number', field: 'aadhaar', type: 'text', placeholder: '1234 5678 9012', required: false },
              ].map(({ label, field, type, placeholder, required }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
                  <input type={type} required={required} value={(form as Record<string, string>)[field]} onChange={e => update(field, e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder={placeholder} />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Address</label>
                <textarea value={form.address} onChange={e => update('address', e.target.value)} rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                  placeholder="Full residential address..." />
              </div>
            </div>
          </div>

          {/* Job Details */}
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
                  <option>Backend Developer</option><option>HR Executive</option><option>Tech Lead</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Department</label>
                <select value={form.department} onChange={e => update('department', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select department...</option>
                  <option>Engineering</option><option>Design</option><option>Quality</option>
                  <option>Delivery</option><option>Infrastructure</option><option>Human Resources</option><option>Management</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Grade</label>
                <select value={form.grade} onChange={e => update('grade', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select grade...</option>
                  {['L1','L2','L3','L4','L5','L6','L7'].map(g => <option key={g}>{g}</option>)}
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
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Joining Date</label>
                <input type="date" value={form.joiningDate} onChange={e => update('joiningDate', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Branch / Office</label>
                <select value={form.branch} onChange={e => update('branch', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select branch...</option>
                  <option>Ahmedabad HQ</option><option>Surat Office</option><option>Remote</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Reporting Manager</label>
                <select value={form.reportingTo} onChange={e => update('reportingTo', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select manager...</option>
                  <option>Rahul Kapoor</option><option>Meera Joshi</option><option>Suresh Kumar</option><option>Anita Rao</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Bank Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Bank Account Number</label>
                <input type="text" value={form.bankAccount} onChange={e => update('bankAccount', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="Account number" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">IFSC Code</label>
                <input type="text" value={form.ifsc} onChange={e => update('ifsc', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. HDFC0001234" />
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Documents</h2>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer" onClick={() => toast.info('File upload dialog opened')}>
              <Upload size={24} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm font-medium text-gray-600">Upload documents</p>
              <p className="text-xs text-gray-400 mt-1">ID proof, certificates, offer letter (PDF, JPG up to 5MB each)</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link href="/hrms/employees" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Save Employee</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
