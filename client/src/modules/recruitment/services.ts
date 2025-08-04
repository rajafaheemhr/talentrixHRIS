// Recruitment Module Services

import { apiRequest } from '@/lib/queryClient';
import type { Job, Application, CandidateFilters, JobFilters } from './types';

class RecruitmentService {
  // Job Management
  async getJobs(filters?: JobFilters): Promise<Job[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          params.append(key, value.join(','));
        } else if (value) {
          params.append(key, value.toString());
        }
      });
    }
    
    return apiRequest(`/api/jobs?${params.toString()}`);
  }

  async getJob(id: string): Promise<Job> {
    return apiRequest(`/api/jobs/${id}`);
  }

  async createJob(job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>): Promise<Job> {
    return apiRequest('/api/jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    });
  }

  async updateJob(id: string, updates: Partial<Job>): Promise<Job> {
    return apiRequest(`/api/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deleteJob(id: string): Promise<void> {
    return apiRequest(`/api/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Application Management
  async getApplications(filters?: CandidateFilters): Promise<Application[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          params.append(key, value.join(','));
        } else if (value && typeof value === 'object') {
          params.append(key, JSON.stringify(value));
        } else if (value) {
          params.append(key, value.toString());
        }
      });
    }
    
    return apiRequest(`/api/applications?${params.toString()}`);
  }

  async getApplication(id: string): Promise<Application> {
    return apiRequest(`/api/applications/${id}`);
  }

  async createApplication(application: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>): Promise<Application> {
    return apiRequest('/api/applications', {
      method: 'POST',
      body: JSON.stringify(application),
    });
  }

  async updateApplication(id: string, updates: Partial<Application>): Promise<Application> {
    return apiRequest(`/api/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deleteApplication(id: string): Promise<void> {
    return apiRequest(`/api/applications/${id}`, {
      method: 'DELETE',
    });
  }

  // File Upload
  async uploadResume(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('resume', file);
    
    return apiRequest('/api/upload/resume', {
      method: 'POST',
      body: formData,
    });
  }

  // Pipeline Management
  async moveApplicationToStage(id: string, stage: Application['status']): Promise<Application> {
    return this.updateApplication(id, { status: stage });
  }

  async bulkUpdateApplications(ids: string[], updates: Partial<Application>): Promise<Application[]> {
    return apiRequest('/api/applications/bulk', {
      method: 'PATCH',
      body: JSON.stringify({ ids, updates }),
    });
  }
}

export const recruitmentService = new RecruitmentService();