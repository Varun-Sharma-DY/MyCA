# Income Tax Business/Professional Expense Deductions & Disallowances

Built from `../../02_extracted_knowledge/income_tax/expense_deductions.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Section 37 numbering-collision flag

Under the **1961 Act** (current for AY 2026-27), **Section 37(1)** = general business-expenditure deduction. Under the **2025 Act**, **Section 37** = the successor to **Section 43B** (actual-payment-basis disallowance) — an entirely different rule. Any reference to "Section 37" must be read in context of which Act governs the year in question.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-011 (new)
- **Procedure name:** Business/Professional Expense Deductions & Disallowances
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The framework governing which business/professional expenses reduce taxable income, on what timing basis, and which are wholly or partially disallowed — determining Sections 37(1) (general), 43B (actual-payment-basis), 40A(3) (cash-payment), 40(a) (TDS-related, sub-clauses (i)/(ia)/(ii) and others), and cross-referencing 40(b) (partner remuneration, documented in `../ITR-5.md`).

## WHEN (Trigger)

Every computation of business/professional income (ITR-3/4/5/6, cross-referenced `../itr_1_2_3_4.md`) requires applying this framework — not itself a standalone filing event, but a computation step within every income-tax return involving business/professional income.

## WHAT INFORMATION IS REQUIRED

Complete expense ledger with dates, amounts, payment mode (cash/bank), payee identity, and payment-vs-accrual dates for Section 43B items; TDS-deduction status per applicable payment.

## WHAT DOCUMENTS ARE REQUIRED

Books of account (`../Books-of-Account.md`), bank statements, payment vouchers/receipts, TDS records (challans/Form 26AS/AIS).

## HOW — Step-by-Step

1. Classify each expense: revenue vs. capital vs. personal vs. exempt-income-related.
2. For revenue expenditure, apply Section 37(1)'s wholly-and-exclusively-for-business test.
3. For Section 43B-specified items (taxes, PF/ESI, bonus, leave encashment, specified loan interest, Railways payments, MSME overdue payments), verify actual payment by the ITR filing due date; if unpaid by then, defer the deduction to the year of actual payment.
4. For any cash payment >₹10,000/day/person, disallow the excess under Section 40A(3).
5. Cross-check TDS-deduction status on applicable payments (`../../tds_tcs/tds_deductor_compliance.md`):
   - Payment to a **resident** without TDS: disallow **30%** under Section 40(a)(ia).
   - Payment to a **non-resident**/foreign company without TDS: disallow **100%** under Section 40(a)(i) — a materially harsher consequence.
   - Any tax/duty on business profits (income tax itself, or non-treaty-relieved foreign tax): **never deductible** under Section 40(a)(ii), a permanent disallowance.
6. For firm/LLP partner remuneration/interest, apply Section 40(b) (deed authorization + Finance Act 2024 ceiling; cross-referenced in full to `../ITR-5.md`, not re-derived here) — also deduct Section 194T TDS where applicable (`../TDS-Partner-Payments-Section-194T.md`).
7. Flag any related-party payment for Section 40A(2) review (professional judgment — not deeply automatable per current research).

## WHERE

Not a standalone filing; feeds directly into the business/professional-income schedule of the applicable ITR form.

## WHAT HAPPENS AFTER

Computed net business/professional income flows into the ITR's overall income computation, and (where applicable) into tax-audit Form 3CD reporting (`../Tax-Audit.md`).

## WHAT IF SOMETHING GOES WRONG

- **Section 43B item unpaid by the ITR due date**: deduction deferred to the year of actual payment — not permanently lost, but a genuine timing/cash-flow-planning issue.
- **Cash payment >₹10,000/day/person**: the entire excess is permanently disallowed, not merely a documentation defect.
- **TDS not deducted/deposited on a resident payment**: 30% of the related expenditure disallowed until TDS is deducted/deposited (cross-referenced in full to `../../tds_tcs/tds_deductor_compliance.md`).
- **TDS not deducted/deposited on a non-resident payment**: 100% disallowed under Section 40(a)(i) — the entire expense is lost, not merely 30%.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 40A(2) related-party/excessive-payment determinations.
- Capital-vs-revenue expenditure classification disputes.
- Exempt-income-related expenditure apportionment.
- Any Section 43B MSME 45-day payment-timing dispute.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 43B actual-payment-date verification | AUTOMATABLE | Given bank/payment data and an ITR due-date reference. |
| Section 40A(3) cash-payment threshold check | AUTOMATABLE | Deterministic per-payment, per-payee, per-day aggregation. |
| Section 40(a)(ia)/(i)/(ii) TDS-disallowance check | AUTOMATABLE | Given TDS deduction/deposit status data and resident/non-resident payee classification (cross-referenced to TDS domain); the 30%-vs-100% branch depends on payee residency status. |
| Section 40(b)/194T partner-payment computation | AUTOMATABLE | Given deed terms, book profit, and payment data (cross-referenced to `../ITR-5.md` and `../TDS-Partner-Payments-Section-194T.md`). |
| Capital vs. revenue classification | PROFESSIONAL JUDGMENT REQUIRED at the margins | Clear for typical cases; ambiguous for improvements/repairs boundary cases. |
| Section 40A(2) related-party excessive-payment test | PROFESSIONAL JUDGMENT REQUIRED | Requires related-party identification and fair-market-value comparison. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with payment-timing (temporal) and payment-mode (cash-vs-bank) sub-dimensions** — unlike most procedures in this project, applicability must be evaluated per individual transaction/payment, not merely per taxpayer or per entity.

### Genuine gaps discovered

1. **No structure currently tracks per-payment payment-mode (cash vs. bank) at the ₹10,000/day/person aggregation granularity** needed for Section 40A(3) automation.
2. **No structure tracks the Section 43B actual-payment date separately from the accrual/booking date** for the specified expense categories — necessary to correctly time the deduction.
3. **Related-party identification data does not appear to exist** in a form usable for Section 40A(2) automation (cross-referenced to the same gap noted conceptually in the GST domain's related/distinct-persons research).
4. This procedure is **not a standalone filing** but a computation layer feeding every business/professional-income ITR — architecturally, it should be modeled as a shared computation service rather than a freestanding procedure with its own filing lifecycle.
5. **⚠️ No structure currently distinguishes resident-vs-non-resident payee status at the point of TDS-disallowance computation** — needed to correctly branch between the 30% (40(a)(ia)) and 100% (40(a)(i)) disallowance rules; a genuinely consequential gap given the 3x-plus severity difference.

## Sources

`../../01_raw_sources/income_tax/expense_deductions/SOURCES.md` (23 sources: 6 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 43B→37 (2025 Act) mapping is well-corroborated (now 4 independent sources). **⚠️ Expanded 2026-09-16**: the ₹35,000 transport-operator cash-payment exception and Rule 6DD confirmed. **⚠️ Further expanded 2026-09-16**: the full Section 40(a) sub-clause taxonomy documented (40(a)(i) 100%/40(a)(ia) 30%/40(a)(ii) permanent); Section 40(b) and Section 194T cross-referenced. Several successor section numbers remain unresolved (see extracted-knowledge Open Questions). No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded twice; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for AY 2026-27.
