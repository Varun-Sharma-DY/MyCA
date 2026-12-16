# Capital Gains, Transfer of Assets & Reporting

Built from `../../02_extracted_knowledge/income_tax/capital_gains_transfer_reporting.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-014 (**new**)
- **Procedure name:** Capital Gains, Transfer of Assets & Reporting
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The tax treatment of gains arising from transferring a capital asset — securities, immovable property, business undertakings, or other property — including rate structure, reinvestment exemptions, and loss set-off rules.

## WHEN (Trigger)

Any transfer of a capital asset during the tax year.

## WHAT INFORMATION IS REQUIRED

Asset category, acquisition date/cost, transfer date/consideration, any reinvestment claimed.

## WHAT DOCUMENTS ARE REQUIRED

Sale/purchase deeds or contract notes; valuation reports where stamp-duty-value deeming rules apply; proof of reinvestment for exemption claims.

## HOW — Step-by-Step

1. Classify the asset as short-term or long-term.
2. Compute the gain (consideration minus cost, with indexation available only for the transitional pre-23-July-2024 land/building carve-out).
3. Apply the rate: **12.5% LTCG** (listed equity above ₹1.25 lakh, and most other long-term assets generally without indexation); **20% STCG** (listed equity/equity MF, raised from 15%).
4. Claim reinvestment exemptions under Sections 54/54B/54D/54EC/54F where applicable.
5. Apply loss set-off: short-term loss against both STCG/LTCG; long-term loss only against LTCG.
6. Report via the applicable ITR form's capital-gains schedule.

## WHERE

Income Tax Department e-filing portal, via the taxpayer's applicable ITR form.

## WHAT HAPPENS AFTER

Capital gains flow into the taxpayer's total income computation and self-assessment/advance-tax obligations (`Advance-Tax.md`/`Self-Assessment-Tax.md`).

## WHAT IF SOMETHING GOES WRONG

Not independently researched in this pass — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`) for the general framework.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any slump sale (Section 50B) — inherently complex corporate restructuring.
- Any Section 50C stamp-duty-value dispute.
- Selecting the correct exemption chain (54 vs. 54F vs. 54EC).
- The transitional indexation-election carve-out's two-way computation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Short-term vs. long-term classification | AUTOMATABLE, given confirmed holding-period thresholds per asset class | Thresholds not independently re-confirmed in this pass — a data gap, not a logic gap. |
| Rate application | AUTOMATABLE | Given confirmed classification and asset type. |
| Reinvestment-exemption eligibility | REQUIRES PROFESSIONAL JUDGMENT at the margins | Which exemption section applies, and whether reinvestment conditions are met, often needs case-specific analysis. |
| Slump-sale/Section 50C computation | NOT AUTOMATABLE YET | Mechanics entirely unresearched in this pass. |

## MyCA Applicability Connection

### Applicability level

**Universal across taxpayer categories** — any individual, HUF, firm, or company that has transferred a capital asset in the tax year.

### Genuine gaps discovered

1. **This is a major, previously entirely-uncovered domain in this project** — despite capital gains being one of the most common and materially significant income-tax topics for MyCA's SME and individual users, no dedicated procedure existed before this batch.
2. **The Income-tax Act 2025 section-by-section mapping is almost entirely unresolved** — only broad range clusters are known, which is insufficient for MyCA to cite a specific section to a user with confidence. This should be a high-priority follow-up.
3. **Slump sale (Section 50B) mechanics are a complete research gap**, materially significant for any MyCA user considering a business-transfer transaction.
4. **The transitional indexation carve-out is a genuinely important nuance the "indexation removed" headline narrative would otherwise erase** — MyCA's rate-computation logic must model this as a taxpayer election (whichever computation is lower), not a fixed rule.

## Sources

`../../01_raw_sources/income_tax/capital_gains_transfer_reporting/SOURCES.md` (0 official Tier 1-2, 8 secondary T4-T5; 8 total).

## Verification Status

**PARTIALLY VERIFIED.** Current rates and the transitional carve-out are corroborated. Section-by-section new-Act mapping and Section 50B/50C mechanics remain largely unresearched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Rates cited as applicable for Tax Year 2026-27.
