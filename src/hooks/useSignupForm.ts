import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { isValidEmail, isValidPasswordLength, passwordsMatch } from '../utils/validation';

const EMAIL_HINT = 'Enter a valid email address, for example name@company.com.';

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

  /** Progressive validation on blur — format problems only; "required" waits for submit. */
  const validateOnBlur = (field: keyof SignupFieldErrors) => {
    const set = (msg: string) => setFieldErrors(prev => ({ ...prev, [field]: msg }));
    if (field === 'fullName' && fullName.trim() && fullName.trim().length < 2) set('Enter your full name (at least 2 characters).');
    if (field === 'signupEmail' && signupEmail.trim() && !isValidEmail(signupEmail)) set(EMAIL_HINT);
    if (field === 'signupPassword' && signupPassword && !isValidPasswordLength(signupPassword)) set(`Use at least 8 characters — ${8 - signupPassword.length} more needed.`);
    if (field === 'confirmPassword' && confirmPassword && !passwordsMatch(signupPassword, confirmPassword)) set('This does not match the password above. Re-type it exactly.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: SignupFieldErrors = {};

    if (!fullName.trim()) {
      errors.fullName = 'Enter your full name as it should appear on records.';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'Enter your full name (at least 2 characters).';
    }

    if (!signupEmail.trim()) {
      errors.signupEmail = 'Enter an email address — you will sign in with it.';
    } else if (!isValidEmail(signupEmail)) {
      errors.signupEmail = EMAIL_HINT;
    }

    if (!signupPassword) {
      errors.signupPassword = 'Choose a password of at least 8 characters.';
    } else if (!isValidPasswordLength(signupPassword)) {
      errors.signupPassword = 'Use at least 8 characters for your password.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Re-type your password to confirm it.';
    } else if (!passwordsMatch(signupPassword, confirmPassword)) {
      errors.confirmPassword = 'This does not match the password above. Re-type it exactly.';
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
    validateOnBlur,
    handleSubmit,
    triggerOauthNotice,
    dismissOauthNotice
  };
}

export type UseSignupFormResult = ReturnType<typeof useSignupForm>;
