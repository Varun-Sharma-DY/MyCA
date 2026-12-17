import { useSyncExternalStore } from 'react';

/** What the person chose. "system" follows the device setting. */
export type ThemePreference = 'light' | 'dark' | 'system';
export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'myca_theme';
const THEME_COLOR: Record<Theme, string> = { light: '#f4f5fa', dark: '#121833' };

const darkQuery = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null);

export function readPreference(): ThemePreference {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === 'dark' || v === 'system' ? v : 'light';
  } catch {
    return 'light';
  }
}

export function resolveTheme(pref: ThemePreference, systemDark = !!darkQuery()?.matches): Theme {
  return pref === 'system' ? (systemDark ? 'dark' : 'light') : pref;
}

/** Puts the theme on <html> and on the browser chrome (address bar colour). */
export function applyTheme(theme: Theme, animate = false): void {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  const reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (animate && !reduce) {
    root.classList.add('theme-switching');
    window.setTimeout(() => root.classList.remove('theme-switching'), 320);
  }
  root.dataset.theme = theme;
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => {
    m.removeAttribute('media');
    m.setAttribute('content', THEME_COLOR[theme]);
  });
}

// A tiny store so every control showing the preference stays in sync.
let preference: ThemePreference = typeof window === 'undefined' ? 'light' : readPreference();
const listeners = new Set<() => void>();

export function setThemePreference(next: ThemePreference): void {
  preference = next;
  try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* storage unavailable: applies for this visit */ }
  applyTheme(resolveTheme(next), true);
  listeners.forEach(l => l());
}

if (typeof window !== 'undefined') {
  applyTheme(resolveTheme(preference));
  darkQuery()?.addEventListener('change', e => {
    if (preference === 'system') applyTheme(e.matches ? 'dark' : 'light', true);
  });
}

export function useThemePreference(): [ThemePreference, (p: ThemePreference) => void] {
  const pref = useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => preference,
    () => 'light' as ThemePreference
  );
  return [pref, setThemePreference];
}
