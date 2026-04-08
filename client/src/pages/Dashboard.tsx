import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserPlus,
  CalendarOff,
  Briefcase,
  AlertTriangle,
  Gift,
  Calendar } from
'lucide-react';
import { DataCard } from '../components/DataCard';
import {
  mockEmployees,
  mockCandidates,
  mockNotifications } from
'../data/mockData';
export function Dashboard() {
  const activeEmployees = mockEmployees.filter(
    (e) => e.status === 'Active'
  ).length;
  const onLeaveToday = mockEmployees.filter(
    (e) => e.status === 'On Leave'
  ).length;
  const upcomingJoinees = mockCandidates.filter(
    (c) => c.status !== 'Ready to Join'
  ).length;
  const highPriorityNotifs = mockNotifications.filter(
    (n) => n.urgency === 'high'
  );
  const upcomingEvents = mockNotifications.filter(
    (n) => n.type === 'birthday' || n.type === 'anniversary'
  );
  const leaveReminders = mockNotifications.filter((n) => n.type === 'leave');
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            Good morning, Admin
          </h1>
          <p className="text-text-muted">
            Here's what's happening at iRoid today.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-text-muted">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DataCard
          title="Total Active Employees"
          value={activeEmployees}
          icon={Users}
          trend={{
            value: '2',
            isPositive: true
          }}
          delay={0.1} />
        
        <DataCard
          title="On Leave Today"
          value={onLeaveToday}
          icon={CalendarOff}
          delay={0.2} />
        
        <DataCard
          title="Upcoming Joinees"
          value={upcomingJoinees}
          icon={UserPlus}
          trend={{
            value: '4',
            isPositive: true
          }}
          delay={0.3} />
        
        <DataCard
          title="Open Positions"
          value="8"
          icon={Briefcase}
          delay={0.4} />
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Smart Notifications Hub */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5
          }}
          className="lg:col-span-2 space-y-6">
          
          {highPriorityNotifs.length > 0 &&
          <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4 shadow-sm">
              <div className="p-3 bg-red-100 rounded-xl text-red-600">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-red-800 font-semibold text-lg mb-1">
                  Action Required
                </h3>
                <div className="space-y-2 mt-3">
                  {highPriorityNotifs.map((notif) =>
                <p
                  key={notif.id}
                  className="text-red-700 text-sm flex items-center gap-2">
                  
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      {notif.message}
                    </p>
                )}
                </div>
              </div>
            </div>
          }

          <div className="apple-card p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Gift className="w-5 h-5 text-secondary" />
              Upcoming Events
            </h2>
            <div className="space-y-4">
              {upcomingEvents.length > 0 ?
              upcomingEvents.map((event, i) =>
              <div
                key={event.id}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-50">
                
                    <div
                  className={`p-3 rounded-xl ${event.type === 'birthday' ? 'bg-purple-50 text-purple-600' : 'bg-green-50 text-green-600'}`}>
                  
                      {event.type === 'birthday' ?
                  <Gift className="w-5 h-5" /> :

                  <Users className="w-5 h-5" />
                  }
                    </div>
                    <div>
                      <p className="font-medium text-primary">{event.title}</p>
                      <p className="text-sm text-text-muted">{event.message}</p>
                    </div>
                  </div>
              ) :

              <p className="text-text-muted text-sm text-center py-4">
                  No upcoming events this week.
                </p>
              }
            </div>
          </div>
        </motion.div>

        {/* Leave Reminders */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.6
          }}
          className="apple-card p-6 bg-gradient-to-b from-white to-alice/30">
          
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-secondary" />
            Leave Reminders
          </h2>
          <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-gray-200">
            {leaveReminders.map((reminder, i) =>
            <div key={reminder.id} className="relative pl-12">
                <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-blue-100 rounded-full flex items-center justify-center shadow-sm z-10">
                  <span className="text-xs font-bold text-blue-600">
                    {i === 0 ? 'Tmrw' : `${i + 2}d`}
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                  <p className="font-medium text-sm text-primary">
                    {reminder.message}
                  </p>
                </div>
              </div>
            )}
            {leaveReminders.length === 0 &&
            <p className="text-text-muted text-sm text-center py-4 pl-0">
                No upcoming leaves.
              </p>
            }
          </div>
        </motion.div>
      </div>
    </div>);

}