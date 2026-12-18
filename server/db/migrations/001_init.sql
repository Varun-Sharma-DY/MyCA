-- MyCA schema v1. Run as myca_owner. The API connects as myca_app (no BYPASSRLS).
-- Conventions
--   * ids are text (uuid strings by default) so the demo dataset keeps its stable ids
--   * every tenant table has business_id and FORCEd row-level security
--   * myca_app gets explicit per-table grants only; nothing is granted by default
--   * rich nested payloads that the UI treats as opaque live in jsonb columns

CREATE EXTENSION IF NOT EXISTS citext;

REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO myca_app;

-- Request context set by the API per transaction (SET LOCAL app.user_id / app.business_id)
CREATE FUNCTION app_user_id() RETURNS text LANGUAGE sql STABLE
AS $$ SELECT nullif(current_setting('app.user_id', true), '') $$;
CREATE FUNCTION app_business_id() RETURNS text LANGUAGE sql STABLE
AS $$ SELECT nullif(current_setting('app.business_id', true), '') $$;
GRANT EXECUTE ON FUNCTION app_user_id(), app_business_id() TO myca_app;

-- ───────────────────────── identity (not tenant-scoped) ─────────────────────────
CREATE TABLE users (
  id                    text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email                 citext NOT NULL UNIQUE,
  full_name             text NOT NULL CHECK (length(btrim(full_name)) >= 2),
  phone                 text,
  password_hash         text NOT NULL,
  email_verified_at     timestamptz,
  mfa_enabled           boolean NOT NULL DEFAULT false,
  onboarding_completed  boolean NOT NULL DEFAULT false,
  terms_accepted_at     timestamptz,
  terms_version         text,
  privacy_version       text,
  failed_login_count    integer NOT NULL DEFAULT 0,
  locked_until          timestamptz,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id       text NOT NULL REFERENCES users(id),
  token_hash    bytea NOT NULL UNIQUE,            -- SHA-256 of the opaque cookie token; the token itself is never stored
  remember_me   boolean NOT NULL DEFAULT false,
  user_agent    text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_seen_at  timestamptz NOT NULL DEFAULT now(),
  expires_at    timestamptz NOT NULL,
  revoked_at    timestamptz
);
CREATE INDEX sessions_user_idx ON sessions (user_id) WHERE revoked_at IS NULL;

CREATE TABLE auth_tokens (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id     text NOT NULL REFERENCES users(id),
  purpose     text NOT NULL CHECK (purpose IN ('EMAIL_VERIFY', 'PASSWORD_RESET')),
  token_hash  bytea NOT NULL UNIQUE,
  expires_at  timestamptz NOT NULL,
  used_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE onboarding_drafts (
  user_id       text PRIMARY KEY REFERENCES users(id),
  current_step  integer NOT NULL DEFAULT 0,
  entity_type   text NOT NULL,
  data          jsonb NOT NULL,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────────── tenancy ─────────────────────────
CREATE TABLE businesses (
  id                          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  legal_name                  text NOT NULL,
  trade_name                  text NOT NULL DEFAULT '',
  entity_type                 text NOT NULL CHECK (entity_type IN
    ('PRIVATE_LIMITED','PUBLIC_LIMITED','LLP','SOLE_PROPRIETORSHIP','PARTNERSHIP','ONE_PERSON_COMPANY','SECTION_8')),
  incorporation_date          date,
  registrations               jsonb NOT NULL DEFAULT '{}',
  operations                  jsonb NOT NULL DEFAULT '{}',
  financial_profile           jsonb NOT NULL DEFAULT '{}',
  profile_completion_percentage integer NOT NULL DEFAULT 0 CHECK (profile_completion_percentage BETWEEN 0 AND 100),
  compliance_health_score     integer NOT NULL DEFAULT 0 CHECK (compliance_health_score BETWEEN 0 AND 100),
  missing_recommendations     jsonb NOT NULL DEFAULT '[]',
  created_by                  text NOT NULL REFERENCES users(id),
  created_at                  timestamptz NOT NULL DEFAULT now(),
  updated_at                  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE memberships (
  id                text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id       text NOT NULL REFERENCES businesses(id),
  user_id           text REFERENCES users(id),     -- null until an invitee has an account
  email             citext NOT NULL,
  full_name         text NOT NULL,
  role              text NOT NULL CHECK (role IN ('OWNER','FINANCE_ADMIN','COMPLIANCE_OFFICER','EMPLOYEE','EXTERNAL_CA','AUDITOR')),
  status            text NOT NULL CHECK (status IN ('ACTIVE','INVITED','SUSPENDED','REMOVED')),
  invited_by        text,
  invited_at        timestamptz,
  joined_at         timestamptz,
  access_expires_at date,
  note              text,
  UNIQUE (business_id, email)
);
CREATE UNIQUE INDEX memberships_business_user_uq ON memberships (business_id, user_id) WHERE user_id IS NOT NULL;
CREATE INDEX memberships_user_idx ON memberships (user_id);

CREATE TABLE business_preferences (
  business_id text PRIMARY KEY REFERENCES businesses(id),
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────────── files ─────────────────────────
CREATE TABLE file_objects (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id   text NOT NULL REFERENCES businesses(id),
  storage_key   text NOT NULL UNIQUE,
  sha256        text NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  size_bytes    bigint NOT NULL CHECK (size_bytes >= 0),
  mime_type     text NOT NULL,
  original_name text NOT NULL,
  created_by    text NOT NULL REFERENCES users(id),
  created_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, business_id)
);

-- ───────────────────────── compliance ─────────────────────────
CREATE TABLE compliance_items (
  id                     text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id            text NOT NULL REFERENCES businesses(id),
  procedure_id           text NOT NULL,
  code                   text NOT NULL,
  name                   text NOT NULL,
  category               text NOT NULL CHECK (category IN ('GST','INCOME_TAX','MCA','PAYROLL','OTHER')),
  status                 text NOT NULL CHECK (status IN ('OVERDUE','DUE_SOON','UPCOMING','COMPLETED','NEEDS_INFO','NOT_APPLICABLE')),
  due_date               date NOT NULL,
  frequency              text NOT NULL CHECK (frequency IN ('MONTHLY','QUARTERLY','HALF_YEARLY','ANNUAL','EVENT_BASED')),
  priority               text NOT NULL CHECK (priority IN ('HIGH','MEDIUM','LOW')),
  period_code            text,
  period_label           text,
  filed_at               timestamptz,
  acknowledgement_number text,
  challan_number         text,
  filed_by               text,
  verified_by_ca         boolean NOT NULL DEFAULT false,
  data                   jsonb NOT NULL DEFAULT '{}',   -- reasonApplicable, requirements, officialSource, workflowSteps, cadence, ...
  updated_at             timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, business_id)
);
CREATE INDEX compliance_items_business_due_idx ON compliance_items (business_id, due_date);

CREATE TABLE workflow_drafts (
  business_id   text NOT NULL REFERENCES businesses(id),
  compliance_id text NOT NULL,
  data          jsonb NOT NULL,
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (business_id, compliance_id),
  FOREIGN KEY (compliance_id, business_id) REFERENCES compliance_items (id, business_id)
);

-- A completion is the user's own statement. Immutable: INSERT/SELECT only.
CREATE TABLE workflow_completions (
  id                  text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id         text NOT NULL REFERENCES businesses(id),
  compliance_id       text NOT NULL,
  compliance_code     text NOT NULL,
  compliance_name     text NOT NULL,
  period_code         text,
  period_label        text,
  completed_on        date NOT NULL,
  recorded_at         timestamptz NOT NULL DEFAULT now(),
  recorded_by_user_id text REFERENCES users(id),
  recorded_by_name    text NOT NULL,
  reference_number    text NOT NULL CHECK (length(btrim(reference_number)) > 0),
  challan_number      text,
  amount_paid         numeric(18,2),
  notes               text,
  linked_record_ids   text[] NOT NULL DEFAULT '{}',
  evidence            jsonb NOT NULL DEFAULT '[]',
  user_attestation    text NOT NULL CHECK (length(btrim(user_attestation)) > 0),
  FOREIGN KEY (compliance_id, business_id) REFERENCES compliance_items (id, business_id)
);
CREATE INDEX workflow_completions_business_idx ON workflow_completions (business_id, compliance_id);

-- ───────────────────────── records & evidence ─────────────────────────
CREATE TABLE records (
  id                        text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id               text NOT NULL REFERENCES businesses(id),
  name                      text NOT NULL,
  category                  text NOT NULL,
  subcategory               text NOT NULL DEFAULT '',
  period                    jsonb NOT NULL,                 -- RecordPeriod
  period_code               text NOT NULL,
  account_source            text NOT NULL DEFAULT '',
  account_identifier_masked text,                           -- never a full account number
  format                    text NOT NULL CHECK (format IN ('PDF','CSV','XLSX','XLS','JSON','XML','ZIP','IMAGE')),
  file_size_label           text NOT NULL DEFAULT '',
  sha256_hash               text NOT NULL,
  status                    text NOT NULL CHECK (status IN ('UPLOADED','PROCESSING','PROCESSED','NEEDS_REVIEW','RECONCILED','SUPERSEDED','REJECTED','MISSING')),
  version                   integer NOT NULL DEFAULT 1 CHECK (version >= 1),
  is_current_version        boolean NOT NULL DEFAULT true,
  superseded_by_id          text,
  user_confirmed_accuracy   boolean NOT NULL DEFAULT false,
  confirmation_timestamp    timestamptz,
  uploaded_by_user_id       text REFERENCES users(id),
  uploaded_by_name          text NOT NULL,
  upload_date               timestamptz NOT NULL DEFAULT now(),
  storage_ref_key           text NOT NULL,
  file_object_id            text,
  trust_level               text NOT NULL CHECK (trust_level IN ('USER_PROVIDED','SYSTEM_EXTRACTED','RECONCILED','VERIFIED_REVIEWED','MISSING','CONFLICTING')),
  extracted_summary         jsonb,
  tags                      text[] NOT NULL DEFAULT '{}',
  notes                     text,
  associated_compliance_code text,
  UNIQUE (id, business_id),
  FOREIGN KEY (file_object_id, business_id) REFERENCES file_objects (id, business_id)
);
CREATE INDEX records_business_period_idx ON records (business_id, period_code);

CREATE TABLE record_transactions (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  record_id   text NOT NULL,
  data        jsonb NOT NULL,        -- RecordTransaction minus identity columns
  tx_date     date,
  amount      numeric(18,2),
  FOREIGN KEY (record_id, business_id) REFERENCES records (id, business_id)
);
CREATE INDEX record_transactions_record_idx ON record_transactions (business_id, record_id);

-- Document Intelligence values. The user decides each one; a REJECTED value is never used downstream.
CREATE TABLE extracted_fields (
  id              text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id     text NOT NULL REFERENCES businesses(id),
  record_id       text NOT NULL,
  field_key       text NOT NULL,
  extracted_value text,
  confidence      text,
  status          text NOT NULL DEFAULT 'EXTRACTED' CHECK (status IN ('EXTRACTED','CONFIRMED','CORRECTED','REJECTED')),
  corrected_value text,
  decided_by      text,
  decided_at      timestamptz,
  data            jsonb NOT NULL DEFAULT '{}',
  UNIQUE (business_id, record_id, field_key),
  FOREIGN KEY (record_id, business_id) REFERENCES records (id, business_id),
  CHECK (status <> 'CORRECTED' OR corrected_value IS NOT NULL)
);

CREATE TABLE record_links (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id   text NOT NULL REFERENCES businesses(id),
  record_id     text NOT NULL,
  compliance_id text NOT NULL,
  linked_by     text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE (business_id, record_id, compliance_id),
  FOREIGN KEY (record_id, business_id) REFERENCES records (id, business_id),
  FOREIGN KEY (compliance_id, business_id) REFERENCES compliance_items (id, business_id)
);

CREATE TABLE reconciliation_streams (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  period      text NOT NULL,
  stream_type text NOT NULL,
  status      text NOT NULL,
  data        jsonb NOT NULL,
  UNIQUE (id, business_id)
);

CREATE TABLE discrepancies (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  period_code text NOT NULL,
  status      text NOT NULL CHECK (status IN ('MATCHED','PARTIALLY_MATCHED','MISSING','DUPLICATE','CONFLICT','NEEDS_REVIEW')),
  title       text NOT NULL,
  data        jsonb NOT NULL,        -- values, whatConflicts, suggestedAction, related ids; never altered by a resolution
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, business_id)
);

-- The decision is a separate row, so the original conflict is never altered. A reopen is recorded, not deleted.
CREATE TABLE discrepancy_resolutions (
  id                    text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id           text NOT NULL REFERENCES businesses(id),
  discrepancy_id        text NOT NULL,
  kind                  text NOT NULL CHECK (kind IN ('ACCEPT_SOURCE','CORRECTED_AT_SOURCE','EXPLAINED','ESCALATED','DEFERRED')),
  note                  text NOT NULL CHECK (length(btrim(note)) > 0),   -- a decision is never recorded without a reason
  accepted_source_label text,
  resolved_by           text NOT NULL,
  resolved_at           timestamptz NOT NULL DEFAULT now(),
  reopened_at           timestamptz,
  reopened_by           text,
  reopen_reason         text,
  FOREIGN KEY (discrepancy_id, business_id) REFERENCES discrepancies (id, business_id),
  CHECK (kind <> 'ACCEPT_SOURCE' OR accepted_source_label IS NOT NULL),
  CHECK (reopened_at IS NULL OR length(btrim(coalesce(reopen_reason, ''))) > 0)
);
CREATE INDEX discrepancy_resolutions_idx ON discrepancy_resolutions (business_id, discrepancy_id);

CREATE TABLE escalation_requests (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id   text NOT NULL REFERENCES businesses(id),
  compliance_id text,
  requested_by  text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  data          jsonb NOT NULL
);

-- ───────────────────────── notices ─────────────────────────
CREATE TABLE notices (
  id                    text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id           text NOT NULL REFERENCES businesses(id),
  reference_number      text NOT NULL,
  authority             text NOT NULL CHECK (authority IN ('GST','INCOME_TAX','TDS','MCA_ROC','EPFO','ESIC','PROFESSIONAL_TAX','OTHER')),
  category              text NOT NULL CHECK (category IN ('SCRUTINY','DEMAND','SHOW_CAUSE','PENALTY','ASSESSMENT_ORDER','INFORMATION_REQUEST','INTIMATION','DEFAULT_LISTING','OTHER')),
  title                 text NOT NULL,
  notice_date           date NOT NULL,
  received_date         date,
  response_deadline     date,
  status                text NOT NULL CHECK (status IN ('NEW','UNDER_REVIEW','ACTION_REQUIRED','RESPONDED','CLOSED')),
  related_compliance_id text,
  period_label          text,
  amount_involved       numeric(18,2),
  summary               text NOT NULL DEFAULT '',
  portal_url            text,
  response_recorded_at  timestamptz,
  response_reference    text,
  closed_reason         text,
  created_by            text NOT NULL,
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, business_id)
);
CREATE INDEX notices_business_idx ON notices (business_id, status);

CREATE TABLE notice_attachments (
  id            text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id   text NOT NULL REFERENCES businesses(id),
  notice_id     text NOT NULL,
  kind          text NOT NULL CHECK (kind IN ('NOTICE_COPY','REPLY_DRAFT','SUPPORTING_EVIDENCE','ACKNOWLEDGEMENT')),
  name          text NOT NULL,
  size_label    text,
  format        text,
  record_id     text,
  supersedes_id text REFERENCES notice_attachments(id),
  note          text,
  added_by      text NOT NULL,
  added_at      timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (notice_id, business_id) REFERENCES notices (id, business_id)
);

CREATE TABLE notice_timeline (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  notice_id   text NOT NULL,
  type        text NOT NULL CHECK (type IN ('CREATED','NOTE','ACTION_TAKEN','STATUS_CHANGE','DEADLINE_CHANGED','DOCUMENT_ADDED','HANDOFF_PREPARED','HANDOFF_SHARED')),
  text        text NOT NULL,
  at          timestamptz NOT NULL DEFAULT now(),
  by          text NOT NULL,
  from_status text,
  to_status   text,
  FOREIGN KEY (notice_id, business_id) REFERENCES notices (id, business_id)
);
CREATE INDEX notice_timeline_idx ON notice_timeline (business_id, notice_id, at);

-- ───────────────────────── integrations & notifications ─────────────────────────
CREATE TABLE accounting_connections (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  provider_id text NOT NULL,
  status      text NOT NULL,
  data        jsonb NOT NULL DEFAULT '{}',    -- connection state only; no credentials are ever stored here
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (business_id, provider_id)
);

CREATE TABLE notifications (
  id          text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id text NOT NULL REFERENCES businesses(id),
  user_id     text NOT NULL REFERENCES users(id),
  title       text NOT NULL,
  message     text NOT NULL,
  type        text NOT NULL CHECK (type IN ('URGENT','DEADLINE','SYSTEM','SUCCESS')),
  read        boolean NOT NULL DEFAULT false,
  link        text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notifications_user_idx ON notifications (business_id, user_id, created_at DESC);

-- ───────────────────────── audit ledger (append-only) ─────────────────────────
CREATE TABLE audit_log (
  id               text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  business_id      text NOT NULL REFERENCES businesses(id),
  sequence         bigint NOT NULL CHECK (sequence >= 1),
  ts               timestamptz NOT NULL,
  actor_user_id    text,
  actor_name       text NOT NULL,
  actor_role       text,
  action           text NOT NULL,
  category         text NOT NULL,
  entity_type      text NOT NULL,
  entity_id        text NOT NULL,
  entity_label     text NOT NULL,
  summary          text NOT NULL,
  previous_value   jsonb,
  new_value        jsonb,
  source           text NOT NULL CHECK (source IN ('USER_INTERFACE','SYSTEM','IMPORT','INTEGRATION','DEMO_SEED')),
  context          text,
  legacy_event_id  text,
  prev_hash        text NOT NULL,
  hash             text NOT NULL,
  UNIQUE (business_id, sequence)
);

-- ───────────────────────── row-level security ─────────────────────────
-- Baseline policy: a row is visible/writable only inside the business set for the request.
-- P4 tightens the context-setting (active membership required) and adds membership-based reads.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'business_preferences','file_objects','compliance_items','workflow_drafts','workflow_completions',
    'records','record_transactions','extracted_fields','record_links','reconciliation_streams',
    'discrepancies','discrepancy_resolutions','escalation_requests','notices','notice_attachments',
    'notice_timeline','accounting_connections','audit_log'
  ] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I USING (business_id = app_business_id()) WITH CHECK (business_id = app_business_id())$p$, t);
  END LOOP;
END $$;

-- notifications: tenant AND owner of the row
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications FORCE ROW LEVEL SECURITY;
CREATE POLICY own_notifications ON notifications
  USING (business_id = app_business_id() AND user_id = app_user_id())
  WITH CHECK (business_id = app_business_id());

-- businesses: visible to the current business, or to anyone holding a membership; created by the acting user
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE businesses FORCE ROW LEVEL SECURITY;
CREATE POLICY businesses_select ON businesses FOR SELECT
  USING (id = app_business_id() OR id IN (SELECT business_id FROM memberships WHERE user_id = app_user_id()));
CREATE POLICY businesses_insert ON businesses FOR INSERT
  WITH CHECK (created_by = app_user_id());
CREATE POLICY businesses_update ON businesses FOR UPDATE
  USING (id = app_business_id()) WITH CHECK (id = app_business_id());

-- memberships: a user sees their own memberships (to pick a business) and everyone in the current business
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships FORCE ROW LEVEL SECURITY;
CREATE POLICY memberships_select ON memberships FOR SELECT
  USING (business_id = app_business_id() OR user_id = app_user_id());
CREATE POLICY memberships_insert ON memberships FOR INSERT
  WITH CHECK (business_id = app_business_id());
CREATE POLICY memberships_update ON memberships FOR UPDATE
  USING (business_id = app_business_id()) WITH CHECK (business_id = app_business_id());

-- ───────────────────────── grants ─────────────────────────
-- Explicit and minimal. A table with no grant here is unreachable by the API (deny by default).
GRANT SELECT, INSERT, UPDATE         ON users, auth_tokens, businesses, memberships, business_preferences,
                                        compliance_items, records, record_transactions, extracted_fields,
                                        reconciliation_streams, discrepancies, escalation_requests,
                                        notices, accounting_connections, notifications TO myca_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON sessions, onboarding_drafts, workflow_drafts, record_links TO myca_app;
GRANT SELECT, INSERT                 ON workflow_completions, file_objects, notice_attachments, notice_timeline,
                                        discrepancy_resolutions, audit_log TO myca_app;
-- Reopening a decision may only stamp the reopen columns; the decision itself is immutable.
GRANT UPDATE (reopened_at, reopened_by, reopen_reason) ON discrepancy_resolutions TO myca_app;
