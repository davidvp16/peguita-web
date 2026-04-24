export interface User {
  id: string;
  email: string;
  name: string;
  type: 'individual' | 'empresa';
  avatar?: string;
  bio?: string;
  location?: string;
  joinedAt: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  city: string;
  commune: string;
  period: string;
  paymentRange: string;
  paymentValue: number;
  postedAt: string;
  posterName: string;
  posterId: string;
  takerId?: string;
  status: 'open' | 'taken' | 'completed' | 'discarded';
}
