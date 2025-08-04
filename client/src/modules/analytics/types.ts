// Analytics Module Types

export interface DashboardStats {
  newApplications: number;
  interviews: number;
  timeToHire: string;
  bestFit: number;
  pipeline: {
    applied: number;
    screening: number;
    interview: number;
    final: number;
    offer: number;
  };
}

export interface ApplicationMetrics {
  totalApplications: number;
  applicationsThisMonth: number;
  averageScore: number;
  conversionRate: number;
  sourceBreakdown: {
    source: string;
    count: number;
    percentage: number;
  }[];
}

export interface RecruitmentReport {
  period: {
    start: Date;
    end: Date;
  };
  summary: {
    totalApplications: number;
    totalHires: number;
    averageTimeToHire: number;
    conversionRate: number;
  };
  trends: {
    applications: { date: string; count: number }[];
    hires: { date: string; count: number }[];
  };
  topPerformers: {
    recruiters: { name: string; hires: number }[];
    sources: { name: string; applications: number }[];
  };
}