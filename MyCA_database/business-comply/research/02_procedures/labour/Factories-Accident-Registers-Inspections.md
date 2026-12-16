# Factories Act / OSH Code: Accident Reporting, Registers, Notices & Inspections

Built from `../../02_extracted_knowledge/labour/factories_accident_registers_inspections.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) and `Factories-Registration-Licensing.md` (`PROC-FAC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-FAC-004 (**new**)
- **Procedure name:** Factories Act / OSH Code — Accident Reporting, Registers, Notices & Inspections
- **Compliance category:** Labour
- **Authority:** State Labour Inspector / Deputy Chief Inspector of Factories.

## WHAT / WHY

Mandatory accident-reporting mechanics (Form 18) for registered factories, covering fatal accidents, potentially-fatal injuries, and scheduled dangerous occurrences.

## WHEN (Trigger)

A reportable accident occurs.

## WHAT INFORMATION IS REQUIRED

Accident date/time/nature; injury severity; dangerous-occurrence classification.

## WHAT DOCUMENTS ARE REQUIRED

**Form 18** (notice of accident); **Form 18B** (associated register, exact distinction from Form 18 unreconciled).

## HOW — Step-by-Step

1. Accident occurs.
2. Factory manager sends initial notice "forthwith" to the Inspector and Deputy Chief Inspector.
3. Confirm in writing via Form 18 (timeline sequencing not fully reconciled — flag rather than assume a specific window).
4. File via the Shram Suvidha Portal where digital filing applies; a certificate auto-generates within 7 days if unprocessed.
5. Maintain Form 18B alongside Form 18.

## WHERE

State Labour Inspector / Deputy Chief Inspector of Factories; Shram Suvidha Portal (digital filing states).

## WHAT HAPPENS AFTER

The accident is on record with the authority; may trigger inspection.

## WHAT IF SOMETHING GOES WRONG

Penalty structure not independently confirmed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any workplace fatality or serious accident.
- Ambiguous dangerous-occurrence classification.
- Disputed reporting-timeline compliance.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Accident-event detection and Form 18 trigger | AUTOMATABLE | Given an incident-report data entry point. |
| Reporting-deadline tracking | NOT CURRENTLY MODELABLE WITH CONFIDENCE | Exact timeline sequencing unreconciled — flag for professional guidance rather than auto-calculate a specific deadline. |
| Dangerous-occurrence classification | PROFESSIONAL JUDGMENT REQUIRED | Needs a maintained schedule reference (not yet catalogued). |

## MyCA Applicability Connection

### Applicability level

**Per-event, factory-establishment-level** — the first purely event-driven (not periodic or threshold-based) obligation in the Factories/OSH arc.

### Genuine gaps discovered

1. **The reporting-timeline sequencing is unresolved** — MyCA should not present a single confident deadline to users until this is clarified; presenting the wrong deadline for a fatality-reporting obligation carries real risk.
2. **Form 18B's purpose is uncatalogued** — a gap for a procedure explicitly about registers/notices.
3. **Inspection procedures/frequency remain entirely unresearched** — the task named "Inspections" but this pass focused on accident-reporting specifically; a genuine scope gap for a future pass.
4. Cross-reference: this procedure's incident-record structure should be shared with `Factories-Health-Safety-Hazardous.md`'s general disease/accident-reporting duty, not duplicated.

## Sources

`../../01_raw_sources/labour/factories_accident_registers_inspections/SOURCES.md` (1 official/T1–T2, 8 secondary T3–T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Reporting-timeline sequencing and Form 18B's relationship to Form 18 are the top flagged open items.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code operationalized 21 November 2025 (central sphere); state-level Form 18 administration confirmed current across Delhi/Andhra Pradesh/Haryana.
