# Professional Tax Deduction, Periodic Returns & Payment (State-Dependent)

Built from `../../02_extracted_knowledge/professional_tax/pt_deduction_returns_payment.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Companion procedure: `PT-Registration-Enrollment.md` (`PROC-PT-001`).

## Procedure Metadata

- **Procedure ID:** PROC-PT-002 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** Professional Tax Deduction, Periodic Returns & Payment
- **Compliance category:** Professional Tax
- **Authority:** State Government (Commercial Taxes/Professional Tax Department, or local body in Tamil Nadu).

## WHAT / WHY

The recurring obligation to deduct PT from liable employees' salaries and remit/report it — with genuinely different **filing cycles** (not just rates) across states: monthly (Karnataka, Gujarat), monthly-or-annual depending on prior-year liability (Maharashtra), annual (West Bengal), or half-yearly (Tamil Nadu).

## WHEN (Trigger)

Each state's own cycle-end, for an employer with at least one PT-liable employee.

## WHAT INFORMATION IS REQUIRED

Employee wages (per pay cycle); employee gender (Maharashtra); state/local-body jurisdiction; cumulative annual PT liability (Maharashtra, for the monthly-vs-annual frequency test).

## WHAT DOCUMENTS ARE REQUIRED

State-specific PT return form; payment challan.

## HOW — Step-by-Step

1. Determine each employee's PT slab from current wages (and gender, in Maharashtra).
2. Deduct from salary each pay cycle.
3. Aggregate per the state's own cycle (monthly/annual/half-yearly — see table in extracted-knowledge).
4. File and pay by the state's due date (15th in Maharashtra/Gujarat; 20th in Karnataka; 31 July annually in West Bengal; August/January in Tamil Nadu).
5. Maharashtra only: track cumulative annual liability — crossing ₹50,000 converts the *following* year's filing to monthly.

## WHERE

State PT portals (Maharashtra GRAS; Karnataka Commercial Taxes; West Bengal wbprofessiontax.gov.in; Gujarat state portal) or, in Tamil Nadu, the relevant local body.

## WHAT HAPPENS AFTER

PT is remitted to the state exchequer; no employee-side benefit/credit mechanism analogous to EPF/ESI (PT is a pure state tax, not a social-insurance contribution).

## WHAT IF SOMETHING GOES WRONG

- **Maharashtra**: ₹1,000 per late return + 1.25%/month interest + 10% penalty on unpaid tax.
- **Other researched states**: penalty structures not independently confirmed — treat as REQUIRES VERIFICATION, do not assume Maharashtra's figures apply uniformly.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Multi-state employers running several different filing cycles concurrently.
- Maharashtra's frequency-conversion trigger (easy to miss without cumulative-liability tracking).
- Tamil Nadu's local-body-specific determination.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Per-employee slab lookup | AUTOMATABLE | Given wage (and gender, for Maharashtra) plus a per-state slab table. |
| Filing-cycle determination | AUTOMATABLE, but requires a **per-state cycle-type field** (monthly/annual/half-yearly/conditional) | Not a single formula — genuinely different logic per state. |
| Maharashtra frequency-conversion tracking | AUTOMATABLE | Given cumulative annual PT-liability tracking per employer. |
| Tamil Nadu local-body rate/deadline | PROFESSIONAL JUDGMENT REQUIRED / NOT YET AUTOMATABLE | No single lookup table exists without local-body-level data collection. |

## MyCA Applicability Connection

### Applicability level

**State-level with employee-level slab computation**, and a materially different **cycle-type dimension** per state that most other procedures in this project don't need (most are uniformly monthly, quarterly, or annual across all users).

### Genuine gaps discovered

1. **MyCA's compliance-calendar engine needs a per-state, per-cycle-type deadline model** — this is the first procedure in the project's payroll/labour arc to require four genuinely different cycle types within a single compliance category.
2. **No structure tracks cumulative annual PT liability** for Maharashtra's monthly-vs-annual frequency-conversion rule — a stateful, year-over-year field, not a point-in-time computation.
3. **Penalty-structure data is uneven across states** — MyCA should not silently apply Maharashtra's confirmed penalty figures to other states; flag as unconfirmed per-state.
4. Cross-reference: employee wage data is shared with EPF/ESI (see `epf_registration_applicability_contribution.md`, `esic_registration_applicability_contribution.md`) — model once.

## Sources

`../../01_raw_sources/professional_tax/pt_deduction_returns_payment/SOURCES.md` (3 official/T1–T2, 6 secondary T3–T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** Maharashtra SUPPORTED in most depth; other states' rate figures SUPPORTED but penalty structures unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Karnataka structure effective 1 April 2025; Maharashtra due-date changes reported as "post-February 2026"; other figures as currently reported in 2026-dated secondary guides.

## Expansion 2026-09-20 — RULE-EXTRACTION CANDIDATES (cycle/due-date rules); Business Profile Gaps

Scope: the same 5 researched states only; do not extend to other states. Return form names/numbers and per-state penalty amounts were not catalogued (REQUIRES VERIFICATION).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** employee state; employee monthly wage; gender (Maharashtra); month; employer prior-year PT liability (Maharashtra); local body (Tamil Nadu); registration type held.
**CONDITIONS (per extracted-file table):** Maharashtra — exempt if wage ≤₹7,500 (men)/₹25,000 (women); annual cap ₹2,500 (₹200 × 11 + ₹300 in Feb); PTRC monthly by 15th if prior-year liability >₹50,000, else annual; PTEC annual by 15 June. Karnataka — exempt ≤₹25,000 (from 1 Apr 2025); ₹2,400/year; monthly by 20th. West Bengal — exempt ≤₹10,000; ₹2,400/year; annual by 31 July. Gujarat — no PT ≤₹12,000; monthly by 15th (inferred). Tamil Nadu — local-body-set; half-yearly (August, January).
**OUTPUTS:** deduction amount (slab), return frequency, due date, payment challan, records; escalation for TN and multi-state.
Only Maharashtra/Karnataka/West Bengal figures are specific enough to encode later; Gujarat cycle inferred; Tamil Nadu unspecified.

### Business-profile gaps
Same as PT-Registration-Enrollment (work-state per employee, gender, wages, prior-year liability, local body) plus: month-wise payroll feed; PT registration status per state.
