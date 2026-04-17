'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { FileText, Download, Eye, Search, Calendar, DollarSign, FileCheck, BookOpen, Shield, ChevronDown } from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: 'payslip' | 'letter' | 'agreement' | 'policy' | 'tax';
  date: string;
  size: string;
  status: 'available' | 'pending';
}

const documents: Document[] = [
  { id: '1', name: 'Payslip - March 2025', type: 'payslip', date: '01 Apr 2025', size: '245 KB', status: 'available' },
  { id: '2', name: 'Payslip - February 2025', type: 'payslip', date: '01 Mar 2025', size: '238 KB', status: 'available' },
  { id: '3', name: 'Payslip - January 2025', type: 'payslip', date: '01 Feb 2025', size: '241 KB', status: 'available' },
  { id: '4', name: 'Payslip - December 2024', type: 'payslip', date: '01 Jan 2025', size: '239 KB', status: 'available' },
  { id: '5', name: 'Payslip - November 2024', type: 'payslip', date: '01 Dec 2024', size: '235 KB', status: 'available' },
  { id: '6', name: 'Payslip - October 2024', type: 'payslip', date: '01 Nov 2024', size: '237 KB', status: 'available' },
  { id: '7', name: 'Offer Letter', type: 'letter', date: '10 Jan 2022', size: '312 KB', status: 'available' },
  { id: '8', name: 'Appointment Letter', type: 'letter', date: '15 Jan 2022', size: '289 KB', status: 'available' },
  { id: '9', name: 'Increment Letter - 2024', type: 'letter', date: '01 Apr 2024', size: '198 KB', status: 'available' },
  { id: '10', name: 'Promotion Letter - 2023', type: 'letter', date: '01 Oct 2023', size: '201 KB', status: 'available' },
  { id: '11', name: 'Confirmation Letter', type: 'letter', date: '15 Jul 2022', size: '185 KB', status: 'available' },
  { id: '12', name: 'Employment Agreement', type: 'agreement', date: '15 Jan 2022', size: '524 KB', status: 'available' },
  { id: '13', name: 'NDA Agreement', type: 'agreement', date: '15 Jan 2022', size: '312 KB', status: 'available' },
  { id: '14', name: 'Leave Policy 2025', type: 'policy', date: '01 Jan 2025', size: '156 KB', status: 'available' },
  { id: '15', name: 'Work From Home Policy', type: 'policy', date: '01 Jan 2025', size: '134 KB', status: 'available' },
  { id: '16', name: 'Code of Conduct', type: 'policy', date: '01 Jan 2025', size: '289 KB', status: 'available' },
  { id: '17', name: 'Form 16 - FY 2024-25', type: 'tax', date: '15 Jun 2025', size: '—', status: 'pending' },
  { id: '18', name: 'Form 16 - FY 2023-24', type: 'tax', date: '15 Jun 2024', size: '412 KB', status: 'available' },
];

const typeConfig = {
  payslip: { label: 'Payslip', icon: DollarSign, color: 'bg-green-100 text-green-700' },
  letter: { label: 'Letter', icon: FileText, color: 'bg-blue-100 text-blue-700' },
  agreement: { label: 'Agreement', icon: FileCheck, color: 'bg-purple-100 text-purple-700' },
  policy: { label: 'Policy', icon: BookOpen, color: 'bg-amber-100 text-amber-700' },
  tax: { label: 'Tax Document', icon: Shield, color: 'bg-red-100 text-red-700' },
};

const categories = [
  { key: 'all', label: 'All Documents', count: documents.length },
  { key: 'payslip', label: 'Payslips', count: documents.filter(d => d.type === 'payslip').length },
  { key: 'letter', label: 'Letters', count: documents.filter(d => d.type === 'letter').length },
  { key: 'agreement', label: 'Agreements', count: documents.filter(d => d.type === 'agreement').length },
  { key: 'policy', label: 'Policies', count: documents.filter(d => d.type === 'policy').length },
  { key: 'tax', label: 'Tax Documents', count: documents.filter(d => d.type === 'tax').length },
];

export default function TeamMemberDocumentsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState('all');

  const filtered = documents.filter(doc => {
    const matchCat = activeCategory === 'all' || doc.type === activeCategory;
    const matchSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchYear = yearFilter === 'all' || doc.date.includes(yearFilter);
    return matchCat && matchSearch && matchYear;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Documents</h1>
          <p className="text-sm text-gray-500 mt-0.5">Access your payslips, letters, agreements, and policy documents</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-5 gap-4">
          {categories.slice(1).map((cat) => {
            const config = typeConfig[cat.key as keyof typeof typeConfig];
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`bg-white rounded-xl border p-4 text-left transition-all ${
                  activeCategory === cat.key ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${config.color}`}>
                  <config.icon size={18} />
                </div>
                <p className="text-xl font-bold text-gray-900">{cat.count}</p>
                <p className="text-xs text-gray-500 mt-0.5">{cat.label}</p>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="relative">
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeCategory === cat.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Document Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Size</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((doc) => {
                const config = typeConfig[doc.type];
                return (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${config.color}`}>
                          <config.icon size={15} />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${config.color}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <Calendar size={13} className="text-gray-400" />
                        {doc.date}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{doc.size}</td>
                    <td className="px-5 py-3.5">
                      {doc.status === 'available' ? (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-green-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          Available
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        {doc.status === 'available' && (
                          <>
                            <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Preview">
                              <Eye size={15} />
                            </button>
                            <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Download">
                              <Download size={15} />
                            </button>
                          </>
                        )}
                        {doc.status === 'pending' && (
                          <span className="text-xs text-gray-400">Not yet available</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <FileText size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No documents found</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
