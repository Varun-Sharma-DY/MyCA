# Income Tax Self-Assessment Tax & Tax Payment

Built from `../../02_extracted_knowledge/income_tax/self_assessment_tax.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Governing law

Income-tax Act, 2025 (effective 1 April 2026) is current law; "Tax Year" terminology applies. The exact 2025-Act section number succeeding the 1961 Act's Section 140A was **not established** in this pass — flagged prominently, not guessed.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-007 (new)
- **Procedure name:** Self-Assessment Tax & Tax Payment
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The final tax payment an assessee must make, computed on their **actual** income, to cover any shortfall after advance tax, TDS/TCS, and other credits — required **before** the return can be filed. Exists to ensure the return itself reflects a fully-settled position, not an outstanding liability.

## WHEN (Trigger)

Any shortfall between actual final tax liability and advance-tax-paid-plus-TDS/TCS-credited-plus-other-reliefs, discovered at return-preparation time.

## WHAT INFORMATION IS REQUIRED

- Actual total income for the Tax Year (not an estimate).
- Advance tax paid (`../Advance-Tax.md`).
- TDS/TCS credited (official Form 26AS/AIS-equivalent record).
- MAT/AMT credit balance and eligible utilization, if applicable.
- Treaty relief (Sections 90/90A/91 successors), if applicable.

## WHAT DOCUMENTS ARE REQUIRED

Challan ITNS 280N (current, Tax Year 2026-27 onwards, PAN-based e-Pay Tax) — proof of payment must accompany the return.

## HOW — Step-by-Step

1. Compute actual final tax liability on actual total income.
2. Subtract advance tax paid, TDS/TCS credited, treaty relief, and MAT/AMT credit utilized.
3. Compute interest (successor to Sections 234A/234B/234C) on any shortfall.
4. Pay the **principal shortfall plus interest plus any late-filing fee** via **ITNS 280N**, minor head **300 (Self-Assessment Tax)** — a separate challan per minor head is required.
5. Retain proof of payment; attach/reference it when filing the return (`PROC-ITAX-001` through `005`, not researched in this task).

## WHERE

Income Tax Department e-Pay Tax portal (incometax.gov.in), PAN-based login.

## WHAT HAPPENS AFTER

The return can now be validly filed with no outstanding self-assessment tax due.

## WHAT IF SOMETHING GOES WRONG

- **Return filed with outstanding self-assessment tax**: the taxpayer risks being treated as an "assessee in default."
- **Underpayment discovered later**: additional interest accrues; may require a revised return and further payment.
- **MAT/AMT credit miscomputed**: risk of either overpaying (foregoing available credit) or underpaying (incorrect credit claimed).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- MAT/AMT credit computation across multiple years.
- Treaty-relief computation in cross-border scenarios.
- Reconciling self-computed TDS/TCS credit against the official record when discrepancies exist.
- Any shortfall large enough to raise "assessee in default" exposure.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Shortfall arithmetic, given accurate inputs | AUTOMATABLE | Pure computation. |
| TDS/TCS actually credited (vs. deducted) | MUST COME FROM OFFICIAL RECORDS | Requires Form 26AS/AIS-equivalent integration — no verified integration currently exists in this project. |
| MAT/AMT credit balance | MUST COME FROM OFFICIAL RECORDS / prior-year data | A multi-year rolling balance, not derivable from current-year data alone. |
| Interest computation | AUTOMATABLE, given accurate liability/date data | Formula-driven once classification is resolved. |
| Challan generation and payment | USER-EXECUTED | MyCA prepares data; the user submits payment, consistent with the standing GST-domain principle. |

## MyCA Applicability Connection

### Applicability level

**Event-level (return-filing-triggered), payment-level in mechanism** — distinct from Advance Tax's periodic/forecasting shape; this is a once-per-year reconciliation event gated by the act of filing a return.

### Genuine gaps discovered

1. **No structure exists for tracking a multi-year MAT/AMT credit rolling balance** — a genuinely new, multi-period data requirement distinct from any single-year fact tracked elsewhere in this project.
2. **No verified Form 26AS/AIS-equivalent integration exists** — confirmed as a governing constraint on how much of this procedure MyCA can genuinely automate versus merely explain.
3. **This is the first income-tax procedure confirming the same "portal-integration-gap" pattern** already repeatedly identified in the GST domain (GSTR-2A/2B reconciliation, TCS credit acceptance) — now shown to recur across tax domains, not unique to GST.

## Sources

`../../01_raw_sources/income_tax/self_assessment_tax/SOURCES.md` (24 sources: 6 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the unresolved exact successor section number to Section 140A.

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchor is the ITNS 280N challan introduction for Tax Year 2026-27.
