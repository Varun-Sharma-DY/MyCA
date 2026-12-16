import { complianceRepository } from '../repositories/complianceRepository';
import { requirePermission } from './authorization';
import { auditService } from './auditService';
import { getSessionActor } from './sessionActor';
import { ComplianceItem, FilingSubmissionPayload, ComplianceStatus, ComplianceCategory } from '../types';

export const complianceService = {
  async getCompliances(businessId: string): Promise<ComplianceItem[]> {
    const res = await complianceRepository.getCompliances(businessId);
    return res.data;
  },

  async getApplicableCompliances(businessId: string = 'demo-b1'): Promise<ComplianceItem[]> {
    const res = await complianceRepository.getCompliances(businessId);
    return res.data;
  },

  async getComplianceDetail(businessId: string, complianceId: string): Promise<ComplianceItem> {
    const res = await complianceRepository.getComplianceById(businessId, complianceId);
    return res.data;
  },

  /**
   * Stores the user's statement that they completed a filing. MyCA submits nothing to any authority;
   * the status change is logged with its previous value.
   */
  async submitFiling(payload: FilingSubmissionPayload): Promise<ComplianceItem> {
    requirePermission('compliance.record_completion');
    const businessId = getSessionActor()?.businessId;
    let previousStatus: ComplianceStatus | undefined;
    if (businessId) {
      try {
        previousStatus = (await complianceRepository.getComplianceById(businessId, payload.complianceId)).data.status;
      } catch {
        previousStatus = undefined;
      }
    }
    const res = await complianceRepository.submitFiling(payload);
    const item = res.data;
    await auditService.recordQuietly({
      businessId: item.businessId,
      action: 'COMPLIANCE_STATUS_CHANGED',
      entity: { type: 'COMPLIANCE', id: item.id, label: `${item.name} (${item.code})` },
      summary: `Recorded ${item.code} as completed by the business. MyCA did not submit it.`,
      previousValue: { status: previousStatus ?? null },
      newValue: { status: item.status, reference: payload.acknowledgementNumber, filingDate: payload.filingDate },
      context: 'Compliance workflow'
    });
    return item;
  },

  filterCompliances(
    items: ComplianceItem[],
    statusFilter: 'ALL' | ComplianceStatus,
    categoryFilter: 'ALL' | ComplianceCategory,
    searchQuery: string = ''
  ): ComplianceItem[] {
    return items.filter(item => {
      // Status filter
      if (statusFilter !== 'ALL' && item.status !== statusFilter) {
        return false;
      }
      // Category filter
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesCode = item.code.toLowerCase().includes(q);
        const matchesAuthority = item.statutoryAuthority.toLowerCase().includes(q);
        const matchesReason = item.reasonApplicable.toLowerCase().includes(q);
        return matchesName || matchesCode || matchesAuthority || matchesReason;
      }
      return true;
    });
  },

  calculateComplianceHealth(items: ComplianceItem[]): {
    score: number;
    overdueCount: number;
    dueSoonCount: number;
    upcomingCount: number;
    completedCount: number;
  } {
    if (items.length === 0) {
      return { score: 100, overdueCount: 0, dueSoonCount: 0, upcomingCount: 0, completedCount: 0 };
    }

    let overdue = 0;
    let dueSoon = 0;
    let upcoming = 0;
    let completed = 0;

    items.forEach(i => {
      if (i.status === 'OVERDUE') overdue++;
      else if (i.status === 'DUE_SOON') dueSoon++;
      else if (i.status === 'UPCOMING') upcoming++;
      else if (i.status === 'COMPLETED') completed++;
    });

    // Score deduction: Overdue costs 20 pts, Due Soon costs 5 pts
    const score = Math.max(10, Math.min(100, 100 - (overdue * 22) - (dueSoon * 4)));

    return {
      score,
      overdueCount: overdue,
      dueSoonCount: dueSoon,
      upcomingCount: upcoming,
      completedCount: completed
    };
  }
};
