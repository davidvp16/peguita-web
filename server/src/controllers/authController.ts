import { Request, Response } from 'express';
import * as userRepository from '../repositories/userRepository';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  // Simple check for password (in a real app we'd hash and compare)
  if (password !== '123456') {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  try {
    let user = await userRepository.findByEmail(email);
    
    // Lazy provision the default mock user if it doesn't exist in DB yet
    if (!user && email === 'usuario@peguita.cl') {
      user = await userRepository.create({
        email: 'usuario@peguita.cl',
        name: 'Juan Pérez',
        user_type_id: 1, // Individual
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Busco peguitas los fines de semana. Soy maestro chasquilla y jardinero aficionado.',
      });
    }

    if (user) {
      res.json(user);
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, type, avatar, bio } = req.body;
    
    // Map type string to user_type_id (1 for individual, 2 for empresa)
    const user_type_id = type === 'empresa' ? 2 : 1;
    
    const newUser = await userRepository.create({
      name,
      email,
      user_type_id,
      avatar,
      bio
    });
    
    res.status(201).json(newUser);
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

