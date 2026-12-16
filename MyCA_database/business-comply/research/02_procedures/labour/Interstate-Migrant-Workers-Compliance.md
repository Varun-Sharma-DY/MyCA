# Inter-State Migrant Workers: Registration, Benefits, Records & Employer/Contractor Compliance

Built from `../../02_extracted_knowledge/labour/interstate_migrant_workers_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first; cross-references `Contract-Labour-Compliance.md`.

## Procedure Metadata

- **Procedure ID:** PROC-ISMW-001 (**new**)
- **Procedure name:** Inter-State Migrant Workers — Registration, Benefits, Records & Employer/Contractor Compliance
- **Compliance category:** Labour
- **Authority:** Ministry of Labour and Employment (OSH Code) / State Labour Department (historical ISMW Act, non-notified states).

## WHAT / WHY

Registration, allowance, and record-keeping obligations for employers/contractors engaging workers recruited from another state — displacement allowance, journey allowance, appointment letters, identification cards, and a grievance helpline.

## WHEN (Trigger)

Establishment/contractor engages an inter-state migrant worker at or above the applicable threshold (10, OSH Code; 5, historical, non-notified states); hazardous-activity establishments regardless of count.

## WHAT INFORMATION IS REQUIRED

Worker Aadhaar; wages; nature/duration of work; continuous-service tracking (180-day journey-allowance test).

## WHAT DOCUMENTS ARE REQUIRED

Appointment letter; identification card; **⚠️ historical forms (OSH-Code continuity unconfirmed)**: Form XIII (register), Form XIV (service certificate), Forms XIX-XXI (wage registers), Form XXIII (half-yearly return, within 30 days of half-year close).

## HOW — Step-by-Step

1. Determine OSH Code rules-notification status for the relevant state.
2. Register via the Aadhaar-linked self-declaration portal (OSH-Code-notified states).
3. Issue appointment letter and ID card.
4. Pay displacement allowance (50% of monthly wages or ₹75, whichever higher) at recruitment.
5. Track continuous service; pay journey allowance after 180 days, annually thereafter.
6. Ensure helpline access.
7. Maintain Forms XIII/XIV/XIX-XXI; file Form XXIII half-yearly (in duplicate, to the licensing officer, within 30 days of half-year close).
8. Non-notified states: apply the historical 1979 Act framework.

## WHERE

Aadhaar-linked self-declaration portal (OSH Code); State Labour Department (historical, non-notified states).

## WHAT HAPPENS AFTER

Worker is registered with allowance entitlements tracked; benefit portability (building-and-construction cess fund) may apply for that sector, unconfirmed.

## WHAT IF SOMETHING GOES WRONG

Specific penalty amounts not independently confirmed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- OSH-Code-vs-historical applicability per state.
- Hazardous-activity classification.
- Benefit-portability claims (single-sourced provision).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold/applicability routing | AUTOMATABLE | Given headcount and hazardous-activity classification. |
| Continuous-service tracking (180-day test) | AUTOMATABLE | Given employment-start-date data. |
| Displacement/journey-allowance computation | AUTOMATABLE | Given wage data and service-duration tracking. |
| Hazardous-activity classification | PROFESSIONAL JUDGMENT REQUIRED | Legal/regulatory classification, not a simple data lookup. |

## MyCA Applicability Connection

### Applicability level

**Establishment/contractor-level threshold**, with **per-worker** allowance tracking — structurally similar to `PROC-CLRA-001/002`'s dual-level pattern.

### Genuine gaps discovered

1. **This is a wholly new MyCA procedure**, filling a gap in the labour-compliance universe named in `CLAUDE.md` §17's dataset goal but not previously researched.
2. **The 180-day continuous-service journey-allowance test requires the same service-tracking infrastructure** already needed for EPF/Gratuity continuous-service tests — a shared field, not a new pattern.
3. **The hazardous-activity carve-out (threshold-free coverage) is a genuinely new applicability shape** not seen elsewhere in this project — MyCA needs a hazardous-activity classification flag per establishment.
4. Cross-reference: significant overlap with `PROC-CLRA-001/002` for contractor-engaged migrant workers — the two procedures should share contractor/worker-registration-status fields rather than duplicate them.
5. **⚠️ New 2026-09-16**: confirmed records/returns forms (Form XIII/XIV/XIX-XXI/XXIII), but flagged a **naming-collision risk** — the ISMW Act's "Form XIII" is a DIFFERENT form from the Contract Labour Act's own "Form XIII"; MyCA must track these as two independent numbering schemes, never merged.

## Sources

`../../01_raw_sources/labour/interstate_migrant_workers_compliance/SOURCES.md` (7 official/T1–T2, 9 secondary T3–T5; 16 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Benefit-portability and hazardous-activity-carve-out provisions remain single-sourced; records/returns forms' OSH-Code-era continuity is a new open question.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** OSH Code operationalized 21 November 2025 (central sphere); Central Rules notified 8-9 May 2026; state-sphere timing per `PROC-LC-001`.
