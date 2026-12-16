/**
 * Single switch between demo and production behaviour. Everything that is
 * demo-only (fixed reference date, seeded data, mock auth) keys off this so it
 * can be turned off in one place when a real backend replaces the mock layer.
 */
export const APP_CONFIG = {
  dataMode: 'DEMO' as 'DEMO' | 'LIVE',
  /** The demo dataset is written around this date, so "days remaining" stay meaningful. */
  demoReferenceDate: '2025-05-09'
} as const;

export const isDemoMode = (): boolean => APP_CONFIG.dataMode === 'DEMO';
