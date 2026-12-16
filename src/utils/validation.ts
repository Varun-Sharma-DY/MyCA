/**
 * Shared, pure validation helpers used across auth forms and the onboarding wizard.
 * Logic extracted verbatim from LoginPage.tsx / OnboardingFlow.tsx — no rule changes.
 */

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export const PAN_LENGTH = 10;

/** Matches the app's existing PAN check: exactly 10 characters, non-empty. */
export function isValidPan(pan: string): boolean {
  return pan.trim().length === PAN_LENGTH;
}

export const GSTIN_LENGTH = 15;

/** Matches the app's existing GSTIN check: exactly 15 characters, non-empty. */
export function isValidGstin(gstin: string | undefined | null): boolean {
  return !!gstin && gstin.trim().length === GSTIN_LENGTH;
}

export const MIN_PASSWORD_LENGTH = 8;

export function isValidPasswordLength(password: string): boolean {
  return password.length >= MIN_PASSWORD_LENGTH;
}

export function passwordsMatch(password: string, confirmPassword: string): boolean {
  return password === confirmPassword;
}
