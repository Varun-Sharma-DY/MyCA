# Section 9 Deemed Income & Non-Resident Taxability

Built from `../../02_extracted_knowledge/income_tax/section9_deemed_income_nr_taxability.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-024 (**new**)
- **Procedure name:** Section 9 Deemed Income & Non-Resident Taxability
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The foundational nexus rule determining whether India has any taxing right at all over a non-resident's income — business connection/Significant Economic Presence (SEP), Indian-situs assets, Indian-sourced salary/dividend/interest/royalty/FTS.

## WHEN (Trigger)

Any payment or income event connecting a non-resident to India via one of Section 9's deeming categories.

## WHAT INFORMATION IS REQUIRED

Income nature, Indian nexus type, transaction/user-engagement volume (for SEP).

## WHAT DOCUMENTS ARE REQUIRED

Not independently researched as a standalone filing checklist — this is a charging/deeming rule underlying other filings.

## HOW — Step-by-Step

1. Determine whether the income falls within a Section 9 deeming category.
2. Check for Significant Economic Presence: **₹2 crore** aggregate transactions OR **300,000+ Indian users** — if crossed, the FULL transaction value is taxable, regardless of physical presence.
3. If no SEP but an ordinary business connection exists, compute only the ATTRIBUTABLE portion of income.
4. For interest/royalty/FTS/dividend, apply the source-based rule regardless of physical presence.
5. Cross-reference DTAA relief and Section 195 withholding as the downstream mechanisms.

## WHERE

Underlies `TDS-Non-Resident-Section-195.md` (withholding) and the non-resident's own ITR filing, where applicable.

## WHAT HAPPENS AFTER

Establishes domestic Indian taxability; DTAA relief (`International-Tax-DTAA-Transfer-Pricing.md`) may then reduce or eliminate the resulting tax.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any SEP threshold determination.
- Any business-connection attribution computation.
- The SEP-vs-DTAA interaction — a flagged, unresolved question.
- Royalty/FTS characterization, especially for software/digital services.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| SEP threshold check | AUTOMATABLE, given transaction/user data | ₹2 crore and 300,000-user tests are numerically checkable once data is available. |
| Attribution computation | REQUIRES PROFESSIONAL JUDGMENT | Not a simple formula; fact-specific. |
| DTAA override determination | NOT AUTOMATABLE | Flagged as an unresolved legal question in this pass. |

## MyCA Applicability Connection

### Applicability level

**Cross-border-transaction-specific** — the foundational layer beneath every other international-tax procedure in this project (Section 195 withholding, DTAA relief, TP).

### Genuine gaps discovered

1. **This fills a gap this project's own prior batch explicitly flagged** (`PROC-ITAX-016`'s Open Question on Section 9).
2. **A notable, favorable-but-unconfirmed finding**: Section 9's number may be RETAINED in the new Act — if independently confirmed, this would be a rare exception worth flagging in any future renumbering-research prioritization exercise, since most of this project's other findings show near-total renumbering.
3. **The SEP-vs-DTAA interaction is a high-value, unresolved question** — MyCA cannot currently tell a user whether their treaty protects them from an SEP-triggered liability, a gap with real practical stakes for any digital/cross-border business.
4. **The SEP thresholds (₹2 crore / 300,000 users) are concrete, numerically checkable facts** MyCA could screen for directly, once transaction/user data is available — a promising automation candidate despite the surrounding legal complexity.

## Sources

`../../01_raw_sources/income_tax/section9_deemed_income_nr_taxability/SOURCES.md` (0 official Tier 1-2, 9 secondary T4-T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** Deeming taxonomy and SEP thresholds corroborated. SEP-vs-DTAA interaction unresolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Discussed in the context of the Income-tax Act 2025's 1 April 2026 effective date.
