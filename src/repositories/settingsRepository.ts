import { DEFAULT_PREFERENCES, type BusinessPreferences } from '../types';
import type { SettingsRepository } from './contracts';
import { readJson, writeJson } from './storage';

const KEY = 'myca_business_preferences';

type Store = Record<string, BusinessPreferences>;

/** Fills any keys added since a preference set was saved, so older saved data never breaks newer screens. */
function withDefaults(saved: Partial<BusinessPreferences> | undefined): BusinessPreferences {
  return {
    records: { ...DEFAULT_PREFERENCES.records, ...saved?.records },
    compliance: { ...DEFAULT_PREFERENCES.compliance, ...saved?.compliance },
    privacy: { ...DEFAULT_PREFERENCES.privacy, ...saved?.privacy }
  };
}

export const settingsRepository: SettingsRepository = {
  async getPreferences(businessId) {
    return withDefaults(readJson<Store>(KEY, {})[businessId]);
  },
  async savePreferences(businessId, prefs) {
    const store = readJson<Store>(KEY, {});
    store[businessId] = prefs;
    writeJson(KEY, store);
  }
};

/** Synchronous read for hooks that cannot await (initial filter state). */
export function readPreferencesSync(businessId: string | undefined): BusinessPreferences {
  return withDefaults(businessId ? readJson<Store>(KEY, {})[businessId] : undefined);
}
