# ESIC Registration, Applicability & Employer/Employee Contribution Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/esic_registration_applicability_contribution/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-ESIC-001`, whose own note flagged "10-vs-20 category split still open" — **this research narrows but does not fully close that question** (see Open Questions).

## ⚠️ Governing-Law Transition (dual-framework state, more actively than EPF)

The ESI Act, 1948 has been **subsumed by the Code on Social Security, 2020**, with the four Labour Codes operationalized 21 November 2025 and ESIC's own implementing notifications issued 10–11 December 2025. **Unlike EPF (fully replaced by a single new EPF Scheme 2026 effective 1 July 2026), the ESI Act 1948's existing rules/regulations/schemes continue to apply during a one-year transition period ending 20 November 2026**, to the extent not inconsistent with the SS Code. As of this file's 2026-09-13 research date, **that transition period is still open** — ESI compliance currently runs on a layered SS-Code-definitions-over-ESI-Act-1948-mechanics basis, and a fresh check closer to or after 20 November 2026 is warranted before treating any 1948-Act-sourced mechanic (e.g., damages slabs) as necessarily permanent.

## Legal Basis

- Code on Social Security, 2020 — ESI applicability provisions (uniform wage definition, 10-employee threshold).
- Employees' State Insurance Act, 1948 — Section 85 (prosecution), Section 85-B (damages) — transitionally current until 20 November 2026.

## Applicability

- **Coverage threshold**: the SS Code applies ESI to every establishment employing **10 or more persons**, other than a seasonal factory. This is reported to standardize what was previously a partial "10-vs-20" split across states (some states historically extended ESI Act 1948 coverage to certain establishment categories only above 20 employees).
- **Wage ceiling**: employees earning up to **₹21,000/month** gross wages are covered; the ceiling is **₹25,000/month** for persons with disabilities. Both figures unchanged since January 2017 (general ceiling) as of April 2026; a proposed revision to ₹25,000–₹30,000 was under review with no notification found as of the sources consulted.
- **Wage definition and the 50% rule**: identical to the EPF wage definition already documented in `epf_registration_applicability_contribution.md` (basic pay + DA + retaining allowance as "wages," with excluded allowances above 50% of total remuneration added back) — a **shared cross-procedure computation**, not independently re-derived here.
- **Excluded employees**: apprentices engaged under the Apprentices Act, 1961 are excluded from ESI coverage.
- **Registration deadline**: within 15 days of crossing the employee threshold.

## Employer and Employee Contribution

| Component | Rate | Base | Payer |
|---|---|---|---|
| Employer contribution | 3.25% | Wages up to the ₹21,000/₹25,000 ceiling | Employer |
| Employee contribution | 0.75% | Same base | Employee (deducted from wages) |
| **Total** | **4.00%** | | |

Rates unchanged since the last revision in July 2019, confirmed unchanged as of 2026.

## Trigger

Crossing the 10-employee threshold (non-seasonal-factory establishment).

## Frequency

Contribution is continuous/monthly once covered (see `esic_monthly_contribution_filing.md` for the filing mechanics — not duplicated here).

## Deadline

Registration: within 15 days of crossing the threshold.

## Prerequisites

PAN; incorporation/establishment certificate; GST certificate (where applicable); address proof; employee list with salary details; bank account/cancelled cheque; DSC or Aadhaar OTP of the authorized signatory.

## Required Information

Entity details; employee count and wage data; bank details.

## Required Documents

As listed under Prerequisites.

## Calculations

4% total (3.25% employer + 0.75% employee) of ESI wages, capped at the ₹21,000/₹25,000 wage ceiling as defined by the SS Code's uniform wage rule.

## Step-by-Step Procedure

1. Determine coverage: has the establishment crossed 10 employees (non-seasonal factory)?
2. Register on the ESIC portal (esic.gov.in): employer sign-up, email verification, complete Employer Registration Form-1, upload documents, pay (no government fee), submit.
3. Receive the 17-digit Employer Code, typically within 7–15 working days.
4. Register each covered employee to obtain their Insurance Number (IP number) — mechanics detailed in `esic_monthly_contribution_filing.md`.
5. Classify employees against the wage ceiling and the apprentice exclusion.
6. Compute and remit contributions per the table above (filing/payment mechanics in the companion procedure).

## Exceptions

- Establishments below 10 employees (non-seasonal factory): no ESI obligation, subject to the unresolved state-specific transition-period nuance noted below.
- Apprentices under the Apprentices Act: excluded.
- Employees earning above the wage ceiling: not covered — **but if an employee's wages cross ₹21,000 during a running contribution period (1 April–30 September or 1 October–31 March), they remain covered for the remainder of that contribution period** (confirmed via the ESI (General) Regulations, 1950 contribution-period mechanism), unlike EPF's joining-only excluded-employee test. Coverage is reassessed only at the start of the next contribution period.

## Corrections

Not independently researched in this pass; see `esic_monthly_contribution_filing.md` for filing-level correction mechanics.

## Consequences

- Interest at 12% p.a. (simple interest) from the due date until actual payment.
- Damages under Section 85-B, graded by delay: 5% p.a. (under 2 months), 10% (2–4 months), 15% (4–6 months), 25% (beyond 6 months) of the unpaid contribution — **whether this slab structure has been reproduced or changed under the SS Code's own successor provision was not found addressed by any source consulted; flagged as a genuine gap**, not assumed unchanged by default.
- Continued default may lead to prosecution under Section 85 (imprisonment and/or fine).

## Reconciliation

Not directly applicable at the registration stage — see the companion monthly-filing procedure.

## Professional Escalation

Per `CLAUDE.md` §13:
- Borderline coverage determinations, especially given the still-open state-specific 10-vs-20 transition-period question.
- Whether an employee crossing the wage ceiling mid-year drops out of coverage (ambiguity flagged above).
- Any ESIC inspection/audit.

## Sources

`../../01_raw_sources/payroll/esic_registration_applicability_contribution/SOURCES.md` (3 official/T1–T2, 12 secondary T3–T5; 15 total).

## Verification Status

**PARTIALLY VERIFIED.** The core threshold/rate/wage-ceiling figures are well-corroborated (SUPPORTED), but the state-specific 10-vs-20 transition-period question that the original placeholder flagged is **narrowed, not fully resolved** — genuinely PARTIALLY VERIFIED rather than SUPPORTED on that specific point. No conflict logged (no two sources directly contradict each other; the gap is an absence of information, not a disagreement).

## Open Questions

1. Whether every state's historical 20-employee extension notification (for specific establishment categories) has been formally superseded by the SS Code's uniform 10-employee threshold, or continues to apply during the transition period to 20 November 2026 — the original open question, narrowed but not closed.
2. ~~Whether the ESI wage-ceiling test applies only at joining or on an ongoing basis.~~ **RESOLVED** — confirmed via the ESI (General) Regulations, 1950 contribution-period mechanism: coverage continues through the end of the current contribution period (April–September or October–March) once established, even if wages later cross the ceiling; reassessed only at the next contribution period.
3. Whether Section 85-B's damages slabs have been reproduced or changed under the SS Code's own successor provision.
4. Current status (as of any later research date) of the reported ₹25,000–₹30,000 wage-ceiling revision proposal.
5. The exact SS Code section number for the 10-employee ESI threshold.
