import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Job } from '../data';
import { jobService } from '../services/jobService';

interface JobContextType {
  jobs: Job[];
  isLoading: boolean;
  pagination: { total: number; page: number; limit: number; totalPages: number };
  addJob: (job: any) => Promise<void>;
  takeJob: (jobId: string, userId: string) => Promise<void>;
  deleteJob: (jobId: string) => Promise<void>;
  updateJobStatus: (jobId: string, status: Job['status']) => Promise<void>;
  refreshJobs: (limit?: number, page?: number) => Promise<void>;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 0 });

  const fetchJobs = async (limit = 10, page = 1) => {
    setIsLoading(true);
    try {
      const response = await jobService.getJobs(limit, page);
      setJobs(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = async (jobData: Omit<Job, 'id' | 'postedAt' | 'status'>) => {
    try {
      const newJob = await jobService.createJob(jobData);
      setJobs(prev => [newJob, ...prev]);
    } catch (error) {
      console.error('Error adding job:', error);
      throw error;
    }

  };

  const takeJob = async (jobId: string, userId: string) => {
    try {
      const updatedJob = await jobService.updateJob(jobId, { takerId: userId, status: 'taken' });
      setJobs(prev => prev.map(job => job.id === jobId ? updatedJob : job));
    } catch (error) {
      console.error('Error taking job:', error);
    }
  };

  const deleteJob = async (jobId: string) => {
    try {
      await jobService.deleteJob(jobId);
      setJobs(prev => prev.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const updateJobStatus = async (jobId: string, status: Job['status']) => {
    try {
      const updatedJob = await jobService.updateJob(jobId, { status });
      setJobs(prev => prev.map(job => job.id === jobId ? updatedJob : job));
    } catch (error) {
      console.error('Error updating job status:', error);
    }
  };

  const refreshJobs = async (limit?: number, page?: number) => {
    await fetchJobs(limit, page);
  };

  return (
    <JobContext.Provider value={{
      jobs,
      isLoading,
      pagination,
      addJob,
      takeJob,
      deleteJob,
      updateJobStatus,
      refreshJobs
    }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
