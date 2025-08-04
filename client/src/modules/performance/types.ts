// Performance Module Types

export interface PerformanceReview {
  id: string;
  employeeId: string;
  reviewerId: string;
  period: {
    start: Date;
    end: Date;
  };
  type: 'annual' | 'quarterly' | 'monthly' | 'probationary';
  status: 'draft' | 'pending' | 'completed' | 'acknowledged';
  overallRating: number; // 1-5 scale
  goals: ReviewGoal[];
  competencies: CompetencyRating[];
  feedback: {
    strengths: string;
    improvements: string;
    managerComments: string;
    employeeComments?: string;
  };
  developmentPlan: DevelopmentPlan;
  createdAt: Date;
  updatedAt: Date;
  dueDate: Date;
}

export interface ReviewGoal {
  id: string;
  title: string;
  description: string;
  weight: number; // percentage
  achievement: number; // 0-100%
  rating: number; // 1-5
  comments: string;
}

export interface CompetencyRating {
  id: string;
  competency: string;
  description: string;
  rating: number; // 1-5
  comments: string;
}

export interface DevelopmentPlan {
  goals: DevelopmentGoal[];
  trainingRecommendations: string[];
  careerPath: string;
  nextReviewDate: Date;
}

export interface DevelopmentGoal {
  id: string;
  title: string;
  description: string;
  targetDate: Date;
  progress: number; // 0-100%
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface Goal {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  category: 'performance' | 'development' | 'behavioral' | 'project';
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  progress: number; // 0-100%
  startDate: Date;
  targetDate: Date;
  completedDate?: Date;
  milestones: Milestone[];
  metrics: GoalMetric[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  completedDate?: Date;
}

export interface GoalMetric {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
}