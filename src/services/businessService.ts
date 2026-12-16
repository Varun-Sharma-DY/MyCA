import { businessRepository } from '../repositories/businessRepository';
import { Business } from '../types';
import { requirePermission } from './authorization';
import { auditService } from './auditService';

/** Flattens nested profile objects to dotted keys so the audit trail can show exactly which field changed. */
export function diffProfile(before: Record<string, any>, after: Record<string, any>, prefix = ''): { previous: Record<string, unknown>; next: Record<string, unknown> } {
  const previous: Record<string, unknown> = {};
  const next: Record<string, unknown> = {};
  const ignored = new Set(['updatedAt', 'complianceHealthScore', 'profileCompletionPercentage']);
  for (const key of new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    if (!prefix && ignored.has(key)) continue;
    const a = before?.[key];
    const b = after?.[key];
    const path = prefix ? `${prefix}.${key}` : key;
    if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      const inner = diffProfile(a, b, path);
      Object.assign(previous, inner.previous);
      Object.assign(next, inner.next);
    } else if (JSON.stringify(a) !== JSON.stringify(b)) {
      previous[path] = a ?? null;
      next[path] = b ?? null;
    }
  }
  return { previous, next };
}

export const businessService = {
  async getBusinesses(): Promise<Business[]> {
    const res = await businessRepository.getBusinesses();
    return res.data;
  },

  async getBusinessById(businessId: string): Promise<Business> {
    const res = await businessRepository.getBusinessById(businessId);
    return res.data;
  },

  async createBusiness(businessData: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'complianceHealthScore' | 'profileCompletionPercentage'>): Promise<Business> {
    const res = await businessRepository.createBusiness(businessData);
    return res.data;
  },

  async updateProfile(businessId: string, updates: Partial<Business>): Promise<Business> {
    requirePermission('business.edit_profile');
    const before = (await businessRepository.getBusinessById(businessId)).data;
    const res = await businessRepository.updateBusinessProfile(businessId, updates);
    const { previous, next } = diffProfile(before, res.data);
    const keys = Object.keys(next);
    if (keys.length > 0) {
      await auditService.recordQuietly({
        businessId,
        action: 'PROFILE_UPDATED',
        entity: { type: 'BUSINESS', id: businessId, label: res.data.legalName },
        summary: `Changed ${keys.length} profile field${keys.length === 1 ? '' : 's'}: ${keys.slice(0, 4).join(', ')}${keys.length > 4 ? '…' : ''}.`,
        previousValue: previous as Record<string, unknown>,
        newValue: next as Record<string, unknown>,
        context: 'Business Profile'
      });
    }
    return res.data;
  }
};
