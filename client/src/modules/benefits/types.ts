// Benefits Module Types

export interface BenefitsPlan {
  id: string;
  name: string;
  type: 'health' | 'dental' | 'vision' | 'life' | 'disability' | 'retirement' | 'pto' | 'other';
  provider: string;
  description: string;
  summary: string;
  eligibilityRules: EligibilityRule[];
  enrollmentPeriods: EnrollmentPeriod[];
  cost: BenefitCost;
  documents: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface EligibilityRule {
  id: string;
  type: 'employment_status' | 'tenure' | 'hours_worked' | 'job_title' | 'department';
  operator: 'equals' | 'greater_than' | 'less_than' | 'contains';
  value: string;
}

export interface EnrollmentPeriod {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  type: 'open_enrollment' | 'new_hire' | 'qualifying_event';
  description: string;
}

export interface BenefitCost {
  employeeMonthly: number;
  employerMonthly: number;
  employeeAnnual: number;
  employerAnnual: number;
  tiers?: {
    employee: number;
    employeeSpouse: number;
    employeeChild: number;
    family: number;
  };
}

export interface BenefitEnrollment {
  id: string;
  employeeId: string;
  planId: string;
  enrollmentPeriodId: string;
  status: 'pending' | 'enrolled' | 'declined' | 'cancelled' | 'terminated';
  tier: 'employee' | 'employee_spouse' | 'employee_child' | 'family';
  effectiveDate: Date;
  terminationDate?: Date;
  monthlyCost: number;
  annualCost: number;
  dependents: Dependent[];
  enrolledAt: Date;
  enrolledBy: string;
}

export interface Dependent {
  id: string;
  firstName: string;
  lastName: string;
  relationship: 'spouse' | 'child' | 'domestic_partner';
  dateOfBirth: Date;
  ssn?: string;
  isStudent?: boolean;
}

export interface QualifyingEvent {
  id: string;
  employeeId: string;
  type: 'marriage' | 'divorce' | 'birth' | 'adoption' | 'death' | 'job_change' | 'spouse_job_change';
  eventDate: Date;
  description: string;
  documentUrls: string[];
  status: 'pending' | 'approved' | 'denied';
  reviewedBy?: string;
  reviewedAt?: Date;
  enrollmentDeadline: Date;
}

export interface BenefitsStatement {
  id: string;
  employeeId: string;
  year: number;
  totalEmployerCost: number;
  totalEmployeeCost: number;
  breakdown: BenefitBreakdown[];
  generatedAt: Date;
}

export interface BenefitBreakdown {
  planName: string;
  planType: string;
  employerCost: number;
  employeeCost: number;
  totalValue: number;
}