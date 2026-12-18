# MyCA: Path to Production, Master Plan

**Plan status:** 🟨 EXECUTING. Accepted 18 Dec ("get started with the plan.md"). **P0 to P5 and the server side of P7 done** (P7 was moved ahead of P5 because P5 needs it). Next: P6 (operational entities API). Open security items for you are in §2 (S-A, S-B).
**Written:** 18 Dec 2026. **Seminar:** in 2 days. **Branch:** `production-backend` (created from `ui-refinement`).

This file is the single source of truth. I update it after every objective, with evidence. If a box is ticked here, it was verified, and the evidence line says how.

---

## 0. How to read this

**Status legend**

| Mark | Meaning |
|---|---|
| ⬜ | Not started |
| 🟨 | In progress |
| ✅ | Done **and verified**. An evidence line is mandatory. |
| ⛔ | Blocked, usually on a manual step of yours (marked 🧑) |
| 🔁 | Deliberately deferred, with the reason |

**Size:** S is under 1 h, M is 1–3 h, L is over 3 h. These are rough, and I will correct them as I learn.

**Target.** By the seminar, the project should show a *real* system: real database, real accounts, server-enforced permissions, a server-side tamper-evident ledger and real file storage. The demo must also keep working exactly as it does today.
"~90%" is your target. I will report the true count from the tracker (§9) and will not round it up.

---

## 1. Where the project stands today (discovered facts)

These came from a quick check of the repo and machine. I add to this list as I find more (§10).

- **Client:** React 19 + TypeScript, 282 files. Test count was 216 in 25 files at the last run (not re-run for this plan). Hash-chain, RBAC and rule logic live in the browser.
- **No backend exists.** There is no `server/` folder. `express` is in `package.json` but unused.
- **Two separate data seams, not one.** The backend must serve both:
  1. `src/api/client.ts` (887 lines) simulates REST for **auth, business, onboarding, compliances, calendar, documents, activity, ai**.
  2. The **repository + `storage.ts`** layer (`readJson`/`writeJson`) handles **audit, members, notices, settings, recent, records, execution, integrations**. Its contracts are in `src/repositories/contracts.ts`, and they already describe the server's duties (membership check on every call, INSERT-only audit, sequence/hash assigned transactionally).

  So the real surface is bigger than the "25 routes" in the Black Book.
- **Audit chain runs in the client.** `auditService` computes `sequence`/`prevHash`/`hash` before calling `auditRepository.append`. In LIVE mode the **server** must assign these. This is the one place the service layer needs a small change.
- **Switch already exists:** `APP_CONFIG.dataMode: 'DEMO' | 'LIVE'` in `src/config/appConfig.ts`.
- **Rule dataset:** lives in `MyCA_database/`. The loader, validator and evaluator exist, but **nothing in the UI reads them**. See `docs/RULE_ENGINE_INTEGRATION.md`.
- **Assistant:** `aiService` uses keyword matching over a fixed knowledge base. `@google/genai` is in `package.json` and `.env.example` is an AI Studio template, but nothing calls Gemini.
- **Machine:** PostgreSQL 18.6 is installed and **already running** on :5432 (service `postgresql-x64-18`). Node 24.15, Python 3.14, git present. **Docker is not installed.**
- **Git:** 7 commits on `ui-refinement` are unpushed. `PRESENTATION/` is untracked.

---

## 2. 🧑 Manual work (yours), front-loaded

Only **M1** blocks me from starting. Every other item is flagged with the objective it blocks, so you can do them whenever suits you: tomorrow, or later.

### Needed before I start

| ID | What you do | Blocks | Time |
|---|---|---|---|
| **M1** ✅ | Create the databases and roles. Done 18 Dec (verified: both roles log in, both databases exist). The SQL is at `server/db/setup.sql`. | P1 onwards (everything) | 5 min |
| **M2** ✅ | Accept this plan, or tell me what to change (§12). Accepted 18 Dec. | Starting | 5 min |

**M1.** Save this as `server/db/setup.sql`, or just paste it. The passwords below are for **local development only**. Anything deployed must use strong ones.

```sql
-- run once, as the PostgreSQL superuser:
--   psql -U postgres -h localhost -f setup.sql        (it will ask for the postgres password)
CREATE ROLE myca_owner LOGIN PASSWORD 'myca_owner_dev';             -- owns the schema, runs migrations
CREATE ROLE myca_app   LOGIN PASSWORD 'myca_app_dev' NOBYPASSRLS;   -- what the API connects as
CREATE DATABASE myca_dev  OWNER myca_owner;
CREATE DATABASE myca_test OWNER myca_owner;                         -- integration tests run here
REVOKE ALL ON DATABASE myca_dev  FROM PUBLIC;
REVOKE ALL ON DATABASE myca_test FROM PUBLIC;
GRANT CONNECT ON DATABASE myca_dev  TO myca_app;
GRANT CONNECT ON DATABASE myca_test TO myca_app;
```

Then check one thing: `psql -U postgres -h localhost -c "SHOW listen_addresses;"`. The result should be `localhost`. If it says `*`, the database accepts network connections. Tell me, and we will restrict it.

**Why two roles:** row-level security does not apply to superusers or table owners. The API therefore connects as `myca_app`, which cannot bypass it and has no UPDATE/DELETE on the audit table.

### Open security items on your machine (found 18 Dec)

| ID | What you do | Why |
|---|---|---|
| **S-A** | In an **Administrator** PowerShell: `Copy-Item "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.bak" "C:\Program Files\PostgreSQL\18\data\pg_hba.conf" -Force; Restart-Service postgresql-x64-18` | The password reset left PostgreSQL in `trust` mode: any local login works without a password. Checked still `trust` on 18 Dec. |
| **S-B** | Decide whether I restrict `listen_addresses` to `localhost` (needs admin + restart) | It is `*`, so the server accepts network connections. |

### Needed later (nothing blocks you today)

| ID | What you do | Blocks | When |
|---|---|---|---|
| M3 | Choose an email provider (Resend, SES or Postmark), create an account and give me an API key via `server/.env`. Until then, mail goes to a dev mailbox (a console and a file). | Real email delivery (P3 works without it) | After seminar |
| M4 | Create an S3-compatible bucket (R2/S3) and credentials. Until then, files go to local disk. | S3 adapter (P8 works without it) | After seminar |
| M5 | Create hosting accounts (API host, managed Postgres, frontend CDN, domain). Also install Docker Desktop if you want container builds verified. | Staging deploy (P11) | Optional for the seminar |
| M6 | Push the branch to GitHub and add repository secrets. | CI run (P11) | When ready |
| M7 | Decide on the Gemini API key (real assistant or keep keyword demo). | LLM assistant (Later) | After seminar |
| M8 | Seminar machine prep: Postgres service set to auto-start, laptop charged, backup of the dump (P12 produces it). | Demo reliability | Day before |
| M9 | All non-technical items in §8 (CA review, legal, etc.) | See §8 | Over the coming weeks |

---

## 3. Decisions (defaults I will use unless you change them)

| ID | Decision | Why |
|---|---|---|
| D1 | Backend in `server/` inside this repo, **Express + TypeScript**, run with `tsx`. It **imports** shared code from `src/` (types, the permission table) instead of copying it. | One policy table, no drift. Express and tsx are already dependencies. |
| D2 | `pg` driver with **plain SQL migrations** (numbered `.sql` files and a `schema_migrations` table). No ORM. | Fewer moving parts. RLS and grants are SQL anyway. |
| D3 | **Row-level security on `business_id`**, set per request with `SET LOCAL` inside a transaction. The app connects as `myca_app`. | Matches the Black Book design. |
| D4 | Sessions: opaque random token, **only its hash stored** in the DB, sent in an `HttpOnly; Secure(prod); SameSite=Lax` cookie. Passwords: **Argon2id** via `@node-rs/argon2` (prebuilt, avoids Windows build tools). | Matches the design. No third-party auth service. |
| D5 | Audit ledger on the server: **HMAC-SHA256 chain** with a key from env, serialised per business by a Postgres advisory lock. | Closes the "unkeyed chain" limitation. |
| D6 | Dev setup: **Vite proxies `/api` to the API**, so cookies are same-origin and no CORS is needed in dev. | Simple and secure. |
| D7 | Tests for the server run against the **real `myca_test` Postgres**, with no mocks. HTTP tests use Node's built-in `fetch`. | Mocks cannot prove RLS or grants. |
| D8 | I **commit locally** after each verified objective on `production-backend`. I **never push** without asking you. | Rollback points. |
| D9 | **DEMO mode stays fully working and unchanged.** After every objective, the 216 existing tests must still pass, and `dataMode: 'DEMO'` must behave as today. | The demo is your safety net. |

---

## 4. Working protocol, for every objective

1. Restate the acceptance criteria.
2. Implement, with tests written alongside.
3. Run: `npm run lint`, `npx vitest run`, the server tests, `npx vite build`. If UI was touched, also check it in a real browser.
4. Record the evidence (command and result) in §11 and tick the box.
5. Commit locally.
6. Only then move to the next objective.

**Failure rule.** If an objective fails verification three times, I mark it ⛔ or 🔁 with the reason, apply the cut line (§5), and carry on. I never tick a box without evidence.

**Honesty rule.** The deck and the presenter guide will only claim what is ✅ here (§7, P12).

---

## 5. Schedule and cut line

| When | Objectives |
|---|---|
| **Day 0** (now) | You: M1, M2 |
| **Day 1** | P0 → P1 → P2 → P3 → P4 → start P5 |
| **Day 2** | P5 → P6 → P7 → P8 → P9 → P10 |
| **Day 2 evening** | P12 (seminar package) and rehearsal. **Feature freeze before this.** |
| **After the seminar** | P11, then the "Later" list (§7), then §8 |

**Seminar-critical path:** P1, P2, P3, P4, P5 (core subset), P7, P9 (subset), P12.

**Cut line.** If time runs short, I drop in this order: P11 (deploy) → P10 extras → P8 extras (downloads, versioning) → P6 integrations → P6 notices/settings → P5 calendar/notifications. I keep the critical path and tell you plainly what was cut.

---

## 6. Seminar "definition of done" (what you can truthfully show)

All must be ✅ in §9 for the seminar-ready claim:

- [x] **S1** ✅ A real PostgreSQL schema, created from migrations on an empty database.
- [ ] **S2** Real sign-up, sign-in and sign-out with Argon2id and server sessions. No demo password bypass in LIVE. *(Server side verified in P3. Still open: the UI using it with no demo bypass, in P9.)*
- [ ] **S3** The same 6-role × 20-permission table **enforced by the server**. Demonstrate: an employee's request to a restricted route returns 403 even when the UI is bypassed with `curl`. *(Mechanism and the 403 demo verified in P4. Stays open until every P5 and P6 route is registered in the matrix.)*
- [x] **S4** ✅ Tenant isolation proven: user B cannot read business A's data, even with a crafted request. The test is automated.
- [ ] **S5** *(server side verified in P7; the Verify button in the UI comes with P9)* Server-side keyed audit chain. Demonstrate: edit a row with a superuser, run verify, and it reports the **first broken entry**. `UPDATE` as the app role is refused by the database.
- [ ] **S6** File upload stored on the server, with the server recomputing SHA-256 and rejecting a mismatch.
- [ ] **S7** The UI runs in LIVE mode end to end: sign up → onboard → obligations → upload → record a decision → Verify integrity.
- [ ] **S8** All tests green: the 216 existing ones plus the new server tests.
- [ ] **S9** DEMO mode still works as a fallback, and a database dump exists as a second fallback.

---

## 7. Technical objectives

Each objective lists its tasks and the **verification** that must pass.

### P0. Baseline and branch (S) ✅
- [x] ✅ Create `production-backend` from `ui-refinement`.
- [x] ✅ Record the baseline: `npm run lint`, `npx vitest run` (actual test count), `npx vite build`.
- [x] ✅ Add `server/` skeleton, scripts (`server:dev`, `server:test`, `db:migrate`, `db:reset`), `server/.env` (generated, gitignored) with random secrets and the dev DB URLs.

**Verify:** all baseline commands pass; `.env` is in `.gitignore`; `git status` shows no secret.

### P1. Database foundation (L) ✅
- [x] ✅ Write the types → tables inventory (Appendix A) from `src/types` and the ER diagram.
- [x] ✅ Migration runner and `001_*.sql`: extensions (`citext`), users, sessions, businesses, memberships, onboarding data, compliance items, workflow completions, records and extracted fields, discrepancies and resolutions, notices and attachments, accounting connections, preferences, notifications, audit log, file objects.
- [x] ✅ Constraints, foreign keys and indexes (including `business_id` on every tenant table).
- [x] ✅ Grants: `myca_app` gets SELECT/INSERT/UPDATE/DELETE as needed, but **INSERT and SELECT only on the audit table**. Grants are explicit per table, and there are deliberately **no default privileges** for future tables, so a forgotten grant means deny, not open.
- [x] ✅ Enable and **force** RLS on every tenant table (policies are completed in P4).
- [x] ✅ Seed script for the demo business (Sharma Engineering, reference date 9 May 2025).

**Verify:** migrations run on an empty DB and are idempotent on re-run; a test asserts RLS is enabled on every tenant table; the app role's `UPDATE`/`DELETE` on the audit table fails with `permission denied`.

### P2. Server skeleton and hardening baseline (M) ✅
- [x] ✅ Express app with a config loader (validated, fails fast), request IDs, JSON logging.
- [x] ✅ Response and error envelope **identical to the client's** `ApiResponse<T>` / `ApiError` (status, fieldErrors), so the client adapters stay thin.
- [x] ✅ `helmet`, a body-size limit, rate limiting, and `/health` and `/ready`.
- [x] ✅ Request validation with `zod`, mapping failures to HTTP 422 with `fieldErrors`.

**Verify:** tests for health, unknown route (404 envelope), validation failure (422 shape equals the client's), oversized body (413), security headers present.

### P3. Authentication (L) ✅
- [x] ✅ `POST register`, `login`, `logout`; `GET me`; `forgot-password`; `verify-email`.
- [x] ✅ Argon2id hashing; password policy; same error message for unknown user and wrong password (no account enumeration).
- [x] ✅ Sessions table with hashed tokens, expiry, "remember me", revocation on logout, and a sessions list with revoke.
- [x] ✅ Login rate limit and temporary lockout.
- [x] ✅ Dev mailbox (console and file) for verification and reset links. Real email is M3.

**Verify:** tests for wrong password and unknown user (identical response), cookie flags, logout invalidates the session, expired session rejected, hash starts with `$argon2id$`, lockout after N failures, reset token is single-use.

### P4. Tenancy, membership and authorization (L) ✅
- [x] ✅ Request context: authenticate → load active membership → open a transaction → `SET LOCAL app.user_id` and `app.business_id`.
- [x] ✅ RLS policies based on active membership.
- [x] ✅ Permission middleware that **imports** the role table from `src/services/accessControl.ts`. A snapshot test guards the table (6 roles × 20 permissions).
- [x] ✅ Enforce: suspended, removed and not-yet-accepted members denied; access end date; the setting that disables external professionals; the last active owner can never be demoted, suspended or removed.

**Verify:** automated **authorization matrix**: every route × every role against expected allow or deny; cross-tenant read and write attempts all fail; each rule above has its own test.

### P5. Core API (L) ✅ done (rule dataset endpoint deferred)
- [x] ✅ Businesses (+ profile) and onboarding.
- [x] ✅ Compliance items, workflow completion records, and the "completion" endpoint. It records the user's **acknowledgement and attestation**. It never submits to any authority.
- [x] ✅ Calendar items, activity (derived from the audit log), notifications.
- [ ] 🔁 Serve the rule dataset endpoint: not needed by the UI, deferred (the rule dataset is unverified, see N1).

**Verify:** per-route tests (happy path, validation, authorization, tenant isolation); every mutating route appends a ledger entry **in the same transaction** (tested by forcing a failure and asserting no partial write).

### P6. Operational entities API (L)
- [ ] ⬜ Members and invitations.
- [ ] ⬜ Notices (the five statuses, only permitted transitions, response needs details and a note, reopen needs a reason).
- [ ] ⬜ Settings and preferences.
- [ ] ⬜ Records, extracted fields (confirm/correct/reject), reconciliation resolutions (five kinds, mandatory note).
- [ ] ⬜ Integrations: connection state only (no real connectors yet).

**Verify:** the existing service tests' invariants re-asserted against the API (rejected extracted value never used; a decision without a note refused; closed notice reopens only to "under review").

### P7. Server-side audit ledger (L) 🟨 server side done; the client seam moves to P9
- [x] ✅ Append inside the caller's transaction, using a per-business advisory lock. The server assigns `sequence`/`prevHash`/`hash`, using HMAC-SHA256 with the key from env.
- [x] ✅ `GET audit` (filters) and `GET audit/verify`, which reports the **first break**.
- [x] ✅ DB trigger that blocks UPDATE/DELETE as defence in depth.
- [ ] 🟨 Small seam in `auditService`: in LIVE mode, `append` and `verifyChain` delegate to the server. DEMO behaviour is untouched.

**Verify:** 50 parallel appends give sequences 1..50 with no gaps; tampering with a row as superuser makes verify name the exact entry; app-role UPDATE/DELETE fail; the DEMO audit tests still pass unchanged.

### P8. File storage (M)
- [ ] ⬜ Upload endpoint (multipart) behind a `StorageDriver` interface. Local-disk driver now. S3 driver later (M4).
- [ ] ⬜ Server recomputes SHA-256 and rejects a mismatch with the client's digest. Size and type allow-list. Versions are immutable (a new upload supersedes, never overwrites).
- [ ] ⬜ Authorised download.
- [ ] 🔁 Virus scanning (ClamAV) is deferred, and the limitation is recorded.

**Verify:** wrong digest rejected; oversized and disallowed types rejected; cross-tenant download denied; the stored file's SHA-256 matches an independently computed one.

### P9. Frontend LIVE mode (L)
- [ ] ⬜ `httpClient` (fetch, `credentials: 'include'`, error mapping to `ApiError`).
- [ ] ⬜ HTTP adapters for **both seams**: the `apiClient` shape and the repository contracts (audit, members, notices, settings, records, execution, integrations, recent).
- [ ] ⬜ `dataMode` from `VITE_DATA_MODE`; Vite `/api` proxy (D6); in LIVE, no localStorage as the source of truth for business data.
- [ ] ⬜ Auth flows use the real endpoints; demo accounts and seeded data are hidden in LIVE.
- [ ] ⬜ Loading and error states for network failure (the mock never failed).

**Verify:** `tsc`, all existing tests and `vite build` pass in both modes; a **browser E2E script** covers sign-up → onboarding → obligations → upload → record a decision → Verify integrity, with screenshots as evidence.

### P10. Verification and security pass (M)
- [ ] ⬜ Full E2E run and an auto-generated authorization matrix over all routes.
- [ ] ⬜ Manual abuse checks: SQL-injection strings on every input, oversized payloads, forged session cookies, CSRF attempt on a mutating route.
- [ ] ⬜ `npm audit` and review of the findings. Confirm no secrets in git history.
- [ ] ⬜ Confirm cookie flags, headers and CORS in LIVE.

**Verify:** a written results table goes in §11. Any finding is either fixed or listed in §10 with its severity.

### P11. CI/CD and packaging 🔁 after the seminar (M)
- [ ] ⬜ GitHub Actions: type check, unit tests, server tests (Postgres service container), build.
- [ ] ⬜ Dockerfile and compose for API + Postgres. It cannot be verified until Docker is installed (M5).
- [ ] ⬜ Updated `.env.example`; deployment notes. Staging deploy needs M5/M6.

### P12. Seminar package (M)
- [ ] ⬜ One command to bring everything up: check Postgres, migrate, seed, start API and Vite.
- [ ] ⬜ A `pg_dump` snapshot of the seeded demo DB as a fallback, plus a restore script.
- [ ] ⬜ A rehearsal checklist and a live-demo script for LIVE mode.
- [ ] ⬜ **Update the deck and presenter guide:** move items from "Proposed" to "Implemented" **only if ✅ here**; add a short "live backend" demo step; fix the test count; keep the honest limitations slide.
- [ ] 🔁 Black Book addendum only if you ask for it.

**Verify:** a cold start on a clean database reaches a working login in one command; the deck contains no claim that is not ✅.

### Later (weeks 1–2 after the seminar)
Each is ⬜ and unscheduled:

| Item | Notes |
|---|---|
| Rule-engine wiring | Fact-identifier mapping, count conditions, period-based deadlines (see `docs/RULE_ENGINE_INTEGRATION.md`). Needs verified rules first (§8). |
| Extraction service | Python FastAPI + Tesseract, a job queue, confidence output. Keep the confirm/correct/reject gate. |
| Import parser | CSV/XLSX statements and ledgers. |
| Real email, MFA (TOTP), password-reset hardening | Needs M3. |
| Deadline reminders | Scheduler, IST handling; WhatsApp/SMS needs approved providers. |
| Zoho Books connector | OAuth2, read-only, encrypted tokens. |
| TallyPrime connector | Needs a local desktop agent. The hardest one. |
| LLM assistant | Grounded in verified knowledge only. Needs M7. |
| Key management | HMAC key in a secrets manager or KMS; periodic external anchoring of the chain head. |
| Object storage (S3) and virus scanning | M4. |
| Component and Playwright tests, load tests | The current suite covers decision logic only. |
| Monitoring and backups | Sentry, uptime checks, point-in-time recovery, a tested restore. |
| `BrowserRouter` migration | Replace `HashRouter` once the host supports clean URLs. |
| DPDP erasure design | Keep personal data out of ledger entries (references and hashes only). |
| Accessibility audit and independent penetration test | |

---

## 8. Non-technical requirements tracker

None of this can be generated by code. I only track it, and none of it blocks the seminar.

| # | Requirement | Owner | Status | Notes |
|---|---|---|---|---|
| N1 | Verify the rule dataset against primary sources (93 records: 38 need verification, 20 need professional review) | You + a CA/lawyer | ⬜ | The largest item. Until done, rule output must not be presented as authoritative. |
| N2 | A process for amendments to GST/TDS dates and rules, with a visible "last verified" date | You | ⬜ | |
| N3 | A legal entity behind the service | You | ⬜ | Terms and privacy still carry placeholders for company name and grievance email. |
| N4 | Real Privacy Policy and Terms of Service text | You + legal | ⬜ | |
| N5 | DPDP Act 2023: privacy notice, consent records, user rights (access, correction, erasure), breach procedure, named grievance contact | You + legal | ⬜ | |
| N6 | CERT-In incident reporting and log-retention obligations | You | ⬜ | |
| N7 | "Not legal or tax advice" disclaimers, reviewed by a professional | You + legal | ⬜ | |
| N8 | Data retention and deletion policy (reconciled with the append-only ledger) | You | ⬜ | |
| N9 | Hosting budget and vendor choices (DB, storage, email, CDN) | You | ⬜ | See M3–M5. |
| N10 | Payment gateway (Razorpay or similar), only if you monetise | You | ⬜ | |
| N11 | Usability study with small-business owners and their advisers | You | ⬜ | The Black Book lists this as future work. |
| N12 | Pilot users and a support process | You | ⬜ | |
| N13 | Seminar rehearsal with the LIVE demo | You | ⬜ | After P12. |

---

## 9. Progress dashboard

I update these counts after each objective. A percentage is just ticked items over total items. It is **not** a measure of production readiness.

| Group | Done | Total |
|---|---|---|
| Manual items before start (M1–M2) | 2 | 2 |
| Seminar definition of done (S1–S9) | 2 | 9 |
| Technical objectives (P0–P10 and P12 task boxes; includes 3 deliberately deferred 🔁 boxes) | 28 | 53 |
| P11 CI/CD and packaging (after seminar) | 0 | 3 |
| Technical "Later" items | 0 | 15 |
| Non-technical (N1–N13) | 0 | 13 |

---

## 10. Discoveries and known gaps (living log)

Newly found problems, risks and surprises go here with the date.

| Date | Finding | Severity | Action |
|---|---|---|---|
| 18 Dec | The real data surface is two seams (`apiClient` and the repository layer), not 25 routes. | Scope | Covered in P5, P6 and P9. |
| 18 Dec | The audit chain is computed client-side. LIVE needs the server to assign it, with a small `auditService` seam. | Design | P7. |
| 18 Dec | Docker is not installed, so containers cannot be verified here. | Tooling | P11 stays unverified until M5. |
| 18 Dec | `@google/genai` and the `.env.example` AI Studio template are unused leftovers. | Cleanup | Tidy in P11. |
| 18 Dec | The append-only ledger conflicts with the DPDP right to erasure. | Legal / design | Keep personal data out of entries. See Later and N8. |
| 18 Dec | Rule dataset is unverified. | Content | N1. |
| 18 Dec | PostgreSQL left in `trust` mode after the password reset, and `listen_addresses = *`. | **Security (local)** | Your steps S-A, S-B (§2). |
| 18 Dec | Baseline RLS trusts `app.business_id`. Safe only because P4 will set it **after** a membership check. Until then a bug that sets it wrongly would expose that tenant. | Design / **P4 must close** | P4: membership-checked context plus policies that join `memberships` (active, not expired). Add a test that a non-member who sets the context sees nothing. |
| 18 Dec | The mock client accepts **any** password for any email (and invents users). | Demo only | LIVE mode never uses it (P9). Seeded dev accounts use one shared dev password, printed by `db:seed`; the seed refuses non-dev databases. |
| 18 Dec | `@node-rs/argon2` installed and working on Windows (prebuilt). | Info | Used by the seed and by auth (P3). |
| 18 Dec | **Resolved in P4:** baseline RLS trusted the context. Now every tenant table also requires an active, unexpired membership in the database. | Was Design | Closed. |
| 18 Dec | **Residual (low):** `memberships` can be read by anyone whose context names that business (it cannot re-check membership without recursing into itself). The API sets the context only after a membership check, and every other table re-checks in the database. | Low | Re-review in P10. |
| 18 Dec | **Residual (low):** an external professional whose access is switched off is still a member, so the database still lets them read the business row and the preferences row (all data tables return 0 rows). The API refuses both, and the list endpoint hides the business. | Low | Cleaner fix: copy the switch onto `businesses`. P10. |
| 18 Dec | Expiry dates are judged by the server's real date. The client demo uses a fixed reference date (9 May 2025). Both agree for dates far from now. | Info | The seed adjusts expired demo dates. |
| 18 Dec | Business creation is now a route (P5). Invitations are not routes yet; only the database rules exist and are tested. | Scope | P6. |
| 18 Dec | The onboarding wizard's default turnover value `1CR_TO_5CR` is not a valid range. The server maps it to `1_5CR_TO_5CR`; the client default should be fixed. | Bug (client) | P9. |
| 18 Dec | `POST /compliances/starter-set` is a **demo scaffold**: it clones the template obligations with dates shifted to today. It is on by default outside production (`ENABLE_STARTER_SET`) and is not a real rule engine. | Scope / honesty | Real rules need the verified dataset (N1). Do not present it as legal advice. |
| 18 Dec | The stored `complianceHealthScore` is refreshed when a completion is recorded or the starter set is created, but statuses are derived from the due date on every read, so the stored score can lag until the next write. | Info | Compute on read in P9 if it matters. |

---

## 11. Progress log (evidence)

One entry per verified objective: date, what changed, the command run and its result, the commit hash.

### P0, 18 Dec, commit `d65154f` on `production-backend`
- **Baseline (before changes):** `npm run lint` exit 0; `npx vitest run` **25 files, 216 tests passed**; `npx vite build` built in 4.1 s.
- **Added:** `server/` skeleton (`src/index.ts` stub, `db/setup.sql`, `db/migrate.ts` stub that exits 1 until P1, `vitest.config.ts` for `*.itest.ts`), `server/.env.example`, `server/scripts-genenv.mjs`; scripts `server:env`, `server:dev`, `server:test`, `db:migrate`, `db:reset`.
- **After changes:** lint exit 0; client suite still 216/216; `npm run server:test` runs (no tests yet, passes); `tsx --env-file=server/.env server/src/index.ts` runs.
- **Secrets check:** `git check-ignore -v server/.env` matches `.gitignore:7 .env*`; `git diff --cached` contains no generated key; `git ls-files server` lists only `.env.example`.
- **Note:** `db:migrate` and `db:reset` are deliberate stubs that fail loudly until P1. Server tests use the `.itest.ts` suffix so the root client run never touches the database.

### P2, 18 Dec, commit `dbb813e` on `production-backend`
- **Added** (`server/src/`): `config.ts` (zod-validated env, fail-fast), `errors.ts` (envelope), `logger.ts` (JSON lines), `validate.ts` (zod to 422 `fieldErrors`), `app.ts` (request id, helmet, rate limit, body limit, `/health`, `/ready`, 404 and error handlers, `/api` mount point), `db.ts`, `index.ts`. New deps: `pg`, `zod`, `helmet`, `express-rate-limit`, `@types/pg`.
- **Evidence:** `npm run server:test` gives **12 passed** (`server/test/app.itest.ts`): config names bad variables without echoing values; `/health` envelope; `/ready` 200, and 503 with no leak when the DB is down; 404 envelope with request id; 422 body maps onto the real client `ApiError` class; unknown keys stripped; oversized body 413; malformed JSON 400; unexpected error is a generic 500 with the cause kept out of the response; security headers present and `x-powered-by` absent; rate limit returns 429 after the limit while `/health` is never throttled; logs carry no query string.
- **Regression:** lint exit 0; client suite **216/216**; `vite build` OK.
- **Smoke test of the real process** (`tsx --env-file=server/.env`): `/health` 200 with headers, `/api/zzz` 404 envelope, `/ready` **503** because `myca_app` does not exist yet. This is the expected result until M1 is done, and it shows the readiness probe works.
- **Known limit:** the rate limiter is in-memory per process. That is fine for one instance, and a shared store is needed if the API is scaled out (P11 or later). Login-specific limiting comes in P3.

### P1, 18 Dec, commit `4fce507` on `production-backend`
- **Added:** `server/db/migrations/001_init.sql` (27 tables, constraints, FKs, indexes, RLS, grants), `server/db/migrate.ts` (checksummed runner, `--reset` only on `*_dev`/`*_test`), `server/db/seed.ts` (demo dataset, reference date 9 May 2025), `server/src/password.ts` (Argon2id), tests. Scripts: `db:migrate`, `db:reset`, `db:seed`, `db:fresh`.
- **Evidence:** `npm run db:fresh` rebuilt `myca_dev`; seeded 6 users, 2 businesses, 6 memberships, 16 compliance items, 11 records, 8 transactions, 6 streams, 12 discrepancies, 5 notices, 4 notifications. `npm run server:test`: **31 passed in 3 files** (12 from P2, 19 new) against the real `myca_test` Postgres:
  - migrations build an empty DB, re-run applies nothing, and an edited applied migration is refused;
  - RLS is enabled **and forced** on every table with `business_id`, plus `businesses` and `memberships`;
  - `myca_app` is not superuser, has no BYPASSRLS, cannot create tables, owns nothing;
  - tenant B sees nothing of tenant A, a forged cross-tenant INSERT is refused, a cross-tenant UPDATE affects 0 rows, and a child row pointing at another business's parent is refused by a composite FK;
  - `audit_log`: INSERT/SELECT work, **UPDATE, DELETE and TRUNCATE fail with `permission denied`**; duplicate sequence refused; same for completions, attachments, timeline, file objects;
  - a resolution needs a non-blank note; after it exists only the reopen columns can change, and a reopen needs a reason; a CORRECTED field needs a value; emails are case-insensitively unique; sessions have `token_hash` and no `token`; nothing is granted to PUBLIC;
  - seed: data round-trips (workflow steps identical), hashes start `$argon2id$` and verify, a wrong password and a malformed hash fail, each demo user sees only their own businesses, the seed refuses a second run and any non-dev database.
- **Regression:** lint exit 0; client suite **216/216**; `vite build` OK.
- **Deviations from the written plan:** (1) ids are `text` (uuid strings by default), not `uuid`, so the demo dataset keeps its stable ids; (2) no default privileges for future tables (see P1 box); (3) the audit **trigger** and demo **audit entries** are P7, because entries must be hash-chained by the server ledger; the grants already block UPDATE/DELETE; (4) `calendar` has no table: it is derived from `compliance_items`, as the client's `CalendarDeadline` already is; recent items stay device-local, as `recentRepository` documents.

### P3, 18 Dec, commit `9d4cd9c` on `production-backend`
- **Added** (`server/src/`): `auth/service.ts`, `auth/routes.ts`, `auth/middleware.ts` (session auth and CSRF guard), `auth/cookies.ts`, `auth/tokens.ts`, `auth/passwordPolicy.ts`, `mail.ts` (dev mailbox), `db.ts` `withContext`. Routes under `/api/auth`: `register`, `login`, `logout`, `me`, `forgot-password`, `reset-password`, `verify-email`, `accept-terms`, `PATCH account`, `GET sessions`, `DELETE sessions/:id`. Response shapes match the client's `User` and `ApiResponse`.
- **Evidence:** `npm run server:test` **50 passed in 4 files** (19 new auth tests, real Postgres):
  - cookie is `HttpOnly; SameSite=Lax`, no `Max-Age` without "remember me", `Max-Age=2592000` with it, and `Secure` when `NODE_ENV=production`;
  - DB holds only HMAC hashes of session, verify and reset tokens (the raw token is not found in the DB); passwords are `$argon2id$`;
  - unknown user, wrong password and **locked account all return the identical 401 body**; after 3 failures even the right password is refused, the lock then expires and the counter resets;
  - per-address-and-email rate limit gives 429 (unknown emails too) and other emails are unaffected;
  - a fresh session token on every sign-in; logout revokes **server-side** (replaying the old cookie fails); expired and forged cookies are rejected; one user cannot see or revoke another's session;
  - forgot-password answers identically for known and unknown emails and mails only real accounts; reset tokens are **single-use**, **expire**, and a newer link voids the older one; a reset changes the password and signs out every session; weak passwords are refused;
  - email verification works once only; consent and profile update need a session;
  - CSRF: foreign `Origin` 403, `Sec-Fetch-Site: cross-site` 403, form-encoded body 415, session unaffected.
- **Smoke test of the real server** (curl, seeded `myca_dev`): sign-in with the demo account returns roles, foreign-origin logout is 403, logout then `/me` gives `null`.
- **Regression:** lint exit 0; client suite **216/216**; `vite build` OK.
- **Known limits:** rate-limit counters and the dummy hash are per-process (fine for one instance). Password policy is a short deny-list, not a breached-password check. No MFA yet (Later list). Sign-in and sign-out are not yet written to the audit ledger (P7). Registration reveals whether an email is taken (409), matching the client's existing behaviour; this is a deliberate usability trade-off.

### P4, 18 Dec, commit `1ca865e` on `production-backend`
- **Added:** `server/db/migrations/002_membership_rls.sql`; `server/src/authz/policy.ts` (**imports** the role table from `src/services/accessControl.ts`), `authz/tenant.ts` (access resolution, per-request tenant context, route registry), `routes/businesses.ts` (`GET /api/businesses`, `GET /api/businesses/:id`, `/access`, `/members`, `/preferences`).
- **How it works:** the API resolves the caller's membership, opens one transaction per request with `set_config(..., true)` (SET LOCAL semantics) for `app.user_id` and `app.business_id`, and **the database re-checks membership on every tenant table** (`app_access_ok()`), so a wrong context exposes nothing. Memberships are only written by an owner. A creator can become first owner only in the transaction that created the business. A trigger keeps at least one active owner, with row locks against two owners demoting each other at once.
- **Evidence:** `npm run server:test` **88 passed in 5 files** (38 new in `tenancy.itest.ts`, real Postgres):
  - the **6 roles × 20 permissions** table is pinned by an explicit snapshot (one test per role);
  - **authorization matrix** over every registered route × every role: allowed exactly when the policy says so, 403 otherwise; 401 when signed out; 404 (no existence leak) for a stranger and for cross-tenant requests in both directions; malformed business ids rejected;
  - **each membership rule has its own test, checked in the API and in the database**: suspended, removed, invitation not accepted, access end date passed, external-professionals switch off (only EXTERNAL_CA locked out, restored when switched on); a role change applies on the next request; the server's decisions equal the **client's own `resolveAccess`** for the same data;
  - data minimisation: identifiers masked for roles without `business.view_identifiers`; members listed only with `users.view`;
  - RLS without trusting context: a non-member who sets another business's id reads 0 rows, writes are refused, updates affect 0 rows; context cannot leak across pooled connections; a failed request rolls back;
  - escalation: no non-owner can add a member, promote themselves or remove the owner; an invitee can only take up their own invitation and cannot change the role; nobody can squat as owner of an existing business, or of one they created in an earlier transaction;
  - **last owner**: sole owner cannot be demoted, suspended, removed or set back to invited; allowed once a second active owner exists; a suspended co-owner does not count; a concurrent mutual demotion leaves at least one owner.
- **Live check** (curl, seeded `myca_dev`): employee gets **403** on `/members`, **404** on another tenant, and a masked PAN (`••••••921K`) on their own business.
- **Regression:** lint exit 0; client suite **216/216**; `vite build` OK. The seed now also runs under the stricter policies, which is itself a check.
- **Deviations and fixes:** (1) the business's second demo account got its own owner, `owner@apexcloud.example`, because the dataset only makes Rajesh a finance admin there and a business must always have an owner; (2) seed moves any time-limited access date already in the past to one year ahead, because the server judges expiry by the real date, not the demo date; (3) first policy draft failed with PostgreSQL's "infinite recursion in policy", fixed with opaque plpgsql helpers.

### P7 (server side), 18 Dec, commit `eb8c9ab` on `production-backend`
- **Order change:** done before P5 because P5's rule "every mutating route writes a ledger entry in the same transaction" needs it.
- **Added:** `server/src/audit/ledger.ts` (HMAC-SHA256 chain, server assigns sequence and hashes, per-business advisory lock, batched verify), `server/src/routes/audit.ts` (`GET /api/businesses/:id/audit` with filters, `GET /audit/verify`), `server/db/migrations/003_audit_immutable.sql` (trigger), demo history in the seed (6 genuine entries), blocked actions and permission denials recorded in the ledger.
- **Evidence:** `npm run server:test` **104 passed in 6 files** (16 new in `ledger.itest.ts`, real Postgres):
  - the seeded history is a valid chain starting at the genesis hash; the caller cannot choose sequence or hashes; two businesses have independent chains;
  - **50 parallel appends give sequences 1..50, no gaps, no duplicates**; a failed transaction leaves no entry and no gap; unusual content (unicode, nested values, nulls) round-trips and verifies;
  - the API role cannot UPDATE, DELETE or TRUNCATE (`permission denied`); **even the table owner is stopped by the trigger** (`append-only`);
  - **tamper evidence (S5):** with the trigger deliberately disabled, editing an entry makes verify report **that exact sequence**; recomputing an ordinary SHA-256 does not help the attacker (hash is keyed); deleting a middle entry is reported at the gap; changing the actor or the time is caught; verifying with the wrong key fails at entry 1;
  - API: only `audit.view` roles can read the ledger; an employee's blocked attempt is itself written to the ledger with the right actor; filters and paging work; hostile search text is safe; another business's ledger returns 404.
- **Regression:** lint exit 0; client suite **216/216**; `vite build` OK.
- **Not done in P7 (moved to P9):** the client `auditService` LIVE-mode seam, because it needs the HTTP client.
- **Known limit:** deleting the **newest** entries leaves a shorter chain that still verifies. Closing that needs the chain head to be published somewhere outside the database (listed in "Later": key management and external anchoring).

### P5 (core API), 18 Dec, commit `1831adc` on `production-backend`
- **Added:** `server/src/domain/` (business rules, health score, IST dates), routes for businesses (list, create, read, edit profile), onboarding (draft save/load, complete), obligations (list, detail, completion history, starter set), `POST /completion`, calendar, activity (derived from the ledger), notifications. The authorization matrix now covers every new route automatically.
- **Evidence:** `npm run server:test` **115 passed in 7 files**, three runs in a row, real Postgres; client suite **216/216**; lint exit 0; `vite build` OK.
  - onboarding completes into a business with the creator as OWNER and one ledger entry in the same transaction; **a missing or malformed PAN is a 422, never a placeholder**; the wizard's legacy turnover value is accepted;
  - profile edit needs `business.edit_profile` (employee and finance admin get 403); invalid or empty edits write nothing; **the ledger records field names only, never identifier values**; an edit cannot silently reset fields it did not send;
  - completion needs a reference number and the user's own attestation, refuses a future date, an unknown supporting record, and a repeat (409); it writes the immutable completion row plus two ledger entries in one transaction; the history cannot be updated even by the app role; message says the filing was done by the user, not by MyCA;
  - **atomicity (forced failure):** when the ledger write is made to fail, the response is 500 with no internal detail and there is no completion row, no status change and no ledger entry; the chain still verifies;
  - roles without `compliance.record_completion` (employee, auditor) get 403; notifications belong to one person; another tenant gets 404 on every route and method.
- **Fix found on the way:** the server-test runner crashed intermittently on Windows (native exit 0xC0000409 in the forks pool). Switched to the threads pool; stable over three runs.
- **Still open:** S3 stays open until P6 routes are in the matrix. The rule dataset endpoint is deferred (N1).

---

## 12. Appendix

### A. Types → tables inventory
Rich nested payloads the UI treats as opaque are stored as `jsonb` (marked **j**). Everything used for access, status or integrity is a typed column.

| Client type (`src/types`) | Table | Notes |
|---|---|---|
| `User`, auth | `users`, `sessions`, `auth_tokens` | Argon2id hash; sessions store only a token hash; not tenant-scoped |
| `OnboardingDraft` | `onboarding_drafts` | per user, **j** |
| `Business` | `businesses` | registrations, operations, financial profile **j** |
| `BusinessMembership` | `memberships` | never deleted; status change only |
| `BusinessPreferences` | `business_preferences` | **j** |
| `ComplianceItem` | `compliance_items` | status, due date, category typed; the rest **j** |
| `WorkflowDraft` | `workflow_drafts` | **j** |
| `WorkflowCompletionRecord` | `workflow_completions` | immutable (INSERT/SELECT only) |
| `BusinessRecordItem` | `records`, `file_objects` | file stored once, SHA-256 checked |
| `RecordTransaction` | `record_transactions` | **j** |
| extracted fields (Document Intelligence) | `extracted_fields` | confirm / correct / reject |
| `RecordLink` | `record_links` | |
| `ReconciliationStream` | `reconciliation_streams` | **j** |
| `ReconciliationDiscrepancy` + resolution | `discrepancies`, `discrepancy_resolutions` | resolution is a separate row; note mandatory |
| escalation requests | `escalation_requests` | **j** |
| `GovernmentNotice` | `notices`, `notice_attachments`, `notice_timeline` | attachments and timeline append-only |
| accounting connections | `accounting_connections` | state only, never credentials |
| `NotificationItem` | `notifications` | per user and business |
| `AuditLogEntry` | `audit_log` | INSERT/SELECT only; HMAC chain in P7 |
| `CalendarDeadline`, `RecentActivityItem` | *(derived)* | from `compliance_items` and `audit_log` |
| `RecentItem` | *(client only)* | device-local by design |
| `DocumentRecord` (older documents list) | *(later)* | superseded by `records`; map in P5/P9 |

### B. What you need to tell me to accept

Reply with one of:
1. **"Accept"**: I start at P0 using the defaults in §3. M1 must be done first (or tell me you've run it).
2. **"Accept, but change …"**: name the decision or objective.

Two things I will check with you if the situation arises, rather than assume:
- If M1 fails (for example the `postgres` password is unknown), I will stop and say so.
- Anything that needs pushing to GitHub or an external account (D8, M5, M6) waits for your explicit go-ahead.
