import { type User } from '../data';
import { API_BASE_URL } from '../config';

export const userService = {
  getUserProfile: async (userId: string): Promise<User | null> => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error('Failed to fetch user profile');
    return response.json();
  },

  updateProfile: async (userId: string, data: Partial<User>): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update profile');
    return response.json();
  }
};

