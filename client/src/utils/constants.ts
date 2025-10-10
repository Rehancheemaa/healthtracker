// API related constants
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const;

// Application routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  CHILDREN: {
    LIST: '/children',
    ADD: '/children/add',
    DETAIL: (id: string) => `/children/${id}`,
    EDIT: (id: string) => `/children/${id}/edit`,
  },
  PETS: {
    LIST: '/pets',
    ADD: '/pets/add',
    DETAIL: (id: string) => `/pets/${id}`,
    EDIT: (id: string) => `/pets/${id}/edit`,
  },
  VACCINES: {
    LIST: '/vaccines',
    ADD: '/vaccines/add',
    DETAIL: (id: string) => `/vaccines/${id}`,
    EDIT: (id: string) => `/vaccines/${id}/edit`,
  },
  RECORDS: {
    LIST: '/records',
    ADD: '/records/add',
    DETAIL: (id: string) => `/records/${id}`,
    EDIT: (id: string) => `/records/${id}/edit`,
  },
} as const;

// Common constants
export const GENDERS = ['male', 'female', 'other', 'prefer-not-to-say'] as const;

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export const VACCINE_STATUSES = ['pending', 'administered', 'overdue'] as const;

export const RECORD_TYPES = ['prescription', 'lab_result', 'doctor_note', 'other'] as const;

export const NOTIFICATION_TYPES = ['info', 'success', 'warning', 'error'] as const;

// Date and time formats
export const DATE_FORMATS = {
  SHORT: 'MM/dd/yyyy',
  LONG: 'MMMM dd, yyyy',
  ISO: 'yyyy-MM-dd',
  TIME: 'h:mm a',
  DATETIME: 'MMM d, yyyy h:mm a',
} as const;

// Form validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_DATE: 'Please enter a valid date',
  FILE_TOO_LARGE: (maxSizeMB: number) => `File must be less than ${maxSizeMB}MB`,
  INVALID_FILE_TYPE: (types: string[]) => `File must be one of: ${types.join(', ')}`,
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Unable to connect to the server. Please check your internet connection.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  TIMEOUT: 'The request timed out. Please try again.',
  UNKNOWN: 'An unknown error occurred.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  SAVED: 'Your changes have been saved successfully.',
  CREATED: 'Successfully created.',
  UPDATED: 'Successfully updated.',
  DELETED: 'Successfully deleted.',
} as const;

// Breakpoints for responsive design
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Default pagination settings
export const PAGINATION_DEFAULTS = {
  PAGE_SIZE: 10,
  PAGE_SIZES: [10, 25, 50, 100],
} as const;

// Default theme settings
export const THEME = {
  DEFAULT: 'light',
  DARK: 'dark',
  LIGHT: 'light',
} as const;