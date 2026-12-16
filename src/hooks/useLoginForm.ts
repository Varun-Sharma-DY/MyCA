import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/validation';

const EMAIL_HINT = 'Enter a valid email address, for example name@company.com.';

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

  /**
   * Progressive validation when a field loses focus: only format problems in
   * something the user has typed. "Required" is left for submit, so nobody is
   * scolded for tabbing past an empty field.
   */
  const validateOnBlur = (field: keyof LoginFieldErrors) => {
    if (field === 'loginEmail' && loginEmail.trim() && !isValidEmail(loginEmail)) {
      setFieldErrors(prev => ({ ...prev, loginEmail: EMAIL_HINT }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: LoginFieldErrors = {};

    if (!loginEmail.trim()) {
      errors.loginEmail = 'Enter the email address you signed up with.';
    } else if (!isValidEmail(loginEmail)) {
      errors.loginEmail = EMAIL_HINT;
    }

    if (!loginPassword) {
      errors.loginPassword = 'Enter your password.';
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
    validateOnBlur,
    handleSubmit,
    handleQuickDemo
  };
}

export type UseLoginFormResult = ReturnType<typeof useLoginForm>;
