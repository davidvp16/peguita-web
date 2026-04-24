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
  period: 'Por Hora' | 'Por Día' | 'Por Semana' | 'Por Vez';
  paymentRange: string;
  paymentValue: number;
  postedAt: string;
  posterName: string;
  posterId: string;
  takerId?: string;
  status: 'open' | 'taken' | 'completed';
}

export const CATEGORIES = [
  'Hogar / Domestic',
  'Jardinería / Gardening',
  'Cuidados / Caretaking',
  'Clases / Tutoring',
  'Reparaciones / Repairs',
  'Delivery / Reparto',
  'Mascotas / Pets',
  'Otros / Others'
];

export const PERIODS = [
  'Por Hora',
  'Por Día',
  'Por Semana',
  'Por Vez'
];

export const REGIONS = [
  {
    name: 'Metropolitana',
    communes: ['Santiago', 'Providencia', 'Las Condes', 'Maipú', 'Puente Alto', 'Vitacura', 'Ñuñoa', 'La Florida']
  },
  {
    name: 'Valparaíso',
    communes: ['Valparaíso', 'Viña del Mar', 'Quilpué', 'Villa Alemana', 'Concón']
  },
  {
    name: 'Biobío',
    communes: ['Concepción', 'Talcahuano', 'Chiguayante', 'San Pedro de la Paz']
  },
  {
    name: 'Coquimbo',
    communes: ['La Serena', 'Coquimbo']
  }
];

export const PAYMENT_RANGES = [
  'Under $10.000',
  '$10.000 - $30.000',
  '$30.000 - $60.000',
  '$60.000 - $100.000',
  'Over $100.000'
];

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Paseo de perros en el Parque Bicentenario',
    description: 'Necesito a alguien que pasee a mis 2 Golden Retriever por 1 hora en la tarde.',
    category: 'Mascotas / Pets',
    city: 'Santiago',
    commune: 'Vitacura',
    period: 'Por Hora',
    paymentRange: '$10.000 - $30.000',
    paymentValue: 15000,
    postedAt: '2024-04-12T10:00:00Z',
    posterName: 'María Ignacia',
    posterId: 'u1',
    status: 'open'
  },
  {
    id: '2',
    title: 'Clases de Matemáticas 2do Medio',
    description: 'Buscamos tutor para reforzar álgebra y geometría dos veces por semana.',
    category: 'Clases / Tutoring',
    city: 'Santiago',
    commune: 'Providencia',
    period: 'Por Semana',
    paymentRange: '$30.000 - $60.000',
    paymentValue: 40000,
    postedAt: '2024-04-11T15:30:00Z',
    posterName: 'Juan Pablo',
    posterId: 'u2',
    status: 'open'
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  email: 'usuario@peguita.cl',
  name: 'Juan Pérez',
  type: 'individual',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  bio: 'Busco peguitas los fines de semana. Soy maestro chasquilla y jardinero aficionado.',
  location: 'Providencia, Santiago',
  joinedAt: '2024-01-15T12:00:00Z'
};
