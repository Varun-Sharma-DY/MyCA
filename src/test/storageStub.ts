import { vi } from 'vitest';

/** In-memory localStorage for service tests (the default test environment has none). */
export function installStorageStub(): { clear: () => void; raw: Map<string, string> } {
  const raw = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => (raw.has(k) ? raw.get(k)! : null),
    setItem: (k: string, v: string) => { raw.set(k, String(v)); },
    removeItem: (k: string) => { raw.delete(k); },
    clear: () => raw.clear()
  });
  return { clear: () => raw.clear(), raw };
}
