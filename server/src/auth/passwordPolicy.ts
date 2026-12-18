// A short deny-list of the passwords people actually pick. A breached-password API check can replace it later.
const COMMON = new Set([
  'password', 'password1', 'password123', '12345678', '123456789', '1234567890', 'qwertyui', 'qwerty123', 'iloveyou',
  'admin123', 'welcome1', 'welcome123', 'abc12345', 'letmein1', 'changeme', 'passw0rd', 'india123', 'india@123',
  'mycapassword', 'sharma123', 'test1234', 'monkey123', 'dragon123', 'football1', 'baseball1',
]);

/** Returns a user-facing problem, or null if the password is acceptable. */
export function passwordProblem(password: string, email?: string): string | null {
  if (password.length < 8) return 'Min 8 characters required';
  if (password.length > 128) return 'Max 128 characters';
  if (COMMON.has(password.toLowerCase())) return 'This password is too common';
  const local = email?.split('@')[0]?.toLowerCase();
  if (local && local.length >= 4 && password.toLowerCase().includes(local)) return 'Password must not contain your email name';
  if (/^(.)\1+$/.test(password)) return 'Password is too repetitive';
  return null;
}
