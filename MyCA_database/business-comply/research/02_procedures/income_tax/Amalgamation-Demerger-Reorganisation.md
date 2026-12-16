# Income Tax: Business Reorganisation — Amalgamation, Demerger & Succession

Built from `../../02_extracted_knowledge/income_tax/amalgamation_demerger_reorganisation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ New-Act section number unresolved

Sources disagree on the Income-tax Act 2025's amalgamation provision number ("Clause 116" Bill-stage vs. "Section 65") — not reconciled; treat both as `REQUIRES VERIFICATION`, not silently picked.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-038 (new)
- **Procedure name:** Business Reorganisation — Amalgamation, Demerger & Succession
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT / NCLT (corporate-law approval, cross-referenced conceptually).

## WHAT / WHY

The tax-neutrality framework for company-to-company business reorganisations: Sections 2(1B)/2(19AA) define amalgamation/demerger, Section 47(vi)/(vib) exempts qualifying transfers from capital-gains tax, and Section 72A allows the resulting entity to carry forward the predecessor's accumulated losses/unabsorbed depreciation — a valuable exception to the general Section 79 shareholding-continuity restriction.

## WHEN (Trigger)

Any company-to-company merger or demerger structured as, and intended to qualify for, tax-neutral treatment under the Income-tax Act — a distinct, separate qualification from the underlying Companies Act/NCLT corporate-law approval.

## WHAT INFORMATION IS REQUIRED

The scheme of arrangement's specific terms (asset/liability vesting, shareholder-continuity structure); the amalgamating/demerged company's accumulated losses and unabsorbed depreciation, categorized by undertaking (for demergers).

## WHAT DOCUMENTS ARE REQUIRED

The Companies Act scheme of arrangement/NCLT (or fast-track Section 233) approval order; financial statements establishing the loss/depreciation figures to be carried forward.

## HOW — Step-by-Step

1. Confirm the reorganisation meets Section 2(1B) (amalgamation) or Section 2(19AA) (demerger)'s full statutory conditions — a fully taxable transfer results if conditions aren't met, even where corporate-law approval was obtained.
2. If qualifying, apply Section 47(vi)/(vib) to treat the transfer as not a "transfer" for capital-gains purposes.
3. Compute the accumulated business losses and unabsorbed depreciation eligible for carry-forward under Section 72A — for a demerger, apportion to only the amount directly relatable to the transferred undertaking (Section 72A(4)).
4. **If using a fast-track (Companies Act Section 233) scheme**, independently verify tax-neutrality qualification — corporate-law approval via the simplified route does not automatically confirm Section 2(19AA) compliance.
5. Track the carried-forward losses in the resulting entity's own multi-year loss ledger (cross-referenced `../Losses-Set-Off-Carry-Forward.md`).

## WHERE

NCLT (or fast-track route) for corporate-law approval; Income Tax Department for the separate tax-neutrality qualification and subsequent return reporting.

## WHAT HAPPENS AFTER

A validly tax-neutral reorganisation carries forward losses/depreciation into the resulting entity's ongoing tax computation; a failed qualification instead triggers immediate capital-gains tax on the transfer.

## WHAT IF SOMETHING GOES WRONG

- **Statutory conditions not fully met**: the reorganisation is treated as a fully taxable transfer, triggering capital-gains tax the parties likely did not plan for.
- **Fast-track demerger fails tax-neutrality despite corporate-law approval**: same consequence — a genuinely current, practitioner-flagged trap.
- **Demerger loss apportionment miscalculated**: risk of over-claiming losses not directly relatable to the transferred undertaking.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any amalgamation/demerger — statutory-condition compliance is genuinely complex and high-stakes.
- Fast-track (Companies Act Section 233) schemes specifically.
- Section 72A loss/depreciation carry-forward computation and demerger-specific apportionment.
- Any transaction structuring decision where tax-neutral treatment is a deliberate objective.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 72A carry-forward computation, given accurate predecessor figures | AUTOMATABLE | Formula-driven once eligibility is confirmed. |
| Section 2(1B)/2(19AA) statutory-condition compliance determination | PROFESSIONAL JUDGMENT REQUIRED | A substantive legal/factual qualification, not mechanically derivable. |
| Demerger loss/depreciation apportionment (directly relatable to the transferred undertaking) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires undertaking-level financial segregation. |

## MyCA Applicability Connection

### Applicability level

**Event-driven, entity-transformation-level** — a genuinely different applicability shape from most procedures in this project, since it concerns the tax treatment of the ENTITY ITSELF changing form, not an ongoing periodic obligation.

### Genuine gaps discovered

1. **No structure currently models business reorganisation as a distinct event type** — every other procedure in this project assumes a stable, continuing entity; this is the first to address the entity's own structural transformation.
2. **No structure tracks the dual-compliance requirement** (corporate-law approval AND separate tax-neutrality qualification) — the fast-track-demerger risk specifically illustrates how these can diverge.
3. **The demerger-specific loss apportionment (Section 72A(4)) requires undertaking-level financial segregation** not currently modeled anywhere in this project's books-of-account/depreciation data structures.

## Sources

`../../01_raw_sources/income_tax/amalgamation_demerger_reorganisation/SOURCES.md` (15 sources: 7 official/T1–T2, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The core definitions, tax-neutrality mechanism, and Section 72A framework are well-corroborated. An internal inconsistency on the new-Act section number was flagged, not resolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; the Finance Act 2025 rationalisation of Section 72A is current for AY 2026-27 but its specific content was not deeply researched.
