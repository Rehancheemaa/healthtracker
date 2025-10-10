/**
 * Check if a string is a valid email address
 * @param email - Email address to validate
 * @returns Boolean indicating if the email is valid
 */
export const isValidEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  
  /**
   * Check if a string is a strong password
   * - At least 8 characters
   * - At least one uppercase letter
   * - At least one lowercase letter
   * - At least one number
   * - At least one special character
   * @param password - Password to validate
   * @returns Object with isValid flag and error message if invalid
   */
  export const validatePassword = (password: string): { isValid: boolean; message?: string } => {
    if (password.length < 8) {
      return { isValid: false, message: 'Password must be at least 8 characters long' };
    }
    
    if (!/[A-Z]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one uppercase letter' };
    }
    
    if (!/[a-z]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one lowercase letter' };
    }
    
    if (!/[0-9]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one number' };
    }
    
    if (!/[^A-Za-z0-9]/.test(password)) {
      return { isValid: false, message: 'Password must contain at least one special character' };
    }
    
    return { isValid: true };
  };
  
  /**
   * Check if a string is a valid URL
   * @param url - URL to validate
   * @returns Boolean indicating if the URL is valid
   */
  export const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };
  
  /**
   * Check if a value is empty
   * @param value - Value to check
   * @returns Boolean indicating if the value is empty
   */
  export const isEmpty = (value: any): boolean => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim().length === 0;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  };
  
  /**
   * Validate a phone number
   * @param phone - Phone number to validate
   * @returns Boolean indicating if the phone number is valid
   */
  export const isValidPhoneNumber = (phone: string): boolean => {
    const re = /^\+?[\d\s-()]{10,}$/;
    return re.test(phone);
  };
  
  /**
   * Validate a date string
   * @param dateString - Date string to validate
   * @returns Boolean indicating if the date is valid
   */
  export const isValidDate = (dateString: string): boolean => {
    const date = new Date(dateString);
    return !isNaN(date.getTime());
  };
  
  /**
   * Validate a file
   * @param file - File object
   * @param options - Validation options
   * @returns Object with isValid flag and error message if invalid
   */
  export const validateFile = (
    file: File,
    options: {
      allowedTypes?: string[];
      maxSizeMB?: number;
    } = {}
  ): { isValid: boolean; message?: string } => {
    const { allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'], maxSizeMB = 5 } = options;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
  
    if (!allowedTypes.includes(file.type)) {
      return { 
        isValid: false, 
        message: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}` 
      };
    }
  
    if (file.size > maxSizeBytes) {
      return { 
        isValid: false, 
        message: `File is too large. Maximum size is ${maxSizeMB}MB` 
      };
    }
  
    return { isValid: true };
  };