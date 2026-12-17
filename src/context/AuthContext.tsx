import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterCredentials } from '../types';
import { authService } from '../services';
import { clearViewState } from '../hooks/useViewState';
import { resourceCache } from '../hooks/resourceCache';
import { markArrival } from '../components/layout/arrival';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  termsAccepted: boolean;
  onboardingCompleted: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<User>;
  register: (credentials: RegisterCredentials) => Promise<User>;
  acceptTerms: (termsVersion?: string, privacyVersion?: string) => Promise<void>;
  setUser: (user: User | null) => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  verifyEmail: (code: string) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUser = async () => {
    try {
      const currentUser = await authService.getCurrentSession();
      setUser(currentUser);
    } catch {
      // Keep existing state or null
    }
  };

  useEffect(() => {
    let isMounted = true;
    async function initSession() {
      try {
        const currentUser = await authService.getCurrentSession();
        if (isMounted) {
          setUser(currentUser);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    initSession();
    return () => { isMounted = false; };
  }, []);

  const login = async (credentials: LoginCredentials): Promise<User> => {
    setIsLoading(true);
    setError(null);
    try {
      const loggedInUser = await authService.login(credentials);
      markArrival();
      setUser(loggedInUser);
      return loggedInUser;
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please check your credentials.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<User> => {
    setIsLoading(true);
    setError(null);
    try {
      const registeredUser = await authService.register(credentials);
      markArrival();
      setUser(registeredUser);
      return registeredUser;
    } catch (err: any) {
      setError(err?.message || 'Registration failed.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const acceptTerms = async (termsVersion: string = '2025.1', privacyVersion: string = '2025.1') => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedUser = await authService.acceptTerms(termsVersion, privacyVersion);
      setUser(updatedUser);
    } catch (err: any) {
      setError(err?.message || 'Failed to record legal consent.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      // Remembered filters and tabs belong to the signed-in session only.
      clearViewState();
      resourceCache.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyEmail = async (code: string) => {
    setIsLoading(true);
    try {
      const ok = await authService.verifyEmail(code);
      if (ok && user) {
        setUser({ ...user, emailVerified: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  const termsAccepted = !!user?.termsAccepted;
  const onboardingCompleted = !!user?.onboardingCompleted;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        termsAccepted,
        onboardingCompleted,
        isLoading,
        error,
        login,
        register,
        acceptTerms,
        setUser,
        refreshUser,
        logout,
        verifyEmail,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
