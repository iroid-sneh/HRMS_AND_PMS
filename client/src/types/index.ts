export type EmployeeType = 'Intern' | 'Fresher' | 'Experienced';
export type CandidateStatus = 'Hired' | 'Onboarding Tasks' | 'Ready to Join';

export interface Candidate {
  id: string;
  name: string;
  role: string;
  type: EmployeeType;
  joiningDate: string;
  compensation: number;
  probationPeriod: string;
  agreementTime: string;
  status: CandidateStatus;
  tasksCompleted: number;
  totalTasks: number;
  avatar?: string;
}

export interface Employee {
  id: string;
  name: string;
  department: string;
  designation: string;
  joiningDate: string;
  status: 'Active' | 'On Leave' | 'Notice Period';
  avatar?: string;
  email: string;
  phone: string;
  salary: number;
  previousExperienceMonths: number;
  leavesTaken: number;
  leavesPending: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'birthday' | 'anniversary' | 'internship_ending' | 'leave' | 'system';
  date: string;
  read: boolean;
  urgency: 'low' | 'medium' | 'high';
}

export interface LeaveRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  type: 'Sick' | 'Casual' | 'Privilege';
  status: 'Approved' | 'Pending' | 'Rejected';
  reason: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'Document' | 'IT' | 'Inventory' | 'Profile' | 'Org';
}