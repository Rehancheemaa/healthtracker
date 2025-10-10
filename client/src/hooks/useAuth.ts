import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Custom hook to access the authentication context
 * @returns Authentication context with user and auth methods
 * @throws {Error} If used outside of an AuthProvider
 * 
 * @example
 * const { currentUser, login, logout } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Re-export types for convenience
export type { User } from '../context/AuthContext';