'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AddPerformanceReviewPage() {
  const [form, setForm] = useState({
    employee: '', reviewType: '', cycle: '', reviewPeriod: '',
    delivery: '', quality: '', clientSat: '', collaboration: '', learning: '',
    strengths: '', improvements: '', goals: '', overallComments: '',
  });

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Performance review submitted successfully!');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center gap-3">
          <Link href="/hrms/performance" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div>
            <p className="text-xs text-gray-400">HRMS / Performance / Add Review</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Add Performance Review</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Review Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Employee *</label>
                <select required value={form.employee} onChange={e => update('employee', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select employee...</option>
                  <option>Priya Desai</option><option>Amit Shah</option><option>Neha Gupta</option>
                  <option>Ravi Patel</option><option>Kiran Mehta</option><option>Sanjay Verma</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Review Type</label>
                <select value={form.reviewType} onChange={e => update('reviewType', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option value="">Select type...</option>
                  <option>Monthly Review</option><option>Quarterly Review</option>
                  <option>Annual Review</option><option>Probation Review</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Review Cycle</label>
                <input type="text" value={form.cycle} onChange={e => update('cycle', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. April 2026" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Review Period</label>
                <input type="text" value={form.reviewPeriod} onChange={e => update('reviewPeriod', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. 01 Apr - 30 Apr 2026" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">KRA Scores (1–5)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Delivery (30%)', field: 'delivery' },
                { label: 'Quality (25%)', field: 'quality' },
                { label: 'Client Satisfaction (20%)', field: 'clientSat' },
                { label: 'Collaboration (15%)', field: 'collaboration' },
                { label: 'Learning & Growth (10%)', field: 'learning' },
              ].map(({ label, field }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
                  <select value={(form as Record<string, string>)[field]} onChange={e => update(field, e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                    <option value="">Select score...</option>
                    <option value="1">1 — Needs Improvement</option>
                    <option value="2">2 — Below Expectations</option>
                    <option value="3">3 — Meets Expectations</option>
                    <option value="4">4 — Exceeds Expectations</option>
                    <option value="5">5 — Outstanding</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Qualitative Feedback</h2>
            <div className="space-y-4">
              {[
                { label: 'Key Strengths', field: 'strengths', placeholder: 'Highlight key strengths and achievements...' },
                { label: 'Areas for Improvement', field: 'improvements', placeholder: 'Areas where improvement is needed...' },
                { label: 'Goals for Next Cycle', field: 'goals', placeholder: 'Set goals for the next review cycle...' },
                { label: 'Overall Comments', field: 'overallComments', placeholder: 'Overall performance summary...' },
              ].map(({ label, field, placeholder }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
                  <textarea value={(form as Record<string, string>)[field]} onChange={e => update(field, e.target.value)} rows={3}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                    placeholder={placeholder} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link href="/hrms/performance" className="btn-secondary text-sm">Cancel</Link>
            <button type="button" className="btn-secondary text-sm" onClick={() => toast.info('Saved as draft')}>Save Draft</button>
            <button type="submit" className="btn-primary text-sm flex items-center gap-1.5"><Save size={14} /> Submit Review</button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
