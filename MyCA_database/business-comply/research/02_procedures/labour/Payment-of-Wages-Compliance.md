# Payment of Wages: Wage Payment Rules, Deductions & Compliance

Built from `../../02_extracted_knowledge/labour/payment_of_wages_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-POW-001
- **Procedure name:** Payment of Wages — Wage Payment Rules, Deductions & Compliance
- **Compliance category:** Labour
- **Authority:** State Labour Department / Inspector-cum-Facilitator under the Payment of Wages Act/Code on Wages.

## WHAT / WHY

Rules governing wage-period selection, permitted payment modes, deduction caps, wage-slip issuance, and termination-payment timing.

## WHEN (Trigger)

Every wage cycle; termination.

## WHAT INFORMATION IS REQUIRED

Wage period; deduction categories/amounts; payment mode; employer headcount (for the 7th-vs-10th-day rule); termination date and type (for the 2-day rule, all separation types).

## WHAT DOCUMENTS ARE REQUIRED

Wage registers; **wage slips (physical or electronic), now confirmed mandatory on or before each payment date** under the Code on Wages (Central) Rules, 2026.

## HOW — Step-by-Step

1. Fix the wage period.
2. Compute gross wages.
3. Apply deductions within the 50% aggregate / 3% fine sub-cap.
4. Pay via a permitted mode by the **7th of the following month** (employers with fewer than 1,000 employees) or the **10th** (1,000 or more employees).
5. Issue a wage slip (physical or electronic) on or before the payment date.
6. On termination — resignation, dismissal, removal, or retrenchment — complete final payment within **2 working days** (Section 17(2)).

## WHERE

Employer-administered; State Labour Department / inspector-cum-facilitator oversight.

## WHAT HAPPENS AFTER

Wages are recorded (with the new wage-slip requirement); disputes may be escalated to the labour authority.

## WHAT IF SOMETHING GOES WRONG

Penalty structure for delayed/short payment not independently confirmed — do not assume a specific figure.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Deduction disputes near the statutory caps.
- Termination-payment timing disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Wage-period/payment-mode configuration | AUTOMATABLE | Employer-set, one-time configuration per establishment. |
| Deduction-cap enforcement (50%/3%) | AUTOMATABLE | Given per-employee deduction line items. |
| Termination 2-day final-payment deadline (all separation types) | AUTOMATABLE | Shared field with `Employee-Lifecycle-Compliance-Data.md`; now confirmed to cover resignation/dismissal/removal/retrenchment uniformly. |
| Payment-timeline deadline enforcement (7th/10th) | AUTOMATABLE | Given an employer headcount field to route between the 7th and 10th-day deadlines. |
| Wage-slip issuance tracking | AUTOMATABLE | New requirement — needs a per-payment-cycle wage-slip-generated flag. |

## MyCA Applicability Connection

### Applicability level

**Universal per-employee, continuous** — the scope-expansion finding (no wage ceiling) means this now potentially applies to every employee including managerial staff, a broader reach than the historical 1936 Act.

### Genuine gaps discovered

1. **The payment-timeline deadline is now resolved (7th/10th by headcount)** — a previously top-flagged gap; MyCA can now model this with confidence.
2. **The mandatory wage-slip requirement is new and needs its own tracking field** — a documentation obligation distinct from the payment itself.
3. **The full permitted-deduction-category list is still not exhaustively catalogued** — MyCA should treat deduction-category validation as a manual/professional check until this is resolved.
4. Cross-reference: the 2-working-day termination-payment rule (now confirmed to span all separation types) is the exact same fact already captured in `Employee-Lifecycle-Compliance-Data.md` — do not duplicate, share the field.
5. Cross-reference: the employer-headcount field (for the 7th-vs-10th split) is shared with several other procedures in this project that use headcount as a gating variable (EPF, ESI, LWF) — model once.

## Sources

`../../01_raw_sources/labour/payment_of_wages_compliance/SOURCES.md` (3 official/T1–T2, 9 secondary T3–T5; 12 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Payment-timeline and wage-slip findings are newly resolved; deduction-category list and penalty structure remain open.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Code on Wages (Central) Rules, 2026 notified 8 May 2026; Code operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
