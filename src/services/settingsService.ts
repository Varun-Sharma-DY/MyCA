import type { BusinessPreferences } from '../types';
import { settingsRepository } from '../repositories/settingsRepository';
import { requirePermission } from './authorization';
import { auditService } from './auditService';

type Section = keyof BusinessPreferences;

const SECTION_LABEL: Record<Section, string> = {
  records: 'Record preferences',
  compliance: 'Compliance preferences',
  privacy: 'Privacy & security'
};

export const settingsService = {
  getPreferences(businessId: string): Promise<BusinessPreferences> {
    return settingsRepository.getPreferences(businessId);
  },

  /** Saves one section and logs exactly which values changed (previous → new). */
  async updateSection<S extends Section>(businessId: string, section: S, patch: Partial<BusinessPreferences[S]>): Promise<BusinessPreferences> {
    requirePermission(section === 'privacy' ? 'settings.privacy' : 'settings.preferences');
    const current = await settingsRepository.getPreferences(businessId);
    const before = current[section] as unknown as Record<string, unknown>;
    const next = { ...before, ...(patch as Record<string, unknown>) };

    const changedKeys = Object.keys(next).filter(k => before[k] !== next[k]);
    if (changedKeys.length === 0) return current;

    const updated: BusinessPreferences = { ...current, [section]: next };
    await settingsRepository.savePreferences(businessId, updated);
    await auditService.recordQuietly({
      businessId,
      action: 'PREFERENCES_CHANGED',
      entity: { type: 'SETTINGS', id: `${businessId}:${section}`, label: SECTION_LABEL[section] },
      summary: `Changed ${SECTION_LABEL[section].toLowerCase()}: ${changedKeys.join(', ')}.`,
      previousValue: Object.fromEntries(changedKeys.map(k => [k, before[k] as string | number | boolean | null])),
      newValue: Object.fromEntries(changedKeys.map(k => [k, next[k] as string | number | boolean | null])),
      context: `Settings → ${SECTION_LABEL[section]}`
    });
    return updated;
  }
};
