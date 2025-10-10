import { useAuth } from 'context/AuthContext';
import { useState, useCallback } from 'react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface FetchOptions extends RequestInit {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: BodyInit | null;
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  fetchData: (url: string, options?: FetchOptions) => Promise<T | null>;
  clearError: () => void;
}

/**
 * Custom hook for making HTTP requests
 * @template T - The expected response data type
 * @returns {UseFetchResult<T>} Object containing data, loading state, error, and fetch function
 * 
 * @example
 * const { data, loading, error, fetchData } = useFetch<User[]>();
 * 
 * // In a useEffect or event handler:
 * const loadUsers = async () => {
 *   const users = await fetchData('/api/users');
 *   console.log(users);
 * };
 */
export const useFetch = <T = any>(): UseFetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async (url: string, options: FetchOptions = {}) => {
    setLoading(true);
    setError(null);
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      // Add any default headers here
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      // Handle 204 No Content
      if (response.status === 204) {
        setData(null);
        return null;
      }

      const responseData = await response.json();
      setData(responseData);
      return responseData;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An unknown error occurred');
      setError(error);
      console.error('Fetch error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { data, loading, error, fetchData, clearError };
};

/**
 * Hook for making authenticated API requests
 * Automatically includes the auth token in the request headers
 * @template T - The expected response data type
 * @returns {UseFetchResult<T>} Object containing data, loading state, error, and fetch function
 */
export const useAuthFetch = <T = any>(): UseFetchResult<T> => {
  const { currentUser } = useAuth();
  const { data, loading, error, fetchData, clearError } = useFetch<T>();

  const authFetch = useCallback(async (url: string, options: FetchOptions = {}) => {
    if (!currentUser) {
      throw new Error('User is not authenticated');
    }

    // Get the auth token (implementation depends on your auth system)
    const token = await currentUser.getIdToken?.(); // For Firebase Auth
    // const token = localStorage.getItem('token'); // For JWT in localStorage

    return fetchData(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  }, [currentUser, fetchData]);

  return { data, loading, error, fetchData: authFetch, clearError };
};