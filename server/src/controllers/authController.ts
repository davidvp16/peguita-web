import { Request, Response } from 'express';
import { MOCK_USER, User } from '../data/mockData';

export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (email === MOCK_USER.email && password === '123456') {
    res.json(MOCK_USER);
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

export const register = (req: Request, res: Response) => {
  const newUser: User = {
    ...req.body,
    id: Math.random().toString(36).substr(2, 9),
    joinedAt: new Date().toISOString()
  };
  res.status(201).json(newUser);
};
