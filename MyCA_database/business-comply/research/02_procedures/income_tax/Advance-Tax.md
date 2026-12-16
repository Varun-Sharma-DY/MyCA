# Income Tax Advance Tax Compliance

Built from `../../02_extracted_knowledge/income_tax/advance_tax.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. First procedure researched under the `income_tax` domain in this project — establishes the `02_procedures/income_tax/` folder, mirroring the existing `02_procedures/gst/` pattern (not a new top-level folder).

## ⚠️ Governing law and terminology

**Income-tax Act, 2025** (effective 1 April 2026) is current law, having replaced the 1961 Act. The **"Tax Year"** concept (unified, replacing the old Previous-Year/Assessment-Year split) applies throughout. Current period: **Tax Year 2026-27**.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-006 (existing placeholder in `PROCEDURE_RESEARCH_STATUS.md`, converted from NOT STARTED to DRAFTED — not a new ID)
- **Procedure name:** Advance Tax Payment
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The requirement to pay income tax in quarterly instalments **during** the year the income is earned, rather than entirely at year-end — a "pay as you earn" mechanism. Exists to give the government a steady revenue stream and prevent taxpayers from facing a single large year-end liability.

## WHEN (Trigger)

Estimated tax liability for the Tax Year, after reducing TDS/TCS credits, is **₹10,000 or more** (Section 404) — unless the senior-citizen exemption applies.

## WHAT INFORMATION IS REQUIRED

- Estimated total income for the current Tax Year (a forecast, not a historical figure).
- TDS/TCS already deducted/collected, and expected for the remainder of the year.
- Whether the presumptive scheme (Section 58) applies.
- Whether the senior-citizen exemption applies (age ≥60, no business/professional income).

## WHAT DOCUMENTS ARE REQUIRED

Challan for advance-tax payment (via the Income Tax Department's e-payment system — not independently detailed to a specific challan-form number in this pass, cross-referenced conceptually to `../self_assessment_tax.md`'s payment-mechanism research).

## HOW — Step-by-Step

1. Estimate total income for the Tax Year.
2. Compute tax on that estimate at current rates (Section 405: A = B − C, where C is TDS/TCS already credited/expected).
3. **If liability ≥ ₹10,000 and no exemption applies**: pay per the instalment schedule — 15% by 15 June, 45% (cumulative) by 15 September, 75% (cumulative) by 15 December, 100% by 15 March.
4. **If presumptive scheme (Section 58) applies**: pay 100% in a single instalment by 15 March — but ensure the full amount is paid by that date, since instalment-deferment interest (Section 425) still applies to any shortfall.
5. Re-estimate and adjust subsequent instalments if actual income diverges materially from the original estimate during the year.
6. At year-end, reconcile against actual liability via self-assessment tax (`../self_assessment_tax.md`) when filing the return.

## WHERE

Income Tax Department's e-payment portal (incometax.gov.in) or authorized bank.

## WHAT HAPPENS AFTER

Advance tax paid is credited against the final tax liability computed at return-filing time; any shortfall becomes self-assessment tax (with possible Section 424/425 interest); any excess is refundable.

## WHAT IF SOMETHING GOES WRONG

- **Shortfall in aggregate advance tax paid**: Section 424 interest, 1% per month, from 1 April following the Tax Year until payment.
- **Individual instalment underpaid/deferred**: Section 425 interest, 1% per month, on that instalment's specific shortfall.
- **Presumptive-scheme taxpayer pays less than 100% by 15 March**: Section 425 interest applies despite the single-instalment relief.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Estimating total income for variable/seasonal-income businesses.
- Presumptive-scheme eligibility determination.
- Uneven-income scenarios (e.g., a large capital gain arising late in the year) and their instalment-specific liability implications.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Instalment-schedule deadline tracking | AUTOMATABLE | Pure calendar computation. |
| Section 405 arithmetic (A = B − C), given a reliable income estimate | AUTOMATABLE | Formula computation once inputs are known. |
| Income estimation itself | PROFESSIONAL JUDGMENT REQUIRED / USER-INPUT REQUIRED | A forward-looking forecast, not derivable from past transactions alone. |
| TDS/TCS credit tracking | AUTOMATABLE, given portal/Form-26AS-equivalent integration | No verified integration currently exists in this project (consistent with the general GST-domain finding on portal-integration gaps). |
| Interest computation (424/425) | AUTOMATABLE, given accurate liability and payment-date data | Pure arithmetic once the shortfall is known. |

## MyCA Applicability Connection

### Applicability level

**Business-level threshold gate (₹10,000 estimated liability) combined with a genuinely forward-looking forecasting requirement** — a structurally different applicability shape from nearly every GST procedure researched in this project, which are all triggered by *completed* transactions or *known* facts, not forecasts of future income.

### Genuine gaps discovered

1. **No BP question or structure currently captures a forward income estimate/forecast** — every business-profile fact in this project to date has been a static or historical fact (turnover, entity type, registration status); advance tax is the first procedure requiring genuinely predictive input.
2. **No structure tracks TDS/TCS credits accruing across the year** as an offset to advance-tax liability — analogous to, but distinct from, the GST ITC-tracking gaps already identified, and specific to the income-tax domain's own credit mechanism.
3. **No BP question captures presumptive-scheme election (Section 58) status** for income-tax purposes specifically (distinct from any GST composition-scheme status already tracked).

## Sources

`../../01_raw_sources/income_tax/advance_tax/SOURCES.md` (26 sources: 7 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and current anchor is the Income-tax Act 2025's 1 April 2026 effective date.
