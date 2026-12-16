# Income Tax Appeals, Revision, Settlement & Dispute Resolution

Built from `../../02_extracted_knowledge/income_tax/appeals_revision_settlement_dispute_resolution.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-019 (**new**)
- **Procedure name:** Income Tax Appeals, Revision, Settlement & Dispute Resolution
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department (CIT(A)/faceless appeal units), ITAT, High Courts, CIT/PCIT (revision).

## WHAT / WHY

The escalation ladder available to a taxpayer (or, for revision, the department) to contest an assessment/reassessment/penalty order: CIT(A) → ITAT → High Court for appeals; a separate revision channel to the CIT/PCIT for orders prejudicial to revenue (new Section 377) or for assessee relief on other orders (new Section 378).

## WHEN (Trigger)

An appealable assessment/reassessment/penalty order (new Section 356/357, old 246A); a CIT/PCIT-initiated revision of an order found prejudicial to revenue.

## WHAT INFORMATION IS REQUIRED

Grounds of appeal/revision, the order being contested, and supporting documentation.

## WHAT DOCUMENTS ARE REQUIRED

Form 35 (CIT(A) appeal, old-Act numbering; single-sourced, unconfirmed claim that Form 99 replaces it from 1 April 2026) with grounds of appeal; Form 36 (Memorandum of Appeal, for ITAT).

## HOW — Step-by-Step

1. Confirm the order is appealable under new Section 356/357.
2. File the appeal within the limitation period (new Section 358) — Form 35 (or its single-sourced, unconfirmed Form 99 successor) — with the applicable fee: **₹250** (assessed income ≤₹1 lakh), **₹500** (≤₹2 lakh), **₹1,000** (>₹2 lakh).
3. If a stay of the disputed demand is sought, expect a **20% pre-deposit** request — an administrative guideline, not an automatic statutory requirement; contestable on the specific facts (per Delhi/Madras High Court precedent against its mechanical application).
4. Appeal proceeds via the Faceless Appeal Scheme (all-electronic, anonymized CIT(A), since September 2020).
5. Escalate to ITAT (new Section 362) via **Form 36**, within **60 days** of an adverse CIT(A) order, if dissatisfied.
6. Escalate to the High Court (new Section 365) on a substantial question of law.
7. Alternatively: revision to CIT/PCIT under new Section 377 (department-side, prejudicial-to-revenue) or new Section 378 (assessee-side, other orders).

## WHERE

Income Tax Department's faceless e-filing portal (appeals); ITAT and High Court through their own respective filing systems.

## ⚠️ Dispute-Settlement Amnesty Schemes — Currently None Open

**Vivad Se Vishwas Scheme 2.0** (effective 1 October 2024, allowing settlement of pending appeals/writs/SLPs as of 22 July 2024 for a reduced-percentage payment plus interest/penalty waiver) **CLOSED on 30 April 2025**. **No amnesty/settlement scheme is currently open** as of this file's research date (2026-09-16) — do not present VSV as a currently-available route; taxpayers must use the standard appeal/revision ladder above.

## WHAT HAPPENS AFTER

A final appellate/revision outcome either confirms, modifies, or sets aside the underlying order — cross-reference `Assessments-Notices-Rectification-Reassessment.md` (`PROC-ITAX-018`) for what the underlying order itself represents.

## WHAT IF SOMETHING GOES WRONG

Missing a deadline forecloses that avenue, leaving the assessment/demand final and enforceable — cross-reference the Penalties/Prosecution/Interest procedure (`PROC-ITAX-020`) researched in this same batch.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Virtually every appeal/revision — this is inherently litigation, explicitly named in `CLAUDE.md` §13 as requiring professional involvement.
- Any transfer-pricing dispute reaching the Dispute Resolution Panel.
- Any citation of "Section 263" that must be disambiguated between the old Act (revision, prejudicial to revenue) and the new Act (an unrelated "Return of income" provision).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Appeal-ladder stage/section lookup | AUTOMATABLE, pending primary-source confirmation | Mapping sourced only via secondary aggregation in this pass. |
| Deadline computation | PARTIALLY AUTOMATABLE | CIT(A) (30 days) and ITAT (60 days) windows now confirmed; other stages' exact day-counts remain unconfirmed. |
| DRP routing for transfer-pricing cases | NOT AUTOMATABLE | New-Act section number for the DRP mechanism is a complete gap. |
| Appeal fee computation, given assessed income | AUTOMATABLE | ₹250/₹500/₹1,000 tiered by assessed-income bracket, now confirmed. |
| 20% pre-deposit flag | AUTOMATABLE (flag) / PROFESSIONAL JUDGMENT (dispute) | MyCA can flag the typical 20% reference point; disputing it as excessive on the facts requires professional judgment. |

## MyCA Applicability Connection

### Applicability level

**Dispute-triggered, universal across taxpayer categories** — applies to any taxpayer who has received an appealable order, regardless of entity type.

### Genuine gaps discovered

1. **This is inherently the domain where MyCA's value is guidance-and-referral, not self-service automation** — `CLAUDE.md` §13 explicitly names litigation/representation before authorities as professional-escalation examples, and this entire procedure sits squarely there.
2. **The Dispute Resolution Panel's new-Act section number is a complete gap**, materially significant for any MyCA user involved in transfer pricing or as a foreign company.
3. **The Settlement Commission/Interim Board status needs independent re-verification** before MyCA references it as current-vs-historical with confidence.
4. **The most detailed section-mapping source could not be directly verified** (blocked fetch) — this procedure's core finding rests on a weaker sourcing chain than most of this project's other renumbering work, and should be prioritized for a follow-up verification pass before being encoded into `04_rules/`.
5. **⚠️ Resolved 2026-09-16**: the actual filing-workflow mechanics (fee, 20%-pre-deposit nuance, Form 36/ITAT timing) are now concrete enough for MyCA to guide a user through the practical steps of appealing, not just cite the legal framework.
6. **⚠️ Resolved 2026-09-16**: MyCA can now confidently tell a user that NO Vivad Se Vishwas-style amnesty is currently open, preventing a user from wasting effort pursuing a closed route — a genuinely valuable "don't bother" signal.

## Sources

`../../01_raw_sources/income_tax/appeals_revision_settlement_dispute_resolution/SOURCES.md` (21 sources: 1 official Tier 1-2 [citation only, fetch failed], 20 secondary T4-T5).

## Verification Status

**PARTIALLY VERIFIED — NOT SOURCE VERIFIED.** Appeal-ladder and revision section mappings are corroborated at the secondary-source level but not primary-source confirmed. **⚠️ Expanded 2026-09-16**: appeal fee, the 20%-pre-deposit's administrative nature, Form 36/ITAT timing, and VSV 2.0's closure are now resolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-16, same day).
- **Source publication/update date:** Varies; applicable to orders passed under the Income-tax Act 2025 from Tax Year 2026-27 onward.
