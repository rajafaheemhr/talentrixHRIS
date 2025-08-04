// Payroll Module Types

export interface PayrollRun {
  id: string;
  payPeriod: PayPeriod;
  status: 'draft' | 'processing' | 'completed' | 'approved' | 'paid';
  totalGrossPay: number;
  totalNetPay: number;
  totalTaxes: number;
  totalDeductions: number;
  employeeCount: number;
  payrollEntries: PayrollEntry[];
  approvedBy?: string;
  approvedAt?: Date;
  processedAt?: Date;
  paidAt?: Date;
}

export interface PayPeriod {
  id: string;
  startDate: Date;
  endDate: Date;
  payDate: Date;
  frequency: 'weekly' | 'bi_weekly' | 'semi_monthly' | 'monthly';
  year: number;
  periodNumber: number;
}

export interface PayrollEntry {
  id: string;
  employeeId: string;
  payPeriodId: string;
  grossPay: number;
  netPay: number;
  regularHours: number;
  overtimeHours: number;
  regularRate: number;
  overtimeRate: number;
  earnings: Earning[];
  deductions: Deduction[];
  taxes: Tax[];
  status: 'draft' | 'calculated' | 'approved' | 'paid';
}

export interface Earning {
  id: string;
  type: 'salary' | 'hourly' | 'overtime' | 'bonus' | 'commission' | 'reimbursement' | 'other';
  description: string;
  amount: number;
  hours?: number;
  rate?: number;
  isTaxable: boolean;
}

export interface Deduction {
  id: string;
  type: 'health_insurance' | 'dental_insurance' | 'retirement_401k' | 'parking' | 'union_dues' | 'other';
  description: string;
  amount: number;
  isPreTax: boolean;
  isEmployerMatch?: boolean;
}

export interface Tax {
  id: string;
  type: 'federal_income' | 'state_income' | 'social_security' | 'medicare' | 'state_disability' | 'unemployment';
  jurisdiction: string;
  rate: number;
  amount: number;
  taxableWages: number;
}

export interface PayStub {
  id: string;
  employeeId: string;
  payrollEntryId: string;
  payPeriod: PayPeriod;
  earnings: Earning[];
  deductions: Deduction[];
  taxes: Tax[];
  grossPay: number;
  netPay: number;
  yearToDateGross: number;
  yearToDateNet: number;
  yearToDateTaxes: number;
  generatedAt: Date;
  pdfUrl?: string;
}

export interface TaxForm {
  id: string;
  employeeId: string;
  year: number;
  type: 'W2' | '1099' | 'W4' | 'state_withholding';
  status: 'pending' | 'generated' | 'delivered' | 'corrected';
  data: Record<string, any>;
  pdfUrl?: string;
  generatedAt?: Date;
  deliveredAt?: Date;
}

export interface DirectDeposit {
  id: string;
  employeeId: string;
  bankName: string;
  accountType: 'checking' | 'savings';
  routingNumber: string;
  accountNumber: string;
  percentage: number;
  amount?: number;
  isActive: boolean;
  isPrimary: boolean;
}