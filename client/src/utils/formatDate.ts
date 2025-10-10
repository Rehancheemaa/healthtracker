/**
 * Format a date string or Date object to a human-readable format
 * @param date - Date string or Date object
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 */
export const formatDate = (
    date: string | Date,
    options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  ): string => {
    if (!date) return '';
    
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    // Check if date is valid
    if (isNaN(dateObj.getTime())) {
      console.error('Invalid date:', date);
      return 'Invalid date';
    }
    
    return new Intl.DateTimeFormat('en-US', options).format(dateObj);
  };
  
  /**
   * Format a date to relative time (e.g., "2 days ago")
   * @param date - Date string or Date object
   * @returns Relative time string
   */
  export const formatRelativeTime = (date: string | Date): string => {
    if (!date) return '';
    
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
    
    // Define time intervals in seconds
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
      second: 1
    };
    
    // Find the largest interval
    for (const [unit, seconds] of Object.entries(intervals)) {
      const interval = Math.floor(diffInSeconds / seconds);
      if (interval >= 1) {
        return interval === 1 
          ? `${interval} ${unit} ago` 
          : `${interval} ${unit}s ago`;
      }
    }
    
    return 'Just now';
  };
  
  /**
   * Format a date to a time string (e.g., "2:30 PM")
   * @param date - Date string or Date object
   * @returns Formatted time string
   */
  export const formatTime = (date: string | Date): string => {
    if (!date) return '';
    
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(dateObj);
  };
  
  /**
   * Calculate age from birth date
   * @param birthDate - Birth date string or Date object
   * @returns Age in years
   */
  export const calculateAge = (birthDate: string | Date): number => {
    if (!birthDate) return 0;
    
    const birthDateObj = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
    const today = new Date();
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    
    return age;
  };
  
  /**
   * Check if a date is today
   * @param date - Date string or Date object
   * @returns Boolean indicating if the date is today
   */
  export const isToday = (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    
    return (
      dateObj.getDate() === today.getDate() &&
      dateObj.getMonth() === today.getMonth() &&
      dateObj.getFullYear() === today.getFullYear()
    );
  };
  
  /**
   * Get the start and end of a day
   * @param date - Date string or Date object
   * @returns Object with start and end of day as Date objects
   */
  export const getDayRange = (date: string | Date): { start: Date; end: Date } => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const start = new Date(dateObj);
    const end = new Date(dateObj);
    
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    
    return { start, end };
  };