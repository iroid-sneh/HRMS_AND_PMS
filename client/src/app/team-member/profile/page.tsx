'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, X, Camera, CheckCircle, AlertCircle, FileText, Shield, Heart, Briefcase, ChevronRight } from 'lucide-react';

interface PersonalDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  bloodGroup: string;
}

const initialDetails: PersonalDetails = {
  firstName: 'Arjun',
  lastName: 'Mehta',
  email: 'arjun.mehta@iroid.com',
  phone: '+91 98765 43210',
  dob: '1995-06-15',
  gender: 'Male',
  address: '42, Shanti Nagar, Sector 12',
  city: 'Pune',
  state: 'Maharashtra',
  pincode: '411001',
  emergencyName: 'Priya Mehta',
  emergencyPhone: '+91 98765 11111',
  emergencyRelation: 'Spouse',
  bloodGroup: 'B+',
};

const profileSections = [
  { label: 'Personal Details', icon: User, completed: true },
  { label: 'Official Details', icon: Briefcase, completed: true },
  { label: 'Bank & Statutory', icon: Shield, completed: false },
  { label: 'Emergency Contact', icon: Heart, completed: true },
  { label: 'Documents Uploaded', icon: FileText, completed: false },
];

const officialDetails = [
  { label: 'Employee ID', value: 'EMP-2024-042' },
  { label: 'Department', value: 'Engineering' },
  { label: 'Designation', value: 'Senior Developer' },
  { label: 'Reporting Manager', value: 'Vikram Singh' },
  { label: 'Date of Joining', value: '15 Jan 2022' },
  { label: 'Employment Type', value: 'Full-Time' },
  { label: 'Work Location', value: 'Pune HQ' },
  { label: 'Grade', value: 'L3' },
];

export default function TeamMemberProfilePage() {
  const [details, setDetails] = useState<PersonalDetails>(initialDetails);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PersonalDetails>(initialDetails);
  const [activeTab, setActiveTab] = useState<'personal' | 'official' | 'bank'>('personal');
  const [saved, setSaved] = useState(false);

  const completedCount = profileSections.filter(s => s.completed).length;
  const completionPct = Math.round((completedCount / profileSections.length) * 100);

  const handleSave = () => {
    setDetails(draft);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = () => {
    setDraft(details);
    setEditing(false);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">My Profile</h1>
            <p className="text-sm text-gray-500 mt-0.5">View and update your personal information</p>
          </div>
          {saved && (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
              <CheckCircle size={16} />
              Changes saved successfully
            </div>
          )}
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left: Profile Card */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            {/* Avatar Card */}
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
              <div className="relative inline-block">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto">
                  <span className="text-white text-3xl font-bold">AM</span>
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50">
                  <Camera size={14} className="text-gray-600" />
                </button>
              </div>
              <h2 className="mt-4 text-lg font-bold text-gray-900">{details.firstName} {details.lastName}</h2>
              <p className="text-sm text-gray-500">Senior Developer</p>
              <p className="text-xs text-gray-400 mt-1">EMP-2024-042 · Engineering</p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Active</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">Full-Time</span>
              </div>
            </div>

            {/* Profile Completion */}
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900">Profile Completion</h3>
                <span className="text-sm font-bold text-blue-600">{completionPct}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <div className="space-y-2">
                {profileSections.map((section) => (
                  <div key={section.label} className="flex items-center gap-3">
                    {section.completed ? (
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle size={16} className="text-amber-400 flex-shrink-0" />
                    )}
                    <span className={`text-xs ${section.completed ? 'text-gray-600' : 'text-amber-600 font-medium'}`}>
                      {section.label}
                    </span>
                    {!section.completed && (
                      <ChevronRight size={12} className="text-amber-400 ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-gray-900">Quick Info</h3>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={15} className="text-gray-400" />
                <span className="truncate">{details.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={15} className="text-gray-400" />
                <span>{details.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={15} className="text-gray-400" />
                <span>{details.city}, {details.state}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar size={15} className="text-gray-400" />
                <span>DOB: {new Date(details.dob).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Heart size={15} className="text-gray-400" />
                <span>Blood Group: {details.bloodGroup}</span>
              </div>
            </div>
          </div>

          {/* Right: Detail Tabs */}
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-white rounded-xl border border-gray-100">
              {/* Tabs */}
              <div className="flex border-b border-gray-100">
                {[
                  { key: 'personal', label: 'Personal Details', icon: User },
                  { key: 'official', label: 'Official Details', icon: Briefcase },
                  { key: 'bank', label: 'Bank & Statutory', icon: Shield },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as 'personal' | 'official' | 'bank')}
                    className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab.key
                        ? 'border-blue-600 text-blue-600' :'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon size={15} />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === 'personal' && (
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-sm font-semibold text-gray-900">Personal Information</h3>
                      {!editing ? (
                        <button
                          onClick={() => { setEditing(true); setDraft(details); }}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50"
                        >
                          <Edit2 size={14} />
                          Edit
                        </button>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={handleCancel}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50"
                          >
                            <X size={14} />
                            Cancel
                          </button>
                          <button
                            onClick={handleSave}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                          >
                            <Save size={14} />
                            Save Changes
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'First Name', key: 'firstName' as keyof PersonalDetails },
                        { label: 'Last Name', key: 'lastName' as keyof PersonalDetails },
                        { label: 'Email Address', key: 'email' as keyof PersonalDetails, disabled: true },
                        { label: 'Phone Number', key: 'phone' as keyof PersonalDetails },
                        { label: 'Date of Birth', key: 'dob' as keyof PersonalDetails, type: 'date' },
                        { label: 'Gender', key: 'gender' as keyof PersonalDetails, disabled: true },
                        { label: 'Blood Group', key: 'bloodGroup' as keyof PersonalDetails },
                        { label: 'Address', key: 'address' as keyof PersonalDetails },
                        { label: 'City', key: 'city' as keyof PersonalDetails },
                        { label: 'State', key: 'state' as keyof PersonalDetails },
                        { label: 'Pincode', key: 'pincode' as keyof PersonalDetails },
                      ].map((field) => (
                        <div key={field.key} className={field.key === 'address' ? 'col-span-2' : ''}>
                          <label className="block text-xs font-medium text-gray-500 mb-1">{field.label}</label>
                          {editing && !field.disabled ? (
                            <input
                              type={field.type || 'text'}
                              value={draft[field.key]}
                              onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          ) : (
                            <div className={`px-3 py-2 text-sm rounded-lg ${field.disabled ? 'bg-gray-50 text-gray-400' : 'bg-gray-50 text-gray-800'}`}>
                              {details[field.key] || '—'}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-gray-100">
                      <h4 className="text-sm font-semibold text-gray-900 mb-4">Emergency Contact</h4>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { label: 'Contact Name', key: 'emergencyName' as keyof PersonalDetails },
                          { label: 'Phone', key: 'emergencyPhone' as keyof PersonalDetails },
                          { label: 'Relation', key: 'emergencyRelation' as keyof PersonalDetails },
                        ].map((field) => (
                          <div key={field.key}>
                            <label className="block text-xs font-medium text-gray-500 mb-1">{field.label}</label>
                            {editing ? (
                              <input
                                type="text"
                                value={draft[field.key]}
                                onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}
                                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            ) : (
                              <div className="px-3 py-2 text-sm bg-gray-50 text-gray-800 rounded-lg">{details[field.key]}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'official' && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-5">Official Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {officialDetails.map((item) => (
                        <div key={item.label} className="bg-gray-50 rounded-lg p-4">
                          <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                          <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-amber-50 border border-amber-100 rounded-lg">
                      <p className="text-xs text-amber-700 font-medium">
                        Official details can only be updated by HR. Please raise a helpdesk ticket for any changes.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'bank' && (
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-sm font-semibold text-gray-900">Bank & Statutory Details</h3>
                      <span className="flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full font-medium">
                        <AlertCircle size={13} />
                        Pending Update
                      </span>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: 'Bank Name', value: 'HDFC Bank', editable: false },
                        { label: 'Account Number', value: '****  ****  4521', editable: false },
                        { label: 'IFSC Code', value: 'HDFC0001234', editable: false },
                        { label: 'PAN Number', value: 'ABCDE1234F', editable: false },
                        { label: 'Aadhaar Number', value: 'XXXX XXXX 5678', editable: false },
                        { label: 'PF Account Number', value: 'Not Linked', editable: true },
                        { label: 'UAN Number', value: 'Not Linked', editable: true },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50">
                          <div>
                            <p className="text-xs text-gray-500">{item.label}</p>
                            <p className={`text-sm font-medium mt-0.5 ${item.value === 'Not Linked' ? 'text-amber-500' : 'text-gray-900'}`}>
                              {item.value}
                            </p>
                          </div>
                          {item.editable && (
                            <button className="text-xs text-blue-600 font-medium hover:underline">Update</button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <p className="text-xs text-blue-700">
                        Bank and statutory details are sensitive. Changes require HR approval and may take 2-3 business days.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
