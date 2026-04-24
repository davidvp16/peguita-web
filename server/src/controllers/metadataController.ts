import { Request, Response } from 'express';
import * as metadataRepository from '../repositories/metadataRepository';

const handleControllerError = (res: Response, error: any) => {
  console.error('Metadata Controller Error:', error);
  res.status(500).json({ message: 'Internal Server Error', error: error.message });
};

export const getAllMetadata = async (req: Request, res: Response) => {
  try {
    const [
      categories,
      periods,
      regions,
      paymentRanges,
      jobStatuses,
      userTypes
    ] = await Promise.all([
      metadataRepository.getAllCategories(),
      metadataRepository.getAllPeriods(),
      metadataRepository.getAllRegions(),
      metadataRepository.getAllPaymentRanges(),
      metadataRepository.getAllJobStatuses(),
      metadataRepository.getAllUserTypes()
    ]);

    res.json({
      categories,
      periods,
      regions,
      paymentRanges,
      jobStatuses,
      userTypes
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllCategories();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getPeriods = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllPeriods();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getRegions = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllRegions();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getCommunes = async (req: Request, res: Response) => {
  try {
    const regionId = req.query.regionId ? parseInt(req.query.regionId as string) : null;
    let data;
    if (regionId) {
      data = await metadataRepository.getCommunesByRegion(regionId);
    } else {
      data = await metadataRepository.getAllCommunes();
    }
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getPaymentRanges = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllPaymentRanges();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getJobStatuses = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllJobStatuses();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getUserTypes = async (req: Request, res: Response) => {
  try {
    const data = await metadataRepository.getAllUserTypes();
    res.json(data);
  } catch (error) {
    handleControllerError(res, error);
  }
};

