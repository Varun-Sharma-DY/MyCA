# Factories Act / OSH Code: Health, Safety, Hazardous Processes & Employer Duties

Built from `../../02_extracted_knowledge/labour/factories_health_safety_hazardous.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) and `Factories-Registration-Licensing.md` (`PROC-FAC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-FAC-003 (**new**)
- **Procedure name:** Factories Act / OSH Code — Health, Safety, Hazardous Processes & Employer Duties
- **Compliance category:** Labour
- **Authority:** State Chief Inspector of Factories / appropriate Government (Safety Committee/Site Appraisal Committee constitution).

## WHAT / WHY

Employer health/safety duties for registered factories, with heightened obligations (Safety Committee, Site Appraisal Committee) for hazardous-process factories.

## WHEN (Trigger)

Ongoing for general duties; hazardous-process-and-250-worker threshold for Safety Committee; new siting/expansion application for Site Appraisal Committee.

## WHAT INFORMATION IS REQUIRED

Worker headcount; hazardous-process classification; disease/accident incident data.

## WHAT DOCUMENTS ARE REQUIRED

Not independently, exhaustively catalogued (accident-specific forms in `Factories-Accident-Registers-Inspections.md`).

## HOW — Step-by-Step

1. Confirm registration and classify the process against the hazardous-industries Schedule.
2. If hazardous-process and 250+ workers: constitute a Safety Committee.
3. For new siting/expansion of a hazardous-process factory: apply for Site Appraisal Committee recommendation (30-day window).
4. Maintain a hazard-free workplace per Code standards.
5. Provide free annual health examinations to applicable employee classes.
6. Report notifiable diseases and accidents.
7. Never charge employees for safety/health-maintenance activities.

## WHERE

State Chief Inspector of Factories / appropriate Government (Committee constitution).

## WHAT HAPPENS AFTER

Ongoing compliance monitoring; Site Appraisal Committee recommendations feed into the factory's siting/expansion approval.

## WHAT IF SOMETHING GOES WRONG

Penalty structure not independently confirmed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Hazardous-process classification.
- Site Appraisal Committee applications.
- Occupational-disease investigation/notification.
- Safety Committee constitution/operation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Hazardous-process classification | PROFESSIONAL JUDGMENT REQUIRED, PARTIALLY AUTOMATABLE | Needs a maintained hazardous-industries reference list (Schedule contents not yet catalogued). |
| Safety Committee threshold test (250+ workers, hazardous) | AUTOMATABLE once classification is known | Given headcount and hazard-classification data. |
| Annual health-examination tracking | AUTOMATABLE | Given an employee-class/examination-due-date field. |
| Disease/accident notification | AUTOMATABLE for trigger detection, PROFESSIONAL JUDGMENT for classification | Needs a notifiable-diseases reference list (not yet catalogued). |

## MyCA Applicability Connection

### Applicability level

**Establishment-level**, with a **hazardous-process sub-classification** gating heightened obligations — a genuinely new applicability dimension (process-type, not just headcount or entity-type) for this project.

### Genuine gaps discovered

1. **The hazardous-industries Schedule and notifiable-diseases Schedule are not yet catalogued** — MyCA cannot yet automate hazardous-process classification without this reference data; a priority follow-up research target.
2. **Annual health-examination scope (which employee classes, what tests) is unresearched** — needed for compliance-tracking automation.
3. Cross-reference: the 250-worker Safety Committee threshold aligns numerically with the Welfare Officer threshold in `Factories-Working-Hours-Welfare.md` — worth modeling as a shared "250-worker factory milestone" trigger pending confirmation they're deliberately aligned.
4. Cross-reference: disease/accident reporting mechanics connect directly to `Factories-Accident-Registers-Inspections.md` — should share the same incident-record data structure.

## Sources

`../../01_raw_sources/labour/factories_health_safety_hazardous/SOURCES.md` (2 official/T1–T2, 9 secondary T3–T5; 11 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Schedule contents (hazardous industries, notifiable diseases) remain the top open gap.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code operationalized 21 November 2025 (central sphere); Central Rules notified 8-9 May 2026; state-sphere timing per `PROC-LC-001`.
