import { Request, Response } from 'express';
import * as jobRepository from '../repositories/jobRepository';

const handleControllerError = (res: Response, error: any) => {
  console.error('Controller Error:', error);
  res.status(500).json({ message: 'Internal Server Error', error: error.message });
};

export const getJobs = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const offset = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
      jobRepository.findAllAvailable(limit, offset),
      jobRepository.countAvailable()
    ]);

    res.json({
      data: jobs,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getUserJobs = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const jobs = await jobRepository.findByPosterId(userId);
    res.json(jobs);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await jobRepository.findById(req.params.id);
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const createJob = async (req: Request, res: Response) => {
  try {
    console.log('Creating job with data:', req.body);
    const job = await jobRepository.create(req.body);
    res.status(201).json(job);
  } catch (error) {

    handleControllerError(res, error);
  }
};

export const discardJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const job = await jobRepository.updateStatus(id, 'discarded');
    
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error: any) {
    if (error.message.includes('Status \'discarded\' not found')) {
      return res.status(500).json({ message: error.message });
    }
    handleControllerError(res, error);
  }
};

export const updateJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const job = await jobRepository.update(id, req.body);

    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const deleted = await jobRepository.deleteById(req.params.id);
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};


