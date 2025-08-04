// Interview Module Types

export interface Interview {
  id: string;
  applicationId?: string;
  interviewerId?: string;
  title: string;
  description?: string;
  type: 'phone' | 'video' | 'in-person' | 'technical';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled';
  startTime: Date;
  endTime: Date;
  meetingUrl?: string;
  location?: string;
  notes?: string;
  feedback?: string;
  score?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterviewScheduleRequest {
  applicationId: string;
  interviewerId: string;
  title: string;
  description?: string;
  type: Interview['type'];
  startTime: Date;
  endTime: Date;
  meetingUrl?: string;
  location?: string;
}

export interface InterviewFeedback {
  interviewId: string;
  score: number;
  notes: string;
  feedback: string;
  recommendation: 'proceed' | 'reject' | 'needs_review';
}