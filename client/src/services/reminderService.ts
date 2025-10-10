// src/services/reminderService.ts
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/reminders'; // Update with your actual API URL

export const getReminders = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createReminder = async (reminderData: Omit<Reminder, 'id' | 'active'>) => {
  const response = await axios.post(API_URL, {
    ...reminderData,
    active: true
  });
  return response.data;
};

export const updateReminder = async (id: number, reminderData: Partial<Reminder>) => {
  const response = await axios.put(`${API_URL}/${id}`, reminderData);
  return response.data;
};

export const deleteReminder = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
};

export const toggleReminderStatus = async (id: number, active: boolean) => {
  const response = await axios.patch(`${API_URL}/${id}/status`, { active });
  return response.data;
};

// Add Reminder type at the bottom of the file
export interface Reminder {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'appointment' | 'vaccination' | 'medication' | 'other';
  active: boolean;
  notes?: string;
  childId?: number;
}