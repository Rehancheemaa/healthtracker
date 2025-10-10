import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { useAuth } from '../context/AuthContext';

// Define the shape of your auth state
interface AuthState {
  currentUser: {
    token: string;
    // Add other user properties as needed
  } | null;
}

// Create axios instance with proper typing
const api: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  async (config ) => {
    try {
      const auth = useAuth();
      if (auth?.currentUser?.token) {
        config.headers.Authorization = `Bearer ${auth.currentUser.token}`;
      }
      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Handle different HTTP status codes
      switch (error.response.status) {
        case 401:
          console.error('Unauthorized - please login again');
          // Optionally redirect to login or refresh token
          break;
        case 403:
          console.error('Forbidden - insufficient permissions');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Server error - please try again later');
          break;
        default:
          console.error('An error occurred');
      }
    } else if (error.request) {
      console.error('No response received from server');
    } else {
      console.error('Request setup error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;