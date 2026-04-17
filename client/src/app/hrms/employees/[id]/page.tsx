'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Edit2, Star, FileText, Award, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const employee = {
  id: 'emp-003', name: 'Suresh Kumar', role: 'Tech Lead', dept: 'Engineering',
  branch: 'Ahmedabad HQ', email: 'suresh.k@iroid.in', phone: '+91 98765 00003',
  status: 'Active', joinDate: '10 Jun 2021', grade: 'L6', type: 'Full-Time',
  reportingTo: 'Rahul Kapoor', avatar: 'SK', color: 'from-green-500 to-green-700',
  employeeId: 'EMP-0003', pan: 'ABCDE1234F', address: '42, Satellite Road, Ahmedabad - 380015',
  emergencyContact: 'Sunita Kumar', emergencyPhone: '+91 98765 11111',
  skills: ['React', 'Node.js', 'Flutter', 'AWS', 'PostgreSQL', 'Docker', 'Agile'],
  education: 'B.Tech Computer Science, NIT Surat (2018)',
  bio: 'Experienced tech lead with 6+ years in full-stack development. Leads a team of 8 engineers.',
};

const leaveBalance = [
  { type: 'Casual Leave', total: 12, used: 4, remaining: 8 },
  { type: 'Sick Leave', total: 12, used: 2, remaining: 10 },
  { type: 'Earned Leave', total: 18, used: 6, remaining: 12 },
  { type: 'Comp Off', total: 3, used: 1, remaining: 2 },
];

const recentAttendance = [
  { date: '12 Apr', checkIn: '09:00 AM', checkOut: '06:30 PM', hours: '9h 30m', status: 'Present' },
  { date: '11 Apr', checkIn: '09:15 AM', checkOut: '06:00 PM', hours: '8h 45m', status: 'Present' },
  { date: '10 Apr', checkIn: '09:05 AM', checkOut: '07:00 PM', hours: '9h 55m', status: 'Present' },
  { date: '09 Apr', checkIn: '—', checkOut: '—', hours: '—', status: 'On Leave' },
  { date: '08 Apr', checkIn: '09:20 AM', checkOut: '06:15 PM', hours: '8h 55m', status: 'Present' },
];

const documents = [
  { name: 'Offer Letter', date: '10 Jun 2021', type: 'PDF' },
  { name: 'Appointment Letter', date: '10 Jun 2021', type: 'PDF' },
  { name: 'PAN Card', date: '10 Jun 2021', type: 'JPG' },
  { name: 'Aadhaar Card', date: '10 Jun 2021', type: 'JPG' },
];

export default function EmployeeDetailPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'leave' | 'documents' | 'performance'>('overview');

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-3">
          <Link href="/hrms/employees" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"><ArrowLeft size={18} /></Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Employee Directory / Profile</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{employee.name}</h1>
          </div>
          <button className="btn-secondary text-sm" onClick={() => toast.success('Edit employee opened')}><Edit2 size={14} /> Edit Profile</button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start gap-5">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${employee.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xl font-semibold">{employee.avatar}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{employee.name}</h2>
                  <p className="text-sm text-gray-500">{employee.role} · {employee.dept}</p>
                  <p className="text-xs text-gray-400 mt-1">{employee.bio}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Mail size={12} />{employee.email}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><Phone size={12} />{employee.phone}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500"><MapPin size={12} />{employee.branch}</div>
                  </div>
                </div>
                <span className="status-badge bg-green-50 text-green-700">{employee.status}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4 pt-4 border-t border-gray-50">
                {[
                  { label: 'Employee ID', value: employee.employeeId },
                  { label: 'Grade', value: employee.grade },
                  { label: 'Type', value: employee.type },
                  { label: 'Joining Date', value: employee.joinDate },
                  { label: 'Reporting To', value: employee.reportingTo },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit flex-wrap">
          {(['overview', 'attendance', 'leave', 'documents', 'performance'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {employee.skills.map(skill => <span key={skill} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">{skill}</span>)}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Personal Details</h3>
              <div className="space-y-2">
                <div><p className="text-xs text-gray-400">Education</p><p className="text-sm text-gray-700 mt-0.5">{employee.education}</p></div>
                <div><p className="text-xs text-gray-400">Address</p><p className="text-sm text-gray-700 mt-0.5">{employee.address}</p></div>
                <div><p className="text-xs text-gray-400">Emergency Contact</p><p className="text-sm text-gray-700 mt-0.5">{employee.emergencyContact} · {employee.emergencyPhone}</p></div>
              </div>
            </div>
          </div>
        )}

        {/* Attendance */}
        {activeTab === 'attendance' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">Recent Attendance</h3>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-50 bg-gray-50/50">
                {['Date', 'Check In', 'Check Out', 'Hours', 'Status'].map(h => <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>)}
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {recentAttendance.map((a, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 text-sm text-gray-700">{a.date}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{a.checkIn}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{a.checkOut}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{a.hours}</td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${a.status === 'Present' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Leave */}
        {activeTab === 'leave' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {leaveBalance.map((lb, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-700">{lb.type}</h4>
                  <span className="text-xs text-gray-500">{lb.remaining} remaining</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(lb.used / lb.total) * 100}%` }} />
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Used: {lb.used}</span>
                  <span>Total: {lb.total}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Documents */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Documents</h3>
              <button className="btn-primary text-xs" onClick={() => toast.success('Upload dialog opened')}>Upload Document</button>
            </div>
            <div className="space-y-2">
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center"><FileText size={14} className="text-blue-600" /></div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{doc.name}</p>
                      <p className="text-[10px] text-gray-400">{doc.type} · Uploaded {doc.date}</p>
                    </div>
                  </div>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium" onClick={() => toast.success(`Downloading ${doc.name}`)}>Download</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance */}
        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">KRA Scores — April 2026</h3>
              <div className="space-y-3">
                {[
                  { kra: 'Delivery', score: 4.8, weight: '30%' },
                  { kra: 'Quality', score: 4.7, weight: '25%' },
                  { kra: 'Client Satisfaction', score: 4.6, weight: '20%' },
                  { kra: 'Collaboration', score: 4.8, weight: '15%' },
                  { kra: 'Learning & Growth', score: 4.7, weight: '10%' },
                ].map((k, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">{k.kra} <span className="text-gray-400">({k.weight})</span></span>
                      <div className="flex items-center gap-1"><Star size={11} className="text-amber-400 fill-amber-400" /><span className="text-xs font-semibold text-gray-700">{k.score}</span></div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${(k.score / 5) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Awards & Recognition</h3>
              <div className="space-y-3">
                {[
                  { award: 'Employee of the Month', date: 'March 2026', icon: Award },
                  { award: 'Best Team Lead', date: 'Q4 2025', icon: Star },
                  { award: 'Innovation Award', date: 'Q3 2025', icon: TrendingUp },
                ].map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                      <Icon size={16} className="text-amber-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">{a.award}</p>
                        <p className="text-[10px] text-gray-400">{a.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
