import { type Job } from '../data';
import { API_BASE_URL } from '../config';

export interface JobsResponse {
  data: Job[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const jobService = {
  getJobs: async (limit = 10, page = 1): Promise<JobsResponse> => {
    const response = await fetch(`${API_BASE_URL}/jobs?limit=${limit}&page=${page}`);
    if (!response.ok) throw new Error('Failed to fetch jobs');
    return response.json();
  },

  getUserJobs: async (userId: string): Promise<Job[]> => {
    const response = await fetch(`${API_BASE_URL}/jobs/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user jobs');
    return response.json();
  },

  getJobById: async (id: string): Promise<Job | null> => {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error('Failed to fetch job');
    return response.json();
  },

  createJob: async (jobData: any): Promise<Job> => {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData)
    });
    if (!response.ok) throw new Error('Failed to create job');
    return response.json();
  },

  discardJob: async (jobId: string): Promise<Job> => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/discard`, {
      method: 'PATCH'
    });
    if (!response.ok) throw new Error('Failed to discard job');
    return response.json();
  },

  updateJob: async (jobId: string, data: Partial<Job>): Promise<Job> => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update job');
    return response.json();
  },

  deleteJob: async (jobId: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete job');
  },

  saveJobs: async (_jobs: Job[]): Promise<void> => {
    return;
  }
};

