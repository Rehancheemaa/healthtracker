import api from './api';

export interface Child {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  bloodType?: string;
  allergies?: string[];
  medicalConditions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateChildData {
  name: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  bloodType?: string;
  allergies?: string[];
  medicalConditions?: string[];
}

export const childService = {
  /**
   * Get all children for the current user
   */
  getChildren: async (): Promise<Child[]> => {
    const response = await api.get('/children');
    return response.data;
  },

  /**
   * Get a single child by ID
   */
  getChild: async (id: string): Promise<Child> => {
    const response = await api.get(`/children/${id}`);
    return response.data;
  },

  /**
   * Create a new child
   */
  createChild: async (data: CreateChildData): Promise<Child> => {
    const response = await api.post('/children', data);
    return response.data;
  },

  /**
   * Update a child
   */
  updateChild: async (id: string, data: Partial<CreateChildData>): Promise<Child> => {
    const response = await api.patch(`/children/${id}`, data);
    return response.data;
  },

  /**
   * Delete a child
   */
  deleteChild: async (id: string): Promise<void> => {
    await api.delete(`/children/${id}`);
  },
};