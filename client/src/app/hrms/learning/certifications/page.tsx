'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Plus, Download, Award, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const certifications = [
  { id: 'cert-001', emp: 'Suresh Kumar', dept: 'Backend', cert: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', issuedDate: 'Mar 2026', expiryDate: 'Mar 2029', credentialId: 'AWS-DEV-2026-SK', status: 'Active', category: 'Cloud' },
  { id: 'cert-002', emp: 'Anita Rao', dept: 'PM', cert: 'PMP – Project Management Professional', issuer: 'PMI', issuedDate: 'Jan 2026', expiryDate: 'Jan 2029', credentialId: 'PMP-2026-AR', status: 'Active', category: 'Management' },
  { id: 'cert-003', emp: 'Sanjay Verma', dept: 'DevOps', cert: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', issuedDate: 'Feb 2026', expiryDate: 'Feb 2028', credentialId: 'CKA-2026-SV', status: 'Active', category: 'DevOps' },
  { id: 'cert-004', emp: 'Priya Desai', dept: 'Flutter', cert: 'Google Associate Android Developer', issuer: 'Google', issuedDate: 'Apr 2026', expiryDate: 'Apr 2028', credentialId: 'GAAD-2026-PD', status: 'Active', category: 'Mobile' },
  { id: 'cert-005', emp: 'Ravi Patel', dept: 'QA', cert: 'ISTQB Foundation Level', issuer: 'ISTQB', issuedDate: 'Jun 2024', expiryDate: 'Jun 2027', credentialId: 'ISTQB-FL-2024-RP', status: 'Active', category: 'Testing' },
  { id: 'cert-006', emp: 'Meera Joshi', dept: 'HR', cert: 'SHRM Certified Professional (SHRM-CP)', issuer: 'SHRM', issuedDate: 'Sep 2023', expiryDate: 'Sep 2026', credentialId: 'SHRM-CP-2023-MJ', status: 'Expiring Soon', category: 'HR' },
  { id: 'cert-007', emp: 'Amit Shah', dept: 'React', cert: 'Meta React Developer Certificate', issuer: 'Meta / Coursera', issuedDate: 'Nov 2025', expiryDate: 'No Expiry', credentialId: 'META-REACT-2025-AS', status: 'Active', category: 'Frontend' },
];

const trainingSchedule = [
  { id: 'ts-001', title: 'Flutter Advanced — State Management', trainer: 'Suresh Kumar', startDate: '15 Apr 2026', endDate: '22 Apr 2026', enrolled: 6, mode: 'Internal', status: 'Upcoming' },
  { id: 'ts-002', title: 'AWS Solutions Architect Prep', trainer: 'External Trainer', startDate: '20 Apr 2026', endDate: '10 May 2026', enrolled: 3, mode: 'External', status: 'Upcoming' },
  { id: 'ts-003', title: 'Agile & Scrum Fundamentals', trainer: 'Anita Rao', startDate: '01 Apr 2026', endDate: '08 Apr 2026', enrolled: 8, mode: 'Internal', status: 'Completed' },
  { id: 'ts-004', title: 'Leadership & Communication', trainer: 'Meera Joshi', startDate: '10 Apr 2026', endDate: '12 Apr 2026', enrolled: 12, mode: 'Internal', status: 'In Progress' },
  { id: 'ts-005', title: 'React 19 — New Features', trainer: 'Amit Shah', startDate: '25 Apr 2026', endDate: '28 Apr 2026', enrolled: 5, mode: 'Internal', status: 'Upcoming' },
];

const categoryColors: Record<string, string> = {
  Cloud: 'bg-blue-100 text-blue-700',
  Management: 'bg-violet-100 text-violet-700',
  DevOps: 'bg-orange-100 text-orange-700',
  Mobile: 'bg-green-100 text-green-700',
  Testing: 'bg-amber-100 text-amber-700',
  HR: 'bg-pink-100 text-pink-700',
  Frontend: 'bg-cyan-100 text-cyan-700',
};

const statusColors: Record<string, { bg: string; text: string }> = {
  Active: { bg: 'bg-green-50', text: 'text-green-700' },
  'Expiring Soon': { bg: 'bg-amber-50', text: 'text-amber-700' },
  Expired: { bg: 'bg-red-50', text: 'text-red-700' },
  Upcoming: { bg: 'bg-blue-50', text: 'text-blue-700' },
  'In Progress': { bg: 'bg-violet-50', text: 'text-violet-700' },
  Completed: { bg: 'bg-green-50', text: 'text-green-700' },
};

const modeColors: Record<string, string> = {
  Internal: 'bg-blue-100 text-blue-700',
  External: 'bg-orange-100 text-orange-700',
};

export default function CertificationsPage() {
  const [activeTab, setActiveTab] = useState<'certifications' | 'schedule'>('certifications');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ emp: '', cert: '', issuer: '', issuedDate: '', expiryDate: '', credentialId: '' });

  const handleAdd = () => {
    if (!form.emp || !form.cert) { toast.error('Please fill required fields'); return; }
    toast.success('Certification added successfully');
    setShowForm(false);
    setForm({ emp: '', cert: '', issuer: '', issuedDate: '', expiryDate: '', credentialId: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/hrms/learning" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} className="text-gray-500" />
            </Link>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">HRMS / Learning / Certifications</p>
              <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Certifications & Training Schedule</h1>
              <p className="text-sm text-gray-500 mt-0.5">7 certifications · 5 scheduled trainings</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Report exported')}><Download size={14} /> Export</button>
            <button className="btn-primary text-sm" onClick={() => setShowForm(true)}><Plus size={14} /> Add Certification</button>
          </div>
        </div>

        {/* KPI Bento */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Certifications', value: '7', sub: 'Across team', icon: Award, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active', value: '6', sub: 'Valid credentials', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Expiring Soon', value: '1', sub: 'Within 6 months', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Scheduled Trainings', value: '5', sub: 'Apr–May 2026', icon: Calendar, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className={`w-8 h-8 rounded-lg ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon size={16} className={kpi.color} />
                </div>
              </div>
              <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Add Certification</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Employee *</label>
                <input className="input-field text-sm" placeholder="Employee name" value={form.emp} onChange={e => setForm({ ...form, emp: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Certification Name *</label>
                <input className="input-field text-sm" placeholder="e.g. AWS Certified Developer" value={form.cert} onChange={e => setForm({ ...form, cert: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Issuing Organization</label>
                <input className="input-field text-sm" placeholder="e.g. Amazon Web Services" value={form.issuer} onChange={e => setForm({ ...form, issuer: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Credential ID</label>
                <input className="input-field text-sm" placeholder="Credential ID or URL" value={form.credentialId} onChange={e => setForm({ ...form, credentialId: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Issue Date</label>
                <input type="date" className="input-field text-sm" value={form.issuedDate} onChange={e => setForm({ ...form, issuedDate: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Expiry Date</label>
                <input type="date" className="input-field text-sm" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="btn-primary text-sm" onClick={handleAdd}>Add Certification</button>
              <button className="btn-secondary text-sm" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            {(['certifications', 'schedule'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'certifications' ? 'Certifications' : 'Training Schedule'}
              </button>
            ))}
          </div>

          {activeTab === 'certifications' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Employee', 'Certification', 'Issuer', 'Category', 'Issued', 'Expiry', 'Status'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {certifications.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{row.emp}</p>
                        <p className="text-xs text-gray-400">{row.dept}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900 text-sm">{row.cert}</p>
                        <p className="text-xs text-gray-400 font-mono">{row.credentialId}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{row.issuer}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[row.category] || 'bg-gray-100 text-gray-600'}`}>{row.category}</span></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.issuedDate}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.expiryDate}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>
                          {row.status === 'Active' ? <CheckCircle2 size={11} /> : <AlertCircle size={11} />}
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>{['Training', 'Trainer', 'Start Date', 'End Date', 'Enrolled', 'Mode', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {trainingSchedule.map(row => (
                    <tr key={row.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{row.title}</td>
                      <td className="px-4 py-3 text-gray-600">{row.trainer}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.startDate}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.endDate}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.enrolled}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${modeColors[row.mode]}`}>{row.mode}</span></td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[row.status]?.bg} ${statusColors[row.status]?.text}`}>{row.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-xs text-blue-600 hover:underline" onClick={() => toast.success('Enrolled successfully')}>Enroll</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
