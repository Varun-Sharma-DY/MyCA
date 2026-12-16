# Contract Labour: Registration, Licensing, Principal Employer Duties & Contractor Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/labour/contract_labour_compliance/SOURCES.md`. Converts the existing `NOT STARTED` placeholders `PROC-CLRA-001` (Principal Employer Registration) and `PROC-CLRA-002` (Contractor Licence) — researched together since the OSH Code structurally merges what were two separate CLRA registrations into one framework. ⚠️ Read `labour_codes_transition_status.md` (`PROC-LC-001`) first.

## ⚠️ Framework Transition: CLRA 1970 → OSH Code 2020

| | Historical (CLRA 1970) | Current (OSH Code 2020, where state-notified) |
|---|---|---|
| Governing law | Contract Labour (Regulation and Abolition) Act, 1970 | Occupational Safety, Health and Working Conditions Code, 2020 |
| Principal employer registration threshold | 20+ contract workmen | **10+ workers** (general OSH Code establishment registration — not contract-labour-specific) |
| Contractor licence threshold | 20+ workmen (state-variant: some states 5/10/50) | **50+ contract workers** (raised) |
| Registration forms | Form I (principal employer registration), Form V (principal employer's certificate enabling contractor licensing) | **Form I / Form III** (single OSH Code establishment registration, via Shram Suvidha Portal) |
| Contractor licence form | Form IV | **Form XXI** (electronic, single all-India licence) |
| Licence validity | State-variant, historically shorter/renewable | **5 years, single all-India licence** |
| Registration/licence scope | Location-specific, law-specific | **A principal employer's single OSH Code registration covers contract-labour engagement — no separate CLRA-style registration needed.** A contractor's single Form XXI licence covers engagement across multiple states/all India. |

**Central finding**: the OSH Code did not merely renumber CLRA's forms — it **restructured the entire registration model** from a dual, location-specific system (principal employer registers separately; contractor licenses separately, per location) into a **single unified registration/licence** (principal employer's general OSH Code registration automatically covers contract-labour engagement; contractor's single Form XXI licence covers all-India operations). This is analogous to Payroll's EPF-vs-ESI dual-registration pattern being replaced by a unified concept, and should be flagged prominently since a naive reading of "Form I" under both regimes risks conflating two structurally different registrations.

## Legal Basis

Contract Labour (Regulation and Abolition) Act, 1970 (historical) — subsumed into the **Occupational Safety, Health and Working Conditions Code, 2020**. Central Rules notified 8 May 2026; Code operationalized centrally 21 November 2025.

## Applicability

- **General OSH Code establishment registration**: every establishment with **10 or more workers** must register within 60 days of applicability (Shram Suvidha Portal, Form I/III, deemed-registered within 7 days of a complete application, late fee after 60 days).
- **Contractor licence**: a contractor employing **50 or more contract workers** in the preceding 12 months requires a single, all-India 5-year licence (Form XXI, 45-day approval with electronic State-Government consultation, auto-generated if no objections).
- **⚠️ Unreconciled boundary**: whether a principal employer with fewer than 50 total workers, but engaging some contract labour, needs anything beyond the general 10+-worker OSH Code registration, was **not fully reconciled** in this pass — flagged `REQUIRES VERIFICATION`.
- **State-sphere applicability**: per `PROC-LC-001`, this new framework applies once a state notifies its own OSH Code rules; non-notified states likely continue under the historical CLRA framework (20-worker threshold, separate Form I/IV/V process) via Repeal-and-Savings.

## Principal Employer's Welfare-Amenity Obligations

Where contract labour works at the principal employer's premises: toilet, washroom, drinking water, bathing facilities (if required), changing room, first aid box, canteen, crèche.

## Contractor's Welfare-Amenity Obligations

Canteen (if 100+ contract workers, work expected to last >6 months); rest rooms/alternative shelter (work likely to continue 3+ months); drinking water/washing facilities; first aid at the prescribed standard.

## ⚠️ Expansion 2026-09-16 — Contractor Records, Registers & Wage Mechanics (Historical Forms — OSH Code Continuity Unconfirmed)

**These form numbers are confirmed for the historical CLRA framework.** Whether they carry over unchanged, are renumbered, or are superseded under a state's own notified OSH Code Rules was **not independently reconciled** — flagged explicitly, not assumed either way, given the OSH Code's already-confirmed pattern of restructuring the registration forms themselves (Form I/III replacing Form I/IV/V).

| Form | Purpose | Maintained by |
|---|---|---|
| Form XII | Register of Contractors | Principal employer |
| Form XIII | Register of Workmen Employed by Contractor | Contractor, per registered establishment |
| Form XIV | Employment Card | Issued by contractor to each contract worker |
| Form XV | Service Certificate | Issued by contractor on termination/completion of work |
| Form XVI | Muster Roll | Contractor, per work engagement |
| Form XVII | Register of Wages | Contractor |
| Form XVIII | Combined Wages-cum-Muster Roll | Contractor — an OPTION replacing Forms XVI+XVII where the wage period is a fortnight or less |
| Form XIX | Wage Slip | Issued by contractor to each workman, at least 1 day before wage disbursement, where the wage period is 1 week or more |

## Wage Payment and Default Liability

Wages paid by the 7th of the following month (units <1,000 employees — the same Code on Wages timeline documented in `payment_of_wages_compliance.md`, not re-derived here). **If a contractor defaults on wage payment, liability can fall directly on the principal employer, regardless of contractual arrangements.** Similarly, on contractor default of minimum bonus, the principal employer must pay upon written notice from the employees or their registered trade union.

## Trigger

Establishment reaches 10+ workers (general registration) or engages 50+ contract workers via a contractor (licence trigger, contractor-side).

## Frequency

One-off registration/licence (5-year licence validity); ongoing wage/welfare-amenity compliance monthly.

## Deadline

60 days from applicability for the general OSH Code registration; deemed-registered within 7 days of a complete application; late fee after 60 days. Contractor licence: 45-day approval timeline (auto-generated if uncontested).

## Prerequisites

Shram Suvidha Portal account; establishment/contractor identity documents (not independently, exhaustively catalogued in this pass).

## Required Information

Total workforce (for the 10-worker registration trigger); contract-labour headcount (for the 50-worker licence trigger); multi-state operation scope (for the all-India licence).

## Required Documents

**Registration**: Form I/III (establishment registration); Form XXI (contractor licence application) — historical Forms I/IV/V remain relevant only for non-OSH-Code-notified jurisdictions. **Ongoing records**: Forms XII-XIX (see table above) — confirmed for the historical framework; OSH-Code-era continuity unconfirmed.

## Calculations

Not a computed liability — headcount-threshold and welfare-amenity-trigger tests.

## Step-by-Step Procedure

1. Determine whether the establishment's state has notified OSH Code rules (per `PROC-LC-001`) — governs which framework (OSH Code vs. historical CLRA) applies.
2. **If OSH-Code-notified**: register the establishment once (10+ workers) via Shram Suvidha Portal, Form I/III, within 60 days of applicability.
3. If engaging 50+ contract workers via a contractor: the contractor applies for a single all-India Form XXI licence (5-year validity, 45-day approval).
4. Provide principal-employer welfare amenities at the worksite (toilet, drinking water, first aid, canteen, crèche, etc.).
5. Ensure contractor provides its own welfare amenities per headcount/duration thresholds.
6. Maintain contractor records: Form XII (principal-employer-maintained Register of Contractors); contractor maintains Form XIII (Register of Workmen), issues Form XIV (Employment Card) at engagement and Form XV (Service Certificate) at termination, maintains Form XVI (Muster Roll) + Form XVII (Register of Wages) or the combined Form XVIII (fortnightly-or-shorter wage periods), and issues Form XIX (Wage Slip) at least 1 day before payment.
7. Monitor contractor wage/bonus compliance — principal employer bears fallback liability on contractor default.
8. **If NOT OSH-Code-notified**: apply the historical CLRA framework (20-worker threshold, Form I principal-employer registration, Form V certificate, Form IV contractor licence application) — state-variant thresholds may apply.

## Exceptions

Establishments below the 10-worker general threshold: no OSH Code registration obligation. Contractors below the 50-worker threshold: no licence obligation (though state-variant historical CLRA thresholds, where still applicable, may be lower — 5/10/20 workers in some states).

## Corrections

Closure-notice and registration-cancellation workflow confirmed to exist under the 2026 OSH Rules — not independently, deeply detailed in this pass.

## Consequences

Not independently, specifically researched for penalty amounts in this pass — a gap. The general principle of principal-employer fallback liability on contractor wage/bonus default is confirmed (see above), but this is a liability-shifting rule, not a penalty figure.

## Reconciliation

Not applicable in this pass.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a given state's OSH Code rules notification status makes the new or historical framework applicable.
- The unreconciled boundary between the general 10-worker OSH Code registration and the 50-worker contract-labour licence threshold.
- Contractor-default liability disputes.
- Multi-state contract-labour engagements under the new all-India licence model.

## Sources

`../../01_raw_sources/labour/contract_labour_compliance/SOURCES.md` (3 official/T1–T2, 17 secondary T3–T5; 20 total).

## Verification Status

**PARTIALLY VERIFIED.** The framework-transition structure (CLRA→OSH Code, threshold change 20→50, single-registration model) and the historical Forms XII-XIX records/registers are well-corroborated (SUPPORTED) across multiple independent professional-services sources. State-sphere applicability timing is unresolved, inherited from `PROC-LC-001`. **Whether Forms XII-XIX continue unchanged, are renumbered, or are superseded under a notified OSH Code state's own Rules is a significant, explicitly unresolved question.** No conflict logged.

## Open Questions

1. **Whether Forms XII-XIX (contractor records/registers) continue, are renumbered, or are superseded under the OSH Code's own Rules** — the single most important new open item, given the OSH Code's confirmed pattern of restructuring the analogous registration forms.
2. Whether a principal employer with <50 total workers but some contract labour needs anything beyond the general 10-worker OSH Code registration.
3. Specific penalty amounts for non-registration/non-licensing under the OSH Code.
4. Which specific states have notified OSH Code rules (a state-by-state tracker, analogous to the general four-Code tracker in `PROC-LC-001` but specific to OSH Code).
5. The historical, state-variant CLRA thresholds (5/10/20/50 workers) that continue to apply in non-OSH-Code-notified states — not individually catalogued per state.
6. Closure-notice/registration-cancellation workflow detail.
