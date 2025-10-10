import api from './api';

export interface Vaccine {
  id: string;
  name: string;
  date: string;
  nextDoseDate?: string;
  status: 'pending' | 'administered' | 'overdue';
  notes?: string;
  administeredBy?: string;
  childId?: string;
  petId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVaccineData {
  name: string;
  date: string;
  nextDoseDate?: string;
  status: 'pending' | 'administered' | 'overdue';
  notes?: string;
  administeredBy?: string;
  childId?: string;
  petId?: string;
}

export const vaccineService = {
  /**
   * Get all vaccines (optionally filtered by childId or petId)
   */
  getVaccines: async (params?: { childId?: string; petId?: string }): Promise<Vaccine[]> => {
    const response = await api.get('/vaccines', { params });
    return response.data;
  },

  /**
   * Get a single vaccine by ID
   */
  getVaccine: async (id: string): Promise<Vaccine> => {
    const response = await api.get(`/vaccines/${id}`);
    return response.data;
  },

  /**
   * Create a new vaccine record
   */
  createVaccine: async (data: CreateVaccineData): Promise<Vaccine> => {
    const response = await api.post('/vaccines', data);
    return response.data;
  },

  /**
   * Update a vaccine record
   */
  updateVaccine: async (id: string, data: Partial<CreateVaccineData>): Promise<Vaccine> => {
    const response = await api.patch(`/vaccines/${id}`, data);
    return response.data;
  },

  /**
   * Delete a vaccine record
   */
  deleteVaccine: async (id: string): Promise<void> => {
    await api.delete(`/vaccines/${id}`);
  },

  /**
   * Get upcoming vaccines (for dashboard)
   */
  getUpcomingVaccines: async (): Promise<Vaccine[]> => {
    const response = await api.get('/vaccines/upcoming');
    return response.data;
  },
};