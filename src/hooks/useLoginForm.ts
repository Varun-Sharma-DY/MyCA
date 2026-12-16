import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';

export interface LoginFieldErrors {
  loginEmail?: string;
  loginPassword?: string;
}

/**
 * Owns all state, validation, and submit behavior for the Log In form,
 * extracted verbatim from LoginPage.tsx.
 */
export function useLoginForm() {
  const { login, error, clearError } = useAuth();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const clearFieldError = (field: keyof LoginFieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (error) clearError();
  };

  const updateLoginEmail = (value: string) => {
    setLoginEmail(value);
    clearFieldError('loginEmail');
  };

  const updateLoginPassword = (value: string) => {
    setLoginPassword(value);
    clearFieldError('loginPassword');
  };

  const resetFieldErrors = () => setFieldErrors({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: LoginFieldErrors = {};

    if (!loginEmail.trim()) {
      errors.loginEmail = 'Email address is required.';
    } else if (!isValidEmail(loginEmail)) {
      errors.loginEmail = 'Please enter a valid email address.';
    }

    if (!loginPassword) {
      errors.loginPassword = 'Password is required.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      await login({
        email: loginEmail.trim().toLowerCase(),
        password: loginPassword,
        rememberMe
      });
    } catch {
      // Error handled in AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  /** Quick Demo account selector for testing — populates and submits the login form. */
  const handleQuickDemo = async (demoEmail: string) => {
    setLoginEmail(demoEmail);
    setLoginPassword('password123');
    setIsLoading(true);
    clearError();
    setFieldErrors({});
    try {
      await login({
        email: demoEmail,
        password: 'password123',
        rememberMe: true
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    loginEmail,
    loginPassword,
    rememberMe,
    setRememberMe,
    fieldErrors,
    isLoading,
    updateLoginEmail,
    updateLoginPassword,
    resetFieldErrors,
    handleSubmit,
    handleQuickDemo
  };
}

export type UseLoginFormResult = ReturnType<typeof useLoginForm>;
