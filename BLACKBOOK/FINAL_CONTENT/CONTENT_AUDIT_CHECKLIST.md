# Final content audit checklist – MyCA project report (content draft)

Prepared 7 December 2026 for guide review. Every statement about the application was re-checked against the repository (`src/`, `package.json`, the test run and the build) rather than taken from the earlier audit. The application source was not modified.

## Phase 1 – Content review

| # | Check | Finding in the previous draft | Action in this draft | Status |
|---|---|---|---|---|
| 1.1 | End-to-end explanation | Backend, home dashboard, calendar, transactions, notifications, user management, assistant and integrations were thin or missing | Chapter 4 now documents thirteen modules (purpose, interaction, data, rules, relationships, outcome); Chapter 3 adds the target backend | Done |
| 1.2 | Abstract matches project | Abstract emphasised what was absent | Rewritten: implemented client tier, demonstration mode, target backend, verified test result | Done |
| 1.3 | Objectives match functionality | Seven objectives; O3 and O6 assessed inconsistently with their wording; no objective for the backend | Eight objectives (O8 = backend design); each mapped to sections and figures; assessments aligned with wording | Done |
| 1.4 | Problem statement specific | Adequate but generic scope | States the two governing constraints (never submit, never hide uncertainty) and a precise scope | Done |
| 1.5 | Literature survey depth | 25 references, little on compliance approaches, provenance or backend technology | Seven sections; eleven new verified sources (RegTech, process compliance, provenance, OCR, NIST RBAC, tamper-evident logging, REST, Argon2, session management, PostgreSQL row security, Express) | Done |
| 1.6 | System design | Backend described in one paragraph | §3.2 Target Backend Architecture with deployment figure, endpoint table, schema table, security, storage, Python services, request lifecycle figure and integration workflow | Done |
| 1.7 | Module documentation | Several modules described in one sentence | §4.6.1–4.6.13 | Done |
| 1.8 | Implementation explains behaviour | Adequate | Kept; rule-condition operators corrected to those in `conditionEvaluator.ts` (no NOT operator) | Done |
| 1.9 | Results demonstrate functionality | Screens described, little interpretation; no validation, access-control or responsive evidence | Each screen states what it demonstrates; new §5.4 with validation, restricted-role and mobile evidence | Done |
| 1.10 | Conclusion follows from results | Partly negative framing | Conclusion, objectives and scope table rewritten from the evidence | Done |
| 1.11 | Contradictions | Pipeline described as "verified" although the verification stage is empty | Corrected in §3.3.2 | Done |
| 1.12 | Unsupported statements | "Request is not sent" on validation (not verified) | Removed | Done |

## Phase 2 – Architecture

| # | Check | Action | Status |
|---|---|---|---|
| 2.1 | Client tier vs target backend clearly separated | §3.2 opens by stating it is a design, not deployed or tested; Figure 3.2 marks tiers implemented/proposed; Table 5.3 and Table 6.1 repeat the distinction | Done |
| 2.2 | Endpoint catalogue verified | 25 paths read from `src/api/endpoints.ts`; HTTP methods and permission bindings labelled as proposed | Done |
| 2.3 | Error and envelope shapes verified | `ApiResponse` and `ApiError` (status codes 401, 404, 409, 422) read from `src/api/client.ts` | Done |
| 2.4 | Backend responsibilities grounded in code | Append-only audit grants, membership check and policy enforcement taken from the comment block in `src/repositories/contracts.ts`; `APP_CONFIG.dataMode` DEMO/LIVE switch from `src/config/appConfig.ts` | Done |
| 2.5 | Python justified | Limited to OCR extraction and CSV/XLSX import parsing, both matching existing client data structures | Done |
| 2.6 | Absence of server not over-emphasised | Negative phrasing removed; limitations consolidated in Table 6.1 with planned resolutions | Done |

## Phase 3 – Modules (all verified in source)

Authentication and onboarding · home dashboard and profile · compliance centre and calendar · guided workflow · records, transactions and collection schedule · reconciliation · notices and escalation · users, roles and permissions · activity history · notifications, quick actions and search · assistant · accounting integrations · settings and export. Demonstration-mode behaviour (extraction, synchronisation, assistant) is described as such.

## Phase 4 – Results and testing

| # | Check | Result | Status |
|---|---|---|---|
| 4.1 | Test count re-verified | `npm test` (PowerShell) and `npx vitest run --pool=vmThreads --reporter=json`: 19 files, 75 suites, 188 passed, 0 failed, 0 skipped; per-file counts match the report | Done |
| 4.2 | Type check re-verified | `npx tsc --noEmit` exit 0 | Done |
| 4.3 | Build figures re-verified | 37 JS chunks, 1,097,969 bytes; CSS 81,106 bytes (was 81,084 in the earlier draft; updated); entry chunk 409.37 kB / 126.75 kB gzip; about 3 s | Done |
| 4.4 | No invented measurements | Latency explicitly not measured (simulated 80–550 ms delays explained) | Done |
| 4.5 | New screenshots | Validation, home, compliance (MCA filter), calendar desktop + mobile, records + decision dialog, responded notice, employee restricted view; all captured on 7 Dec 2026 from the running app | Done |

## Phase 5 – Financial material

| # | Check | Action | Status |
|---|---|---|---|
| 5.1 | Rupee values in screenshots | Replaced: compliance (₹5 crore threshold), reconciliation (₹ amounts), notice (₹ amount), home (penalty card); workflow screenshot cropped above the turnover band; PDF text search finds no "₹", "lakh" or "crore" | Done |
| 5.2 | Monetary examples in text | None present; transaction ledger and challan entry described without values | Done |

## Phase 6 – Academic quality and originality

| # | Check | Result | Status |
|---|---|---|---|
| 6.1 | Citations ↔ references | 36 defined, 36 cited, none dangling (`qa/internal_checks_output.md`) | Done |
| 6.2 | Overlap with repository documents | One paragraph shares a statute phrase (2 % of its 8-word sequences) | Done |
| 6.3 | Stock phrases | None of 18 generic markers found | Done |
| 6.4 | External plagiarism scan | **Not performed.** The installed Plagx extension contributes only a colour theme (its manifest declares `themes` only) and cannot scan text | For the institution |

## Phase 7–8 – Structure and typography

| # | Check | Status |
|---|---|---|
| 7.1 | Hierarchy: Abstract, TOC, LoF, LoT, Chapters 1–6, References | Done |
| 7.2 | Certificates, signatures, guide/HOD details and administrative annexures removed; title page uses the supplied student details | Done |
| 7.3 | Page count 46 (title page, ii–iv, 1–42) | Done |
| 8.1 | Fonts: PDF contains only Times New Roman (regular, bold, italic); inline commands are Times New Roman italic; no code listing remains | Done |
| 8.2 | Headings 14 pt chapters, 1.5 line spacing, justified body, A4 | Done |
| 8.3 | 22 figures and 14 tables numbered by chapter, all referenced in the text, captions consistent | Done |
| 8.4 | Long tables may break across pages with repeated header rows; short tables kept whole | Done |

## Phase 9 – Final verification

| # | Check | Status |
|---|---|---|
| 9.1 | DOCX regenerated and fields updated in Word; PDF exported | Done |
| 9.2 | Full PDF text read page by page; contact sheets inspected (`qa/pages/`) | Done |
| 9.3 | No "Error! Reference source not found", no unresolved citation or cross-reference markers | Done |
| 9.4 | No placeholders, editorial notes or internal development notes | Done |
| 9.5 | Client tier and target backend distinguished consistently in Abstract, Ch. 1, 3, 4, 5 and 6 | Done |
