import api from './api';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  // Add other user properties as needed
}

interface UpdateProfileData {
  name?: string;
  email?: string;
  // Add other updatable fields
}

export const userService = {
  /**
   * Get current user's profile
   */
  getProfile: async (): Promise<UserProfile> => {
    const response = await api.get('/users/me');
    return response.data;
  },

  /**
   * Update current user's profile
   */
  updateProfile: async (data: UpdateProfileData): Promise<UserProfile> => {
    const response = await api.patch('/users/me', data);
    return response.data;
  },

  /**
   * Change user's password
   */
  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await api.post('/users/change-password', { currentPassword, newPassword });
  },

  /**
   * Delete current user's account
   */
  deleteAccount: async (): Promise<void> => {
    await api.delete('/users/me');
  },
};