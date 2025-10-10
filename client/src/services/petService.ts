import api from './api';

export interface Pet {
  id: string;
  name: string;
  type: string;
  breed?: string;
  dateOfBirth?: string;
  color?: string;
  microchipNumber?: string;
  medicalHistory?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePetData {
  name: string;
  type: string;
  breed?: string;
  dateOfBirth?: string;
  color?: string;
  microchipNumber?: string;
  medicalHistory?: string;
}

export const petService = {
  /**
   * Get all pets for the current user
   */
  getPets: async (): Promise<Pet[]> => {
    const response = await api.get('/pets');
    return response.data;
  },

  /**
   * Get a single pet by ID
   */
  getPet: async (id: string): Promise<Pet> => {
    const response = await api.get(`/pets/${id}`);
    return response.data;
  },

  /**
   * Create a new pet
   */
  createPet: async (data: CreatePetData): Promise<Pet> => {
    const response = await api.post('/pets', data);
    return response.data;
  },

  /**
   * Update a pet
   */
  updatePet: async (id: string, data: Partial<CreatePetData>): Promise<Pet> => {
    const response = await api.patch(`/pets/${id}`, data);
    return response.data;
  },

  /**
   * Delete a pet
   */
  deletePet: async (id: string): Promise<void> => {
    await api.delete(`/pets/${id}`);
  },
};