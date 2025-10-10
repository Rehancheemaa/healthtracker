import api from './api';

export interface MedicalRecord {
  id: string;
  title: string;
  type: 'prescription' | 'lab_result' | 'doctor_note' | 'other';
  date: string;
  description?: string;
  fileUrl?: string;
  childId?: string;
  petId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRecordData {
  title: string;
  type: 'prescription' | 'lab_result' | 'doctor_note' | 'other';
  date: string;
  description?: string;
  file?: File;
  childId?: string;
  petId?: string;
}

export const recordService = {
  /**
   * Get all medical records (optionally filtered by childId or petId)
   */
  getRecords: async (params?: { childId?: string; petId?: string }): Promise<MedicalRecord[]> => {
    const response = await api.get('/records', { params });
    return response.data;
  },

  /**
   * Get a single record by ID
   */
  getRecord: async (id: string): Promise<MedicalRecord> => {
    const response = await api.get(`/records/${id}`);
    return response.data;
  },

  /**
   * Create a new medical record
   */
  createRecord: async (data: CreateRecordData): Promise<MedicalRecord> => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        formData.append(key, value as string | Blob);
      }
    });

    const response = await api.post('/records', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Update a medical record
   */
  updateRecord: async (id: string, data: Partial<CreateRecordData>): Promise<MedicalRecord> => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        formData.append(key, value as string | Blob);
      }
    });

    const response = await api.patch(`/records/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Delete a medical record
   */
  deleteRecord: async (id: string): Promise<void> => {
    await api.delete(`/records/${id}`);
  },

  /**
   * Download a record file
   */
  downloadRecordFile: async (id: string): Promise<Blob> => {
    const response = await api.get(`/records/${id}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};