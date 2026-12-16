# Factories Act / OSH Code: Working Hours, Overtime, Leave & Welfare Facilities

Built from `../../02_extracted_knowledge/labour/factories_working_hours_welfare.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) and `Factories-Registration-Licensing.md` (`PROC-FAC-001`) first.

## ⚠️ Scope Note

Governs **factory/manufacturing-premises** working hours — distinct from the Shops & Establishments Act's own regime (`Shops-Establishments-Registration.md`).

## Procedure Metadata

- **Procedure ID:** PROC-FAC-002 (**new**)
- **Procedure name:** Factories Act / OSH Code — Working Hours, Overtime, Leave & Welfare Facilities
- **Compliance category:** Labour
- **Authority:** State Chief Inspector of Factories / Ministry of Labour and Employment (OSH Code).

## WHAT / WHY

Working-hours limits, overtime rules, night-shift-women safeguards, and welfare-facility obligations for registered factories.

## WHEN (Trigger)

Ongoing, once a factory is registered (`PROC-FAC-001`).

## WHAT INFORMATION IS REQUIRED

Worker headcount (total/by gender); shift patterns; overtime hours; leave accrual data.

## WHAT DOCUMENTS ARE REQUIRED

Not independently, exhaustively catalogued (leave/attendance registers covered in `Unified-Statutory-Registers.md`).

## HOW — Step-by-Step

1. Confirm factory registration.
2. Schedule within 8-hour daily / 48-hour weekly / 12-hour spread-over limits.
3. Obtain consent before overtime; pay 2× ordinary rate.
4. Night-shift women: obtain consent; ensure safety/transport/security safeguards.
5. Provide welfare facilities per threshold (canteen 100+, crèche 50+ female workers, Welfare Officer 250+, gender-inclusive washing/locker facilities).
6. Track leave-with-wages accrual.

## WHERE

Factory premises; compliance overseen by the state Chief Inspector of Factories.

## WHAT HAPPENS AFTER

Ongoing compliance monitoring; no periodic filing in itself.

## WHAT IF SOMETHING GOES WRONG

Penalty structure not independently confirmed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- The unresolved dual-crèche-trigger question.
- Night-shift women-worker safety/consent compliance design.
- Complex shift-scheduling within the new hour/spread-over framework.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Working-hours/overtime compliance tracking | AUTOMATABLE | Given shift/attendance data per worker. |
| Welfare-facility threshold tests (canteen/crèche/Welfare Officer) | AUTOMATABLE | Given headcount (total and by gender). |
| Night-shift women-worker consent tracking | AUTOMATABLE | Given a consent-record field per worker per shift assignment. |
| Crèche dual-trigger routing | NOT CURRENTLY MODELABLE WITH CONFIDENCE | Unresolved whether factory-specific and MB Act triggers are the same provision. |

## MyCA Applicability Connection

### Applicability level

**Per-establishment, continuous**, with multiple independent headcount thresholds gating different welfare facilities — a multi-threshold pattern similar to Maternity Benefit's dual 10/50-employee thresholds.

### Genuine gaps discovered

1. **The crèche dual-trigger question is the top gap** — MyCA cannot confidently present a single crèche rule for factories without resolving whether the OSH Code's factory-specific trigger and the Maternity Benefit Act's general trigger are the same or different obligations.
2. **The 8-hour/12-hour-spread-over framework is a genuine change** MyCA must model distinctly from the S&E Act's own 9-hour/48-hour regime — these are NOT the same working-hours rule despite superficial similarity.
3. **Multiple welfare-facility thresholds (100/250/500-workers, all revised) require independent tracking** — not a single "welfare compliance" flag.
4. Cross-reference: night-shift women-worker consent tracking is a new data point not previously modeled anywhere in this project.

## Sources

`../../01_raw_sources/labour/factories_working_hours_welfare/SOURCES.md` (2 official/T1–T2, 8 secondary T3–T5; 10 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. The crèche dual-trigger question is the top flagged open item.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code operationalized 21 November 2025 (central sphere); Central Rules notified 8-9 May 2026; state-sphere timing per `PROC-LC-001`.
