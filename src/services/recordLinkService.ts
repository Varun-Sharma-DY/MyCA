import {
  BusinessRecordItem,
  ComplianceItem,
  ReconciliationDiscrepancy,
  RecordComplianceLink,
  WorkflowCompletionRecord
} from '../types';
import { executionRepository } from '../repositories/executionRepository';
import { recordsService } from './recordsService';
import { requirePermission } from './authorization';
import { getRequirementDefinitions } from './workflowExecutionService';

const { getStorage, setStorage, STORAGE_KEYS } = executionRepository;

interface UserLink { recordId: string; complianceId: string; linkedBy: string; linkedAt: string }

export interface RecordLinkInput {
  records: BusinessRecordItem[];
  compliances: ComplianceItem[];
  discrepancies: ReconciliationDiscrepancy[];
  completions: WorkflowCompletionRecord[];
  userLinks: UserLink[];
}

/**
 * Builds every record ↔ compliance link from where they already come from —
 * the requirement rules, reconciliation involvement, saved completions and the
 * user's own links. Records are never copied; a link is just a pair of ids. Pure.
 */
export function buildRecordLinks(input: RecordLinkInput): RecordComplianceLink[] {
  const { records, compliances, discrepancies, completions, userLinks } = input;
  const byId = new Map<string, RecordComplianceLink>();
  const compById = new Map(compliances.map(c => [c.id, c]));
  const key = (recordId: string, complianceId: string) => `${recordId}|${complianceId}`;

  const add = (link: RecordComplianceLink) => {
    const k = key(link.recordId, link.complianceId);
    const existing = byId.get(k);
    if (!existing) { byId.set(k, link); return; }
    // Keep the strongest role, and accumulate the reasons instead of duplicating the link.
    const rank = { EVIDENCE: 3, REQUIRED_INPUT: 2, RECONCILIATION_SOURCE: 1 } as const;
    byId.set(k, {
      ...existing,
      role: rank[link.role] > rank[existing.role] ? link.role : existing.role,
      origin: existing.origin === 'RULE' && link.origin !== 'RULE' ? link.origin : existing.origin,
      reason: existing.reason.includes(link.reason) ? existing.reason : `${existing.reason}; ${link.reason}`
    });
  };

  // 1. Requirement rules.
  for (const c of compliances.filter(x => x.status !== 'NOT_APPLICABLE')) {
    for (const def of getRequirementDefinitions(c)) {
      if (!def.recordCategories?.length) continue;
      for (const r of records) {
        if (!r.isCurrentVersion || r.status === 'SUPERSEDED') continue;
        if (!def.recordCategories.includes(r.category)) continue;
        if (!def.periodAgnostic && c.relevantPeriod && r.period.code !== c.relevantPeriod.code) continue;
        add({ recordId: r.id, complianceId: c.id, complianceCode: c.code, complianceName: c.name, role: 'REQUIRED_INPUT', origin: 'RULE', reason: `Required input: ${def.label}` });
      }
    }
  }

  // 2. Reconciliation involvement.
  for (const d of discrepancies) {
    for (const cid of d.relatedComplianceIds) {
      const c = compById.get(cid);
      if (!c) continue;
      for (const rid of d.relatedRecordIds) {
        add({ recordId: rid, complianceId: cid, complianceCode: c.code, complianceName: c.name, role: 'RECONCILIATION_SOURCE', origin: 'RULE', reason: `Involved in reconciliation: ${d.title}` });
      }
    }
  }

  // 3. Evidence chosen when the user recorded a completion.
  for (const comp of completions) {
    for (const rid of comp.linkedRecordIds) {
      add({ recordId: rid, complianceId: comp.complianceId, complianceCode: comp.complianceCode, complianceName: comp.complianceName, role: 'EVIDENCE', origin: 'COMPLETION', reason: `Evidence for the completion you recorded on ${comp.completedOn}` });
    }
  }

  // 4. Links the user made by hand.
  for (const u of userLinks) {
    const c = compById.get(u.complianceId);
    if (!c) continue;
    add({ recordId: u.recordId, complianceId: u.complianceId, complianceCode: c.code, complianceName: c.name, role: 'EVIDENCE', origin: 'USER', reason: `Linked by ${u.linkedBy}` });
  }

  return Array.from(byId.values());
}

export const linksForRecord = (links: RecordComplianceLink[], recordId: string) => links.filter(l => l.recordId === recordId);
export const linksForCompliance = (links: RecordComplianceLink[], complianceId: string) => links.filter(l => l.complianceId === complianceId);

export const recordLinkService = {
  getUserLinks(): UserLink[] {
    return getStorage<UserLink[]>(STORAGE_KEYS.USER_RECORD_LINKS, []);
  },

  async linkRecord(record: BusinessRecordItem, compliance: ComplianceItem, userName: string): Promise<void> {
    requirePermission('records.confirm_data');
    const links = this.getUserLinks();
    if (links.some(l => l.recordId === record.id && l.complianceId === compliance.id)) return;
    setStorage(STORAGE_KEYS.USER_RECORD_LINKS, [...links, { recordId: record.id, complianceId: compliance.id, linkedBy: userName, linkedAt: new Date().toISOString() }]);
    await recordsService.appendAuditEvent({
      businessId: record.businessId,
      recordId: record.id,
      recordName: record.name,
      eventType: 'RECORD_LINKED',
      userFullName: userName,
      details: `Linked "${record.name}" to ${compliance.code} as supporting evidence. The record itself is unchanged and is not duplicated.`
    });
  },

  unlinkRecord(recordId: string, complianceId: string): void {
    setStorage(STORAGE_KEYS.USER_RECORD_LINKS, this.getUserLinks().filter(l => !(l.recordId === recordId && l.complianceId === complianceId)));
  }
};
