import {
  ReconciliationDiscrepancy,
  ReconciliationItemStatus,
  DiscrepancyResolution,
  DiscrepancyResolutionKind,
  isOpenDiscrepancy
} from '../types';
import { SAMPLE_DISCREPANCIES } from '../api/mockData/sampleDiscrepancies';
import { executionRepository } from '../repositories/executionRepository';
import { recordsService } from './recordsService';
import { requirePermission } from './authorization';

const { getStorage, setStorage, STORAGE_KEYS } = executionRepository;

type ResolutionMap = Record<string, DiscrepancyResolution>;

export interface DiscrepancySummary {
  total: number;
  open: number;
  resolved: number;
  byStatus: Record<ReconciliationItemStatus, number>;
  /** Open items that block confident reliance on the affected data. */
  openBlocking: number;
}

export const RESOLUTION_KIND_LABEL: Record<DiscrepancyResolutionKind, string> = {
  ACCEPT_SOURCE: 'Accepted one source as correct',
  CORRECTED_AT_SOURCE: 'Corrected in the source system / record',
  EXPLAINED: 'Explained — values left unchanged',
  ESCALATED: 'Handed to a professional',
  DEFERRED: 'Deferred for later'
};

/** Overlays the user's explicit resolutions. The underlying conflict values are never altered. */
export function applyResolutions(list: ReconciliationDiscrepancy[], resolutions: ResolutionMap): ReconciliationDiscrepancy[] {
  return list.map(d => (resolutions[d.id] ? { ...d, resolution: resolutions[d.id] } : d));
}

export function summarizeDiscrepancies(list: ReconciliationDiscrepancy[]): DiscrepancySummary {
  const byStatus: Record<ReconciliationItemStatus, number> = {
    MATCHED: 0, PARTIALLY_MATCHED: 0, MISSING: 0, DUPLICATE: 0, CONFLICT: 0, NEEDS_REVIEW: 0
  };
  list.forEach(d => { byStatus[d.status]++; });
  const open = list.filter(isOpenDiscrepancy);
  return {
    total: list.length,
    open: open.length,
    resolved: list.filter(d => d.status !== 'MATCHED' && d.resolution).length,
    byStatus,
    openBlocking: open.filter(d => d.status === 'CONFLICT' || d.status === 'DUPLICATE' || d.status === 'MISSING').length
  };
}

export function discrepanciesForCompliance(list: ReconciliationDiscrepancy[], complianceId: string): ReconciliationDiscrepancy[] {
  return list.filter(d => d.relatedComplianceIds.includes(complianceId));
}

export function discrepanciesForRecord(list: ReconciliationDiscrepancy[], recordId: string): ReconciliationDiscrepancy[] {
  return list.filter(d => d.relatedRecordIds.includes(recordId));
}

export const reconciliationService = {
  async getDiscrepancies(businessId: string): Promise<ReconciliationDiscrepancy[]> {
    const resolutions = getStorage<ResolutionMap>(STORAGE_KEYS.DISCREPANCY_RESOLUTIONS, {});
    const scoped = SAMPLE_DISCREPANCIES.filter(d => d.businessId === businessId || businessId === 'demo-b1');
    return applyResolutions(scoped, resolutions);
  },

  /**
   * Records an explicit user decision. There is no auto-resolve: a note is required
   * and the original conflicting values stay visible alongside the resolution.
   */
  async resolveDiscrepancy(
    discrepancy: ReconciliationDiscrepancy,
    input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string },
    userName: string
  ): Promise<DiscrepancyResolution> {
    requirePermission('reconciliation.resolve');
    const note = input.note.trim();
    if (!note) throw new Error('Explain your decision — conflicts are never resolved without a note.');
    if (input.kind === 'ACCEPT_SOURCE' && !input.acceptedSourceLabel) throw new Error('Choose which source you are accepting.');

    const resolution: DiscrepancyResolution = {
      kind: input.kind,
      note,
      acceptedSourceLabel: input.acceptedSourceLabel,
      resolvedBy: userName,
      resolvedAt: new Date().toISOString()
    };
    const map = getStorage<ResolutionMap>(STORAGE_KEYS.DISCREPANCY_RESOLUTIONS, {});
    const previous = map[discrepancy.id];
    map[discrepancy.id] = resolution;
    setStorage(STORAGE_KEYS.DISCREPANCY_RESOLUTIONS, map);

    await recordsService.appendAuditEvent({
      businessId: discrepancy.businessId,
      recordId: discrepancy.relatedRecordIds[0],
      eventType: 'DISCREPANCY_RESOLVED',
      userFullName: userName,
      details: `${RESOLUTION_KIND_LABEL[input.kind]}: "${discrepancy.title}" (${discrepancy.periodLabel}). ${input.acceptedSourceLabel ? `Accepted: ${input.acceptedSourceLabel}. ` : ''}User note: ${note}`
    }, {
      action: input.kind === 'ACCEPT_SOURCE' ? 'OVERRIDE_APPLIED' : 'RECONCILIATION_DECISION',
      entity: { type: 'DISCREPANCY', id: discrepancy.id, label: discrepancy.title },
      previousValue: previous
        ? { resolution: previous.kind, note: previous.note }
        : { status: discrepancy.status, values: discrepancy.values.map(v => `${v.sourceLabel}: ${v.displayValue}`).join(' | ') },
      newValue: { resolution: input.kind, acceptedSource: input.acceptedSourceLabel ?? null, note },
      context: 'Reconciliation Center'
    });
    return resolution;
  },

  /** Reopening is also an explicit, logged action. */
  async reopenDiscrepancy(discrepancy: ReconciliationDiscrepancy, userName: string): Promise<void> {
    requirePermission('reconciliation.resolve');
    const map = getStorage<ResolutionMap>(STORAGE_KEYS.DISCREPANCY_RESOLUTIONS, {});
    const previous = map[discrepancy.id];
    delete map[discrepancy.id];
    setStorage(STORAGE_KEYS.DISCREPANCY_RESOLUTIONS, map);
    await recordsService.appendAuditEvent({
      businessId: discrepancy.businessId,
      recordId: discrepancy.relatedRecordIds[0],
      eventType: 'DISCREPANCY_FLAGGED',
      userFullName: userName,
      details: `Reopened "${discrepancy.title}" (${discrepancy.periodLabel}) for further review.`
    }, {
      action: 'RECONCILIATION_REOPENED',
      entity: { type: 'DISCREPANCY', id: discrepancy.id, label: discrepancy.title },
      // The earlier decision is removed from the working view but preserved here.
      previousValue: previous ? { resolution: previous.kind, note: previous.note, resolvedBy: previous.resolvedBy, resolvedAt: previous.resolvedAt } : null,
      newValue: { status: 'OPEN' },
      context: 'Reconciliation Center'
    });
  }
};
