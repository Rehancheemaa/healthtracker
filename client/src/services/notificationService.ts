import api from './api';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  action?: {
    label: string;
    url: string;
  };
  createdAt: string;
  updatedAt: string;
}

export const notificationService = {
  /**
   * Get all notifications for the current user
   */
  getNotifications: async (): Promise<Notification[]> => {
    const response = await api.get('/notifications');
    return response.data;
  },

  /**
   * Get unread notifications count
   */
  getUnreadCount: async (): Promise<number> => {
    const response = await api.get('/notifications/unread-count');
    return response.data.count;
  },

  /**
   * Mark a notification as read
   */
  markAsRead: async (id: string): Promise<Notification> => {
    const response = await api.patch(`/notifications/${id}/read`);
    return response.data;
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: async (): Promise<void> => {
    await api.patch('/notifications/mark-all-read');
  },

  /**
   * Delete a notification
   */
  deleteNotification: async (id: string): Promise<void> => {
    await api.delete(`/notifications/${id}`);
  },

  /**
   * Delete all read notifications
   */
  deleteAllRead: async (): Promise<void> => {
    await api.delete('/notifications/read');
  },

  /**
   * Subscribe to push notifications
   */
  subscribeToPushNotifications: async (subscription: PushSubscription): Promise<void> => {
    await api.post('/notifications/subscribe', { subscription });
  },

  /**
   * Unsubscribe from push notifications
   */
  unsubscribeFromPushNotifications: async (endpoint: string): Promise<void> => {
    await api.post('/notifications/unsubscribe', { endpoint });
  },
};