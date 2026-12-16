# Maternity Benefit: Applicability, Leave, Benefits & Employer Compliance

Built from `../../02_extracted_knowledge/labour/maternity_benefit_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-MB-001 (**new**)
- **Procedure name:** Maternity Benefit — Applicability, Leave, Benefits & Employer Compliance
- **Compliance category:** Labour
- **Authority:** State Labour Department / Inspector under the Maternity Benefit Act/Code on Social Security.

## WHAT / WHY

Paid maternity leave and related employer obligations (crèche facility, post-leave work arrangements) for eligible women employees.

## WHEN (Trigger)

An eligible employee's pregnancy/childbirth.

## WHAT INFORMATION IS REQUIRED

Employee service history; expected delivery date; child order (first/second vs. third-onwards).

## WHAT DOCUMENTS ARE REQUIRED

**Form B** (employee's notice of maternity leave, recorded systematically by employer) and **Form G** (employer's annual return, summarizing benefits paid/leave granted/crèche facilities, due 31 January in many states) — distinct from the ESI maternity-benefit Form 10 (a separate cash-benefit claim to ESIC, not the employer).

## HOW — Step-by-Step

1. Confirm applicability (10+ employees).
2. Confirm eligibility: **80 days of service in the 12 months preceding the expected delivery date** (confirmed current 2026).
3. Determine leave duration: 26 weeks (1st/2nd child) or 12 weeks (3rd onward).
4. Continue full wages through leave.
5. If 50+ employees, provide crèche facility.
6. Consider post-leave work-from-home by mutual agreement.

## WHERE

Employer-administered; State Labour Department oversight.

## WHAT HAPPENS AFTER

Employee returns to work (or transitions to agreed work-from-home arrangement) with full statutory leave-period wages paid.

## WHAT IF SOMETHING GOES WRONG

**⚠️ RESOLVED 2026-09-13**: Section 21 — failing to pay maternity benefit, or discharging/dismissing a woman during or on account of her absence under the Act, is punishable with **imprisonment 3 months–1 year and a fine ₹2,000–₹5,000**. Whether this carries an SS Code successor-section number is unconfirmed.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Crèche-facility scope disputes (all employees vs. women-only — actively debated).
- Dismissal-during-leave protections and disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Establishment applicability (10+ / 50+ thresholds) | AUTOMATABLE | Given headcount data — note the TWO distinct thresholds (general benefit vs. crèche). |
| Leave-duration determination (child order) | AUTOMATABLE | Given a child-order field per employee/pregnancy event. |
| Eligibility service-test (80 days) | AUTOMATABLE | Given attendance/employment-start-date data for the 12 months preceding expected delivery. |
| Non-compliance penalty classification | PROFESSIONAL JUDGMENT REQUIRED | Legal characterization of denial/dismissal, not a simple lookup. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, event-triggered**, with **two distinct establishment-level headcount thresholds** (10 for general benefit, 50 for crèche) that must not be conflated.

### Genuine gaps discovered

1. **Two separate headcount thresholds within one procedure** — a pattern not seen elsewhere in this project; MyCA must model both independently.
2. **Crèche-facility scope ambiguity is a live legal debate** — MyCA should surface this as an open question to users rather than pick a side.
3. **Eligibility (80-day test) and penalty structure are now resolved and automatable** — a previously-flagged gap is closed.
4. **Notice mechanics, records, and annual return are now resolved** (Forms B/G) — MyCA can support notice-tracking and annual-return-deadline guidance (31 January in many states); the crèche-usage-scope debate (as distinct from its headcount-counting basis) remains genuinely open.
5. Cross-reference: this procedure connects to `epf_final_settlement_transfer_withdrawal.md`'s exit-related concepts only indirectly (maternity leave is not an exit event) — flagged to avoid conflating leave with lifecycle exit in `Employee-Lifecycle-Compliance-Data.md`'s framework.

## Sources

`../../01_raw_sources/labour/maternity_benefit_compliance/SOURCES.md` (3 official/T1–T2, 16 secondary T3–T5; 19 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Eligibility and penalty structure newly resolved; crèche scope, notices, and records remain open. State-sphere applicability timing inherited as unresolved from `PROC-LC-001`.

## Last Verified

- **Last verified date:** 2026-09-15.
- **Source publication/update date:** Code on Social Security 2020 operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
