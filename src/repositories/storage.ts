/**
 * Thin localStorage wrapper shared by the newer repositories. Swapping the app to a
 * real database means replacing the repositories that use this, not the services.
 */
export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or storage unavailable; the in-memory state still reflects the change.
  }
}
