# Income from Other Sources: Dividend, Interest & Special Income

Built from `../../02_extracted_knowledge/income_tax/other_sources_dividend_special_income.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-015 (**new**)
- **Procedure name:** Income from Other Sources — Dividend, Interest & Special Income
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The residual income head capturing dividend, gift, family pension, interest, and other winnings income not falling under salary/house property/business-profession/capital gains — and how the RECIPIENT computes and reports it (distinct from the payer's withholding obligation, covered in `TDS-Dividend-Section-194.md`).

## WHEN (Trigger)

Receipt of any income not falling under the other four heads.

## WHAT INFORMATION IS REQUIRED

Nature/source and amount of the income; applicable deduction category.

## WHAT DOCUMENTS ARE REQUIRED

Dividend statements, gift documentation, pension statements, TDS certificates.

## HOW — Step-by-Step

1. Identify income not falling under the other four heads.
2. Classify: dividend / gift / family pension / winnings / interest / other.
3. Apply the category deduction: **dividend** — interest expense capped at 20% of dividend; **gift** — full value taxable if from a non-relative aggregating over ₹50,000/year, nil from exempt relatives; **family pension** — deduct the lower of ₹15,000 or one-third.
4. Aggregate and report via the applicable ITR schedule.

## WHERE

Income Tax Department e-filing portal, via the applicable ITR form.

## WHAT HAPPENS AFTER

Flows into total income for advance-tax/self-assessment-tax computation.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Large/complex gift transactions, particularly cross-border or disputed "relative" status.
- Distinguishing a "Section 92" citation as gift taxation (new Act) vs. transfer pricing (old Act / new Act's 161-173 range).
- Foreign dividend/DTAA interaction cases.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Income-category classification | REQUIRES PROFESSIONAL JUDGMENT at the margins | Distinguishing "gift" from other transfers, or "relative" status, is not always mechanical. |
| Dividend/family-pension deduction computation | AUTOMATABLE | Given confirmed category and amount. |
| Gift-tax threshold check | AUTOMATABLE | Given confirmed non-relative status and aggregate amount. |

## MyCA Applicability Connection

### Applicability level

**Universal — the residual income head** applies to virtually every taxpayer at some point (interest income alone is nearly ubiquitous).

### Genuine gaps discovered

1. **This is a previously entirely-uncovered domain** — the project had only the payer-side dividend-withholding mechanics (`PROC-TDS-010`), not the recipient-side computation head this procedure fills.
2. **A confirmed, high-value number-reuse trap**: new-Act Section 92 means gift taxation, NOT transfer pricing — MyCA's section-citation logic must disambiguate by Act, and this specific confusion risk should be documented in any user-facing section-reference feature.
3. **The main charging provision's new-Act successor number remains unresolved** — a priority follow-up given how foundational this head is.
4. **Interest-income computation itself is an unresearched gap**, despite being one of the most common "Other Sources" categories for ordinary taxpayers — high priority for a future pass.

## Sources

`../../01_raw_sources/income_tax/other_sources_dividend_special_income/SOURCES.md` (0 official Tier 1-2, 10 secondary T4-T5; 10 total).

## Verification Status

**PARTIALLY VERIFIED.** Dividend/gift/family-pension mechanics are corroborated. The main charging provision's new-Act number is unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Cited as applicable from 1 April 2026.
