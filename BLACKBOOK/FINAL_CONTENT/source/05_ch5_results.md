# Result and Analysis

This chapter presents the evidence that the implementation meets its objectives: what each module shows on screen and what that demonstrates, the end-to-end workflows, validation, access control and responsiveness, the automated tests and a functional evaluation against Section 1.2.

## 5.1 Experimental Setup

All observations were made on one machine on 7 December 2026 with the configuration of {tab:env}. A script in headless Chrome signed in through the demonstration accounts and through the e-mail of a member with a restricted role, opened each screen and saved a screenshot. Images were only cropped or scaled, with crops chosen so that no monetary figures from the demonstration data appear. All names and identifiers belong to the fictional business, and activity timestamps use the real clock.

:::table env | Setup and commands used for the observations | w=3,6.5
| Item | Value |
|---|---|
| Operating system, runtime | Windows 11; Node.js 24 |
| Tools | Vite 6.4.3 development server; Vitest 5.0.1; TypeScript 5.8.3 |
| Browser for screenshots | Google Chrome, headless; 1280 × 800 desktop and 390 × 844 mobile viewports; device scale factor 2 |
| Data mode | `APP_CONFIG.dataMode = 'DEMO'`; reference date 2025-05-09; fictional data only |
| Commands | `npm run lint` (type check); `npm test` (unit tests); `npx vite build` with a temporary output folder |

## 5.2 Module-Wise Results

**Sign-in and onboarding.** {fig:s_login} shows the sign-in form after an incomplete submission: the malformed e-mail address and the empty password are both reported beside their fields. {fig:s_onboard} shows (a) the first of the six onboarding steps, in which the entity type determines the rules, registers and deadline calculators that follow, and (b) the Users & Access settings, where the owner assigns roles, suspends or removes members and sees the date on which an external professional's access ends. Together they demonstrate objective O1 and the membership controls of O5.

:::figure s_login | ../figures/screens/s01_login_validation.png | Sign-in form showing field-level validation and the demonstration accounts | 5

:::figure s_onboard | ../figures/screens/s02_onboarding_users.png | (a) Onboarding, step 1 of 6; (b) Users & Access settings | 14

**Home dashboard.** {fig:s_home} shows (a) compliance health expressed as statements (one filing overdue, three due within seven days, one obligation waiting on missing information) next to the next deadline, and (b) the profile-completion panel, which names the two items that would improve the recommendations, and the record coverage of the current period. The dashboard tells the user what to do next instead of reducing compliance to a score (Section 4.6.2).

:::figure s_home | ../figures/screens/s03_home_dashboard.png | Home dashboard: (a) compliance-health statements and next deadline; (b) profile completion and record coverage | 10.5

**Compliance centre and calendar.** {fig:s_compliance} shows the compliance centre filtered to company-law obligations. The AOC-4 card states why the obligation applies, its due date and the days remaining, the information required and its legal basis. The DIR-3 KYC card instead reports that it cannot yet be scoped because director identification numbers are missing, and offers "Provide information" in place of the procedure, which demonstrates that a missing fact blocks a conclusion rather than being guessed. {fig:s_calendar} shows the calendar for May 2025, with ten obligations tracked, one not applicable, one overdue and two due soon, on (a) a desktop and (b) a mobile viewport.

:::figure s_compliance | ../figures/screens/s04_compliance_centre.png | Compliance centre filtered to company-law obligations | 11

:::figure s_calendar | ../figures/screens/s05_calendar_desktop_mobile.png | Compliance calendar on (a) a desktop and (b) a mobile viewport | 13

**Guided workflow.** {fig:s_workflow} shows stage 6 of 10 for GSTR-1, "Missing, conflicting or incomplete information". The panel reports six items, four of them blocking, states explicitly that one clean cross-check is not a statement that the filing is correct, recommends a professional view for two items that require judgement, and lists the tax period as "inferred by MyCA" and awaiting the user's confirmation. This demonstrates objective O2 and the principle that MyCA reports readiness without deciding for the user.

:::figure s_workflow | ../figures/screens/s06_workflow_stage6.png | Guided workflow, stage 6 of 10: gaps and conflicts for GSTR-1 | 9

**Records and reconciliation.** {fig:s_records}a shows the Business Records page with its responsibility notice, the completeness of the April 2026 period (records received, items needing review and a missing record) and the six sub-views. {fig:s_records}b shows the decision dialog of the reconciliation centre: it restates that MyCA will not resolve the conflict, that the decision and note are recorded in the audit trail and that no record is changed, and offers the five resolution kinds; a note is mandatory before the decision can be recorded. Together they demonstrate objectives O3 and O4.

:::figure s_records | ../figures/screens/s07_records_decision.png | (a) Business Records with period completeness and sub-views; (b) reconciliation decision dialog | 15

**Notices and activity history.** {fig:s_notice} shows a provident-fund notice that has been answered. The status panel records that the reply was made two days before the deadline, the transitions available from "responded" are offered, the summary is labelled user-entered, three documents carry their trust labels (two official, one uploaded record), and the timeline shows the status change and the actions taken, with access to an explanation of the notice and to professional assistance. This demonstrates the notice register of Section 4.6.7.

:::figure s_notice | ../figures/screens/s09_notice_detail.png | Detail of a responded notice with documents, trust labels and timeline | 7.5

{fig:s_activity} shows the activity history after "Verify integrity" was used: the application reported that twelve tamper-evident entries had been checked and found intact, which demonstrates the verifiable history of objective O5.

:::figure s_activity | ../figures/screens/s10_activity_verified.png | Activity history after integrity verification | 11

## 5.3 Workflow Demonstrations

Four end-to-end workflows were examined; what was observed on screen is stated separately from what the unit tests establish. **Obligation preparation:** on screen, the GSTR-1 workflow was opened and stages 1 to 6 were read; the tests establish that a value typed by the user is labelled user-supplied, that a rejected extracted value is never used, that superseded record versions are ignored, and that an obligation reaches "ready for review" only when nothing is missing, unconfirmed or in conflict. **Notice lifecycle:** on screen, the detail view and its transitions; the tests establish that only defined moves are allowed, that a response needs details and a note, and that closing or reopening needs a reason. **Discrepancy resolution:** on screen, the decision dialog; the tests establish that an item counts as resolved only after an explicit decision, that a decision without a note is refused and that the underlying values stay untouched. **Audit verification:** on screen, the intact chain of twelve entries; the tests establish that an edited and a deleted entry are both detected, that concurrent writers receive consecutive sequence numbers and that the chains of different businesses remain separate.

## 5.4 Validation, Access Control and Responsiveness

**Validation.** Input is checked at the point of entry: {fig:s_login} shows the sign-in validators, and the data client applies the same rules again, returning status 422 with field-level messages for a malformed e-mail, an empty password or a short sign-up password. Membership invitations, notice responses and reconciliation decisions are validated by their services, and these rules are among the cases of Section 5.7.

**Access control.** {fig:s_employee} shows the same business opened by a member with the employee role. The header shows the role and the GSTIN masked to its last four characters; the sidebar no longer offers Accounting Software; and the direct route to that section displays which permission is missing and which roles hold it. This is the client-side enforcement of {tab:rbac} in operation, and it demonstrates that one policy table drives navigation, masking and page access consistently.

:::figure s_employee | ../figures/screens/s11_employee_restricted.png | Restricted view for the employee role: masked identifier, reduced navigation and denied section | 13

**Responsiveness.** On the mobile viewport ({fig:s_calendar}b) the sidebar is replaced by a bottom navigation bar whose tabs are filtered by the same permissions, and cards reflow into a single column. The production build splits the application into 37 JavaScript chunks so that each screen loads its own code. Interaction latency was not measured: the data client adds a deliberate delay of 80 to 550 milliseconds per call to imitate a network, so timings in the present release would describe that simulation rather than the system.

## 5.5 Data Operations

Each write persists its data under one of the keys of Section 4.4.1 and appends a ledger action. Uploads, notice status changes, reconciliation decisions and member changes write to the records, notices, resolutions and members keys respectively, each with its own ledger entry, while an export writes only a ledger entry. The mapping was traced in the service code, and the ledger mechanics are covered by the tests.

## 5.6 Testing Methodology

Verification combines a static type check, automated unit tests and the scripted walkthrough of Sections 5.2 to 5.4. The unit tests use Vitest [@vitest] and target the pure logic modules with the application's demonstration data. Four kinds of case appear: positive (a complete notice is accepted), negative (missing fields are rejected), boundary (the twenty- and ten-employee thresholds and month-end date arithmetic) and invariant (the ledger exposes no update or delete).

## 5.7 Test Cases and Results

On 7 December 2026 the type check completed with exit status 0 and no diagnostics, and `npm test` ran 19 test files containing 188 cases in 75 suites: all 188 passed, with none failed or skipped. The suite was also run with Vitest's `vmThreads` pool and a JSON reporter, which produced the same totals. The largest files are executionLayer (23 cases), accessControl (18), noticeLogic (16), conditionEvaluator (14), ruleValidation and workflowExecutionService (13 each), and auditService and complianceEngine (11 each); the rule layer as a whole accounts for 51 cases. {tab:testcases} lists representative cases by their titles in the test files.

:::table testcases | Representative test cases and outcomes | w=2.8,5.4,1.2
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

## 5.8 Functional Evaluation

{tab:eval} compares each objective with its evidence. All modules listed in Section 4.6 are implemented in the client tier; document extraction, accounting synchronisation and the assistant operate in demonstration mode; the rule engine is implemented and tested, with screen integration as the next stage; and the server tiers are specified in Section 3.2.

:::table eval | Objectives against evidence | w=0.9,6.3,2.4
| ID | Evidence | Assessment |
|---|---|---|
| O1 | Wizard for ten entity types; data-gap function with 11 tests; {fig:s_onboard}, {fig:s_home} | Met |
| O2 | Ten obligations, calendar, ten-stage workflow, readiness tests; {fig:s_compliance}, {fig:s_workflow} | Met |
| O3 | SHA-256 per record, versions, confidence gating (tests); {fig:s_records} | Met; production extractor in target backend |
| O4 | Trust ranking, mandatory note, five resolution kinds (tests); {fig:s_records}b | Met |
| O5 | Six roles, twenty permissions, hash chain (tests); {fig:s_employee}, {fig:s_activity} | Met in client tier; server enforcement specified |
| O6 | 51 of the 188 cases cover the rule layer; seven-bucket output verified | Met; screen integration next |
| O7 | Layered structure, repository contracts, 188 passing tests | Met |
| O8 | Target backend specified (Section 3.2) | Met as design |

## 5.9 Analysis

**Measured facts.** The source tree contains 282 TypeScript files with 34,426 lines. A production build written to a temporary folder completed in about three seconds and produced 37 JavaScript chunks totalling 1,097,969 bytes and one stylesheet of 81,106 bytes. The entry chunk is the largest (409.37 kB, reported by the build tool as 126.75 kB compressed), and screens load as separate chunks. The rule data set is not part of the screen bundle, since the engine is reached only through its port.

**Strengths.** The behaviour that matters most for trust is concentrated in small pure modules with direct tests (ranking without choosing, unknown instead of false, no guessed deadline, a ledger that detects edits and deletions) and appears in the interface as visible states rather than hidden rules.

**Scope of the evaluation.** The evaluation establishes the correctness of the decision logic and the observed behaviour of the screens on a fictional data set. A usability study with business owners, performance measurement under the target backend, and verification of the statutory content of the rule data set against primary sources belong to the next phase of the work.
