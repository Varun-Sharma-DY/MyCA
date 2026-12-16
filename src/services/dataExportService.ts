import type { Business, ExportDataset } from '../types';
import { complianceService } from './complianceService';
import { recordsService } from './recordsService';
import { reconciliationService } from './reconciliationService';
import { memberService } from './memberService';
import { noticeService } from './noticeService';
import { activityHistoryService } from './activityHistoryService';
import { requirePermission } from './authorization';
import { auditService } from './auditService';
import { getSessionActor } from './sessionActor';
import { maskIdentifier } from './accessControl';
import { can } from './authorization';

export const EXPORT_DATASET_LABEL: Record<ExportDataset, { label: string; description: string }> = {
  profile: { label: 'Business profile', description: 'Legal details and registrations (identifiers are masked unless your role can see them).' },
  compliances: { label: 'Compliance obligations', description: 'Every obligation, its status and recorded completion details.' },
  records: { label: 'Business records (metadata)', description: 'Record names, periods, versions and source details. File contents are not included.' },
  notices: { label: 'Government notices', description: 'Notices with documents listed, notes and status history.' },
  reconciliation: { label: 'Reconciliation items', description: 'Each discrepancy, the values from every source, and any decision recorded.' },
  members: { label: 'Users & access', description: 'Who has access and their role.' },
  activity: { label: 'Activity history', description: 'The full history, including previous and new values.' }
};

export interface BusinessExport {
  exportedAt: string;
  exportedBy: string;
  businessId: string;
  format: 'myca-export/v1';
  notes: string[];
  data: Partial<Record<ExportDataset, unknown>>;
}

/** Datasets this role may export. Anything else is left out even if requested. */
export function exportableDatasets(): ExportDataset[] {
  const all: ExportDataset[] = ['profile', 'compliances', 'records', 'notices', 'reconciliation', 'members', 'activity'];
  return all.filter(d => {
    if (d === 'reconciliation') return can('financials.view');
    if (d === 'members') return can('users.view');
    if (d === 'activity') return can('audit.view');
    if (d === 'notices') return can('notices.view');
    return true;
  });
}

function maskProfile(b: Business, showIdentifiers: boolean): unknown {
  if (showIdentifiers) return b;
  return {
    ...b,
    registrations: Object.fromEntries(Object.entries(b.registrations ?? {}).map(([k, v]) => [k, typeof v === 'string' ? maskIdentifier(v) : v]))
  };
}

export const dataExportService = {
  /**
   * Builds an export of the chosen datasets. The export itself is logged (who, which datasets),
   * because taking data out of the system is exactly the kind of action an audit trail is for.
   */
  async build(business: Business, datasets: ExportDataset[]): Promise<BusinessExport> {
    requirePermission('data.export');
    const allowed = new Set(exportableDatasets());
    const chosen = datasets.filter(d => allowed.has(d));
    if (chosen.length === 0) throw new Error('Choose at least one dataset you are allowed to export.');

    const data: BusinessExport['data'] = {};
    for (const d of chosen) {
      if (d === 'profile') data.profile = maskProfile(business, can('business.view_identifiers'));
      if (d === 'compliances') data.compliances = await complianceService.getCompliances(business.id);
      if (d === 'records') data.records = await recordsService.getRecords(business.id);
      if (d === 'notices') data.notices = await noticeService.list(business.id);
      if (d === 'reconciliation') data.reconciliation = await reconciliationService.getDiscrepancies(business.id);
      if (d === 'members') data.members = await memberService.getMembers(business.id);
      if (d === 'activity') data.activity = await activityHistoryService.list(business.id);
    }

    const actor = getSessionActor();
    const out: BusinessExport = {
      exportedAt: new Date().toISOString(),
      exportedBy: actor?.name ?? 'unknown',
      businessId: business.id,
      format: 'myca-export/v1',
      notes: [
        'Values are exported as MyCA holds them, with their original source labels. Nothing has been resolved or corrected on your behalf.',
        'Uploaded file contents are not part of this export.'
      ],
      data
    };
    await auditService.recordQuietly({
      businessId: business.id,
      action: 'DATA_EXPORTED',
      entity: { type: 'EXPORT', id: `export_${out.exportedAt}`, label: `Export of ${chosen.length} dataset${chosen.length === 1 ? '' : 's'}` },
      summary: `Exported: ${chosen.map(d => EXPORT_DATASET_LABEL[d].label).join(', ')}.`,
      previousValue: null,
      newValue: { datasets: chosen.join(', ') },
      context: 'Settings → Data export'
    });
    return out;
  }
};
