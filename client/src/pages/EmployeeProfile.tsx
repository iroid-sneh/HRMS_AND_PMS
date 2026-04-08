import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  FileText,
  Edit2,
  Download } from
'lucide-react';
import { mockEmployees } from '../data/mockData';
export function EmployeeProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const employee = mockEmployees.find((e) => e.id === id) || mockEmployees[0];
  // Calculations
  const joiningDate = new Date(employee.joiningDate);
  const now = new Date();
  // Calculate iRoid Experience in months
  const iroidMonths =
  (now.getFullYear() - joiningDate.getFullYear()) * 12 + (
  now.getMonth() - joiningDate.getMonth());
  const iroidYears = Math.floor(iroidMonths / 12);
  const iroidRemainingMonths = iroidMonths % 12;
  // Total Experience
  const totalMonths = employee.previousExperienceMonths + iroidMonths;
  const totalYears = Math.floor(totalMonths / 12);
  const totalRemainingMonths = totalMonths % 12;
  // Financials (Assuming 22 working days a month, 8 hours a day)
  const daysInMonth = 22;
  const standardHours = 8;
  const dayRate = Math.round(employee.salary / daysInMonth);
  const hourlyRate = Math.round(dayRate / standardHours);
  // Leave calculation
  const totalLeaves = employee.leavesTaken + employee.leavesPending;
  const leavePercentage = employee.leavesTaken / totalLeaves * 100;
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <button
        onClick={() => navigate('/employees')}
        className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm font-medium">
        
        <ArrowLeft className="w-4 h-4" />
        Back to Directory
      </button>

      {/* Header Profile Card */}
      <div className="apple-card p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary to-secondary opacity-10"></div>

        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
          <img
            src={employee.avatar}
            alt={employee.name}
            className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-apple" />
          

          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-primary mb-1">
                  {employee.name}
                </h1>
                <p className="text-lg text-secondary font-medium mb-4">
                  {employee.designation}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                  <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                    <Briefcase className="w-4 h-4" /> {employee.department}
                  </span>
                  <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                    <Mail className="w-4 h-4" /> {employee.email}
                  </span>
                  <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                    <Phone className="w-4 h-4" /> {employee.phone}
                  </span>
                </div>
              </div>

              <button className="apple-btn-secondary flex items-center gap-2">
                <Edit2 className="w-4 h-4" /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Stats */}
        <div className="space-y-8">
          {/* Experience Card */}
          <div className="apple-card p-6 bg-gradient-to-br from-white to-alice/50">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Experience
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-sm text-text-muted mb-1">Total Experience</p>
                <p className="text-2xl font-bold text-primary">
                  {totalYears}{' '}
                  <span className="text-base font-medium text-text-muted">
                    yrs
                  </span>{' '}
                  {totalRemainingMonths}{' '}
                  <span className="text-base font-medium text-text-muted">
                    mos
                  </span>
                </p>
              </div>

              <div className="h-px bg-gray-100 w-full" />

              <div>
                <p className="text-sm text-text-muted mb-1">iRoid Experience</p>
                <p className="text-2xl font-bold text-secondary">
                  {iroidYears}{' '}
                  <span className="text-base font-medium text-text-muted">
                    yrs
                  </span>{' '}
                  {iroidRemainingMonths}{' '}
                  <span className="text-base font-medium text-text-muted">
                    mos
                  </span>
                </p>
                <p className="text-xs text-text-muted mt-2 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Joined{' '}
                  {joiningDate.toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Financials Card */}
          <div className="apple-card p-6">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6 flex items-center gap-2">
              <DollarSign className="w-4 h-4" /> Financial Rates
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <p className="text-xs text-text-muted mb-1">Current Day Rate</p>
                <p className="text-xl font-bold text-primary">${dayRate}</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <p className="text-xs text-text-muted mb-1">Hourly Rate</p>
                <p className="text-xl font-bold text-primary">${hourlyRate}</p>
              </div>
            </div>
            <p className="text-[10px] text-text-light mt-4 text-center">
              Auto-calculated based on standard 22-day month
            </p>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Leave Balance */}
          <div className="apple-card p-6">
            <h3 className="text-lg font-semibold text-primary mb-6">
              Leave Balance
            </h3>

            <div className="flex items-center gap-8">
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 36 36">
                  
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#ebf2fa"
                    strokeWidth="3" />
                  
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#427aa1"
                    strokeWidth="3"
                    strokeDasharray={`${leavePercentage}, 100`} />
                  
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {employee.leavesPending}
                  </span>
                  <span className="text-[10px] uppercase text-text-muted font-semibold tracking-wider">
                    Pending
                  </span>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                  <p className="text-sm text-blue-600 font-medium mb-1">
                    Leaves Taken
                  </p>
                  <p className="text-2xl font-bold text-blue-800">
                    {employee.leavesTaken}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-sm text-gray-600 font-medium mb-1">
                    Total Quota
                  </p>
                  <p className="text-2xl font-bold text-gray-800">
                    {totalLeaves}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="apple-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-primary">
                Official Documents
              </h3>
              <button className="text-sm text-secondary font-medium hover:text-primary transition-colors">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {[
              {
                name: 'Employment Agreement.pdf',
                date: 'Jan 15, 2023',
                size: '2.4 MB'
              },
              {
                name: 'ID Proof (Aadhar).jpg',
                date: 'Jan 10, 2023',
                size: '1.1 MB'
              },
              {
                name: 'Offer Letter.pdf',
                date: 'Dec 20, 2022',
                size: '800 KB'
              }].
              map((doc, i) =>
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors group cursor-pointer">
                
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-alice rounded-lg text-primary">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-primary group-hover:text-secondary transition-colors">
                        {doc.name}
                      </p>
                      <p className="text-xs text-text-muted">
                        Uploaded {doc.date} • {doc.size}
                      </p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-primary transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

}