import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export interface User {
  getIdToken?: () => unknown;  
  uid: string;
  email: string | null;
  displayName: string | null;
  token?: string;
}

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateEmail: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Simulate user authentication state
  useEffect(() => {
    // In a real app, you would listen to auth state changes here
    // For example, with Firebase: return onAuthStateChanged(auth, user => {...})
    const timer = setTimeout(() => {
      // For demo purposes, set a mock user
      // In a real app, you would get this from your auth provider
      const mockUser = localStorage.getItem('mockUser');
      if (mockUser) {
        setCurrentUser(JSON.parse(mockUser));
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // In a real app, you would call your authentication service here
      // const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Mock authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser = {
        uid: 'mock-user-id',
        email,
        displayName: email.split('@')[0],
      };
      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const signup = async (email: string, password: string, displayName: string) => {
    try {
      // In a real app, you would call your authentication service here
      // const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Mock registration
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser = {
        uid: 'mock-user-id-' + Math.random().toString(36).substr(2, 9),
        email,
        displayName,
      };
      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      navigate('/dashboard');
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // In a real app, you would call your authentication service here
      // await signOut(auth);
      
      // Mock logout
      await new Promise(resolve => setTimeout(resolve, 500));
      localStorage.removeItem('mockUser');
      setCurrentUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    // In a real app, you would call your authentication service here
    // await sendPasswordResetEmail(auth, email);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return;
  };

  const updateEmail = async (email: string) => {
    // In a real app, you would call your authentication service here
    // await updateEmail(currentUser, email);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentUser(prev => prev ? { ...prev, email } : null);
    return;
  };

  const updatePassword = async (password: string) => {
    // In a real app, you would call your authentication service here
    // await updatePassword(currentUser, password);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return;
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword,
    updateEmail,
    updatePassword,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};