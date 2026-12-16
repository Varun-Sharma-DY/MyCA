import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { isValidEmail, isValidPasswordLength, passwordsMatch } from '../utils/validation';

export interface SignupFieldErrors {
  fullName?: string;
  signupEmail?: string;
  signupPassword?: string;
  confirmPassword?: string;
}

/**
 * Owns all state, validation, and submit behavior for the Sign Up form,
 * extracted verbatim from LoginPage.tsx.
 */
export function useSignupForm() {
  const { register, error, clearError } = useAuth();

  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<SignupFieldErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

  const clearFieldError = (field: keyof SignupFieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (error) clearError();
  };

  const updateFullName = (value: string) => { setFullName(value); clearFieldError('fullName'); };
  const updateSignupEmail = (value: string) => { setSignupEmail(value); clearFieldError('signupEmail'); };
  const updateSignupPassword = (value: string) => { setSignupPassword(value); clearFieldError('signupPassword'); };
  const updateConfirmPassword = (value: string) => { setConfirmPassword(value); clearFieldError('confirmPassword'); };

  const resetFieldErrors = () => setFieldErrors({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: SignupFieldErrors = {};

    if (!fullName.trim()) {
      errors.fullName = 'Full name is required.';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!signupEmail.trim()) {
      errors.signupEmail = 'Email address is required.';
    } else if (!isValidEmail(signupEmail)) {
      errors.signupEmail = 'Please enter a valid email address.';
    }

    if (!signupPassword) {
      errors.signupPassword = 'Password is required.';
    } else if (!isValidPasswordLength(signupPassword)) {
      errors.signupPassword = 'Password must be at least 8 characters long.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Confirm password is required.';
    } else if (!passwordsMatch(signupPassword, confirmPassword)) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      await register({
        fullName: fullName.trim(),
        email: signupEmail.trim().toLowerCase(),
        password: signupPassword,
        agreeToTerms: false // Will be prompted in legal consent step
      });
    } catch {
      // Handled in context
    } finally {
      setIsLoading(false);
    }
  };

  const triggerOauthNotice = () => {
    setOauthNotice('Google OAuth integration is in configuration preview. Please sign up with your email and password above.');
  };

  const dismissOauthNotice = () => setOauthNotice(null);

  return {
    fullName,
    signupEmail,
    signupPassword,
    confirmPassword,
    fieldErrors,
    isLoading,
    oauthNotice,
    updateFullName,
    updateSignupEmail,
    updateSignupPassword,
    updateConfirmPassword,
    resetFieldErrors,
    handleSubmit,
    triggerOauthNotice,
    dismissOauthNotice
  };
}

export type UseSignupFormResult = ReturnType<typeof useSignupForm>;
