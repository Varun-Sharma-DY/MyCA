# Income Tax Tax Audit & Form 3CA/3CB/3CD — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/tax_audit/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

- **Income-tax Act, 1961 — Section 44AB** (CURRENT for AY 2026-27) — tax audit requirement.
- **Income-tax Act, 2025 — Section 63** (successor — **independently confirmed by a second source 2026-09-16**, strengthening the original cross-batch-aggregated citation; not yet practically operative for the current filing cycle — thresholds confirmed identical, a pure renumbering; Forms 3CA/3CB/3CD themselves continue unchanged for filings up to AY 2026-27, with only the enabling section number changing).
- **Income-tax Rules, 1962 — Rule 6G** (CURRENT) — Forms 3CA/3CB/3CD.
- **Income-tax Rules, 2026** — successor consolidation into a single **"Form 26"**, not yet practically operative (applies from Tax Year 2026-27 filings, 2027 onward).
- **Section 271B** — penalty for audit non-compliance.

## Current Tax Audit Thresholds (Section 44AB, Current)

| Category | Threshold |
|---|---|
| **Business turnover** | **₹1 crore** — raised to **₹10 crore** where **both** cash receipts and cash payments are each **≤5%** of their respective totals (i.e., ≥95% digital transaction volume) |
| **Professional gross receipts** | **₹50 lakh** |

Confirmed **unchanged** under the Income-tax Act 2025's Section 63 — the Income Tax Department has explicitly confirmed this is a pure renumbering, not a substantive change.

## Form 3CA vs. Form 3CB (Task-Required Distinction)

| | Form 3CA | Form 3CB |
|---|---|---|
| When it applies | The entity is **already required to be audited under another law** (most commonly, a **company** under the Companies Act, 2013 — its statutory audit) | **No other law mandates an audit** — the Section 44AB tax audit is the entity's **only** audit obligation |
| Typical filers | Companies, and other entities separately subject to a mandatory audit under other legislation | Proprietorships, individuals, and partnership firms outside the Companies Act |
| Relationship to Form 3CD | Filed **together with** Form 3CD | Filed **together with** Form 3CD |

**Form 3CD is not a standalone alternative to 3CA/3CB — it is a common annexure filed alongside either one**, providing the detailed "statement of particulars."

## Form 3CD — Structure and Underlying Data (Task-Required)

- **41 clauses**, divided into **Part A** and **Part B**.
- Covers: loans and deposits (Section 269SS/269T-type reporting), deductions claimed, TDS compliance (cross-referenced to `../../tds_tcs/tds_deductor_compliance.md`), depreciation, inventory valuation, and other prescribed particulars — a genuinely wide-ranging cross-check of the entity's own compliance across multiple tax provisions, not merely a financial-statement summary.
- **Underlying books/records required**: complete books of account (as maintained per Section 44AA), loan/deposit records, TDS deduction/deposit records, inventory records, and any other document supporting the specific clauses being certified.

## Filing Workflow, Deadlines, DSC/CA Interaction

- **Standard due date**: **30 September 2026** (for AY 2026-27).
- **Transfer-pricing cases** (cross-referenced to `../itr_6.md`'s Form 3CEB findings): **31 October 2026**.
- **DSC/CA interaction**: the auditor (a Chartered Accountant) prepares and **digitally signs** the audit report (3CA/3CB + 3CD) on the e-filing portal; the assessee must then separately **accept** the report on the portal before it is treated as validly filed — a two-step, dual-party portal workflow.
- **Revisions**: an audit report can be revised where the accounts are revised for a bona fide reason (e.g., a subsequent statutory-audit revision, or a change in law with retrospective effect) — not independently, deeply detailed to current-year specific mechanics in this pass.

## Consequences of Non-Compliance — Section 271B

- Penalty: **0.5% of turnover/gross receipts**, capped at **₹1,50,000**.
- **Waivable** on proof of **reasonable cause** for the non-compliance.

## ⚠️ Expansion 2026-09-16 — Form 3CE Resolved; 2025 Form 3CD Amendments

**Form 3CE** applies to **non-residents and foreign companies receiving royalty/fees-for-technical-services (FTS) from Government or an Indian concern** — the audit-report counterpart specifically for the NR/foreign-company royalty-FTS scenario, distinct from the general Forms 3CA/3CB/3CD used for ordinary business/professional audits. Cross-references directly to `Presumptive-Taxation.md`'s (`PROC-ITAX-009`) own Section 44D (historical)/44DA (current) findings from an earlier batch — Form 3CE is the certification layer for exactly that computation. Its own exact filing deadline/mechanics were not independently detailed beyond its existence and scope.

**CBDT notified amendments to Form 3CD effective 1 April 2025**, with reporting changes specifically under **Clauses 12, 19, 21, 22, 26, 31, 36B, and 44** — a current-year form-revision fact confirming this project's general "always check for the latest amendment" discipline (`CLAUDE.md` §3) applies even to a well-established, long-standing form.

## Tax Audit vs. Other Audits (Task-Required Distinction)

| | Tax Audit (Section 44AB) | Statutory Company Audit (Companies Act) | GST Audit/Reconciliation |
|---|---|---|---|
| Governing law | Income-tax Act | Companies Act, 2013 | GST law (historically Section 35(5)/GSTR-9C, now largely self-certified per `../../gst/GSTR-9C.md`'s own already-researched findings) |
| Who requires it | Any business/professional crossing the turnover/receipts threshold | Every company, regardless of turnover | Historically GST-turnover-gated; now largely folded into self-certified GSTR-9C |
| Auditor | Chartered Accountant | Chartered Accountant (statutory auditor, appointed per Companies Act procedure) | Chartered Accountant (where still applicable) or self-certification |
| Output | Form 3CA/3CB + 3CD | Auditor's report under Companies Act | GSTR-9C reconciliation statement |
| Relationship | **A Form 3CA filer is, by definition, already subject to a separate statutory audit** — the two are related but legally distinct obligations, not substitutes for each other | — | Cross-referenced to `../../gst/GSTR-9C.md`, not duplicated |

**These are three separate audits with three separate legal bases** — a company can simultaneously be required to undergo (a) its Companies Act statutory audit, (b) its Section 44AB tax audit (using Form 3CA precisely because of (a)'s existence), and (c) GST-related reconciliation — none substituting for another.

## What MyCA Can Prepare vs. What Must Be CA-Certified (Task-Required — Explicit Professional-Certification Boundary)

| Function | Classification |
|---|---|
| Computing whether the turnover/receipts threshold is crossed | AUTOMATABLE |
| Determining whether Form 3CA or 3CB applies (given known other-audit-obligation status) | AUTOMATABLE |
| Organizing/pre-populating the underlying data for Form 3CD's clauses (loan records, TDS records, inventory data) from accounting records | AUTOMATABLE / DATA-PREPARATION, given integration | MyCA may **organize and identify** relevant data and **flag potential issues** (e.g., a clause where records appear incomplete) |
| **Certifying the audit report itself (Forms 3CA/3CB/3CD)** | **CA-CERTIFIED ONLY — MyCA must never present itself as performing this certification.** This is a statutory function reserved by law to a licensed Chartered Accountant, digitally signing under their own professional responsibility. MyCA's role is strictly limited to preparation, organization, and issue-identification to support the CA's work — never a substitute for it. |
| Filing/accepting the report on the portal | USER/CA-EXECUTED |

## Dependencies on Other Procedures

- **ITR-1/2/3/4, ITR-5, ITR-6** (all researched in this same task) — the audit-case deadline extension (31 October) and ITR-3/ITR-5/ITR-6's audit-linkage findings.
- **TDS Deductor Compliance** (`../../tds_tcs/tds_deductor_compliance.md`) — Form 3CD's TDS-compliance clauses.
- **GSTR-9C** (`../../gst/GSTR-9C.md`, already researched) — the GST-domain audit/reconciliation counterpart, explicitly distinguished.

## Professional Escalation

Per `CLAUDE.md` §13 and the task's own explicit instruction:
- **The audit itself, in its entirety** — this is inherently and exclusively a Chartered Accountant's statutory function; MyCA must never represent any part of the actual certification as something it performs.
- Any Form 3CD clause requiring substantive judgment (e.g., disputed deduction eligibility, inventory-valuation methodology).
- Section 271B penalty-waiver "reasonable cause" arguments.
- Revision of an already-filed audit report.

## Sources

See `../../01_raw_sources/income_tax/tax_audit/SOURCES.md` (29 sources: 6 official/T1–T2, 23 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 44AB thresholds, the 3CA-vs-3CB distinction, and the Section 271B penalty are well-corroborated across an unusually large (15+) cross-check base. **⚠️ Expanded 2026-09-16**: Section 63 independently re-confirmed; Form 3CE and the 2025 Form 3CD clause amendments resolved. No conflict logged.

## Open Questions

1. The complete Form 3CD 41-clause list, clause-by-clause.
2. Current-year-specific audit-report revision mechanics.
3. DSC/CA-interaction portal-specific workflow detail beyond the general two-step (CA-signs, assessee-accepts) principle.
4. The Income-tax Rules 2026's "Form 26" consolidation — not independently confirmed against primary text.
5. Form 3CE's exact filing deadline and mechanics.
