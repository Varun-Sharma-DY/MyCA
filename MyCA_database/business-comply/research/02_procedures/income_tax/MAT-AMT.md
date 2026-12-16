# Income Tax Minimum Alternate Tax (MAT) & Alternate Minimum Tax (AMT)

Built from `../../02_extracted_knowledge/income_tax/mat_amt.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-013 (new)
- **Procedure name:** Minimum Alternate Tax (MAT) & Alternate Minimum Tax (AMT)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

A floor-tax mechanism ensuring companies (MAT) and specified non-corporate assessees (AMT) pay a minimum tax even where normal-provision computations (after deductions/exemptions) would otherwise produce a lower or nil liability — computed as the higher of normal tax or a percentage of book profit (companies, 15%) / adjusted total income (non-companies, 18.5%).

## WHEN (Trigger)

**MAT**: every company, each assessment year, regardless of whether book profit exceeds normal-provision taxable income (the comparison itself is the trigger — the company must always compute both and pay the higher). **AMT**: LLPs and specified individuals/HUFs/AOPs/BOIs claiming specified deductions, in any year those deductions are claimed.

## WHAT INFORMATION IS REQUIRED

Full profit-and-loss/balance-sheet data (book profit computation basis); normal-provision taxable income computation; the specific book-profit addback/deduction adjustments; for AMT, the specified-deduction claims triggering applicability.

## WHAT DOCUMENTS ARE REQUIRED

Audited financial statements; Form 66 (successor to Form 29B) — the CA-certified book-profit/adjusted-total-income computation report, filed electronically with the ITR.

## HOW — Step-by-Step

1. Compute normal-provision tax liability.
2. Compute book profit (companies) or adjusted total income (non-companies), applying the Act's specific adjustments.
3. Apply the applicable rate: 15% (companies, MAT) or 18.5% (non-companies, AMT).
4. Pay the **higher** of normal tax or the MAT/AMT figure.
5. Obtain Form 66 (CA-certified) and file it electronically with the ITR.
6. Track the resulting MAT/AMT credit (excess of MAT/AMT paid over normal tax) for carry-forward (cross-referenced in full to `../Self-Assessment-Tax.md`'s 15-year credit mechanics — not re-derived here).

## WHERE

Filed as part of the applicable ITR (ITR-6 for companies via Schedule MAT, per `../ITR-6.md`; the AMT-equivalent schedule for LLPs/individuals in the applicable ITR form, not independently re-researched here) with Form 66 attached.

## WHAT HAPPENS AFTER

The MAT/AMT credit (if generated) becomes available for utilization in future years when normal tax exceeds the MAT/AMT floor, subject to the 15-year window and set-off limitation.

## WHAT IF SOMETHING GOES WRONG

- **Book-profit/adjusted-total-income miscomputation**: risk of underpayment, interest, and scrutiny.
- **Form 66 not obtained/filed**: return may be treated as defective for companies/AMT-applicable assessees required to furnish it.
- **MAT/AMT credit tracking lost across years**: risk of failing to utilize an otherwise-available credit before it expires.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Book-profit computation disputes (specific accounting-to-tax adjustments).
- Adjusted-total-income computation disputes for AMT.
- Multi-year MAT/AMT credit carry-forward tracking and utilization optimization.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Normal-tax vs. MAT/AMT comparison, given both figures | AUTOMATABLE | Simple higher-of comparison. |
| Book-profit computation (the underlying adjustments) | PROFESSIONAL JUDGMENT REQUIRED / PARTIALLY AUTOMATABLE | Some adjustments are mechanical; others require judgment. |
| AMT specified-deduction-triggered applicability determination | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires knowing the complete specified-deduction list, not exhaustively catalogued in this research. |
| MAT/AMT credit balance tracking | MUST COME FROM OFFICIAL RECORDS / prior-year data | A multi-year rolling balance, cross-referenced to `../Self-Assessment-Tax.md`. |

## MyCA Applicability Connection

### Applicability level

**Entity-level (companies) and taxpayer-level (LLPs/specified individuals), with a temporal-versioned computation (Section 206, 2025 Act) and a multi-year credit-tracking dependency** — a hybrid applicability type.

### Genuine gaps discovered

1. **No structure tracks book-profit adjustments** distinct from ordinary accounting profit — needed for MAT computation.
2. **No structure tracks the AMT specified-deduction list** to determine AMT applicability for non-corporate assessees.
3. **The MAT/AMT credit multi-year rolling balance** (already flagged as a gap in `../Self-Assessment-Tax.md`) is reaffirmed here as a shared data-model need between this procedure and Self-Assessment Tax/Advance Tax.
4. **The unresolved internal Section 206 sub-clause structure** should be resolved before any automation cites a specific sub-clause number to a user.
5. **⚠️ MAT-exemption election gap**: no structure currently tracks a company's Section 115BAA/115BAB regime election, which is required to correctly suppress MAT applicability for opted-in companies (cross-referenced to `../Companies-Corporate-Tax.md`).

## Sources

`../../01_raw_sources/income_tax/mat_amt/SOURCES.md` (20 sources: 6 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 206 consolidation is well-corroborated. Internal sub-clause structure not fully reconciled (see extracted-knowledge Open Questions). **⚠️ Expanded 2026-09-16**: book-profit-list exhaustiveness confirmed; a companies-MAT-rate discrepancy (18.5% vs. 15%) flagged `REQUIRES VERIFICATION`, not resolved; MAT-exclusion open question resolved via Section 115BAA/115BAB cross-reference. No formal conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-06).
- **Source publication/update date:** Varies; current for AY 2026-27; Section 206 sources reference the 2025 Act's 1 April 2026 effective date.
