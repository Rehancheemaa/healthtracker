import React, { useState, useEffect } from 'react';
import styles from './NotificationPage.module.css';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  action?: {
    label: string;
    onClick: (id: string) => void;
  };
}

const NotificationPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1200));

        const mockNotifications: Notification[] = [
          {
            id: '1',
            title: 'Upcoming Vaccination Due',
            message: 'Your child’s next MMR vaccine is due in 10 days. Schedule an appointment today.',
            type: 'warning',
            timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
            read: false,
            action: { label: 'View Schedule', onClick: (id) => console.log('View schedule', id) }
          },
          {
            id: '2',
            title: 'Appointment Confirmed',
            message: 'Your appointment with Dr. Sarah Malik is confirmed for Oct 22, 2025 at 09:30 AM.',
            type: 'success',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            read: false,
            action: { label: 'View Details', onClick: (id) => console.log('Appointment details', id) }
          },
          {
            id: '3',
            title: 'New Health Update',
            message: 'Explore the new Child Immunization Tracker in your dashboard!',
            type: 'info',
            timestamp: new Date(Date.now() - 172800000).toISOString(),
            read: true,
            action: { label: 'Learn More', onClick: (id) => console.log('Learn more', id) }
          },
          {
            id: '4',
            title: 'Account Security Alert',
            message: 'A login from an unrecognized device was detected. Secure your account immediately.',
            type: 'error',
            timestamp: new Date(Date.now() - 259200000).toISOString(),
            read: false,
            action: { label: 'Secure Account', onClick: (id) => console.log('Secure account', id) }
          },
          {
            id: '5',
            title: 'System Maintenance Notice',
            message: 'The system will undergo maintenance on Oct 14 from 1:00 AM - 3:00 AM UTC.',
            type: 'info',
            timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
            read: true
          },
          {
            id: '6',
            title: 'Payment Reminder',
            message: 'Your subscription renewal payment is due tomorrow. Please update your payment method.',
            type: 'warning',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            read: false,
            action: { label: 'Update Payment', onClick: (id) => console.log('Payment update', id) }
          },
          {
            id: '7',
            title: 'Lab Report Ready',
            message: 'Your recent blood test report is now available for download.',
            type: 'success',
            timestamp: new Date(Date.now() - 5400000).toISOString(),
            read: true,
            action: { label: 'View Report', onClick: (id) => console.log('View report', id) }
          },
        ];

        setNotifications(mockNotifications);
      } catch (err) {
        setError('Failed to load notifications. Please try again later.');
        console.error('Error fetching notifications:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const handleDismiss = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const hasUnread = unreadCount > 0;

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'success':
        return { bg: '#ECFDF5', text: '#047857', icon: '✓' };
      case 'warning':
        return { bg: '#FFFBEB', text: '#B45309', icon: '⚠️' };
      case 'error':
        return { bg: '#FEF2F2', text: '#B91C1C', icon: '⛔' };
      case 'info':
      default:
        return { bg: '#EFF6FF', text: '#1D4ED8', icon: 'ℹ️' };
    }
  };

  if (loading) return <div className={styles.loadingState}><div className={styles.loadingSpinner} /></div>;
  if (error) return <div className={styles.errorState}>{error}</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          {hasUnread && (
            <span className={styles.unreadBadge}>{unreadCount} unread</span>
          )}
        </div>
        {hasUnread && (
          <button onClick={markAllAsRead} className={styles.markAllButton}>
            Mark all as read
          </button>
        )}
      </div>

      <div className={styles.notificationsList}>
        {notifications.map((n) => {
          const t = getTypeStyles(n.type);
          return (
            <div
              key={n.id}
              className={`${styles.notificationCard} ${!n.read ? styles.notificationCardUnread : ''}`}
            >
              <div className={styles.notificationContent}>
                <div className={styles.notificationHeader}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span
                      style={{
                        backgroundColor: t.bg,
                        color: t.text,
                        padding: '0.4rem 0.7rem',
                        borderRadius: '9999px',
                        fontSize: '0.9rem',
                        fontWeight: 600
                      }}
                    >
                      {t.icon}
                    </span>
                    <div>
                      <h3 className={styles.notificationTitle}>{n.title}</h3>
                      <p className={styles.notificationMessage}>{n.message}</p>
                    </div>
                  </div>
                  <span className={styles.notificationTime}>{formatTimeAgo(n.timestamp)}</span>
                </div>

                {n.action && (
                  <div className={styles.notificationActions}>
                    <button
                      onClick={() => n.action?.onClick(n.id)}
                      className={`${styles.actionButton} ${styles.primaryAction}`}
                    >
                      {n.action.label}
                    </button>
                    {!n.read && (
                      <button
                        onClick={() => handleDismiss(n.id)}
                        className={`${styles.actionButton} ${styles.secondaryAction}`}
                      >
                        Dismiss
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationPage;
