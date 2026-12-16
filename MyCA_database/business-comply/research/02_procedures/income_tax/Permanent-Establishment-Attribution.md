# Permanent Establishment (PE) & Business Income Attribution

Built from `../../02_extracted_knowledge/income_tax/permanent_establishment_attribution.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-030 (**new**)
- **Procedure name:** Permanent Establishment (PE) & Business Income Attribution
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The threshold gateway determining whether India may tax a non-resident's BUSINESS profits at all (via a Fixed Place, Dependent Agency, or Service/Construction PE) and, if so, how much of those profits — the arm's-length-attribution question.

## WHEN (Trigger)

A non-resident's business activity/presence in India reaching a Fixed Place, Dependent Agency, or Service/Construction PE threshold.

## WHAT INFORMATION IS REQUIRED

Nature/duration of India presence, agent-authority details, applicable DTAA text.

## WHAT DOCUMENTS ARE REQUIRED

Not independently catalogued — PE determination is a legal/factual analysis feeding into the ITR, not a standalone filing.

## HOW — Step-by-Step

1. Determine whether a fixed place, dependent agent, or qualifying service/construction activity exists in India.
2. If a DTAA applies, use the treaty's (narrower) Article 5 definition via Section 90(2).
3. If a PE exists, compute the arm's-length profit attributable to it.
4. Consider the gross-presumptive fallback rate (10-20%) if full attribution isn't performed (mechanics unconfirmed).
5. Report via the applicable ITR; cross-reference Section 195 withholding on payments received.

## WHERE

Feeds into ITR-3 (individuals/firms) or ITR-6/ITR-7 (foreign companies) filing.

## WHAT HAPPENS AFTER

PE-attributed profit becomes part of the non-resident's assessable India business income, subject to the general assessment framework.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- ANY PE determination — inherently complex and high-stakes.
- Any profit-attribution computation.
- Any DTAA Article 5/7 interpretation.
- Dependent Agency PE risk for India-based sales/marketing agents.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| PE-type screening (fixed place/agency/service-construction) | REQUIRES PROFESSIONAL JUDGMENT | Fact-intensive, not a simple checklist. |
| Profit attribution computation | NOT AUTOMATABLE | Arm's-length methodology requiring professional expertise; official government methodology itself not yet confirmed in this research. |
| DTAA-vs-domestic-definition routing | REQUIRES PROFESSIONAL JUDGMENT | Treaty applicability and interpretation. |

## MyCA Applicability Connection

### Applicability level

**Cross-border-business-specific** — relevant to any MyCA user's foreign counterparty (or the user itself, if operating abroad) with India-linked business activity, a foundational concept underlying most non-resident business taxation questions.

### Genuine gaps discovered

1. **This fills a gap this project's own prior batch explicitly flagged** (`PROC-ITAX-024`'s Open Question #4 on attribution methodology).
2. **The official Indian government Committee Report on PE Profit Attribution could not be accessed** — this is a significant, identified gap: the actual recommended methodology (not just the general arm's-length principle) should be a priority target for a future, successful fetch attempt, since it is the single most authoritative source available on this exact question.
3. **PE risk is an under-recognized structural risk for MyCA users with India-based sales agents, marketing presence, or extended service engagements from abroad** — the Dependent Agency PE test in particular can be triggered inadvertently by ordinary commercial arrangements, and MyCA could usefully flag this risk pattern once agent-relationship data is modeled.
4. **This procedure sits conceptually beneath `international_tax_dtaa_transfer_pricing.md`, `section9_deemed_income_nr_taxability.md`, and `tds_non_resident_195.md`** — a foundational cross-reference point MyCA's own data model should treat as a shared dependency, not a standalone leaf topic.

## Sources

`../../01_raw_sources/income_tax/permanent_establishment_attribution/SOURCES.md` (1 official Tier 1-2 [citation only, fetch failed], 9 secondary T4-T5; 10 total).

## Verification Status

**PARTIALLY VERIFIED.** PE taxonomy and arm's-length principle corroborated. Official attribution methodology, Force of Attraction applicability, and exact day-count thresholds remain unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** General current-law framework.
