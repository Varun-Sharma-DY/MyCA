# ITR-U: Updated Return (Section 139(8A))

Built from `../../02_extracted_knowledge/income_tax/itr_u_updated_return.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-021 (**new**)
- **Procedure name:** ITR-U — Updated Return (Section 139(8A))
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

A self-initiated mechanism to correct/update an already-filed return (or file for the first time) to report additional income, at the cost of a tiered additional tax — an alternative to waiting for the department to detect the omission via assessment/reassessment/penalty proceedings.

## WHEN (Trigger)

Discovery of unreported income, an understatement error, or a missed original filing, within the applicable time window — **RESOLVED 2026-09-16: a clean 48 months from AY-end** (extended from 24 months by the Finance Act 2025); the prior "possible 60-month" reading was a transcription error, not a genuine alternative.

## WHAT INFORMATION IS REQUIRED

Same as the underlying ITR form for the taxpayer's category, plus the additional/corrected income.

## WHAT DOCUMENTS ARE REQUIRED

Same as the underlying ITR form; proof of additional-tax payment before filing.

## HOW — Step-by-Step

1. Confirm eligibility (cannot be used to reduce previously-reported income or increase a refund; not disqualified by an ongoing search/survey/prosecution).
2. Determine the filing-delay tier (0-12/12-24/24-36/36-48 months of the relevant AY-end).
3. Compute the additional tax under **Section 140B** (a distinct provision from the filing-eligibility Section 139(8A)/263(6)) and pay it before filing: **25%** (0-12 months), **50%** (12-24 months), **60%** (24-36 months), or **70%** (36-48 months) of tax + interest on the additional income.
4. File the updated return via the appropriate underlying ITR form.

## WHERE

Income Tax Department e-filing portal.

## WHAT HAPPENS AFTER

The taxpayer's tax record is updated to reflect the additional income and the additional tax paid; this closes the self-correction opportunity for that AY.

## WHAT IF SOMETHING GOES WRONG

Missing the outer window forecloses the ITR-U route entirely, exposing the taxpayer to the general assessment/reassessment/penalty framework instead (cross-reference this batch's own Assessments/Notices/Reassessment and Penalties/Prosecution procedures).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Eligibility determination where a search/survey/prosecution may already be underway.
- Section 140B additional-tax computation disputes.
- Any case bordering on "reducing previously-reported income," which disqualifies ITR-U use.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Filing-delay tier / additional-tax rate | AUTOMATABLE | Formula-driven now that the 48-month/4-tier structure is confirmed (Section 140B). |
| Eligibility screening (disqualifying conditions) | REQUIRES PROFESSIONAL JUDGMENT | Search/survey/prosecution status is not a simple date-based computation; the loss/liability-reduction/refund-increase exclusion IS automatable given accurate return data. |

## MyCA Applicability Connection

### Applicability level

**Universal — any taxpayer category**, cross-cutting across all ITR-form procedures already documented (`PROC-ITAX-001` through `PROC-ITAX-004`).

### Genuine gaps discovered

1. **⚠️ Resolved 2026-09-16**: the outer time-window (48 months, confirmed) can now be encoded as a rule — MyCA can confidently compute a "last date to file ITR-U" and the applicable additional-tax tier.
2. **No official Tier 1-2 source was found for this procedure at all** — the weakest sourcing among this batch's income-tax procedures alongside `PROC-TDS-022`; both should be prioritized for a follow-up primary-source verification pass before any user-facing feature relies on them.
3. **The Income-tax Act 2025 successor-section number for filing eligibility remains not fully confirmed** (narrowed to the "263(6)" family, second-sourced, but the exact sub-clause single-sourced) — a genuine number-reuse risk still applies, since new Section 263 is separately confirmed elsewhere in this project to govern return-filing consolidation generally (Sections 139/139D/194P), and old Section 263 (revision prejudicial to revenue) maps to new Section 377 — three distinct "263"-adjacent references MyCA's own section-citation data must not conflate.
4. **New (2026-09-16)**: Section 140B is now confirmed as the specific additional-tax-computation provision — MyCA's data model should track this as distinct from the filing-eligibility section.

## Sources

`../../01_raw_sources/income_tax/itr_u_updated_return/SOURCES.md` (13 sources: 0 official Tier 1-2, 13 secondary T4-T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No official source independently fetched. **⚠️ Expanded 2026-09-16**: the time-window inconsistency is resolved (48 months, 4 clean tiers); Section 140B identified as the tax-computation provision. No conflict formally logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-16, same day).
- **Source publication/update date:** Finance Act 2025 time-limit extension, effective AY 2026-27.
