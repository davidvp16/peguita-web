import { Request, Response } from 'express';
import * as userRepository from '../repositories/userRepository';

const handleControllerError = (res: Response, error: any) => {
  console.error('User Controller Error:', error);
  res.status(500).json({ message: 'Internal Server Error', error: error.message });
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await userRepository.findById(id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await userRepository.update(id, req.body);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getUserByEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.params;
    const user = await userRepository.findByEmail(email);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    handleControllerError(res, error);
  }
};
