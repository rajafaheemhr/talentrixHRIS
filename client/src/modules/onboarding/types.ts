// Onboarding Module Types

export interface OnboardingWorkflow {
  id: string;
  newHireId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'delayed';
  startDate: Date;
  expectedCompletionDate: Date;
  completedTasks: number;
  totalTasks: number;
  assignedTo: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OnboardingTask {
  id: string;
  workflowId: string;
  title: string;
  description: string;
  type: 'document' | 'training' | 'meeting' | 'system_access' | 'equipment';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  assignedTo: string;
  dueDate: Date;
  completedAt?: Date;
  completedBy?: string;
  notes?: string;
  dependencies: string[];
  documents: string[];
}

export interface OnboardingDocument {
  id: string;
  taskId: string;
  name: string;
  type: 'form' | 'policy' | 'handbook' | 'contract' | 'tax_form';
  url?: string;
  status: 'pending' | 'submitted' | 'approved' | 'rejected';
  required: boolean;
  submittedAt?: Date;
  reviewedBy?: string;
  reviewedAt?: Date;
}

export interface NewHire {
  id: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    emergencyContact: {
      name: string;
      relationship: string;
      phone: string;
    };
  };
  jobInfo: {
    title: string;
    department: string;
    manager: string;
    startDate: Date;
    employmentType: 'full_time' | 'part_time' | 'contract';
    salary: number;
    location: string;
  };
  systemAccess: {
    email: boolean;
    systems: string[];
    equipmentRequested: string[];
  };
}