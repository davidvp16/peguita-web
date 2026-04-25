import { type User } from '../data';
import { API_BASE_URL } from '../config';

export const authService = {
  login: async (email: string, password: string): Promise<User | null> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.status === 401) return null;
    if (!response.ok) throw new Error('Login failed');
    const user = await response.json();
    console.log('Login successful, user:', user);
    return user;
  },


  register: async (userData: Omit<User, 'id' | 'joinedAt'>): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) throw new Error('Registration failed');
    return response.json();
  },

  logout: async (): Promise<void> => {
    // For now, logout is handled by client-side state, but we could notify the server
    return;
  }
};
