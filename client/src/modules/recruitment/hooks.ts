// Recruitment Module Hooks

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { recruitmentService } from './services';
import type { Job, Application, CandidateFilters, JobFilters } from './types';

// Job Hooks
export function useJobs(filters?: JobFilters) {
  return useQuery({
    queryKey: ['/api/jobs', filters],
    queryFn: () => recruitmentService.getJobs(filters),
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: ['/api/jobs', id],
    queryFn: () => recruitmentService.getJob(id),
    enabled: !!id,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => 
      recruitmentService.createJob(job),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs'] });
    },
  });
}

export function useUpdateJob() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Job> }) =>
      recruitmentService.updateJob(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs'] });
      queryClient.invalidateQueries({ queryKey: ['/api/jobs', id] });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => recruitmentService.deleteJob(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jobs'] });
    },
  });
}

// Application Hooks
export function useApplications(filters?: CandidateFilters) {
  return useQuery({
    queryKey: ['/api/applications', filters],
    queryFn: () => recruitmentService.getApplications(filters),
  });
}

export function useApplication(id: string) {
  return useQuery({
    queryKey: ['/api/applications', id],
    queryFn: () => recruitmentService.getApplication(id),
    enabled: !!id,
  });
}

export function useCreateApplication() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (application: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => 
      recruitmentService.createApplication(application),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
    },
  });
}

export function useUpdateApplication() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Application> }) =>
      recruitmentService.updateApplication(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
      queryClient.invalidateQueries({ queryKey: ['/api/applications', id] });
    },
  });
}

export function useMoveApplication() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: Application['status'] }) =>
      recruitmentService.moveApplicationToStage(id, stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
    },
  });
}

export function useUploadResume() {
  return useMutation({
    mutationFn: (file: File) => recruitmentService.uploadResume(file),
  });
}

export function useBulkUpdateApplications() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ ids, updates }: { ids: string[]; updates: Partial<Application> }) =>
      recruitmentService.bulkUpdateApplications(ids, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
    },
  });
}