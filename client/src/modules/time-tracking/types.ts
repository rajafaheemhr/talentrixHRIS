// Time Tracking Module Types

export interface TimeEntry {
  id: string;
  employeeId: string;
  date: Date;
  clockIn: Date;
  clockOut?: Date;
  breakStart?: Date;
  breakEnd?: Date;
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  project?: string;
  task?: string;
  description?: string;
  status: 'active' | 'completed' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: Date;
}

export interface Timesheet {
  id: string;
  employeeId: string;
  weekStarting: Date;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  entries: TimeEntry[];
  submittedAt?: Date;
  approvedBy?: string;
  approvedAt?: Date;
  comments?: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: Date;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'sick' | 'vacation';
  clockIn?: Date;
  clockOut?: Date;
  hoursWorked: number;
  notes?: string;
}

export interface Schedule {
  id: string;
  employeeId: string;
  dayOfWeek: number; // 0-6, Sunday = 0
  startTime: string; // HH:mm format
  endTime: string;
  breakDuration: number; // minutes
  isWorkingDay: boolean;
  effectiveDate: Date;
}

export interface TimeOffBalance {
  id: string;
  employeeId: string;
  type: 'vacation' | 'sick' | 'personal' | 'holiday';
  totalDays: number;
  usedDays: number;
  remainingDays: number;
  carryOver: number;
  year: number;
}