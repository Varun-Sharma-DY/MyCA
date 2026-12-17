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

type ViewTransitionDoc = Document & { startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> } };

/**
 * Changes the theme. Given the point the change was asked from (the
 * appearance button), the new theme spreads out from there in a circle;
 * otherwise, or with reduced motion, the colours cross-fade.
 */
export function setThemePreference(next: ThemePreference, from?: { x: number; y: number }): void {
  preference = next;
  try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* storage unavailable: applies for this visit */ }
  const theme = resolveTheme(next);
  const root = document.documentElement;
  const doc = document as ViewTransitionDoc;
  const reduce = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (from && doc.startViewTransition && !reduce && root.dataset.theme !== theme) {
    root.classList.add('theme-reveal');
    const transition = doc.startViewTransition(() => applyTheme(theme));
    transition.ready.then(() => {
      const radius = Math.hypot(Math.max(from.x, window.innerWidth - from.x), Math.max(from.y, window.innerHeight - from.y));
      root.animate(
        { clipPath: [`circle(0px at ${from.x}px ${from.y}px)`, `circle(${radius}px at ${from.x}px ${from.y}px)`] },
        { duration: 620, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => undefined);
    transition.finished.finally(() => root.classList.remove('theme-reveal'));
  } else {
    applyTheme(theme, true);
  }
  listeners.forEach(l => l());
}

if (typeof window !== 'undefined') {
  applyTheme(resolveTheme(preference));
  darkQuery()?.addEventListener('change', e => {
    if (preference === 'system') applyTheme(e.matches ? 'dark' : 'light', true);
  });
}

export function useThemePreference(): [ThemePreference, (p: ThemePreference, from?: { x: number; y: number }) => void] {
  const pref = useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => preference,
    () => 'light' as ThemePreference
  );
  return [pref, setThemePreference];
}
