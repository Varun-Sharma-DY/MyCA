# Employee State Insurance: Benefits, Claims & Employer Responsibilities

Built from `../../02_extracted_knowledge/payroll/esic_benefits_claims.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Complements `ESIC-Registration-Applicability-Contribution.md` (`PROC-ESIC-001`) and `ESIC-Monthly-Contribution-Filing.md` (`PROC-ESIC-002`), which cover registration/contribution, not the benefits/claims side documented here.

## Procedure Metadata

- **Procedure ID:** PROC-ESIC-003 (**new**)
- **Procedure name:** Employee State Insurance — Benefits, Claims & Employer Responsibilities
- **Compliance category:** ESIC
- **Authority:** Employees' State Insurance Corporation (ESIC).

## WHAT / WHY

The benefit entitlements (medical, sickness, maternity, disablement, dependent's) available to Insured Persons and their dependants, and the claim process for each.

## WHEN (Trigger)

A qualifying event: illness, pregnancy, employment injury, or the insured person's death.

## WHAT INFORMATION IS REQUIRED

IP number; event type/date; contribution history (for eligibility tests, e.g., maternity's 70-day rule).

## WHAT DOCUMENTS ARE REQUIRED

Form 9 (sickness/temporary disablement), Form 10 (maternity), **Form 14 (permanent disablement)**, **Form 15 (dependants' benefit)** — ⚠️ corrected 2026-09-15 from earlier-cited Forms 16/22, per an official India.gov.in citation superseding a Tier 4-5 aggregator error — plus medical certification/death certificate/accident report as applicable.

## HOW — Step-by-Step

1. Qualifying event occurs.
2. Obtain medical certification where applicable; for disablement, a Medical Board certifies the extent of loss of earning capacity.
3. Submit the relevant claim form within the timing window (3 days for sickness; 30 days before expected delivery for maternity).
4. ESIC processes and disburses the benefit — 90% of wage monthly for permanent disablement/dependants' benefit, per the certified percentage.

## WHERE

ESIC branch office / dispensary; claim submission via the local ESIC branch.

## WHAT HAPPENS AFTER

Benefit disbursement to the insured person or dependants.

## WHAT IF SOMETHING GOES WRONG

Disputed/denied claims — escalation path not independently researched in this pass.

## ⚠️ RESOLVED 2026-09-13 — ESI Maternity Benefit Coordination with Employer-Paid Maternity Leave

**Section 2(2) of the Maternity Benefit Act, 1961 excludes ESI-covered establishments from the MB Act's application** (except Sections 5A/5B carve-outs). For an ESI-covered, ESI-eligible employee (≥80 days' contribution in the preceding 2 contribution periods, Section 50), **ESIC pays the cash maternity benefit directly** — the 26-week leave duration itself is unchanged, only the payer differs. Where a residual employer leave-salary obligation exists, **the employer may deduct the ESI-benefit amount already paid** to avoid double payment. The Sections 5A/5B carve-out scope (for ESI-covered-but-ESI-ineligible employees) remains unresolved.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Disputed or denied benefit claims.
- Sections 5A/5B carve-out determinations for ESI-covered-but-ineligible employees.
- Permanent disablement assessment disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Qualifying-event detection and claim-form routing | AUTOMATABLE | Given an event type field (illness/pregnancy/injury/death) mapped to the correct form. |
| Claim-timing-window tracking | AUTOMATABLE | Given event date and the applicable deadline (3 days / 30 days-before-delivery). |
| Eligibility pre-check (e.g., maternity 70-day contribution test) | AUTOMATABLE | Given contribution-history data already tracked for `PROC-ESIC-002`. |
| ESI-maternity vs. employer-maternity-leave reconciliation | AUTOMATABLE | Given ESI-coverage and eligibility (Section 50, 80-day test) status per employee, route to ESIC payment; residual Sections 5A/5B carve-out cases need professional review. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, event-triggered** — complements the establishment-level registration/contribution procedures with an individual benefit-entitlement layer.

### Genuine gaps discovered

1. **The ESI-maternity-benefit vs. employer-maternity-leave interaction is now resolved** — a previously top-flagged gap; MyCA can route eligible ESI-covered employees to ESIC-paid benefit with confidence, with only the Sections 5A/5B carve-out edge case left open.
2. **Employer-side responsibilities in the claims process are under-researched** relative to the task's own three-part framing — a scope gap for a future pass.
3. Cross-reference: contribution-history data already collected for `PROC-ESIC-002`'s monthly filing is directly reusable for maternity-benefit eligibility pre-checks — model once, reuse across both procedures.
4. Cross-reference: this resolution should also update `Maternity-Benefit-Compliance.md`'s own applicability logic — an ESI-covered establishment's maternity-leave-payment routing differs from a non-ESI-covered one.
5. **Two form-number errors were corrected in this pass** (Form 14, not 16, for permanent disablement; Form 15, not 22, for dependants' benefit) — a reminder that MyCA's own data model must be periodically re-verified against official sources even after initial research, not treated as permanently settled.

## Sources

`../../01_raw_sources/payroll/esic_benefits_claims/SOURCES.md` (3 official/T1–T2, 15 secondary T3–T5; 18 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged (the form-number correction is a tier-based correction per `CLAUDE.md` §2, not a conflict between comparable sources). The ESI-maternity/employer-maternity-leave interaction is resolved; the Sections 5A/5B carve-out scope remains open.

## Last Verified

- **Last verified date:** 2026-09-15.
- **Source publication/update date:** ESI Act 1948 mechanics (transitionally current until 20 November 2026, per `PROC-ESIC-001`).
