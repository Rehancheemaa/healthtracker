import React from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: Date | string;
  read: boolean;
  action?: {
    label: string;
    onClick: (id: string) => void;
  };
}

interface NotificationCardProps {
  notification: Notification;
  onDismiss?: (id: string) => void;
  className?: string;
}

const typeIcons = {
  info: (
    <div className="p-1.5 rounded-full bg-blue-100">
      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  ),
  warning: (
    <div className="p-1.5 rounded-full bg-yellow-100">
      <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  ),
  success: (
    <div className="p-1.5 rounded-full bg-green-100">
      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  ),
  error: (
    <div className="p-1.5 rounded-full bg-red-100">
      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  ),
};

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onDismiss,
  className = '',
}) => {
  const formatTimeAgo = (date: Date | string) => {
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      return formatDistanceToNow(dateObj, { addSuffix: true });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'some time ago';
    }
  };

  const getTypeStyles = () => {
    switch (notification.type) {
      case 'info':
        return 'border-l-4 border-blue-500';
      case 'warning':
        return 'border-l-4 border-yellow-500';
      case 'success':
        return 'border-l-4 border-green-500';
      case 'error':
        return 'border-l-4 border-red-500';
      default:
        return 'border-l-4 border-gray-400';
    }
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm ${getTypeStyles()} ${
        !notification.read ? 'ring-1 ring-blue-100' : ''
      } transition-all duration-200 hover:shadow-md ${className}`}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 mr-3">
            {typeIcons[notification.type]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3
                className={`text-sm font-medium leading-5 ${
                  notification.read ? 'text-gray-500' : 'text-gray-900'
                }`}
              >
                {notification.title}
              </h3>
              <div className="ml-2 flex-shrink-0 flex">
                <button
                  onClick={() => onDismiss?.(notification.id)}
                  className="inline-flex text-gray-400 hover:text-gray-500 focus:outline-none"
                  aria-label="Dismiss"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mt-1 flex items-center text-xs text-gray-500">
              <time dateTime={new Date(notification.timestamp).toISOString()}>
                {formatTimeAgo(notification.timestamp)}
              </time>
            </div>
            <p
              className={`mt-2 text-sm ${
                notification.read ? 'text-gray-500' : 'text-gray-700'
              }`}
            >
              {notification.message}
            </p>
            {notification.action && (
              <div className="mt-3">
                <button
                  onClick={() => notification.action?.onClick(notification.id)}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  {notification.action.label}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;