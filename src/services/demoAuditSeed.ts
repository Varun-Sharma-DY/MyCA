import type { AuditActor, AuditRecordInput } from '../types';
import { isDemoMode } from '../config/appConfig';
import { readJson, writeJson } from '../repositories/storage';
import { auditService } from './auditService';

const SEEDED_KEY = 'myca_audit_demo_seeded';
const BIZ = 'biz_sharma_eng_01';

const rajesh: AuditActor = { userId: 'usr_rajesh_sharma_01', name: 'Rajesh Sharma', role: 'OWNER' };
const kavita: AuditActor = { userId: 'usr_kavita_menon_04', name: 'Kavita Menon', role: 'FINANCE_ADMIN' };
const rohan: AuditActor = { userId: 'usr_rohan_verma_05', name: 'Rohan Verma', role: 'EMPLOYEE' };

const at = (d: string) => `${d}Z`;

/** Realistic history for the demo business, written through the same append-only path as live events. */
const SEED: AuditRecordInput[] = [
  {
    actor: rajesh, timestamp: at('2025-04-03T09:12:00'), action: 'MEMBER_INVITED',
    entity: { type: 'MEMBER', id: 'mem_sunil_kulkarni', label: 'CA Sunil Kulkarni (sunil@kulkarniassociates.in)' },
    summary: 'Invited CA Sunil Kulkarni as External CA / Professional with access until 31 Dec 2025.',
    previousValue: null, newValue: { role: 'EXTERNAL_CA', accessExpiresAt: '2025-12-31' }, context: 'Settings → Users & Access'
  },
  {
    actor: rajesh, timestamp: at('2025-04-08T11:40:00'), action: 'PROFILE_UPDATED',
    entity: { type: 'BUSINESS', id: BIZ, label: 'Sharma Engineering Private Limited' },
    summary: 'Changed contact email for GST correspondence.',
    previousValue: { gstContactEmail: 'accounts@sharmaeng.in' }, newValue: { gstContactEmail: 'gst@sharmaeng.in' }, context: 'Business Profile'
  },
  {
    actor: rohan, timestamp: at('2025-04-10T16:05:00'), action: 'RECORD_UPLOADED',
    entity: { type: 'RECORD', id: 'rec_seed_purchase_mar25_v1', label: 'Purchase_Inward_Register_March_2025.xlsx' },
    summary: 'Uploaded purchase register for March 2025 (version 1).',
    previousValue: null, newValue: { version: 1, period: 'March 2025', category: 'PURCHASE_RECORDS' }, context: 'Business Records → Upload'
  },
  {
    actor: kavita, timestamp: at('2025-04-11T10:22:00'), action: 'RECORD_VERSION_REPLACED',
    entity: { type: 'RECORD', id: 'rec_seed_purchase_mar25_v2', label: 'Purchase_Inward_Register_March_2025.xlsx' },
    summary: 'Replaced version 1 with a corrected version 2. Version 1 is preserved.',
    previousValue: { version: 1, rows: 58 }, newValue: { version: 2, rows: 61 }, context: 'Business Records → Upload'
  },
  {
    actor: kavita, timestamp: at('2025-04-11T10:41:00'), action: 'RECORD_CONFIRMED',
    entity: { type: 'EXTRACTED_FIELD', id: 'rec_seed_purchase_mar25_v2:total_itc', label: 'Total ITC available (March 2025)' },
    summary: 'Confirmed the extracted value for total ITC available.',
    previousValue: { status: 'NEEDS_CONFIRMATION', value: '₹1,08,200' }, newValue: { status: 'CONFIRMED', value: '₹1,08,200' }, context: 'Business Records → Extracted data'
  },
  {
    actor: kavita, timestamp: at('2025-04-20T17:10:00'), action: 'COMPLIANCE_STATUS_CHANGED',
    entity: { type: 'COMPLIANCE', id: 'cmp_gstr3b_mar25', label: 'GSTR-3B (March 2025)' },
    summary: 'Recorded GSTR-3B for March 2025 as filed by the business.',
    previousValue: { status: 'DUE_SOON' }, newValue: { status: 'COMPLETED', acknowledgement: 'AA2704250098765' }, context: 'Compliance workflow · step 9'
  },
  {
    actor: kavita, timestamp: at('2025-04-20T17:12:00'), action: 'WORKFLOW_ACTION',
    entity: { type: 'COMPLIANCE', id: 'cmp_gstr3b_mar25', label: 'GSTR-3B (March 2025)' },
    summary: 'Stored completion evidence: challan and acknowledgement. Filing was made by the business on the GST portal; MyCA did not submit it.',
    previousValue: null, newValue: { evidenceItems: 2 }, context: 'Compliance workflow · step 10'
  },
  {
    actor: rajesh, timestamp: at('2025-04-26T10:15:00'), action: 'NOTICE_RECORDED',
    entity: { type: 'NOTICE', id: 'ntc_gst_asmt10_mar25', label: 'ZD2704250178341: GST scrutiny notice (ASMT-10)' },
    summary: 'Recorded GST scrutiny notice ZD2704250178341 with a response deadline of 24 May 2025.',
    previousValue: null, newValue: { status: 'NEW', responseDeadline: '2025-05-24' }, context: 'Notices Center'
  },
  {
    actor: kavita, timestamp: at('2025-04-25T15:00:00'), action: 'RECONCILIATION_DECISION',
    entity: { type: 'DISCREPANCY', id: 'disc_seed_mar25_itc_vendor', label: 'March ITC: purchase register vs GSTR-2B (one vendor)' },
    summary: 'Explained a ₹11,160 ITC difference: vendor filed late. Values were left unchanged.',
    previousValue: { status: 'OPEN', amount: 11160 }, newValue: { resolution: 'EXPLAINED', note: 'Vendor filed GSTR-1 after the cut-off; expect credit next month.' }, context: 'Reconciliation Center'
  },
  {
    actor: rajesh, timestamp: at('2025-04-28T12:30:00'), action: 'OVERRIDE_APPLIED',
    entity: { type: 'DISCREPANCY', id: 'disc_seed_mar25_payments', label: 'March vendor payments: bank statement vs Tally' },
    summary: 'Accepted the Tally figure over the bank statement total. The bank statement itself was not altered.',
    previousValue: { bankStatementTotal: '₹16,91,240' }, newValue: { acceptedSource: 'TallyPrime Daybook', total: '₹17,36,240' }, context: 'Reconciliation Center'
  },
  {
    actor: rajesh, timestamp: at('2025-05-06T16:45:00'), action: 'MEMBER_INVITED',
    entity: { type: 'MEMBER', id: 'mem_ananya_iyer', label: 'Ananya Iyer (ananya.iyer@sharmaeng.in)' },
    summary: 'Invited Ananya Iyer as Employee.',
    previousValue: null, newValue: { role: 'EMPLOYEE', status: 'INVITED' }, context: 'Settings → Users & Access'
  }
];

/**
 * Seeds the demo business's history once, using the real append path so the demo ledger has a
 * valid hash chain. Does nothing outside demo mode, for other businesses, or after the first run.
 */
let seeding: Promise<void> | null = null;

export function ensureDemoAuditHistory(businessId: string): Promise<void> {
  if (!isDemoMode() || businessId !== BIZ) return Promise.resolve();
  if (readJson<boolean>(SEEDED_KEY, false)) return Promise.resolve();
  // One shared promise so simultaneous callers wait for the same seeding run instead of racing it.
  seeding ??= (async () => {
    const ordered = [...SEED].sort((a, b) => (a.timestamp ?? '').localeCompare(b.timestamp ?? ''));
    for (const item of ordered) {
      await auditService.record({ ...item, businessId: BIZ, source: 'DEMO_SEED' });
    }
    writeJson(SEEDED_KEY, true);
  })();
  return seeding;
}

export const DEMO_AUDIT_SEEDED_KEY = SEEDED_KEY;
