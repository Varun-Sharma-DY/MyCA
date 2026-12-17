/**
 * Marks the moment someone arrives in the workspace from the sign-in or
 * onboarding screens, so the shell can play its one-time arrival (the dark
 * backdrop dissolving as the workspace settles in). A reload of an already
 * open workspace plays nothing.
 */
const KEY = 'myca_arrival';
const WINDOW_MS = 8000;

export function markArrival(): void {
  try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* storage unavailable: no arrival animation */ }
}

/** Whether an arrival was marked moments ago (read-only; see clearArrival). */
export function hasRecentArrival(): boolean {
  try {
    const at = Number(sessionStorage.getItem(KEY));
    return !!at && Date.now() - at < WINDOW_MS;
  } catch {
    return false;
  }
}

export function clearArrival(): void {
  try { sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}
