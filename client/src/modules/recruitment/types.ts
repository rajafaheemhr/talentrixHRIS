// Recruitment Module Types

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'freelance';
  level: 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
  description: string;
  requirements: string[];
  skills: string[];
  status: 'active' | 'inactive' | 'closed';
  salaryMin?: number;
  salaryMax?: number;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Application {
  id: string;
  candidateId?: string;
  jobId?: string;
  fullName: string;
  email: string;
  phone?: string;
  experienceLevel: string;
  skills: string[];
  education: string;
  status: 'applied' | 'screening' | 'interview' | 'final' | 'offer' | 'hired' | 'rejected';
  resumeUrl?: string;
  salaryExpectation?: number;
  cgpa?: number;
  coverLetter?: string;
  aiScore?: number;
  aiFitLevel?: 'poor_fit' | 'average_fit' | 'good_fit' | 'best_fit';
  aiAnalysis?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CandidateFilters {
  status?: string[];
  experienceLevel?: string[];
  skills?: string[];
  aiScore?: { min: number; max: number };
  dateRange?: { start: Date; end: Date };
}

export interface JobFilters {
  department?: string[];
  type?: string[];
  level?: string[];
  status?: string[];
  location?: string[];
}