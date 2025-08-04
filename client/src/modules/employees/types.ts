// Employee Module Types

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  department: string;
  position: string;
  startDate: Date;
  manager?: string;
  salary?: number;
  status: 'active' | 'inactive' | 'terminated';
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LeaveApplication {
  id: string;
  employeeId?: string;
  type: 'vacation' | 'sick' | 'personal' | 'maternity' | 'paternity';
  startDate: Date;
  endDate: Date;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: string;
  employeeId?: string;
  name: string;
  type: 'contract' | 'policy' | 'handbook' | 'form' | 'certificate';
  url: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'error';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdBy?: string;
  targetAudience: 'all' | 'employees' | 'managers' | 'hr';
  createdAt: Date;
  updatedAt: Date;
}