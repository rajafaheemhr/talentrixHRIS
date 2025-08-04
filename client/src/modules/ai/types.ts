// AI Module Types

export interface AIAnalysisResult {
  score: number; // 0-100
  fitLevel: 'poor_fit' | 'average_fit' | 'good_fit' | 'best_fit';
  analysis: string;
  strengths: string[];
  concerns: string[];
  recommendations: string[];
  skillsMatch: {
    required: string[];
    found: string[];
    missing: string[];
    additional: string[];
  };
}

export interface ResumeParseResult {
  personalInfo: {
    name: string;
    email: string;
    phone?: string;
    location?: string;
  };
  experience: {
    title: string;
    company: string;
    duration: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
  }[];
  skills: string[];
  summary?: string;
}

export interface CandidateScoreRequest {
  resumeText: string;
  jobRequirements: string[];
  jobDescription: string;
}