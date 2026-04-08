import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  X,
  Clock } from
'lucide-react';
import { mockLeaves } from '../data/mockData';
export function LeavePortal() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // April 2026 based on mock data
  const [selectedDates, setSelectedDates] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();
  const prevMonth = () =>
  setCurrentDate(
    new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
  );
  const nextMonth = () =>
  setCurrentDate(
    new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
  );
  const handleMouseDown = (day: number) => {
    setIsDragging(true);
    setSelectedDates([day]);
  };
  const handleMouseEnter = (day: number) => {
    if (isDragging) {
      const start = selectedDates[0];
      const min = Math.min(start, day);
      const max = Math.max(start, day);
      const newSelection = [];
      for (let i = min; i <= max; i++) {
        newSelection.push(i);
      }
      setSelectedDates(newSelection);
    }
  };
  const handleMouseUp = () => {
    setIsDragging(false);
  };
  // Check if a day has a leave
  const getLeaveForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return mockLeaves.find((l) => {
      const start = new Date(l.startDate).getTime();
      const end = new Date(l.endDate).getTime();
      const current = new Date(dateStr).getTime();
      return current >= start && current <= end;
    });
  };
  const getLeaveColor = (type: string, status: string) => {
    if (status === 'Pending')
    return 'bg-amber-100 text-amber-800 border-amber-200';
    switch (type) {
      case 'Sick':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Casual':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Privilege':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  return (
    <div
      className="p-8 max-w-7xl mx-auto h-full flex flex-col"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}>
      
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">Leave Portal</h1>
          <p className="text-text-muted">
            Manage employee time off and holidays.
          </p>
        </div>
        <button className="apple-btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Apply Leave
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        {/* Calendar Section */}
        <div className="lg:col-span-2 apple-card flex flex-col">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white">
            <h2 className="text-xl font-semibold text-primary flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-secondary" />
              {currentDate.toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric'
              })}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="p-6 flex-1 bg-gray-50/30">
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) =>
              <div
                key={day}
                className="text-center text-xs font-semibold text-text-muted uppercase tracking-wider py-2">
                
                  {day}
                </div>
              )}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {Array.from({
                length: firstDayOfMonth
              }).map((_, i) =>
              <div
                key={`empty-${i}`}
                className="h-24 rounded-xl bg-transparent" />

              )}

              {Array.from({
                length: daysInMonth
              }).map((_, i) => {
                const day = i + 1;
                const isSelected = selectedDates.includes(day);
                const leave = getLeaveForDay(day);
                return (
                  <div
                    key={day}
                    onMouseDown={() => handleMouseDown(day)}
                    onMouseEnter={() => handleMouseEnter(day)}
                    className={`h-24 rounded-xl border p-2 transition-all cursor-pointer flex flex-col ${isSelected ? 'bg-alice border-secondary shadow-sm scale-[0.98]' : 'bg-white border-gray-100 hover:border-secondary/30 hover:shadow-sm'}`}>
                    
                    <span
                      className={`text-sm font-medium ${isSelected ? 'text-primary' : 'text-gray-500'}`}>
                      
                      {day}
                    </span>

                    {leave &&
                    <div
                      className={`mt-auto text-[10px] font-medium p-1.5 rounded border truncate ${getLeaveColor(leave.type, leave.status)}`}>
                      
                        {leave.employeeName}
                      </div>
                    }
                  </div>);

              })}
            </div>
          </div>

          {selectedDates.length > 0 &&
          <div className="p-4 bg-alice border-t border-secondary/20 flex justify-between items-center">
              <p className="text-sm font-medium text-primary">
                Selected {selectedDates.length} day
                {selectedDates.length > 1 ? 's' : ''}(
                {currentDate.toLocaleString('default', {
                month: 'short'
              })}{' '}
                {Math.min(...selectedDates)} - {Math.max(...selectedDates)})
              </p>
              <button className="apple-btn-primary py-2 text-sm">
                Apply for Selected Dates
              </button>
            </div>
          }
        </div>

        {/* Pending Approvals */}
        <div className="space-y-6">
          <div className="apple-card p-6">
            <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              Pending Approvals
            </h3>

            <div className="space-y-4">
              {mockLeaves.
              filter((l) => l.status === 'Pending').
              map((leave) =>
              <div
                key={leave.id}
                className="p-4 border border-gray-100 rounded-2xl bg-white shadow-sm">
                
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-semibold text-primary">
                        {leave.employeeName}
                      </p>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-amber-50 text-amber-700">
                        {leave.type}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted mb-3">
                      {new Date(leave.startDate).toLocaleDateString()} -{' '}
                      {new Date(leave.endDate).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-700 mb-4 bg-gray-50 p-2 rounded-lg">
                      "{leave.reason}"
                    </p>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <Check className="w-4 h-4" /> Approve
                      </button>
                      <button className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <X className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="apple-card p-4 text-center">
              <p className="text-2xl font-bold text-primary mb-1">12</p>
              <p className="text-xs text-text-muted uppercase font-semibold tracking-wider">
                On Leave Today
              </p>
            </div>
            <div className="apple-card p-4 text-center">
              <p className="text-2xl font-bold text-secondary mb-1">5</p>
              <p className="text-xs text-text-muted uppercase font-semibold tracking-wider">
                Upcoming
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>);

}