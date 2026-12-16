# MyCA – Business Compliance OS: Project Analysis (evidence file)

Purpose: a verified fact sheet that every claim in the blackbook will be checked against (Part 6, item 6).
Every statement below was read from the repository on 2026-12-07. Paths are relative to the project root.
Nothing in the application source was modified to produce this file.

## 1. What the project is

A single-page web application, "MyCA – Business Compliance OS", that helps small and mid-sized Indian
businesses (and salaried individuals) understand, prepare and keep evidence for statutory obligations
under GST, Income Tax/TDS, MCA/Companies Act, Payroll (EPFO/ESIC/Professional Tax) and related regimes.
(`metadata.json`, `index.html`, `src/types/business.ts`, `src/types/compliance.ts`)

Core design stance, stated repeatedly in code: **MyCA never submits anything to an authority.** It guides,
collects evidence and records what the *user* says they did (`src/services/complianceService.ts`
`submitFiling`; `src/types/workflowExecution.ts` `WorkflowCompletionRecord`).

## 2. Architecture as built

| Aspect | Finding | Evidence |
|---|---|---|
| Deployment shape | Static SPA, **no backend server**. HashRouter so it works on static hosting. | `src/main.tsx`, `docs/RULE_ENGINE_INTEGRATION.md` |
| Frontend | React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, React Router 7, lucide-react icons, `motion` | `package.json` |
| State | React Context: Auth → Business (Core + Compliance) → Permission | `src/App.tsx`, `src/context/**` |
| Layering | UI → hooks → services → repositories → `apiClient` (simulated REST) → localStorage / sessionStorage | `src/services`, `src/repositories`, `src/api/client.ts` |
| "API" | `apiClient` is an **in-browser simulation** of REST endpoints (artificial latency, status codes, `ApiError`, field errors). `API_ENDPOINTS` catalogues the intended `/api/v1/...` routes but nothing calls the network. | `src/api/client.ts`, `src/api/endpoints.ts`; grep found no `fetch`/`axios`/`XMLHttpRequest` in `src` |
| "Database" | Browser storage. Prefix `myca_v1_` plus ~20 `myca_*` keys (audit ledger, records, notices, members, preferences, workflow drafts/completions, discrepancy resolutions, accounting connections, …). No SQL/NoSQL server. | `src/api/client.ts`, `src/repositories/*.ts` |
| Swap-in design | Repository contracts (`src/repositories/contracts.ts`) and a rules-engine port (`src/services/rulesEngine.ts`, `setRulesEngine`) exist so a real backend can replace the browser layer. | those files |
| Mode switch | `APP_CONFIG.dataMode = 'DEMO'`, fixed reference date `2025-05-09` so deadline arithmetic is reproducible | `src/config/appConfig.ts`, `src/services/clock.ts` |
| Express / Gemini | `express`, `dotenv`, `@google/genai` are declared in `package.json` and `.env.example`/`README.md` mention `GEMINI_API_KEY`, but **no file in `src` imports them**. They are leftover AI-Studio template scaffolding. | grep over `src`; `docs/RULE_ENGINE_INTEGRATION.md` §"Why the UI can't reach this yet" |

Size: 283 files under `src/` (≈34,400 lines of `.ts/.tsx`, tests and mock data included): 12 page files,
120 components, 39 service modules (+14 test files), 19 repositories, 26 type files, 10 hooks.

## 3. Modules (UI tab → implementation)

Routes (`src/constants/routes.ts`): `/login`, `/terms`, `/privacy`, `/onboarding` (public/gated) and nine
authenticated tabs under `AppShell`: Home, Compliance, Notices, Calendar, Business Records, Accounting
Software, Business Profile, Settings, More.

1. **Access gate** – `useAuthGateDecision`: LOADING → REQUIRE_LOGIN → REQUIRE_TERMS → REQUIRE_ONBOARDING → READY (`src/routes/authGate.ts`).
2. **Authentication** – login, sign-up (name ≥2 chars, e-mail format, password ≥8), remember-me via
   localStorage vs sessionStorage, forgot-password message, e-mail verification stub, terms/privacy consent
   with version + timestamp (`src/services/authService.ts`, `src/api/client.ts` `auth`).
3. **Onboarding wizard** – entity-type branch: business path (info → identifiers → tax & financial →
   accounting → review) and salaried-individual path (profile → tax regime → review); draft autosave and
   resume (`src/pages/onboarding`, `src/hooks/useOnboardingWizard.ts`, `src/utils/onboardingValidation.ts`).
   Ten entity types (`src/types/onboarding.ts`).
4. **Business profile & data completeness** – `getDataGaps()` derives blocking gaps (TAN, GSTIN, EPFO ≥20
   staff, ESIC ≥10 staff, PT no., CIN for companies, LLPIN, address) with reasons; `getComplianceHealthFacts()`
   deliberately returns counts and sentences, **not a numeric score** (`src/services/complianceEngine.ts`).
5. **Compliance centre + 10-stage guided workflow** – 10 sample obligations (GSTR-1, GSTR-3B, CMP-08,
   TDS-281, EPFO-ECR, ESIC, PTRC-IIIB, AOC-4, DIR-3 KYC, ASMT-10 reply) with statuses OVERDUE / DUE_SOON /
   UPCOMING / COMPLETED / NEEDS_INFO / NOT_APPLICABLE. Stages: What is this → Why applicable → Information →
   Documents → What MyCA has → Gaps & conflicts → Prepare → Where to act → Record action → Store evidence
   (`src/constants/complianceWorkflow.ts`, `src/components/compliance/**`, `src/services/workflowExecutionService.ts`).
   Requirement check statuses: AVAILABLE / NEEDS_CONFIRMATION / MISSING / CONFLICTING / INCOMPLETE; readiness
   BLOCKED / NEEDS_ATTENTION / READY_FOR_REVIEW.
6. **Calendar** – deadlines per business (`src/pages/calendar`, `src/services/calendarService.ts`).
7. **Business Records** (tab `documents`) – six sub-tabs: Repository, Transaction Ledger, Reconciliation,
   Schedule, Audit Trail, Integrations. Five-step upload wizard (type → period → source → file → review),
   SHA-256 hash per record, versioning/supersession, accuracy confirmation (`src/pages/documents`,
   `src/components/records/**`, `src/services/recordsService.ts`).
8. **Document intelligence** – extracted fields with confidence (HIGH ≥0.90, MEDIUM ≥0.75, LOW), status
   AUTO_ACCEPTED/NEEDS_CONFIRMATION/CONFIRMED/CORRECTED/REJECTED, CRITICAL fields always need confirmation,
   confidence < 0.85 needs confirmation (`src/types/documentIntelligence.ts`, `src/services/documentIntelligenceService.ts`).
   **Extraction is simulated**: `simulateExtraction()` returns fixed figures per record category
   (`src/utils/recordExtraction.ts`); seeded intelligence comes from `src/api/mockData/sampleIntelligence.ts`.
9. **Reconciliation & trust hierarchy** – discrepancies carry ≥2 source values; five-tier source ranking
   OFFICIAL > ACCOUNTING > UPLOADED_RECORD > USER_ENTERED > AI_INTERPRETATION; the app *ranks but never
   chooses*; resolving needs a mandatory note and one of five resolution kinds (`src/services/trustHierarchy.ts`,
   `src/services/reconciliationService.ts`).
10. **Government notices** – status machine NEW/UNDER_REVIEW/ACTION_REQUIRED/RESPONDED/CLOSED with guarded
    transitions, deadline classification, attachments (append-only), timeline, professional hand-off package,
    category-based "explanation" panel from static guidance (`src/services/noticeLogic.ts`, `noticeService.ts`,
    `noticeExplanationService.ts`, `src/components/notices/**`).
11. **Escalation to professionals** – `assessEscalation()` yields NOT_NEEDED / RECOMMENDED / REQUIRED with
    reasons (judgment, certification, representation, litigation, complex notice, unsupported); conflicts ≥ ₹1,00,000
    trigger review (`src/services/escalationService.ts`).
12. **Accounting integrations** – providers TallyPrime and Zoho Books are marked AVAILABLE; QuickBooks, Busy and Marg are COMING_SOON;
    connection state machine, sync history, data mapping, normalised data viewer. **All connections are
    flagged `isDemoConnection: true`; sync is simulated** (`src/services/integrationsService.ts` ~700 lines).
13. **MyCA Assistant** – drawer UI; answers come from **keyword matching over 5 hand-written knowledge nodes**
    (GSTR-1, TDS 281, EPFO ECR, AOC-4, GSTR-3B) with fixed templates and cited procedures
    (`src/api/client.ts` `ai.queryAssistant`, `src/api/mockData/sampleKnowledge.ts`). **No LLM call is made.**
14. **Global search** – pure client-side search across obligations, documents, records, profile (`src/services/searchService.ts`).
15. **Settings** – 13 sections: account, business, users & access, data sources, integrations, record prefs,
    compliance prefs, privacy & security, data export, sessions, activity history, legal (`src/components/settings/SettingsLayout.tsx`).
16. **Data export** – selectable datasets, role-filtered, identifiers masked, export itself audited (`src/services/dataExportService.ts`).

## 4. Security, access and integrity (as implemented – and as *not* implemented)

- **RBAC**: 6 roles (OWNER, FINANCE_ADMIN, COMPLIANCE_OFFICER, EMPLOYEE, EXTERNAL_CA, AUDITOR) × 20
  permissions; `requirePermission()` throws `PermissionDeniedError` and logs `PERMISSION_DENIED`; last
  active owner cannot be demoted/removed; external professionals get time-limited access; member rows are
  never deleted, only `REMOVED` (`src/services/accessControl.ts`, `authorization.ts`, `memberService.ts`).
- **Tamper-evident audit ledger**: per-business append-only chain; each entry has `sequence`, `prevHash`,
  `hash = SHA-256(stableStringify(entry fields incl. prevHash))`, genesis hash 64 zeros; `verifyChain()`
  recomputes every link and reports the first broken sequence; appends serialised through a promise queue;
  26 audit actions in 11 categories (`src/services/auditService.ts`, `src/utils/hash.ts`, 11 tests).
  Falls back to a non-cryptographic hash where WebCrypto is unavailable (plain-HTTP dev) – a stated limitation.
- **Masking**: `maskIdentifier()` shows last 4 characters for roles without `business.view_identifiers`.
- **Honest limitations (must be reported as such)**: the code states that browser-side RBAC "is NOT a
  security boundary" (`accessControl.ts`). The mock login **accepts any password** and silently creates an
  OWNER user for an unknown e-mail; the "token" is a placeholder string; MFA is a display flag only; the
  audit chain lives in localStorage so a determined user can rewrite *all* of it (hash chain detects
  partial edits, not wholesale replacement); no server-side enforcement exists.

## 5. Compliance knowledge database (`MyCA_database/business-comply/`, ~11 MB, 114 JSON + 699 MD + 3 JS)

Pipeline (research protocol in the folder's `CLAUDE.md`): `01_raw_sources` (216) → `02_extracted_knowledge`
(216) → `02_procedures` (217 drafted procedures across GST 50, Income Tax 65, MCA 31, Labour 18, Other 18,
Payroll 8, Industry 7, Import/Export 5, LLP 5, RBI/FEMA 4, PT 2, Accounting 2, State 1) →
`03_verified_procedures` (**0 – verification stage never run**) → `04_rules` (machine-readable) →
`05_conflicts_and_review` (32 logged conflicts, never silently resolved).

`04_rules` as measured with a script on 2026-12-07: **93 procedure records, 225 rules, 269 obligations,
74 calculations, 278 facts, 84 evidence types, 2 predicates**; confidence mix of rules:
SECONDARY_SUPPORTED 119, SUPPORTED_PRIMARY 48, REQUIRES_VERIFICATION 38, PROFESSIONAL_REVIEW 20,
VERIFIED_PRIMARY 0 (validator forbids it). 13 JSON Schemas under `data/schemas/`. Authoring-time tools:
`tools/rules/validate.js`, `query.js`.

Runtime engine in the app (`src/repositories/ruleRepository.ts` → `ruleValidation.ts` →
`knowledgeEngineService.ts` → `conditionEvaluator.ts` → `ruleComplianceEngine.ts`): Vite `import.meta.glob`
loads rule JSON as raw text; per-file failure isolation; **Kleene three-valued logic** (TRUE/FALSE/UNKNOWN)
so a missing fact becomes `missing_information`, never `false`; deadline resolver returns `null` + reason
rather than guessing; hard constraints force PROFESSIONAL_REVIEW into `requires_review` and
REQUIRES_VERIFICATION to carry a caveat; output shape = `engine_output_schema.json`.

**Status: built and unit-tested but not wired into any screen.** Only its own services/tests import it
(grep confirmed); the UI computes obligations from static mock data. `docs/RULE_ENGINE_INTEGRATION.md` is
stale – it says 10 procedures are converted; the dataset now holds 93. Known engine gaps: `count`
conditions evaluate to UNKNOWN, period-based deadlines (QRMP split) unresolved, no mapping from the app's
`Business` model to dataset `fact_id`s.

## 6. Testing evidence (re-run on 2026-12-07)

- `npx tsc --noEmit` → exit 0, no diagnostics (note: `tsconfig.json` does not enable `strict`).
- `npx vitest run` → **19 files, 188 tests, 188 passed, 0 failed** (≈2 s). Per file: accessControl 18,
  executionLayer 23, noticeLogic 16, conditionEvaluator 14, ruleValidation 13, workflowExecutionService 13,
  auditService 11, complianceEngine 11, knowledgeEngineService 10, ruleComplianceEngine 8, searchService 7,
  onboardingValidation 7, recordExtraction 7, ruleRepository 6, complianceService 6, trustHierarchy 6,
  validation 6, navTab 3, recordsService 3.
- No component/UI/E2E tests, no coverage report, no performance benchmarks, no user study exist.

## 7. Assets inventory

- Screenshots in repo: **none**. Logo: `public/MyCA logo.jpg`. A stale `dist/` build exists (not used).
- The app runs (`npx vite --port=3100` served HTTP 200) and headless Chrome rendered the login page
  correctly, so genuine screenshots can be captured. All data on screen is a fictional demo dataset
  (e.g. "Sharma Engineering Private Limited"); the report must say so.
- Git history: one commit ("first commit") – cannot be used to evidence iterative development.

## 8. Implemented vs partial vs planned

| Capability | State |
|---|---|
| Auth gate, onboarding, profile, gaps, 10-stage workflow, records, reconciliation, notices, RBAC, audit chain, export, search, settings | **Implemented** (front-end, demo data, browser persistence) |
| Document extraction, accounting sync, MyCA Assistant | **Simulated** (deterministic mock behaviour, labelled demo) |
| Rule engine over 93 converted procedures | **Implemented and tested, not connected to UI** |
| Real backend, real auth, server-side RBAC, DB, portal/API connections, e-mail/WhatsApp reminders, LLM assistant, real OCR | **Planned / absent** |
