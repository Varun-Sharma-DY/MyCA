# Factories Act / OSH Code: Factory Registration, Licensing & Applicability

Built from `../../02_extracted_knowledge/labour/factories_registration_licensing.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first. Converts the existing `NOT STARTED` placeholder `PROC-FAC-001`.

## ⚠️ Framework Transition: Factories Act 1948 → OSH Code 2020

Threshold **doubled**: 10+/20+ workers (with/without power) under the 1948 Act → **20+/40+ under the OSH Code**, where the state has notified rules — the same systematic doubling pattern already confirmed for Contract Labour and Inter-State Migrant Workers.

## Procedure Metadata

- **Procedure ID:** PROC-FAC-001 (converts existing placeholder)
- **Procedure name:** Factories Act / OSH Code — Factory Registration, Licensing & Applicability
- **Compliance category:** Labour
- **Authority:** State Chief Inspector of Factories.

## WHAT / WHY

Registration/licensing of a manufacturing premises as a "factory" once it reaches the applicable worker-count threshold.

## WHEN (Trigger)

A manufacturing premises reaches the applicable threshold (20/40 current; 10/20 historical, by power usage).

## WHAT INFORMATION IS REQUIRED

Worker count; power-usage classification; nature of manufacturing process; premises details.

## WHAT DOCUMENTS ARE REQUIRED

Not independently, exhaustively catalogued in this pass — a genuine gap.

## HOW — Step-by-Step

1. Determine the state's OSH Code rules-notification status.
2. Determine worker count and power-usage classification.
3. Register/license at the applicable threshold (20/40 current; 10/20 historical).
4. Apply to the state Chief Inspector of Factories.

## WHERE

State Chief Inspector of Factories (specific portal/process not independently confirmed).

## WHAT HAPPENS AFTER

The premises holds a valid factory registration/licence, a prerequisite for lawful manufacturing operations.

## WHAT IF SOMETHING GOES WRONG

Penalty structure for non-registration not independently confirmed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- OSH-Code-vs-historical applicability determination per state.
- Power-usage classification disputes.
- Complex manufacturing-premises registration applications.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Worker-count/power-usage threshold test | AUTOMATABLE | Given headcount and power-usage data. |
| OSH-Code-notification-status routing | AUTOMATABLE | Shared field with `PROC-LC-001`'s state-rules tracker. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level**, gated by a worker-count/power-usage threshold test — structurally the same shape as the Shops & Establishments applicability test, but for manufacturing premises specifically.

### Genuine gaps discovered

1. **Registration forms, fees, and deadlines are entirely unresearched** — a significant gap for a procedure explicitly about registration/licensing.
2. **The systematic OSH-Code threshold-doubling pattern (now confirmed across Factories/CLRA/ISMW) is a strong, reusable applicability-engine insight** — MyCA should model "OSH-Code-notified → threshold roughly doubles" as a general rule, not a one-off fact per Act.
3. Cross-reference: this procedure's OSH-Code-notification-status dependency is shared with `PROC-CLRA-001`/`PROC-ISMW-001` and the general `PROC-LC-001` tracker.
4. Cross-reference: a premises meeting the factory threshold likely also needs Shops & Establishments consideration for any non-manufacturing (office/retail) component — not independently reconciled.

## Sources

`../../01_raw_sources/labour/factories_registration_licensing/SOURCES.md` (3 official/T1–T2, 6 secondary T3–T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Registration forms/fees/deadlines and penalty structure remain open.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code operationalized 21 November 2025 (central sphere); Central Rules notified 8-9 May 2026; state-sphere timing per `PROC-LC-001`.
