import { describe, expect, it } from 'vitest';
import { resolveTheme } from './theme';

describe('theme preference', () => {
  it('uses the chosen theme, or the device setting for "system"', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
});
