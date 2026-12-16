# Unified Statutory Registers, Wage Slips, Claims/Appeals Forms & Record-Retention

Built from `../../02_extracted_knowledge/labour/unified_statutory_registers.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first — state-sphere applicability and retention-period timing both depend on it.

## Procedure Metadata

- **Procedure ID:** PROC-LREG-001 (**new** — cross-cutting synthesis procedure, no existing placeholder)
- **Procedure name:** Unified Statutory Registers, Wage Slips, Claims/Appeals Forms & Record-Retention (Code on Wages)
- **Compliance category:** Labour (Payroll/Wage Record-Keeping)
- **Authority:** Ministry of Labour and Employment (Central Rules); State Labour Departments (state-sphere equivalents, where notified).

## WHAT / WHY

The continuous obligation to maintain a defined set of statutory registers — an Employee Register, a Wages/Deductions Register, and an Attendance Register-cum-Muster Roll — and to issue wage slips, under the Code on Wages (Central) Rules, 2026. These are the foundational record-keeping artifacts that every other wage-related compliance procedure (minimum wages, payment of wages, bonus, PF/ESI contributions) ultimately draws its underlying data from.

## WHEN (Trigger)

From the date an employer becomes subject to the Code on Wages, i.e., from the commencement of employing workers at a scheduled establishment.

## WHAT INFORMATION IS REQUIRED

Per-employee master data (Form 1 field set: identity, statutory IDs, employment classification, wages, nominee/family details); per-wage-period wage and deduction data (Form 4); daily attendance (Form 9).

## WHAT DOCUMENTS ARE REQUIRED

Not a document-submission procedure — the registers themselves are the required outputs, populated from onboarding data (PAN, Aadhaar, bank details, UAN, ESIC IP number — cross-reference `PROC-PAYROLL-002`'s Employee Lifecycle Compliance Data layer).

## HOW — Step-by-Step

1. Determine central-sphere vs. state-sphere status for the establishment (per `PROC-LC-001`) — this determines whether the Central Rules' exact form numbers/5-year retention apply, or whether a state's own (possibly not-yet-notified) Rules govern.
2. Maintain **Form 1 (Employee Register)** for every employee — populated at onboarding, updated on changes and exit.
3. Maintain **Form 4 (Register of Wages, Overtime, Advance, Fine and Deduction for Damage and Loss)** per employee, per wage period.
4. Maintain **Form 9 (Attendance Register-cum-Muster Roll)** daily.
5. Issue **Form 5 (Wage Slip)** to every employee, electronically or physically, on or before each wage payment.
6. Preserve all registers for **5 years** from the date of the last entry (central-sphere, per Rule 51(4)) — or **3 years** if the establishment remains under a historical Act's rules in a not-yet-notified state.
7. Produce registers on inspection/demand; if a wage/discrimination dispute arises, the claims process runs through **Form 2** (claim) and **Form 3** (appeal), with **Form 8** as the notice-to-respondent mechanism.

## WHERE

Maintained at the establishment (electronically or physically, per Rule 48/51(1)); no routine filing portal identified in this pass — produced on inspection rather than periodically submitted (unconfirmed either way, flagged as an open question).

## WHAT HAPPENS AFTER

Registers form the data backbone for downstream compliance: minimum-wage verification (`Minimum-Wages-Compliance.md`), wage-payment timing (`Payment-of-Wages-Compliance.md`), PF/ESI contribution basis, and the cross-system reconciliation chain already identified in `PROC-PAYROLL-002` (Manpower→Attendance→Wage Register→Minimum Wage→PF→ESI→Contractor Invoice→Statutory Returns).

## WHAT IF SOMETHING GOES WRONG

Register-specific penalty amounts were not independently researched in this pass; the Code on Wages' general composition-of-offences mechanism (Form 6, Section 56) is the only confirmed related consequence pathway.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining which retention period (3-year historical vs. 5-year Code-on-Wages) applies to a specific state-sphere employer.
- Any wage/discrimination claim reaching the Form 2/Form 3 process.
- Reconciling this register set against any parallel Code on Social Security register/return obligations for the same employer (a genuinely separate framework — see the misattribution correction below).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Form 1 (Employee Register) population | AUTOMATABLE | Directly sourced from onboarding/HRMS data already modeled in `PROC-PAYROLL-002`'s lifecycle layer. |
| Form 4 (Wages/Deductions Register) population | AUTOMATABLE | Derived from payroll-run output; cross-references minimum-wage and payment-of-wages calculation logic already documented elsewhere. |
| Form 9 (Attendance) population | AUTOMATABLE, given attendance/biometric system integration | Daily data feed. |
| Form 5 (Wage Slip) issuance timing | AUTOMATABLE | Rule-based: on/before each wage payment date. |
| Retention-period determination (3-year vs. 5-year) | REQUIRES a maintained state→OSH/Wages-Rules-notification-status lookup | Directly inherits the state-sphere-transition uncertainty from `PROC-LC-001` — not a fixed constant. |
| Register-production-on-demand readiness | AUTOMATABLE | Given the above data is already maintained, producing it on inspection is a export/reporting function, not new data collection. |

## MyCA Applicability Connection

### Applicability level

**Universal for any wage-paying employer** under the Code on Wages — the broadest-scope procedure in this batch, structurally similar to how `PROC-PAYROLL-002` sits underneath every other payroll-adjacent procedure rather than being a standalone employer action.

### Genuine gaps discovered

1. **A concrete, primary-source-verified form-to-purpose mapping now exists** (Forms 1/2/3/4/5/9, plus inferred 6/7/8) — this can directly back a MyCA "statutory register checklist" feature per employer, rather than a vague "maintain required registers" prompt.
2. **The retention-period distinction (3-year historical vs. 5-year Code-on-Wages) is a genuine, easy-to-miss data-model requirement** — MyCA's record-retention logic must key off the establishment's actual applicable-law status (central-sphere/state-sphere-notified/state-sphere-historical), not assume a single constant.
3. **A source-attribution error was caught and corrected in this pass**: an earlier internal working note (never committed to any file) had wrongly attributed these registers to the Code on Social Security rather than the Code on Wages. This underscores the value of directly verifying against primary Gazette text before encoding any rule into `04_rules/` — a general lesson for this project, not specific to this procedure alone.
4. **Whether a digital-filing/portal-upload obligation exists (vs. maintain-and-produce-on-demand) remains unconfirmed** — materially affects whether MyCA needs to build an actual submission integration or "only" a record-keeping module.
5. **State-by-state Wages Rules notification status is, once again, the single largest recurring gap** across this entire OSH-Code-transition-dependent research arc (now confirmed relevant to Factories, Contract Labour, ISMW, and this register procedure alike) — a dedicated, maintained state-notification-status tracker would resolve this gap for every affected procedure at once, rather than being re-flagged individually each time.

## Sources

`../../01_raw_sources/labour/unified_statutory_registers/SOURCES.md` (1 official Tier 1 [directly WebFetched Gazette PDF] + 1 Tier 3 [PRS Legislative Research], 8 secondary T4–T5; 10 total).

## Verification Status

**SUPPORTED for the core finding** (Forms 1/4/9/5's identities and the 5-year retention period) — confirmed by direct WebFetch of the actual Gazette of India notification text, the strongest sourcing this project's methodology allows. **One Tier 4/5 source error (greytHR, Form I/IV reversed) was identified and corrected** via the primary source, per `CLAUDE.md` §2 — not logged as a conflict, since a Tier 1 source directly settles it. Forms 6/7/8 remain **PARTIALLY VERIFIED**. No new conflict logged for this procedure.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Code on Wages (Central) Rules, 2026, notified 8 May 2026 (G.S.R. 343(E)).
