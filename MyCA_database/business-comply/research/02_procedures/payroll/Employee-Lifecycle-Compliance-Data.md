# Employee Onboarding/Exit Compliance: Cross-System Lifecycle Data Model

Built from `../../02_extracted_knowledge/payroll/employee_lifecycle_compliance_data.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. This is a **statutory-compliance-dependency map across four lifecycle stages**, not an HR-management procedure — it cross-references rather than repeats the detailed EPF/ESIC/PT/TDS mechanics documented elsewhere in this batch.

## Procedure Metadata

- **Procedure ID:** PROC-PAYROLL-002 (**new** — no existing placeholder; next sequential Payroll ID)
- **Procedure name:** Employee Onboarding/Exit Compliance — Cross-System Lifecycle Data Model
- **Compliance category:** Payroll
- **Authority:** Cross-cutting — no single authority; orchestrates EPFO/ESIC/state PT/Income Tax Department obligations already owned by their respective procedures.

## WHAT / WHY

The four employee lifecycle stages (JOINING, MONTHLY, CHANGE, EXIT) each trigger a distinct bundle of statutory obligations across EPF, ESIC, Professional Tax, TDS, and Gratuity. This procedure is the map connecting each trigger to its owning procedure and the specific data needed to detect it — the orchestration layer, not the substantive rules themselves.

## WHEN (Trigger)

JOINING (new hire); MONTHLY (each payroll cycle); CHANGE (salary revision, role/category change, transfer, location/state change, eligibility change); EXIT (resignation/termination).

## WHAT INFORMATION IS REQUIRED

See the full stage-by-stage tables in the extracted-knowledge file. Headline: PAN, UAN, ESI IP number, PT state, joining/exit dates, salary-component breakdown, gratuity service-start date, leave balances.

## WHAT DOCUMENTS ARE REQUIRED

Per-stage, owned by the respective procedures (EPF Composite Claim Form, ESI IP registration data, PT declarations, Form 124 TDS declarations) — this procedure does not introduce new documents of its own beyond the FnF settlement statement.

## HOW — Step-by-Step

**JOINING**: capture PAN/UAN/Aadhaar, joining wage (EPF/ESI classification), state (PT/LWF), TDS regime declaration, gratuity service-start date.
**MONTHLY**: run payroll; trigger EPF ECR, ESI filing, PT deduction, TDS computation per their respective deadlines.
**CHANGE**: re-test EPF/ESI/PT classification on salary revision, role change, or state transfer — noting that EPF's excluded-employee test is fixed at joining (does not change on a later raise) while ESI's wage-ceiling test persists only through the current contribution period.
**EXIT**: capture last working day; complete Full-and-Final settlement within **2 working days** (Code on Wages 2019, Section 17(2)); compute component-wise TDS (Section 192) on final salary, taxable gratuity/leave-encashment excess, and bonus; mark PF "Date of Leaving" and ESI exit; issue Form 16 Part B by 15 June of the following year even to ex-employees.

## WHERE

Internal payroll/HR system, orchestrating the government portals owned by each cross-referenced procedure.

## WHAT HAPPENS AFTER

Each stage's triggered obligations flow into their respective owning procedures' own filing/payment cycles.

## ⚠️ Expansion 2026-09-13 — Cross-System Registration, Joining & Exit Data Reconciliation

Distinct from the trigger map above (which answers "what should happen"), this section addresses "did it actually happen, consistently, across systems":

| Event | Concrete sub-deadline | Failure mode |
|---|---|---|
| New-joiner PF enrollment | Day 5 of joining (checklist-sourced, not officially confirmed) | Delayed contribution start, compliance-notice risk |
| Previous-UAN collection for job-changers | Before/at enrollment | Duplicate UAN separates PF accumulations across two accounts |
| PF exit-date marking | Within 15 days of exit | Employer continues paying admin charges for a departed employee |
| UAN/ESIC-IP data consistency (name/DOB/account number) | Ongoing | PF/ESI contribution rejection, compliance notices |
| PT location consistency | Per pay cycle | Misapplied PT for multi-location employees |

**Recommended reconciliation control chain**: Manpower → Attendance → Wage Register → Minimum Wage → PF → ESI → Contractor Invoice → Statutory Returns — each link reconciled against the next before filing. A concrete practice: a **monthly variance report comparing HRMS headcount against the ECR headcount**, surfacing joiners/exits recorded in one system but not yet reflected in another.

## WHAT IF SOMETHING GOES WRONG

- **Missed 2-working-day FnF deadline**: exposure under Code on Wages 2019 Section 17(2) — a materially compressed timeline versus prior informal practice; consequences for missing it were not independently researched in this pass.
- **Gross (rather than component-wise) TDS on FnF**: incorrect over/under-withholding — TDS must be applied component-wise under Section 192.
- **Forgetting to mark PF EXIT date or issue Form 16 to an ex-employee**: independently confirmed as the most commonly missed HR steps across multiple sources.
- **Conflating the FnF 2-day clock with EPF's separate 5-day/20-day claim-settlement clock**: these are two distinct, non-overlapping statutory timelines.
- **Duplicate UAN or mismatched IP-number data**: fragments PF accumulations or triggers ESI contribution rejection — a data-integrity failure distinct from a missed-deadline failure.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Gratuity eligibility disputes (unresolved "5 years vs. 4 years 240 days" litigation history).
- Disputed terminations where the 2-day FnF clock may be practically difficult to meet.
- Multi-state transfers affecting PT/LWF simultaneously.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Lifecycle-stage event detection (joining/change/exit) | AUTOMATABLE | Given HR-system event triggers. |
| Cross-procedure obligation fan-out (which filings a given event triggers) | AUTOMATABLE | Given the dependency map in this file — but requires keeping the map in sync as underlying procedures (EPF/ESI/PT/TDS) evolve. |
| Gratuity eligibility/computation | AUTOMATABLE | Formula and deadline now confirmed via `PROC-GRAT-001` (researched this same batch); litigation-history edge cases still need professional review. |
| FnF component-wise TDS computation | AUTOMATABLE, with PROFESSIONAL JUDGMENT for perquisite/exemption edge cases | |
| HRMS-vs-ECR headcount variance detection | AUTOMATABLE | Given both systems' headcount data — a direct, periodic reconciliation check. |
| Duplicate-UAN / IP-number-mismatch detection | AUTOMATABLE | Given a previous-UAN capture field at onboarding and periodic data-consistency checks against EPFO/ESIC records. |

## MyCA Applicability Connection

### Applicability level

**Per-employee-event, cross-domain orchestration** — this is the first procedure in the project explicitly designed as a dependency map rather than a standalone filing obligation.

### Genuine gaps discovered

1. **Gratuity is now a standalone MyCA procedure** (`PROC-GRAT-001`) — the top gap this file previously surfaced is resolved.
2. **No structure currently performs the HRMS-vs-ECR reconciliation check** — a genuinely new, previously-unmodeled MyCA capability (periodic variance detection, not event-trigger firing) surfaced by this expansion.
3. **No structure currently distinguishes the FnF payment clock from EPF's own claim-settlement clock** — both run in parallel at exit but are independent; conflating them in a user-facing timeline would misinform the user.
4. **Previous-employer salary/TDS declaration remains unresolved project-wide** (flagged in three separate files now) — a strong candidate for prioritized future research given how many procedures independently hit the same gap.
5. **Duplicate-UAN prevention requires capturing a "previous UAN" field at onboarding** — a specific, concrete data requirement not previously modeled.
6. Cross-reference: this file's stage-by-stage tables and the new reconciliation-control-chain should become the canonical "event → obligation → verification" registry that other procedures link into.

## Sources

`../../01_raw_sources/payroll/employee_lifecycle_compliance_data/SOURCES.md` (3 official/T1–T2, 16 secondary T3–T5; 19 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. Six open questions carried forward from extracted-knowledge.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Code on Wages 2019 / Code on Social Security 2020 provisions operationalized 21 November 2025.
