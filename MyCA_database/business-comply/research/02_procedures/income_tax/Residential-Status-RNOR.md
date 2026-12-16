# Tax Residency, Residential Status & RNOR Determination

Built from `../../02_extracted_knowledge/income_tax/residential_status_rnor.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-031 (**new**)
- **Procedure name:** Tax Residency, Residential Status & RNOR Determination
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The foundational, prior-to-everything-else determination of an individual's tax scope: Resident-and-Ordinarily-Resident (global income), Resident-but-Not-Ordinarily-Resident (India income + India-controlled foreign business income), or Non-Resident (India-sourced income only).

## WHEN (Trigger)

Physical presence in India during the tax year (and preceding 4 years for the 365-day test).

## WHAT INFORMATION IS REQUIRED

Entry/exit dates, total India-presence days (current year and preceding 4 years), income level (for the ₹15 lakh RNOR-rule check).

## WHAT DOCUMENTS ARE REQUIRED

Passport entry/exit records or equivalent; income computation.

## HOW — Step-by-Step

1. Count India-presence days for the current tax year.
2. Apply the **182-day test** — if met, RESIDENT.
3. If not met, apply the **60-day + 365-day-aggregate test** — if met, RESIDENT; otherwise NON-RESIDENT.
4. If RESIDENT, determine ROR vs. RNOR: general preceding-years test, AND (for NRIs with **₹15 lakh+** Indian income, from **1 April 2026**) the new **120-day** RNOR-triggering rule.
5. Apply the corresponding tax scope.

## WHERE

Underlies every subsequent ITR filing and tax-scope determination; not itself a separate filing.

## WHAT HAPPENS AFTER

Residential status determines which income is taxable in India and feeds into ITR form selection and computation.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Assessments-Notices-Rectification-Reassessment.md` and `Penalties-Prosecution-Interest-Consequences.md` for consequences of an incorrect self-assessment.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any borderline day-count case near the 182-day or 60-day/365-day thresholds.
- High-income NRIs (₹15 lakh+) planning India visits around the new 120-day rule, given its unresolved interaction with the general RNOR test.
- Special-category cases (government service, ship crew).
- Multi-year RNOR qualification.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Day-count against 182/60-365 tests | AUTOMATABLE | Given accurate entry/exit data, purely arithmetic. |
| ROR-vs-RNOR classification | PARTIALLY AUTOMATABLE | The general test's precise figures remain unconfirmed; the new 120-day/₹15-lakh rule is concrete and checkable. |
| Tax-scope application (global vs. India-only) | AUTOMATABLE, given confirmed classification | A lookup once status is determined. |

## MyCA Applicability Connection

### Applicability level

**Universal for any individual with cross-border presence** — one of the most foundational and frequently-needed determinations for MyCA's NRI/globally-mobile user segment, a gap that should have been closed earlier given how many other procedures (ITR routing, Section 9 taxability, DTAA relief) implicitly depend on it.

### Genuine gaps discovered

1. **This was a genuine, foundational gap** — despite this project having researched numerous NR-adjacent procedures (Section 9, PE, FTC, Schedule FA, DTAA), the basic residency test ITSELF had no dedicated treatment until now.
2. **The new 120-day RNOR rule for high-income NRIs is a significant, current, easy-to-miss change** — MyCA must not let users continue relying on "the 60-day rule" folklore without checking the ₹15 lakh income threshold and 1 April 2026 effective date.
3. **The interaction between the general RNOR test and the new 120-day rule is unresolved** and directly affects day-count planning advice MyCA might otherwise give confidently.
4. **This procedure is a natural upstream dependency for nearly every other NR-focused procedure in this project** — MyCA's data model should treat residential-status determination as a prerequisite step feeding into Section 9 taxability, ITR routing, DTAA eligibility, and Schedule FA/FTC applicability, not a standalone leaf fact.

## Sources

`../../01_raw_sources/income_tax/residential_status_rnor/SOURCES.md` (0 official Tier 1-2, 7 secondary T4-T5; 7 total).

## Verification Status

**PARTIALLY VERIFIED.** Basic resident tests and the new 120-day rule are corroborated. General RNOR-test precise figures and its interaction with the new rule remain unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** New 120-day RNOR rule effective 1 April 2026.
