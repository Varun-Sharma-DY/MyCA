#! Annexure

### Annexure A: Demonstration Accounts and Run Instructions

The sign-in page offers three one-click demonstration accounts from the fictional data set: Rajesh Sharma (private limited company, owner), Amit Patel (incomplete onboarding, showing draft resumption) and Priya Nair (salaried individual).

To run the application, install the dependencies with `npm install` and start it with `npm run dev` (port 3000); `npm run lint` runs the type check and `npm test` the unit tests.

### Annexure B: Routes and Endpoint Catalogue

The application uses hash-based routes. The public routes are `/login`, `/terms` and `/privacy`; `/onboarding` opens for a signed-in user whose onboarding is incomplete; and after onboarding the main routes are `/` (home), `/compliance`, `/calendar`, `/documents` (Business Records), `/integrations`, `/business`, `/notices`, `/settings` (thirteen sections, some requiring a permission) and `/more`, with detail routes such as `/compliance/:id` and `/notices/:id`.

The endpoint catalogue defines 25 routes under `/api/v1`, served locally by the data client in the present release and implemented by the Node.js API in the proposed server tier: six for authentication (login, register, forgot-password, verify-email, me, logout); four for businesses (collection, item, profile, members); four for compliance (list, detail, submit, rules); one for the calendar; three for documents (list, upload, detail); two for activity and transactions; two for notifications; two for the assistant (query, topics); and one for integrations.

### Annexure C: Excerpt of a Machine-Readable Rule Record

The excerpt below is abbreviated from `research/04_rules/gst/PROC-GST-004.json` (22.5 kB); ellipses mark omitted content.

```
{
  "record_id": "PROC-GST-004",
  "procedure": {
    "procedure_name": "GSTR-3B - Monthly/Quarterly Summary Return",
    "confidence": "SECONDARY_SUPPORTED",
    "requires_human_review": true, ... },
  "rules": [{
    "rule_id": "RULE-GST-004-01",
    "conditions": { "op": "AND", "children": [
      { "fact": "FACT-GST-REG-HELD",     "op": "boolean", "value": true },
      { "fact": "FACT-GST-REG-STATUS",   "op": "equals",  "value": "active" },
      { "fact": "FACT-GST-REG-CATEGORY", "op": "in",
        "value": ["regular", "casual_taxable_person"] } ] },
    "outputs": { "obligation_ids": ["OBL-GST-004", "OBL-GST-004-QRMP"] },
    "exceptions": [{ "exception_id": "EXC-GST-004-01",
      "resulting_outcome": "not_applicable", ... }], ... }],
  "obligations": [{
    "obligation_id": "OBL-GST-004", "frequency": "MONTHLY",
    "deadline": { "deadline_type": "FIXED_CALENDAR_DATE",
      "offset": { "months": 1 },
      "stated_result": "20th of the following month", ... }, ... }],
  ...
}
```

### Annexure D: Reproduction of the Recorded Results

The results quoted in Chapter 5 were produced on 7 December 2026 with these commands, run from the project root: `npx tsc --noEmit` (exit status 0, no diagnostics); `npx vitest run --pool=vmThreads` (19 files, 188 tests, 188 passed, 0 failed, 0 skipped); and `npx vite build --outDir <temporary folder> --emptyOutDir` (37 JavaScript chunks, 1,097,969 bytes; one stylesheet, 81,084 bytes). {tab:testinv} gives the per-file inventory.

:::table testinv | Test inventory (7 December 2026; 188 cases, all passed) | w=3.6,1.2,5
| Test file | Cases | Area |
|---|---|---|
| accessControl | 18 | Roles, permissions, last-owner protection, masking |
| executionLayer | 23 | Record links, escalation, hand-off, discrepancies, extraction confidence |
| noticeLogic | 16 | Deadlines, status transitions, validation, explanation |
| conditionEvaluator | 14 | Three-valued logic, predicates, deadline resolution |
| ruleValidation | 13 | Rule-file schema and safety checks |
| workflowExecutionService | 13 | Provenance of values, readiness, conflicts |
| auditService | 11 | Hash chain, tamper detection, concurrency |
| complianceEngine | 11 | Data gaps and health facts |
| knowledgeEngineService | 10 | Loading, indexing, provenance |
| ruleComplianceEngine | 8 | Seven-bucket output |
| searchService; onboardingValidation; recordExtraction | 7 each | Search, wizard validation, extraction helpers |
| ruleRepository; complianceService; trustHierarchy; validation | 6 each | Rule loading, status logic, trust tiers, validators |
| navTab; recordsService | 3 each | Tab resolution, record coverage |

### Annexure E: Publication and Competition Details

[[Publication, patent or competition details]]

### Annexure F: Consent and Supporting Documents

[[Consent letters, guide approval or institutional forms]]
