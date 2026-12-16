import { describe, it, expect } from 'vitest';
import { isValidEmail, isValidPan, isValidGstin, isValidPasswordLength, passwordsMatch } from './validation';

describe('isValidEmail', () => {
  it('accepts well-formed addresses, ignoring surrounding whitespace', () => {
    expect(isValidEmail('director@enterprise.in')).toBe(true);
    expect(isValidEmail('  rajesh.sharma@sharmaeng.in  ')).toBe(true);
  });

  it('rejects malformed addresses', () => {
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail('no-at-sign.in')).toBe(false);
    expect(isValidEmail('missing@tld')).toBe(false);
    expect(isValidEmail('has space@x.in')).toBe(false);
  });
});

describe('isValidPan', () => {
  it('requires exactly 10 characters after trimming', () => {
    expect(isValidPan('ABCDE1234F')).toBe(true);
    expect(isValidPan(' ABCDE1234F ')).toBe(true);
    expect(isValidPan('ABCDE1234')).toBe(false);
    expect(isValidPan('')).toBe(false);
  });
});

describe('isValidGstin', () => {
  it('requires exactly 15 characters and rejects empty/missing values', () => {
    expect(isValidGstin('27AABCE1234F1Z5')).toBe(true);
    expect(isValidGstin('27AABCE1234F1Z')).toBe(false);
    expect(isValidGstin('')).toBe(false);
    expect(isValidGstin(undefined)).toBe(false);
    expect(isValidGstin(null)).toBe(false);
  });
});

describe('password rules', () => {
  it('enforces an 8-character minimum', () => {
    expect(isValidPasswordLength('1234567')).toBe(false);
    expect(isValidPasswordLength('12345678')).toBe(true);
  });

  it('compares password confirmation exactly', () => {
    expect(passwordsMatch('secret123', 'secret123')).toBe(true);
    expect(passwordsMatch('secret123', 'Secret123')).toBe(false);
  });
});
