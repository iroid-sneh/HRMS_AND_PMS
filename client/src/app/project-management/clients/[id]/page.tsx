'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Building2, Mail, Phone, Globe, MapPin, Edit2, Plus, FolderKanban } from 'lucide-react';
import { toast } from 'sonner';
import { useParams } from 'next/navigation';

const clientData: Record<string, {
  id: string; name: string; contact: string; email: string; phone: string; website: string;
  industry: string; status: string; since: string; location: string; address: string;
  totalValue: string; pendingPayment: string; notes: string;
}> = {
  'cli-001': { id: 'cli-001', name: 'TruckNow Logistics', contact: 'Vikram Nair', email: 'vikram@trucknow.in', phone: '+91 98765 43210', website: 'trucknow.in', industry: 'Logistics', status: 'Active', since: 'Mar 2025', location: 'Mumbai', address: '12th Floor, Bandra Kurla Complex, Mumbai 400051', totalValue: '₹12.4L', pendingPayment: '₹2.1L', notes: 'Long-term client. Prefers weekly status updates via email. Key decision maker is Vikram Nair (CTO).' },
};

const projects = [
  { id: 'proj-001', name: 'TruckNow – Flutter App', status: 'At Risk', progress: 58, value: '₹8.4L', pm: 'Arjun Sharma' },
  { id: 'proj-old-001', name: 'TruckNow Website Redesign', status: 'Completed', progress: 100, value: '₹4.0L', pm: 'Rohan Verma' },
];

const invoices = [
  { id: 'inv-001', number: 'INV-2026-041', date: '01 Apr 2026', amount: '₹2.1L', status: 'Pending', dueDate: '15 Apr 2026', milestone: 'GPS Tracking Module' },
  { id: 'inv-002', number: 'INV-2026-028', date: '01 Mar 2026', amount: '₹1.5L', status: 'Paid', dueDate: '15 Mar 2026', milestone: 'Flutter App – Core Features' },
  { id: 'inv-003', number: 'INV-2026-015', date: '01 Feb 2026', amount: '₹1.8L', status: 'Paid', dueDate: '15 Feb 2026', milestone: 'Backend API Development' },
  { id: 'inv-004', number: 'INV-2026-003', date: '15 Jan 2026', amount: '₹1.0L', status: 'Paid', dueDate: '30 Jan 2026', milestone: 'UI/UX Design' },
];

const communications = [
  { id: 'com-001', date: '10 Apr 2026', type: 'Email', subject: 'Sprint 5 Status Update', by: 'Arjun Sharma', summary: 'Shared weekly progress report. GPS module 50% done.' },
  { id: 'com-002', date: '07 Apr 2026', type: 'Call', subject: 'Budget Review Call', by: 'Arjun Sharma', summary: 'Discussed pending payment and timeline extension.' },
  { id: 'com-003', date: '01 Apr 2026', type: 'Meeting', subject: 'Monthly Review', by: 'Arjun Sharma', summary: 'On-site meeting at client office. Reviewed milestone 4 delivery.' },
  { id: 'com-004', date: '25 Mar 2026', type: 'Email', subject: 'Invoice INV-2026-028 Reminder', by: 'Priya Mehta', summary: 'Payment reminder sent for March invoice.' },
];

export default function ClientDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'invoices' | 'communications'>('overview');
  const client = clientData[(params?.id as string)] || clientData['cli-001'];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Projects' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'communications', label: 'Communications' },
  ] as const;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-start gap-3">
          <Link href="/project-management/clients" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 mt-1"><ArrowLeft size={18} /></Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Building2 size={22} className="text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{client.name}</h1>
                <p className="text-sm text-gray-500">{client.industry} · Client since {client.since}</p>
              </div>
            </div>
          </div>
          <button onClick={() => toast.success(`Editing ${client.name}`)} className="btn-secondary text-sm flex items-center gap-1.5"><Edit2 size={14} /> Edit</button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Projects', value: projects.length, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Projects', value: projects.filter(p => p.status !== 'Completed').length, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Total Value', value: client.totalValue, color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: 'Pending Payment', value: client.pendingPayment, color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-1 px-4 pt-4 border-b border-gray-100 overflow-x-auto">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${activeTab === t.id ? 'text-blue-600 border-b-2 border-blue-600 -mb-px bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-gray-700">Contact Information</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Building2, label: 'Company', value: client.name },
                      { icon: Mail, label: 'Email', value: client.email },
                      { icon: Phone, label: 'Phone', value: client.phone },
                      { icon: Globe, label: 'Website', value: client.website },
                      { icon: MapPin, label: 'Address', value: client.address },
                    ].map(item => (
                      <div key={item.label} className="flex items-start gap-3">
                        <item.icon size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[10px] text-gray-400">{item.label}</p>
                          <p className="text-sm text-gray-700">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-gray-700">Notes</h3>
                  <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-4">{client.notes}</p>
                  <button onClick={() => toast.success('Note saved')} className="btn-secondary text-xs">Edit Notes</button>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <Link href="/project-management/projects/new" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={13} /> New Project</Link>
                </div>
                {projects.map(p => (
                  <div key={p.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-sm">
                    <FolderKanban size={18} className="text-blue-500 flex-shrink-0" />
                    <div className="flex-1">
                      <Link href={`/project-management/projects/${p.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-700">{p.name}</Link>
                      <p className="text-xs text-gray-500 mt-0.5">PM: {p.pm}</p>
                      <div className="mt-2 h-1.5 bg-gray-100 rounded-full w-48">
                        <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${p.status === 'Completed' ? 'bg-green-50 text-green-700' : p.status === 'At Risk' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>{p.status}</span>
                      <p className="text-sm font-bold text-gray-800 mt-1">{p.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'invoices' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <button onClick={() => toast.success('Creating new invoice...')} className="btn-primary text-sm flex items-center gap-1.5"><Plus size={13} /> New Invoice</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        {['Invoice #', 'Date', 'Milestone', 'Amount', 'Due Date', 'Status'].map(h => (
                          <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {invoices.map(inv => (
                        <tr key={inv.id} className="hover:bg-gray-50/50">
                          <td className="px-3 py-3 text-xs font-medium text-blue-600">{inv.number}</td>
                          <td className="px-3 py-3 text-xs text-gray-600">{inv.date}</td>
                          <td className="px-3 py-3 text-xs text-gray-600">{inv.milestone}</td>
                          <td className="px-3 py-3 text-xs font-semibold text-gray-800">{inv.amount}</td>
                          <td className="px-3 py-3 text-xs text-gray-600">{inv.dueDate}</td>
                          <td className="px-3 py-3">
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{inv.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'communications' && (
              <div className="space-y-3">
                <div className="flex justify-end">
                  <button onClick={() => toast.success('Logging communication...')} className="btn-primary text-sm flex items-center gap-1.5"><Plus size={13} /> Log Communication</button>
                </div>
                {communications.map(c => (
                  <div key={c.id} className="flex items-start gap-3 p-4 border border-gray-100 rounded-xl hover:shadow-sm">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${c.type === 'Email' ? 'bg-blue-100 text-blue-700' : c.type === 'Call' ? 'bg-green-100 text-green-700' : 'bg-violet-100 text-violet-700'}`}>
                      {c.type[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{c.subject}</p>
                        <span className="text-xs text-gray-400">{c.date}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">By {c.by} · {c.type}</p>
                      <p className="text-xs text-gray-600 mt-1">{c.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
