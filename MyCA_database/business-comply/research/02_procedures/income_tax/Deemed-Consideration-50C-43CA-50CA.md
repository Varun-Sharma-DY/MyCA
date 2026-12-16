# Section 50C/43CA/50CA: Deemed Consideration & Valuation

Built from `../../02_extracted_knowledge/income_tax/deemed_consideration_50c_43ca_50ca.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-023 (**new**)
- **Procedure name:** Section 50C/43CA/50CA — Deemed Consideration & Valuation
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT; state Stamp Valuation Authorities (50C/43CA).

## WHAT / WHY

Anti-underreporting mechanism substituting a benchmark value (stamp duty value for land/building; FMV for unquoted shares) for a below-benchmark declared consideration, across three contexts: capital-asset land/building (50C), stock-in-trade land/building (43CA), and unquoted company shares (50CA).

## WHEN (Trigger)

Transfer of land/building or unquoted company shares for consideration below the applicable benchmark value.

## WHAT INFORMATION IS REQUIRED

Actual consideration; stamp duty value or Rule 11UA FMV; asset classification.

## WHAT DOCUMENTS ARE REQUIRED

Sale deed/agreement; stamp duty documentation; registered-valuer/merchant-banker valuation report (50CA).

## HOW — Step-by-Step

1. Classify the asset: capital-asset land/building (50C) vs. stock-in-trade (43CA) vs. unquoted shares (50CA).
2. **50C/43CA**: compare stamp duty value to declared consideration; apply the 110% safe harbor (if SDV ≤ 110% of declared consideration, declared value stands).
3. **50CA**: obtain a Rule 11UA-compliant FMV valuation.
4. Use the higher of declared or deemed consideration for computing gains/profits.
5. Report via the applicable ITR schedule.

## WHERE

Income Tax Department e-filing portal; stamp duty values sourced from the state Stamp Valuation Authority.

## WHAT HAPPENS AFTER

The deemed (or accepted declared) consideration becomes the basis for capital gains (50C/50CA) or business income (43CA) computation, flowing into `Capital-Gains-Transfer-Reporting.md`.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 50C(2) Valuation Officer dispute.
- Any Section 50CA valuation (mandatory registered-valuer/merchant-banker involvement).
- Capital-asset vs. stock-in-trade classification at the margins.
- The evolving 50C/43CA-vs-Section 56 interaction.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| SDV-vs-consideration comparison and 110% safe-harbor check | AUTOMATABLE | Given both values, a mechanical comparison. |
| FMV determination (50CA) | NOT AUTOMATABLE (by design) | Requires a registered valuer/merchant banker's report. |
| Asset classification (capital vs. stock-in-trade) | REQUIRES PROFESSIONAL JUDGMENT | Determines which of 50C or 43CA applies, with different income-head consequences. |

## MyCA Applicability Connection

### Applicability level

**Transaction-specific** — relevant to any MyCA user transferring real estate or unquoted shares, a common event for property-holding individuals, real-estate businesses, and closely-held companies alike.

### Genuine gaps discovered

1. **This fills a gap this project's own prior batch explicitly flagged** (`PROC-ITAX-014`'s Open Question on Section 50C).
2. **A Bill-vs-Act numbering risk is explicitly documented here**: the only new-Act section numbers found for 50C/43CA come from the Income Tax BILL (not the enacted Act) — MyCA must not encode these into `04_rules/` without independent confirmation against the final Act text, since Bill clause numbers are known to shift during passage in this project's own prior findings.
3. **Section 50CA's mandatory-valuer-report design is another clean, statute-embedded "refer to a professional" trigger**, similar to Form 3CEA's role for slump sales researched in this same batch.
4. **Whether a 50CA safe-harbor margin exists is unresolved** — MyCA should not assume the 110% rule extends to unquoted-share valuations without further confirmation.

## Sources

`../../01_raw_sources/income_tax/deemed_consideration_50c_43ca_50ca/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 12 secondary T4-T5; 13 total).

## Verification Status

**PARTIALLY VERIFIED.** Core mechanisms corroborated; new-Act section numbers rest on unconfirmed Bill-stage citations or are entirely unfound. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Varies; discussed in the context of the Income-tax Act 2025's 1 April 2026 effective date.
