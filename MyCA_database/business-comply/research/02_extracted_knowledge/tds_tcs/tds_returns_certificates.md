# Income Tax TDS Returns, Certificates & Corrections — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_returns_certificates/SOURCES.md`. Governing-law context cross-referenced from `../../income_tax/advance_tax.md`. Substantive deduction rules cross-referenced in full from `../tds_deductor_compliance.md`, not duplicated.

## Legal Basis

**Income-tax Act, 2025 — Section 397(3)(b)** (quarterly TDS statement, successor to Section 200(3)) read with **Rule 219, Income-tax Rules 2026** (successor to Rule 31A). **Section 395(4)** (TDS certificate issuance — relationship to the lower/nil-deduction-certificate sub-sections of Section 395 documented in `../tds_deductor_compliance.md` is `REQUIRES VERIFICATION`). CBDT's new 2-year correction-statement time limit, effective 1 April 2026.

## Return Filing vs. TDS Payment (Task-Required Distinction)

| | TDS Payment/Deposit | TDS Return (Quarterly Statement) |
|---|---|---|
| What it is | Depositing the amount actually deducted to the government | **Reporting** those deductions, deductee-wise, invoice-wise, challan-wise, to the department |
| Frequency | Monthly (by the 7th of the following month; 30 April for March) | Quarterly |
| Cross-reference | `../tds_deductor_compliance.md` | This file |
| Consequence of default | Interest (cross-referenced conceptually) + Section 40(a)(ia) disallowance | Late-filing fee (Section 234E-successor, `REQUIRES VERIFICATION` on exact new number) + potential Section 271H-type penalty |

**These are two entirely separate obligations** — depositing TDS on time does not satisfy the return-filing obligation, and vice versa; a business can be fully compliant on one and delinquent on the other simultaneously.

## Quarterly Forms (Current — Renumbered)

| Legacy form | Current form (2025 Act era) | Covers |
|---|---|---|
| Form 24Q | **Form 138** | Salary TDS (Section 392) |
| Form 26Q | **Form 140** | Non-salary, resident-payee TDS (Section 393) |
| Form 27Q | **Form 144** | TDS on payments to non-residents |
| Form 27EQ | **Form 143** | TCS (cross-referenced to `../tcs_compliance.md`) |

**Due dates** (cross-referenced from established general context, not independently re-verified in this specific pass): 31 July (Q1), 31 October (Q2), 31 January (Q3), 31 May (Q4).

## TDS Certificates (Current — Renumbered)

| Legacy form | Current form | Covers | Issuance deadline |
|---|---|---|---|
| **Form 16** | **Form 130** | Salary TDS certificate (annual) | **15 June** following the Tax Year-end |
| **Form 16A** | **Form 131** | Non-salary TDS certificate (quarterly) | Within the prescribed period after each quarter's return (not independently re-confirmed to an exact date in this pass) |
| Form 16B/16C/16D/16E/27D | **Forms 132/133** (exact individual mapping not fully detailed) | Specific one-off-transaction TDS certificates (e.g., property-purchase TDS) | `REQUIRES VERIFICATION` |

- **Form 130 (salary certificate) structure preserved**: **Part A** (TRACES-generated, government-verified, carrying a unique **7-character certificate number** — a self-typed Part A has **no legal validity**) + **Part B** (employer-prepared salary breakup).
- **Penalty for late Form 130/131 issuance**: **₹100 per day, per certificate** — a per-certificate, not per-employer, penalty, meaning the exposure scales directly with headcount for a salary-certificate default.

## TRACES — The Central Reconciliation Portal

**TRACES** (TDS Reconciliation Analysis and Correction Enabling System) is the dedicated Income Tax Department portal (distinct from the general e-filing portal) for: downloading Form 130/131 certificates, filing correction statements, and challan-correction requests. Deductors log in **under their TAN**.

## Correction Statements — Types and Mechanics

| Correction type | Covers |
|---|---|
| **C1** | Deductee PAN corrections |
| **C2** | Challan-detail corrections |
| **C3** | Deductee or salary-data corrections |
| **C4** | Salary-detail corrections specific to Form 138 (24Q-successor) |
| **C5** | Cancellation of an entire filed statement |

- **Processing time**: TRACES typically processes a correction within **3–7 business days**; the taxpayer should verify the update is reflected in Form 26AS/AIS afterward.
- **⚠️ Major current-law change: a 2-year time limit on correction statements, effective 1 April 2026.** Correction statements can now only be filed within a defined window from the end of the relevant Tax Year — **corrections for FY 2018-23 could no longer be filed on TRACES after 31 March 2026**, a deadline that has **already passed** as of this research date (2026-09-03). This means: errors in TDS returns from those older years (wrong PAN, challan mismatch, amount discrepancy) are now **permanently uncorrectable** through the normal TRACES mechanism — a genuinely significant, time-sensitive fact for any business with old, unaddressed TDS-return errors, structurally analogous to the GSTAT backlog-appeal deadline already documented in this project's GST research.

## Common Correction Scenarios (Task-Required)

- **PAN errors**: invalid PAN, incorrect PAN, blank PAN field, or a PAN not matching departmental records — corrected via **C1**.
- **Challan mismatches**: challan details in the return not matching the actual bank challan; TDS deposited but linked to the wrong quarter; a return filed against the wrong deductee PAN relative to the actual payment — corrected via **C2** (or, in limited cases per source #5, a direct bank-level challan-correction request).
- **Deductee-detail corrections**: incorrect deductee-wise amounts or details — **C3**.
- **Full statement cancellation**: **C5**, used where the original statement should not have been filed at all.

## Dependencies on Form 26AS/AIS/TDS-Credit Reconciliation (Task-Required)

| Document | What it shows | Relationship to this procedure |
|---|---|---|
| **Form 26AS** | Consolidated annual tax-credit statement — TDS deducted, TCS collected, advance tax, self-assessment tax, refunds | The deductee's authoritative record of what TDS has actually been credited to them, built directly from the deductor's own quarterly returns filed under this procedure |
| **AIS (Annual Information Statement)** | A **broader** financial-transaction statement — salary, interest, dividends, mutual-fund/share transactions, property transactions, LRS remittances, credit-card payments, and other Specified Financial Transactions (SFT) | Not limited to TDS/TCS; a superset used for return-filing reconciliation, cross-referenced conceptually |
| **TIS (Taxpayer Information Summary)** | An AIS-derived summary — reported under a new form number, cited as **Form 168** by one source, `REQUIRES VERIFICATION` given single-sourcing | A condensed reconciliation aid |

**A deductor's own return-filing accuracy directly determines whether the deductee's Form 26AS correctly reflects their TDS credit** — an error in the quarterly statement (wrong PAN, wrong amount) propagates directly into the deductee's own self-assessment-tax computation (`../../income_tax/self_assessment_tax.md`), making timely, accurate correction a genuine cross-party compliance dependency, structurally similar to the GST domain's own supplier-GSTR-1-to-recipient-GSTR-2B dependency already documented extensively in this project.

## What MyCA Can Automate vs. What Requires Portal Interaction (Task-Required)

| Function | Classification |
|---|---|
| Tracking quarterly return due dates and certificate-issuance deadlines | AUTOMATABLE |
| Detecting an obvious PAN-format error before filing | AUTOMATABLE |
| Actually filing a correction statement on TRACES | USER-EXECUTED — TRACES is a distinct, credentialed portal; MyCA can prepare the correction data, not submit it autonomously |
| Reconciling a deductee's own records against Form 26AS/AIS | AUTOMATABLE, given portal-integration access (no verified integration currently exists in this project, consistent with the general pattern already flagged) |
| Determining whether the 2-year correction window has already closed for a given historical error | AUTOMATABLE, given the original filing date |

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the substantive deduction rules this return/certificate obligation reports on.
- **Self-Assessment Tax** (`../../income_tax/self_assessment_tax.md`) — the deductee's own use of Form 26AS-reflected TDS credit.
- **Income Tax TCS** (`../tcs_compliance.md`, researched in this same task) — Form 143 (27EQ-successor) follows an analogous quarterly-return structure.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any correction statement involving a historical period now time-barred (post-31-March-2026, for FY 2018-23) — requires professional advice on alternative remedies, if any.
- Complex multi-deductee correction scenarios (C3/C4).
- Reconciling material discrepancies between a business's own records and Form 26AS/AIS.

## Sources

See `../../01_raw_sources/tds_tcs/tds_returns_certificates/SOURCES.md` (32 sources: 7 official/T1–T2, 25 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The form-renumbering (24Q→138, 26Q→140, 27Q→144, 16→130, 16A→131), the 2-year correction time limit, and the 15 June certificate deadline are well-corroborated across many independent sources including two official Income Tax Department documents. No conflict logged.

## Open Questions

1. Whether Section 395(4) (certificate issuance) is part of the same Section 395 as lower/nil-deduction certificates, or a distinct provision — `REQUIRES VERIFICATION`.
2. The complete Form 132/133 mapping to specific legacy one-off-transaction certificates.
3. TIS's exact new form number (cited as 168 by a single source).
4. The "Form 141" reference found in one source, not corroborated elsewhere.
5. The precise Form 131 (non-salary certificate) issuance deadline, as distinct from Form 130's confirmed 15 June date.
