# Gratuity: Applicability, Eligibility, Calculation, Payment & Compliance

Built from `../../02_extracted_knowledge/labour/gratuity_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first.

## Procedure Metadata

- **Procedure ID:** PROC-GRAT-001 (**new** — flagged as a priority gap by `PROC-PAYROLL-002`)
- **Procedure name:** Gratuity — Applicability, Eligibility, Calculation, Payment & Compliance
- **Compliance category:** Labour
- **Authority:** Controlling Authority under the Payment of Gratuity Act/Code on Social Security (state labour department appointee).

## WHAT / WHY

A lump-sum payment employers must make to employees who complete a minimum period of continuous service (or on death/disablement/fixed-term-contract expiry), computed from last-drawn wages and years of service.

## WHEN (Trigger)

Employee completes 5 years of continuous service (or 1 year for fixed-term employees, pro-rata), or a qualifying exit event occurs (death, disablement, contract expiry).

## WHAT INFORMATION IS REQUIRED

Employee service history; last-drawn wages (component breakdown, since the Code's wage definition and 50% add-back rule apply); fixed-term-contract status.

## WHAT DOCUMENTS ARE REQUIRED

**Form A** (notice of opening, within 30 days of applicability), **Form F** (nomination), **Form I** (claim application), and **Form U** (abstract display at entrance) — confirmed under the historical 1972 Act/Rules text; SS Code successor numbering not independently confirmed.

## HOW — Step-by-Step

0. Within 30 days of applicability, submit Form A to the Controlling Authority; display Form U at the establishment entrance in English and the majority-employee language.
1. Confirm establishment applicability (10+ employees).
2. Determine eligibility (5-year general rule; 1-year fixed-term rule).
3. Compute: (Last Drawn Wages × 15 × Completed Years) ÷ 26, using Code-defined wages.
4. Employee/nominee/legal heir files Form I; employer notifies the Controlling Authority in writing.
5. Pay within **30 days** of the amount becoming payable — simple interest accrues on delay beyond this window.
6. Maintain compulsory gratuity insurance coverage (e.g., a Group Gratuity Cash Accumulation scheme — no single mandated insurer confirmed).

## WHERE

State-level Controlling Authority (specific portal/process not independently researched).

## WHAT HAPPENS AFTER

Employee receives the gratuity payment; tax-exempt up to ₹20 lakh lifetime under Income-tax Act Section 10(10).

## WHAT IF SOMETHING GOES WRONG

**⚠️ RESOLVED 2026-09-13**: simple interest accrues on payment delayed beyond 30 days. Section 9's three-tier penalty structure applies — false statement (imprisonment ≤6 months and/or fine ≤₹10,000), general contravention (3 months–1 year and/or ₹10,000–₹20,000), and **non-payment specifically (6 months–2 years imprisonment)**. Successor-provision numbering under the SS Code is not independently confirmed.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Actuarial liability computation given the wage-base expansion.
- Compulsory gratuity insurance arrangement.
- Disputed continuous-service eligibility.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Establishment applicability (10+ employees) | AUTOMATABLE | Given headcount data. |
| Eligibility computation (5-year/1-year fixed-term) | AUTOMATABLE | Given joining date, contract type, and continuous-service (240-day/year) tracking. |
| Gratuity-wage-base computation | AUTOMATABLE | Shared field with EPF/ESI's 50% wage rule — model once. |
| Compulsory insurance compliance tracking | PARTIALLY AUTOMATABLE | Confirmed as market-practice (insurer choice is employer's own); no single mandated scheme to track against. |
| 30-day payment-deadline and interest-accrual tracking | AUTOMATABLE | Given the date gratuity becomes payable. |
| Penalty-tier classification (false statement / general contravention / non-payment) | PROFESSIONAL JUDGMENT REQUIRED | Legal characterization of the default, not a simple data lookup. |

## MyCA Applicability Connection

### Applicability level

**Per-employee, event/tenure-triggered**, with an establishment-level 10-employee gate.

### Genuine gaps discovered

1. **This procedure fills the top-priority gap flagged by `PROC-PAYROLL-002`** — Gratuity is now a standalone MyCA procedure with deadline, forms, and penalties now resolved; only the insurance-verification mechanism and successor form/section numbering remain open.
2. **Compulsory gratuity insurance is confirmed as employer's-choice market practice, not a single mandated product** — MyCA should track "has qualifying insurance in place" as a boolean/status field rather than integrate with a specific named scheme.
3. Cross-reference: the gratuity wage-base is the same canonical salary-component object identified in `Payroll-TDS-Data-Layer.md` and the EPF/ESI procedures — now confirmed relevant to a fourth compliance domain.
4. Cross-reference: continuous-service (240-day/year) tracking is shared with EPF's own "continuous service" concept from the prior batch's EPF final-settlement research — model once.

## Sources

`../../01_raw_sources/labour/gratuity_compliance/SOURCES.md` (5 official/T1–T2, 16 secondary T3–T5; 21 total).

## Verification Status

**PARTIALLY VERIFIED.** No conflict logged. Payment deadline, forms, and penalty structure newly resolved this pass. State-sphere applicability timing and SS Code successor-numbering remain inherited/open.

## Last Verified

- **Last verified date:** 2026-09-15.
- **Source publication/update date:** Code on Social Security 2020, Section 53, operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
