# Contract Labour: Registration, Licensing, Principal Employer Duties & Contractor Compliance

Built from `../../02_extracted_knowledge/labour/contract_labour_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first. Converts and merges the existing `PROC-CLRA-001`/`PROC-CLRA-002` placeholders, since the OSH Code structurally unified their historical dual-registration model.

## ⚠️ Framework Transition: CLRA 1970 → OSH Code 2020

The historical CLRA (20-worker threshold, separate principal-employer/contractor registrations, Forms I/IV/V) is superseded — where a state has notified OSH Code rules — by a unified model: a **single 10-worker general establishment registration** (which automatically covers contract-labour engagement) and a **single, all-India 5-year contractor licence at a 50-worker threshold** (Form XXI). Non-notified states likely continue on the historical framework via Repeal-and-Savings.

## Procedure Metadata

- **Procedure IDs:** PROC-CLRA-001 (Principal Employer Registration) + PROC-CLRA-002 (Contractor Licence) — converts both existing placeholders, researched as one work-unit
- **Procedure name:** Contract Labour — Registration, Licensing, Principal Employer Duties & Contractor Compliance
- **Compliance category:** Labour
- **Authority:** Ministry of Labour and Employment (OSH Code, Shram Suvidha Portal) / State Labour Department (historical CLRA, non-notified states).

## WHAT / WHY

Registration and licensing obligations for establishments engaging contract labour, plus the welfare-amenity and wage-payment-liability duties that flow between principal employers and contractors.

## WHEN (Trigger)

Establishment reaches 10+ total workers (general OSH Code registration); a contractor engages 50+ contract workers (licence trigger).

## WHAT INFORMATION IS REQUIRED

Total workforce; contract-labour headcount; multi-state operation scope; OSH-Code-notification status of the relevant state(s).

## WHAT DOCUMENTS ARE REQUIRED

**Registration**: Form I/III (OSH Code establishment registration); Form XXI (contractor licence) — or, in non-notified states, historical Forms I/IV/V. **Ongoing records (⚠️ historical forms, OSH-Code continuity unconfirmed)**: Form XII (Register of Contractors), Form XIII (Register of Workmen), Form XIV (Employment Card), Form XV (Service Certificate), Form XVI (Muster Roll), Form XVII (Register of Wages)/Form XVIII (combined), Form XIX (Wage Slip).

## HOW — Step-by-Step

1. Determine the state's OSH Code rules-notification status (per `PROC-LC-001`).
2. **OSH-Code-notified**: register once via Shram Suvidha Portal (Form I/III) within 60 days of reaching 10 workers; deemed-registered within 7 days of a complete application.
3. If engaging 50+ contract workers: contractor applies for a single all-India Form XXI licence (5-year validity, 45-day approval, auto-generated if uncontested).
4. Provide principal-employer welfare amenities (toilet, drinking water, first aid, canteen, crèche) at the worksite.
5. Ensure contractor provides its own amenities per headcount/duration thresholds.
6. Maintain contractor records: Form XII (principal employer); Form XIII (Register of Workmen); Form XIV (Employment Card, at engagement); Form XV (Service Certificate, at termination); Form XVI+XVII or combined Form XVIII (Muster Roll/Wages); Form XIX (Wage Slip, ≥1 day before payment).
7. Monitor contractor wage/bonus compliance — principal employer bears fallback liability on default.
8. **Non-notified states**: apply the historical CLRA framework (20-worker threshold, Forms I/IV/V).

## WHERE

Shram Suvidha Portal (OSH Code, notified states); State Labour Department (historical CLRA, non-notified states).

## WHAT HAPPENS AFTER

Registration/licence obtained; ongoing welfare-amenity and wage-compliance monitoring.

## WHAT IF SOMETHING GOES WRONG

Specific penalty amounts not independently confirmed in this pass. Confirmed liability-shifting rule: **contractor wage/bonus default can fall directly on the principal employer**, regardless of contractual terms.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- OSH-Code-vs-historical-CLRA applicability determination per state.
- The unreconciled boundary between the general 10-worker registration and the 50-worker licence threshold.
- Contractor-default liability disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| OSH-Code-notification-status routing | AUTOMATABLE | Shared field with `PROC-LC-001`'s state-rules tracker. |
| 10-worker general registration trigger | AUTOMATABLE | Given headcount data. |
| 50-worker contractor-licence trigger | AUTOMATABLE | Given contract-labour headcount per contractor. |
| Welfare-amenity threshold tracking (100-worker canteen, 3-month rest-room) | AUTOMATABLE | Given contractor headcount and expected work duration. |
| Contractor-default liability flagging | PROFESSIONAL JUDGMENT REQUIRED | Legal determination of default and fallback liability scope. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level** (10-worker general registration) with a **contractor-level** sub-trigger (50-worker licence) — structurally similar to the EPF/ESI establishment-vs-employee dual-threshold pattern, but here both thresholds are establishment/contractor-level, not individual-worker-level.

### Genuine gaps discovered

1. **This procedure merges two previously-separate placeholder IDs** into one unified work-unit, reflecting the OSH Code's own structural merger — MyCA's data model should follow this same unification rather than maintaining two artificially separate registration flows.
2. **The 10-worker-vs-50-worker threshold boundary is unreconciled** — a genuine gap for establishments with modest contract-labour engagement below the licence threshold but the establishment itself above 10 workers.
3. **State-by-state OSH Code rules-notification status is a shared, critical dependency** with every other labour procedure in this batch and the prior batch — reinforces the priority of building the tracker flagged in `PROC-LC-001`.
4. **Contractor-default fallback liability is a cross-cutting risk** relevant to Payment of Wages and Payment of Bonus compliance simultaneously — should be modeled as a shared liability-flag, not duplicated.
5. **⚠️ New 2026-09-16**: the full contractor-records form set (XII-XIX) is now confirmed for the historical CLRA framework, but **whether these continue, are renumbered, or are superseded under a notified state's own OSH Code Rules is unresolved** — MyCA should treat these form numbers as provisional pending confirmation, not as settled current-law facts for OSH-Code-notified states.

## Sources

`../../01_raw_sources/labour/contract_labour_compliance/SOURCES.md` (3 official/T1–T2, 17 secondary T3–T5; 20 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. State-sphere applicability timing inherited as unresolved from `PROC-LC-001`; Forms XII-XIX's OSH-Code-era continuity is a new, significant open question.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code (Central) Rules notified 8 May 2026; Code operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
