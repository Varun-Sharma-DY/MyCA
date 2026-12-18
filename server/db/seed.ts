import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { createLedger } from '../src/audit/ledger.js';
import { hashPassword } from '../src/password.js';
import { DEMO_USERS, SAMPLE_BUSINESSES } from '../../src/api/mockData/sampleBusinesses.js';
import { SAMPLE_COMPLIANCES } from '../../src/api/mockData/sampleCompliances.js';
import { SAMPLE_MEMBERS } from '../../src/api/mockData/sampleMembers.js';
import { SAMPLE_NOTICES } from '../../src/api/mockData/sampleNotices.js';
import { SAMPLE_DISCREPANCIES } from '../../src/api/mockData/sampleDiscrepancies.js';
import { SAMPLE_NOTIFICATIONS } from '../../src/api/mockData/sampleActivities.js';
import {
  SAMPLE_BUSINESS_RECORDS,
  SAMPLE_RECORD_TRANSACTIONS,
  SAMPLE_RECONCILIATION_STREAMS,
} from '../../src/api/mockData/sampleBusinessRecords.js';
import { DEFAULT_PREFERENCES } from '../../src/types/settings.js';

/** Development password for every seeded demo account. The seed refuses to run anywhere but a *_dev database. */
export const DEMO_PASSWORD = 'MyCA-Demo-2025!';

export interface SeedSummary {
  users: number;
  businesses: number;
  memberships: number;
  complianceItems: number;
  records: number;
  transactions: number;
  streams: number;
  discrepancies: number;
  notices: number;
  notifications: number;
  auditEntries: number;
}

type Q = (text: string, values?: unknown[]) => Promise<pg.QueryResult>;

/**
 * Loads the demo dataset (the same one DEMO mode uses, reference date 9 May 2025).
 * Runs as the schema owner but inside the same row-level security as the API: every insert
 * happens under an explicit user + business context, so the seed also proves the policies work.
 * The audit ledger is not seeded here: entries must be hash-chained by the server ledger (P7).
 */
export async function seed(connectionString: string, opts: { auditKey?: string } = {}): Promise<SeedSummary> {
  const dbName = new URL(connectionString).pathname.replace(/^\//, '');
  if (!/_(dev|test)$/.test(dbName) || process.env.NODE_ENV === 'production') {
    throw new Error(`Refusing to seed "${dbName}": demo data may only be loaded into *_dev / *_test databases.`);
  }
  const passwordHash = await hashPassword(DEMO_PASSWORD);
  const client = new pg.Client({ connectionString });
  await client.connect();
  const q: Q = (text, values) => client.query(text, values);
  const ctx = (userId: string, businessId = '') =>
    q(`SELECT set_config('app.user_id', $1, true), set_config('app.business_id', $2, true)`, [userId, businessId]);

  const s: SeedSummary = { users: 0, businesses: 0, memberships: 0, complianceItems: 0, records: 0, transactions: 0, streams: 0, discrepancies: 0, notices: 0, notifications: 0, auditEntries: 0 };
  try {
    await client.query('BEGIN');
    if ((await q('SELECT 1 FROM users LIMIT 1')).rowCount) throw new Error('Database already has users. Run `npm run db:fresh` to rebuild it first.');

    for (const u of DEMO_USERS) {
      await q(
        `INSERT INTO users (id, email, full_name, phone, password_hash, email_verified_at, mfa_enabled, onboarding_completed,
                            terms_accepted_at, terms_version, privacy_version, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [u.id, u.email, u.fullName, u.phone ?? null, passwordHash, u.emailVerified ? u.createdAt : null, u.mfaEnabled,
         u.onboardingCompleted ?? false, u.termsAccepted ? (u.consentTimestamp ?? u.createdAt) : null,
         u.termsVersion ?? null, u.privacyVersion ?? null, u.createdAt],
      );
      s.users++;
    }

    const owner = DEMO_USERS[0];
    // A business always needs an owner, and the dataset only gives Rajesh the finance-admin role in the second business.
    // That business gets its own owner account, created below, so the "last owner" rule holds from the first row.
    const APEX_OWNER = { id: 'usr_apex_owner_07', email: 'owner@apexcloud.example', fullName: 'Meera Kapoor', createdAt: '2025-01-15T10:00:00Z' };
    await q(
      `INSERT INTO users (id, email, full_name, password_hash, email_verified_at, onboarding_completed, terms_accepted_at, terms_version, privacy_version, created_at)
       VALUES ($1,$2,$3,$4,$5,true,$5,'2025.1','2025.1',$5)`,
      [APEX_OWNER.id, APEX_OWNER.email, APEX_OWNER.fullName, passwordHash, APEX_OWNER.createdAt],
    );
    s.users++;
    const creatorOf = (businessId: string) => (businessId === 'biz_apex_cloud_02' ? APEX_OWNER.id : owner.id);
    const businessIds = new Set(SAMPLE_BUSINESSES.map((b) => b.id));
    for (const b of SAMPLE_BUSINESSES) {
      await ctx(creatorOf(b.id), b.id);
      await q(
        `INSERT INTO businesses (id, legal_name, trade_name, entity_type, incorporation_date, registrations, operations,
                                 financial_profile, profile_completion_percentage, compliance_health_score, missing_recommendations,
                                 created_by, created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [b.id, b.legalName, b.tradeName, b.entityType, b.incorporationDate, b.registrations, b.operations, b.financialProfile,
         b.profileCompletionPercentage, b.complianceHealthScore, JSON.stringify(b.missingRecommendations), creatorOf(b.id), b.createdAt, b.updatedAt],
      );
      s.businesses++;
      // The creator becomes the first owner in the same transaction (the one case the database allows without an existing owner).
      const first = b.id === 'biz_apex_cloud_02'
        ? { id: `mem_${APEX_OWNER.id}`, userId: APEX_OWNER.id, email: APEX_OWNER.email, fullName: APEX_OWNER.fullName, joinedAt: APEX_OWNER.createdAt }
        : { id: 'mem_rajesh_sharma', userId: owner.id, email: owner.email, fullName: owner.fullName, joinedAt: owner.createdAt };
      await q(`INSERT INTO memberships (id, business_id, user_id, email, full_name, role, status, joined_at) VALUES ($1,$2,$3,$4,$5,'OWNER','ACTIVE',$6)`,
        [first.id, b.id, first.userId, first.email, first.fullName, first.joinedAt]);
      s.memberships++;
      await q(`INSERT INTO business_preferences (business_id, data) VALUES ($1,$2)`, [b.id, DEFAULT_PREFERENCES]);
    }

    // Memberships: the explicit demo table, plus one ACTIVE membership for every other (user, business) pair in the user records.
    const members = [...SAMPLE_MEMBERS];
    for (const u of DEMO_USERS) {
      for (const br of u.businessRoles) {
        if (!businessIds.has(br.businessId) || members.some((m) => m.businessId === br.businessId && m.userId === u.id)) continue;
        members.push({ id: `mem_${u.id}_${br.businessId}`, businessId: br.businessId, userId: u.id, email: u.email, fullName: u.fullName, role: br.role, status: 'ACTIVE', joinedAt: u.createdAt });
      }
    }
    // The dataset is written around 9 May 2025. Time-limited access is judged against the real clock on the server,
    // so any end date already in the past is moved one year ahead of today (otherwise the demo external CA is locked out).
    const today = new Date().toISOString().slice(0, 10);
    const oneYear = new Date(Date.now() + 365 * 86_400_000).toISOString().slice(0, 10);
    for (const m of members) {
      if (m.accessExpiresAt && m.accessExpiresAt < today) m.accessExpiresAt = oneYear;
    }
    for (const m of members) {
      if (m.id === 'mem_rajesh_sharma') continue; // inserted above as the creating owner
      await ctx(creatorOf(m.businessId), m.businessId);
      await q(
        `INSERT INTO memberships (id, business_id, user_id, email, full_name, role, status, invited_by, invited_at, joined_at, access_expires_at, note)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [m.id, m.businessId, m.userId ?? null, m.email, m.fullName, m.role, m.status, m.invitedBy ?? null, m.invitedAt ?? null, m.joinedAt ?? null, m.accessExpiresAt ?? null, m.note ?? null],
      );
      s.memberships++;
    }

    for (const c of SAMPLE_COMPLIANCES) {
      await ctx(creatorOf(c.businessId), c.businessId);
      const { id, businessId, procedureId, code, name, category, status, dueDate, frequency, priority, relevantPeriod, filedAt, acknowledgementNumber,
              challanNumber, filedBy, verifiedByCa, daysRemaining: _derived, ...rest } = c;
      await q(
        `INSERT INTO compliance_items (id, business_id, procedure_id, code, name, category, status, due_date, frequency, priority,
                                       period_code, period_label, filed_at, acknowledgement_number, challan_number, filed_by, verified_by_ca, data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`,
        [id, businessId, procedureId, code, name, category, status, dueDate, frequency, priority, relevantPeriod?.code ?? null, relevantPeriod?.label ?? null,
         filedAt ?? null, acknowledgementNumber ?? null, challanNumber ?? null, filedBy ?? null, verifiedByCa ?? false, rest],
      );
      s.complianceItems++;
    }

    for (const r of SAMPLE_BUSINESS_RECORDS) {
      await ctx(creatorOf(r.businessId), r.businessId);
      await q(
        `INSERT INTO records (id, business_id, name, category, subcategory, period, period_code, account_source, account_identifier_masked, format,
                              file_size_label, sha256_hash, status, version, is_current_version, superseded_by_id, user_confirmed_accuracy,
                              confirmation_timestamp, uploaded_by_name, upload_date, storage_ref_key, trust_level, extracted_summary, tags, notes, associated_compliance_code)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)`,
        [r.id, r.businessId, r.name, r.category, r.subcategory, r.period, r.period.code, r.accountSource, r.accountIdentifierMasked ?? null, r.format,
         r.fileSizeFormatted, r.sha256Hash, r.status, r.version, r.isCurrentVersion, r.supersededById ?? null, r.userConfirmedAccuracy,
         r.confirmationTimestamp ?? null, r.uploadedByUserName, r.uploadDate, r.storageRefKey, r.trustLevel, r.extractedSummary ?? null, r.tags, r.notes ?? null,
         r.associatedComplianceCode ?? null],
      );
      s.records++;
    }
    for (const t of SAMPLE_RECORD_TRANSACTIONS) {
      await ctx(creatorOf(t.businessId), t.businessId);
      const { id, businessId, recordId, ...rest } = t;
      await q(`INSERT INTO record_transactions (id, business_id, record_id, data, tx_date, amount) VALUES ($1,$2,$3,$4,$5,$6)`,
        [id, businessId, recordId, rest, t.date, t.amount]);
      s.transactions++;
    }
    for (const st of SAMPLE_RECONCILIATION_STREAMS) {
      await ctx(creatorOf(st.businessId), st.businessId);
      await q(`INSERT INTO reconciliation_streams (id, business_id, period, stream_type, status, data) VALUES ($1,$2,$3,$4,$5,$6)`,
        [st.id, st.businessId, st.period, st.streamType, st.status, st]);
      s.streams++;
    }

    for (const d of SAMPLE_DISCREPANCIES) {
      await ctx(creatorOf(d.businessId), d.businessId);
      const { id, businessId, periodCode, status, title, resolution, ...rest } = d;
      await q(`INSERT INTO discrepancies (id, business_id, period_code, status, title, data) VALUES ($1,$2,$3,$4,$5,$6)`,
        [id, businessId, periodCode, status, title, { ...rest, periodCode }]);
      if (resolution) {
        await q(
          `INSERT INTO discrepancy_resolutions (business_id, discrepancy_id, kind, note, accepted_source_label, resolved_by, resolved_at) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
          [businessId, id, resolution.kind, resolution.note, resolution.acceptedSourceLabel ?? null, resolution.resolvedBy, resolution.resolvedAt]);
      }
      s.discrepancies++;
    }

    for (const n of SAMPLE_NOTICES) {
      await ctx(creatorOf(n.businessId), n.businessId);
      await q(
        `INSERT INTO notices (id, business_id, reference_number, authority, category, title, notice_date, received_date, response_deadline, status,
                              related_compliance_id, period_label, amount_involved, summary, portal_url, response_recorded_at, response_reference,
                              closed_reason, created_by, created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)`,
        [n.id, n.businessId, n.referenceNumber, n.authority, n.category, n.title, n.noticeDate, n.receivedDate ?? null, n.responseDeadline ?? null, n.status,
         n.relatedComplianceId ?? null, n.periodLabel ?? null, n.amountInvolved ?? null, n.summary, n.portalUrl ?? null, n.responseRecordedAt ?? null,
         n.responseReference ?? null, n.closedReason ?? null, n.createdBy, n.createdAt, n.updatedAt],
      );
      for (const a of n.attachments) {
        await q(`INSERT INTO notice_attachments (id, business_id, notice_id, kind, name, size_label, format, record_id, supersedes_id, note, added_by, added_at)
                 VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
          [a.id, n.businessId, n.id, a.kind, a.name, a.sizeLabel ?? null, a.format ?? null, a.recordId ?? null, a.supersedesId ?? null, a.note ?? null, a.addedBy, a.addedAt]);
      }
      for (const t of n.timeline) {
        await q(`INSERT INTO notice_timeline (id, business_id, notice_id, type, text, at, by, from_status, to_status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
          [t.id, n.businessId, n.id, t.type, t.text, t.at, t.by, t.fromStatus ?? null, t.toStatus ?? null]);
      }
      s.notices++;
    }

    const home = owner.currentBusinessId;
    await ctx(owner.id, home);
    for (const n of SAMPLE_NOTIFICATIONS) {
      await q(`INSERT INTO notifications (id, business_id, user_id, title, message, type, read, link, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [n.id, home, owner.id, n.title, n.message, n.type, n.read, n.link ?? null, n.timestamp]);
      s.notifications++;
    }
    // A short demo history, written through the real ledger so the chain is genuine (source DEMO_SEED marks it as seeded).
    const key = opts.auditKey ?? process.env.AUDIT_HMAC_KEY;
    if (key) {
      const ledger = createLedger(key);
      const actor = { userId: owner.id, name: owner.fullName, role: 'OWNER' as const };
      const history: { at: string; action: any; entity: { type: any; id: string; label: string }; summary: string; context: string; prev?: unknown; next?: unknown }[] = [
        { at: '2025-04-28T09:12:00.000Z', action: 'SESSION_SIGNED_IN', entity: { type: 'SESSION', id: 'seed-1', label: 'Sign-in' }, summary: 'Rajesh Sharma signed in.', context: 'Sign-in' },
        { at: '2025-04-28T09:40:00.000Z', action: 'RECORD_UPLOADED', entity: { type: 'RECORD', id: 'rec_seed_1', label: 'April 2025 Bank Statement' }, summary: 'Uploaded the April 2025 bank statement.', context: 'Records' },
        { at: '2025-04-29T11:05:00.000Z', action: 'RECORD_CONFIRMED', entity: { type: 'EXTRACTED_FIELD', id: 'fld_seed_1', label: 'Closing balance' }, summary: 'Confirmed the extracted closing balance.', context: 'Records', prev: { status: 'EXTRACTED' }, next: { status: 'CONFIRMED' } },
        { at: '2025-05-02T10:20:00.000Z', action: 'NOTICE_RECORDED', entity: { type: 'NOTICE', id: 'ntc_seed_1', label: 'GST information request' }, summary: 'Recorded a GST information request.', context: 'Notices' },
        { at: '2025-05-05T15:30:00.000Z', action: 'MEMBER_INVITED', entity: { type: 'MEMBER', id: 'mem_ananya_iyer', label: 'Ananya Iyer' }, summary: 'Invited Ananya Iyer as Employee.', context: 'Settings → Users & Access', next: { role: 'EMPLOYEE', status: 'INVITED' } },
        { at: '2025-05-07T08:55:00.000Z', action: 'COMPLIANCE_STATUS_CHANGED', entity: { type: 'COMPLIANCE', id: 'cmp_gstr1_current', label: 'GSTR-1' }, summary: 'GSTR-1 marked due soon.', context: 'Compliance', prev: { status: 'UPCOMING' }, next: { status: 'DUE_SOON' } },
      ];
      for (const h of history) {
        await ctx(owner.id, 'biz_sharma_eng_01');
        await ledger.append(client as unknown as pg.PoolClient, 'biz_sharma_eng_01', actor, {
          action: h.action, entity: h.entity, summary: h.summary, context: h.context, source: 'DEMO_SEED', timestamp: h.at,
          previousValue: h.prev as never, newValue: h.next as never,
        });
        s.auditEntries++;
      }
    }
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    await client.end();
  }
  return s;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const url = process.argv.includes('--test') ? process.env.TEST_MIGRATION_DATABASE_URL : process.env.MIGRATION_DATABASE_URL;
  if (!url) {
    console.error('MIGRATION_DATABASE_URL is not set (run npm run server:env).');
    process.exit(1);
  }
  seed(url)
    .then((s) => {
      console.log('Seeded:', JSON.stringify(s));
      console.log(`Demo sign-in (dev only): rajesh.sharma@sharmaeng.in / ${DEMO_PASSWORD}`);
    })
    .catch((e) => {
      console.error(e.message);
      process.exit(1);
    });
}
