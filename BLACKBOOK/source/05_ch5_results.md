# Result and Analysis

This chapter presents the evidence that the implementation meets its objectives: the screens of each module, end-to-end workflows, the persisted data operations, the automated tests and a functional evaluation against the objectives of Section 1.2.

## 5.1 Experimental Setup

All observations were made on one development machine in December 2026 with the configuration of {tab:env}. A script in headless Google Chrome signed in to the application, served by the Vite development server, with the one-click demonstration accounts, opened each screen and saved a screenshot. Images were only cropped to the relevant area or scaled; their content was not altered. Every name, identifier and figure on those screens belongs to a fictional business, "Sharma Engineering Private Limited", and the application runs with a fixed reference date of 9 May 2025. Timestamps in the activity ledger use the real clock and therefore show the capture date.

:::table env | Setup used for the observations | w=3,6.5
| Item | Value |
|---|---|
| Operating system, runtime | Windows 11; Node.js 24 |
| Tools | Vite 6.4.3 development server; Vitest 5.0.1; TypeScript 5.8.3 |
| Browser for screenshots | Google Chrome, headless, 1280 × 800 viewport, device scale factor 2 |
| Data mode | `APP_CONFIG.dataMode = 'DEMO'`; reference date 2025-05-09; fictional data only |

## 5.2 Module-Wise Results

{fig:ui_login} shows the sign-in page with the one-click demonstration accounts. {fig:ui_onboard} shows (a) the first of the six onboarding steps, where the entity type selects the statutory rules and deadlines that apply, and (b) the Users & Access settings, where the owner assigns roles, suspends or removes members and sees when an external professional's access ends. {fig:ui_compliance} lists obligations as cards with a status badge, the statement "Why this applies", the due date with the days remaining or overdue, the required information and the legal basis; the filters show ten obligations across the statuses and separate GST, income-tax, company-law and payroll items.

:::figure ui_login | ../screenshots/used/ui_login.png | Sign-in page with demonstration accounts | 6.2

:::figure ui_onboard | ../screenshots/used/ui_onboarding_users.png | (a) Onboarding, step 1 of 6; (b) Users & Access settings | 15

:::figure ui_compliance | ../screenshots/used/ui_compliance.png | Compliance centre with obligation cards and status filters | 12.5

{fig:ui_workflow} shows stage 6 of 10, "Missing, conflicting or incomplete information". The panel states that MyCA never resolves a conflict for the user, reports that the obligation is not ready because blocking items exist, and offers an optional hand-off to a professional; the "tax period being filed" appears as "inferred by MyCA" and awaits the user's confirmation.

:::figure ui_workflow | ../screenshots/used/ui_workflow_stage6.png | Guided workflow, stage 6: gaps and conflicts | 9.5

{fig:ui_records} shows the records repository with its integrity-boundary notice, the period-completeness summary, six sub-views and category filters. {fig:ui_recon} shows the reconciliation view for the same period, where each discrepancy lists the conflicting source values side by side and the screen states that the system never resolves a conflict on its own.

:::figure ui_records | ../screenshots/used/ui_records.png | Business Records repository | 11.5

:::figure ui_recon | ../screenshots/used/ui_reconciliation.png | Reconciliation view with item-by-item decisions | 12.5

{fig:ui_notice} shows a recorded notice with its response deadline, its status and the transitions offered from that status, the user's own summary (labelled user-entered because the notice document is the authoritative source), an attached document marked "Official", and the notes timeline. {fig:ui_activity} shows the activity history after the "Verify integrity" control was used: the application reported that twelve tamper-evident entries had been checked and found intact. The check covers the hash-chained entries only; entries tagged as an earlier trail, visible further down that screen and not reproduced here, are not part of the chain.

:::figure ui_notice | ../screenshots/used/ui_notice_detail.png | Notice detail with status controls and timeline | 10.5

:::figure ui_activity | ../screenshots/used/ui_activity.png | Activity history after integrity verification (upper part) | 12

The home dashboard, the calendar, the accounting-integration screens and the assistant were also exercised; the last two operate in demonstration mode (Section 4.6.7).

## 5.3 Workflow Demonstrations

Four workflows were examined, and what was observed on screen is kept distinct from what the unit tests establish. **Obligation workflow:** on screen, the first obligation was opened and stages 1 to 6 were read; the tests establish that a value typed by the user is labelled user-supplied, that a rejected extracted value is never used, that superseded record versions are ignored, and that an obligation can reach "ready for review" only when nothing is missing, unconfirmed or in conflict. **Notice lifecycle:** on screen, the detail view and status controls; the tests establish that only defined moves are allowed, that a response needs details and a note, and that closing or reopening needs a reason. **Discrepancy resolution:** the tests establish that an item counts as resolved only after an explicit resolution, that resolution without a note is refused, and that the underlying values stay untouched. **Audit-chain verification:** on screen, "Intact: 12 tamper-evident entries checked"; the tests establish that an edited and a deleted entry are both detected, that concurrent writers receive consecutive sequence numbers, and that the chains of different businesses stay separate.

## 5.4 Data Operations

Each write operation persists its data under one of the keys of Section 4.4.1 and appends a ledger action. An upload, for example, writes `myca_business_records` and a record-uploaded entry; a notice status change writes `myca_government_notices` and a status-changed entry; a discrepancy decision writes `myca_discrepancy_resolutions`; and an export writes only a ledger entry. The mapping was traced in the service code, and the ledger mechanics behind every entry are covered by the tests.

## 5.5 Testing Methodology

Verification combines a static type check, automated unit tests of the decision logic, and the scripted walkthrough of the screens reported in Sections 5.2 and 5.3. The unit tests use Vitest [@vitest] and target the pure logic modules (access control, audit chain, rule layer, notice logic, trust ranking, workflow execution, search, validators) with the application's demonstration data. Four kinds of case appear: positive (a complete notice is accepted), negative (missing fields are rejected), boundary (the 20- and 10-employee thresholds; month-end arithmetic) and invariant (the ledger exposes no update or delete). The type check uses the repository's TypeScript configuration.

## 5.6 Test Cases and Results

On 7 December 2026 the type check completed with exit status 0 and no diagnostics. The suite of 19 test files holds 188 cases in 75 suites; all 188 passed, with none failed or skipped. The commands are listed in Annexure D, the per-file inventory is {tab:testinv}, and {tab:testcases} selects representative cases from the main modules.

:::table testcases | Selected test cases and outcomes | w=2.8,5.4,1.2
| Module | Case (as titled in the test file) | Result |
|---|---|---|
| auditService | detects an edited entry; detects a deleted entry | Passed |
| auditService | gives concurrent writers distinct, consecutive sequence numbers | Passed |
| accessControl | never allows the last active owner to be demoted, suspended or removed | Passed |
| conditionEvaluator | a missing fact is UNKNOWN, never silently FALSE | Passed |
| ruleComplianceEngine | OBL-MCA-003-ELIGIBILITY-REVIEW lands only in requires_review | Passed |
| trustHierarchy | shows a conflict rather than choosing: every value stays | Passed |
| workflowExecutionService | never uses an extracted value the user rejected | Passed |
| complianceEngine | never includes a numeric score field | Passed |

## 5.7 Functional Evaluation

{tab:eval} compares each objective with the evidence, and {tab:status} states the implementation status of the principal capabilities.

:::table eval | Objectives against evidence | w=0.9,6,2.2
| ID | Evidence | Assessment |
|---|---|---|
| O1 | Wizard for ten entity types; data-gap function with 11 tests; screenshots | Met |
| O2 | Ten sample obligations, ten-stage workflow, readiness tests; filing stays on the official portal | Met for the ten obligations |
| O3 | SHA-256 per record, versions, confidence gating (tests); deterministic extractor in demonstration mode | Met |
| O4 | Trust ranking, mandatory note, five resolution kinds (tests) | Met |
| O5 | Six roles, twenty permissions, hash chain with tests; enforced in the client tier | Met; server enforcement specified |
| O6 | 51 of the 188 cases cover the rule layer; seven-bucket output verified | Met; screen integration next |
| O7 | Layered structure, contracts, tests; demonstration data labelled | Met |

:::table status | Implementation status of principal capabilities | w=4.4,2.4,3
| Capability | Status | Note |
|---|---|---|
| Gate, onboarding, profile, dashboard, calendar, workflow, records, reconciliation, notices, RBAC, ledger, export, search, settings | Implemented | Client tier; demonstration data |
| Document extraction; accounting sync; assistant | Demonstration mode | Representative values; demo connections; curated knowledge base |
| Rule and knowledge engine | Implemented and tested | Screen integration is the next stage |
| Node.js API, PostgreSQL, Python services, server-side authentication and authorisation | Proposed | Section 3.1.5 |

## 5.8 Analysis

**Measured facts.** The source tree has 282 TypeScript files with 34,426 lines. A production build written to a temporary folder completed in about five seconds and produced 37 JavaScript chunks totalling 1,097,969 bytes and one stylesheet of 81,084 bytes. The entry chunk is the largest (409.37 kB, reported by the build tool as 126.75 kB compressed), and screens load as separate chunks. The rule data set is not part of the screen bundle, since the engine is reached only through its port.

**Strengths.** The behaviour that matters most for trust is concentrated in small pure modules with direct tests: ranking without choosing, unknown instead of false, no guessed date, and a ledger that detects edits and deletions. The same ideas recur in the interface as visible states and not as hidden rules.

**Scope of the evaluation.** The evaluation establishes the correctness of the decision logic and the observed behaviour of the screens on a fictional data set. A usability study with business owners and performance measurement under the server deployment belong to the next phase, and the statutory content of the rule data set is subject to the verification stage of Section 3.2.2.
