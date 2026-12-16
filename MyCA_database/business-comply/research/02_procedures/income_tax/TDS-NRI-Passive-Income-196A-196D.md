# TDS on NRI/Offshore Passive Income — Sections 196A, 196B, 196C, 196D

Built from `../../02_extracted_knowledge/tds_tcs/tds_nri_passive_income_196a_196d.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-022 (**new**)
- **Procedure name:** TDS on NRI/Offshore Passive Income — Sections 196A, 196B, 196C, 196D
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Flat-rate withholding tax obligations on specific categories of passive income (mutual fund units, Offshore Fund units, foreign currency bonds/GDRs, FII securities) paid to non-residents — narrower, category-specific alternatives to Section 195's general non-resident withholding mechanism.

## WHEN (Trigger)

Any credit or payment of one of the four specified income categories to a non-resident payee.

## WHAT INFORMATION IS REQUIRED

Payee's exact category (individual/foreign company/FII/Offshore Fund), residency status, and PAN status.

## WHAT DOCUMENTS ARE REQUIRED

Payee PAN (or inoperative-PAN consequences per `PROC-TDS-019`); Tax Residency Certificate if a DTAA rate is claimed.

## HOW — Step-by-Step

1. Identify whether the payment falls under 196A (mutual fund units to NR), 196B (Offshore Fund units), 196C (foreign currency bonds/GDRs), or 196D (FII securities) rather than Section 195's residual category.
2. Apply the applicable flat rate: **196A — 10%**; **196B — 10% (income) / 12.5% (LTCG on unit transfer)**; **196C — 10%**; **196D — 20%**.
3. Where a DTAA provides a lower rate and a valid Tax Residency Certificate is furnished, apply the treaty rate instead.
4. Deposit and report per the general TDS deposit/return mechanics (not independently re-confirmed as identical for these four sections).

## WHERE

Income Tax Department's TRACES/TDS return infrastructure (mechanics not independently re-confirmed as identical to the general TDS framework for these specific sections).

## WHAT HAPPENS AFTER

Deductee may claim credit for the TDS against their Indian tax liability, or claim a refund if the flat statutory rate exceeds the DTAA-entitled rate.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `PROC-TDS-008`'s general TDS interest/penalty/default framework.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any DTAA treaty-rate claim — requires treaty-article analysis and Tax Residency Certificate verification.
- Determining whether a fund structure qualifies as a Section 196B "specified fund"/Offshore Fund.
- FII-specific withholding questions given the complexity of FII taxation generally.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section selection (196A/B/C/D vs. 195) | REQUIRES PROFESSIONAL JUDGMENT at the margins | Category-classification, not purely mechanical, especially for fund-structure edge cases. |
| Flat-rate application | AUTOMATABLE | Given confirmed payee category. |
| DTAA treaty-rate override | REQUIRES PROFESSIONAL JUDGMENT | Treaty interpretation and TRC verification. |

## MyCA Applicability Connection

### Applicability level

**Narrow, transaction-category-specific** — relevant only to businesses/funds making payments to non-resident mutual-fund/Offshore-Fund/GDR-bond/FII counterparties; not a general-SME concern, but material for any MyCA user in fund administration, cross-border investment structuring, or corporate treasury functions.

### Genuine gaps discovered

1. **This procedure has the weakest sourcing of any TDS-domain procedure in this project** — no official Tier 1-2 source was independently fetched. MyCA should not encode these rates into `04_rules/` without further primary-source verification.
2. **The Income-tax Act 2025 successor-section numbers are entirely unresearched** for all four sections — a notable gap given this project's otherwise-thorough old-to-new section-mapping work elsewhere.
3. **The Section 195-vs-196A/B/C/D precedence question** is a genuine data-model gap: MyCA's payment-classification logic needs a way to route a non-resident payment to the correct specific section before falling back to Section 195's general treatment.

## Sources

`../../01_raw_sources/tds_tcs/tds_nri_passive_income_196a_196d/SOURCES.md` (0 official Tier 1-2, 9 secondary T3-T5; 9 total).

## Verification Status

**REQUIRES VERIFICATION.** Sourced entirely from Tier 4-5 secondary material, several only via aggregated search synthesis. The four sections' existence and approximate rates are corroborated across multiple sources; exact cross-referenced sub-sections and all 2025-Act successor numbers remain unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Rates cited as applicable for Tax Year 2026-27; no official gazette/circular directly dated in this pass.
