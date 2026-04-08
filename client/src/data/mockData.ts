import { Candidate, Employee, Notification, LeaveRecord } from '../types';

export const mockCandidates: Candidate[] = [
{
  id: 'c1',
  name: 'Sarah Jenkins',
  role: 'Frontend Developer',
  type: 'Experienced',
  joiningDate: '2026-05-01',
  compensation: 85000,
  probationPeriod: '3 months',
  agreementTime: '2 years',
  status: 'Hired',
  tasksCompleted: 1,
  totalTasks: 5,
  avatar: 'https://i.pravatar.cc/150?u=c1'
},
{
  id: 'c2',
  name: 'Michael Chen',
  role: 'UX Designer',
  type: 'Fresher',
  joiningDate: '2026-04-20',
  compensation: 55000,
  probationPeriod: '6 months',
  agreementTime: '1 year',
  status: 'Onboarding Tasks',
  tasksCompleted: 3,
  totalTasks: 5,
  avatar: 'https://i.pravatar.cc/150?u=c2'
},
{
  id: 'c3',
  name: 'Priya Patel',
  role: 'Product Manager',
  type: 'Experienced',
  joiningDate: '2026-04-15',
  compensation: 110000,
  probationPeriod: '3 months',
  agreementTime: '2 years',
  status: 'Ready to Join',
  tasksCompleted: 5,
  totalTasks: 5,
  avatar: 'https://i.pravatar.cc/150?u=c3'
},
{
  id: 'c4',
  name: 'David Kim',
  role: 'Marketing Intern',
  type: 'Intern',
  joiningDate: '2026-05-10',
  compensation: 15000,
  probationPeriod: 'N/A',
  agreementTime: '6 months',
  status: 'Hired',
  tasksCompleted: 0,
  totalTasks: 5,
  avatar: 'https://i.pravatar.cc/150?u=c4'
}];


export const mockEmployees: Employee[] = [
{
  id: 'e1',
  name: 'Alex Rivera',
  department: 'Engineering',
  designation: 'Senior Engineer',
  joiningDate: '2023-01-15',
  status: 'Active',
  email: 'alex.r@iroid.com',
  phone: '+1 555-0101',
  salary: 120000,
  previousExperienceMonths: 48,
  leavesTaken: 4,
  leavesPending: 16,
  avatar: 'https://i.pravatar.cc/150?u=e1'
},
{
  id: 'e2',
  name: 'Jordan Smith',
  department: 'Design',
  designation: 'Lead Designer',
  joiningDate: '2022-06-10',
  status: 'On Leave',
  email: 'jordan.s@iroid.com',
  phone: '+1 555-0102',
  salary: 105000,
  previousExperienceMonths: 36,
  leavesTaken: 12,
  leavesPending: 8,
  avatar: 'https://i.pravatar.cc/150?u=e2'
},
{
  id: 'e3',
  name: 'Taylor Swift',
  department: 'HR',
  designation: 'HR Manager',
  joiningDate: '2024-03-01',
  status: 'Active',
  email: 'taylor.s@iroid.com',
  phone: '+1 555-0103',
  salary: 90000,
  previousExperienceMonths: 60,
  leavesTaken: 2,
  leavesPending: 18,
  avatar: 'https://i.pravatar.cc/150?u=e3'
},
{
  id: 'e4',
  name: 'Casey Jones',
  department: 'Engineering',
  designation: 'Backend Intern',
  joiningDate: '2025-11-01',
  status: 'Active',
  email: 'casey.j@iroid.com',
  phone: '+1 555-0104',
  salary: 30000,
  previousExperienceMonths: 0,
  leavesTaken: 1,
  leavesPending: 5,
  avatar: 'https://i.pravatar.cc/150?u=e4'
},
{
  id: 'e5',
  name: 'Sam Wilson',
  department: 'Sales',
  designation: 'Account Executive',
  joiningDate: '2023-08-20',
  status: 'Active',
  email: 'sam.w@iroid.com',
  phone: '+1 555-0105',
  salary: 85000,
  previousExperienceMonths: 24,
  leavesTaken: 8,
  leavesPending: 12,
  avatar: 'https://i.pravatar.cc/150?u=e5'
}];


export const mockNotifications: Notification[] = [
{
  id: 'n1',
  title: 'Internship Ending Soon',
  message: 'Casey Jones (Backend Intern) internship ends in 7 days.',
  type: 'internship_ending',
  date: new Date().toISOString(),
  read: false,
  urgency: 'high'
},
{
  id: 'n2',
  title: 'Work Anniversary',
  message: 'Alex Rivera completes 3 years at iRoid today!',
  type: 'anniversary',
  date: new Date().toISOString(),
  read: false,
  urgency: 'medium'
},
{
  id: 'n3',
  title: 'Leave Reminder',
  message: "Jordan Smith's leave starts tomorrow.",
  type: 'leave',
  date: new Date(Date.now() - 86400000).toISOString(),
  read: true,
  urgency: 'medium'
},
{
  id: 'n4',
  title: 'Birthday Today',
  message: 'Wish Sam Wilson a happy birthday!',
  type: 'birthday',
  date: new Date().toISOString(),
  read: false,
  urgency: 'low'
}];


export const mockLeaves: LeaveRecord[] = [
{
  id: 'l1',
  employeeId: 'e2',
  employeeName: 'Jordan Smith',
  startDate: '2026-04-10',
  endDate: '2026-04-15',
  type: 'Privilege',
  status: 'Approved',
  reason: 'Family vacation'
},
{
  id: 'l2',
  employeeId: 'e5',
  employeeName: 'Sam Wilson',
  startDate: '2026-04-20',
  endDate: '2026-04-21',
  type: 'Sick',
  status: 'Pending',
  reason: 'Dental appointment'
}];