import { API_BASE_URL } from '../config';

export const metadataService = {
  getMetadata: async () => {
    const response = await fetch(`${API_BASE_URL}/metadata`);
    if (!response.ok) throw new Error('Failed to fetch metadata');
    return response.json();
  },

  getCategories: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/metadata/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },

  getPeriods: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/metadata/periods`);
    if (!response.ok) throw new Error('Failed to fetch periods');
    return response.json();
  },

  getRegions: async () => {
    const response = await fetch(`${API_BASE_URL}/metadata/regions`);
    if (!response.ok) throw new Error('Failed to fetch regions');
    return response.json();
  },

  getCommunes: async (regionId?: number) => {
    const url = regionId 
      ? `${API_BASE_URL}/metadata/communes?regionId=${regionId}`
      : `${API_BASE_URL}/metadata/communes`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch communes');
    return response.json();
  },

  getPaymentRanges: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/metadata/payment-ranges`);
    if (!response.ok) throw new Error('Failed to fetch payment ranges');
    return response.json();
  }
};

