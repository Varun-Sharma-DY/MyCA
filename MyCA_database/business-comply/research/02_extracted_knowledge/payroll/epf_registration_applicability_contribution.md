# EPF Registration, Applicability & Employer/Employee Contribution Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/epf_registration_applicability_contribution/SOURCES.md`. Converts the existing `NOT STARTED` placeholder `PROC-EPFO-001` (`REGISTRATION_UNIVERSE.md` §6; `RULE-EPFO-001`) into a drafted procedure.

## ⚠️ Governing-Law Transition (read before using any figure below)

As of the 2026-09-13 research date, EPF is governed by the **Employees' Provident Funds Scheme, 2026** (effective **1 July 2026**), made under **Chapter III of the Code on Social Security, 2020** (the SS Code; all four Labour Codes operationalized 21 November 2025; SS Code Central Rules notified 8 May 2026). The 2026 Scheme **replaces** the Employees' Provident Funds Scheme, 1952, which operated under the now-repealed EPF & Miscellaneous Provisions Act, 1952. Every figure in this file is stated against the **2026 Scheme** unless explicitly marked historical.

## Legal Basis

- **Code on Social Security, 2020** (Act No. 36 of 2020), Chapter III (Employees' Provident Fund), First Schedule.
- **Employees' Provident Funds Scheme, 2026**, notified via G.S.R. 525(E) dated 29 June 2026, effective 1 July 2026 — derives its authority from Section 15(1)(a) of the SS Code rather than the 1952 Act (a change in statutory foundation, flagged by TaxGuru as the single most structurally important of the "ten major changes").
- **Historical**: Employees' Provident Fund and Miscellaneous Provisions Act, 1952 and the Employees' Provident Funds Scheme, 1952 — repealed/superseded, retained here only for continuity/historical-context labelling.

## Applicability

- **Coverage threshold**: every establishment employing **20 or more persons**, confirmed as a **continuation** (not a change) of the pre-existing Section 1(3)/Schedule-I test — every Schedule-I-listed industry/class of establishment, plus any establishment the Central Government specifically notifies.
- **"Sticky" coverage**: once covered, an establishment remains covered even if its employee count later falls below 20 (this is an explicit rule, not merely a practical observation).
- **Voluntary coverage**: establishments below the 20-employee threshold may voluntarily register with majority-employee consent — confirmed to exist under the new framework, though its exact current paragraph-level mechanism (successor to the 1952 Scheme's Section 1(4)/Para 26(6) route) is **REQUIRES VERIFICATION**.
- **Registration deadline**: an establishment must register within **one month** of crossing the 20-employee threshold.
- **Applicable entity types**: any of the 12 `ENTITY_TYPES.md` categories that employ staff — proprietorships, partnerships, LLPs, and all company types alike; the obligation attaches to the establishment, not the entity form.

## Wage Definition and the "50% Rule" (materially new under the 2020 Code)

- "Wages" for EPF purposes = **basic pay + dearness allowance + retaining allowance** (a narrower, more precisely enumerated definition than the 1952 Act's looser "basic wages + DA + retaining allowance, food concession value").
- **Excluded** from wages: HRA, conveyance/travel-concession value, statutory bonus, employer's own PF/pension contribution, overtime allowance, gratuity, retrenchment compensation, and similar items.
- **The 50% rule**: if the excluded components (HRA, conveyance, bonus, overtime, commission, etc.) exceed 50% of an employee's total monthly remuneration, the **excess over 50% is added back into "wages"** for contribution purposes. Practically, this requires basic pay + DA to be at least 50% of total remuneration — a materially new computational constraint on salary-structuring that did not exist in this explicit form under the 1952 Act. **This is one of the most consequential MyCA data-model implications of the 2020 Code transition** — see Dependencies below.

## Excluded Employees

- An employee whose wages (as defined above) **exceed ₹15,000/month at the time of joining** an EPF-covered establishment is an "excluded employee" and is **not compulsorily covered** — confirmed as a continuation of the pre-existing ₹15,000 test (a Ministry notification dated 29 May 2026 formally re-declared ₹15,000/month as the Chapter III wage ceiling under the new Code, confirming continuity of the figure rather than a fresh determination).
- The threshold applies **only at joining**: an existing member who is later drawing wages above ₹15,000/month remains a compulsory member (coverage does not lapse upward).
- An excluded new joiner may **opt in voluntarily** with employer consent (successor to the 1952 Scheme's Para 26(6) mechanism) but has no compulsory-membership right.
- Apprentices engaged under the Apprentices Act are excluded from EPF coverage (consistent with the parallel ESI exclusion documented in `esic_registration_applicability_contribution.md`) — **REQUIRES VERIFICATION** against the 2026 Scheme's own exact apprentice-exclusion clause number.

## Employer and Employee Contribution

| Component | Rate | Base | Cap | Payer |
|---|---|---|---|---|
| Employee Provident Fund (employee share) | 12% | Wages (as defined above, subject to the wage ceiling) | ₹15,000/month wage ceiling (i.e., max ₹1,800/month) unless both parties agree to contribute on actual wages above the ceiling | Employee (deducted from wages by employer) |
| Employer contribution — split into: | 12% total | Same base | Same ceiling | Employer |
| — Employees' Pension Scheme (EPS) | 8.33% of the 12% | Wages, capped at the ₹15,000 ceiling | Effectively ≈ ₹1,250/month max | Employer |
| — Provident Fund (balance of employer share) | 3.67% of the 12% | Same | | Employer |
| Employees' Deposit Linked Insurance (EDLI) | 0.5% | Wages | Capped at ₹75/employee/month | Employer only — **no employee contribution** |
| PF Administrative Charges | 0.5% of wages | | Minimum ₹500/month per establishment | Employer |
| EDLI Administrative Charges | Waived (0%) since 2018 | | | — continuation under the 2026 Scheme **not independently re-confirmed** — REQUIRES VERIFICATION |

- **Voluntary Provident Fund (VPF)**: employees may contribute above the statutory rate/ceiling on their own wages; the 2026 Scheme is reported to have "formalized" this, but the employer is under **no obligation to match** any VPF amount above the statutory 12%.
- **Contribution rates and the ₹15,000 wage ceiling are both explicitly confirmed UNCHANGED** by the 2026 Scheme transition — this is a framework/definitional/procedural overhaul, not a rate change, per the "Ten Major Changes" analysis.

## Trigger

Crossing the 20-employee threshold (mandatory) or voluntary opt-in with majority consent (below-threshold establishments).

## Frequency

Contribution obligation is continuous/monthly for as long as the establishment remains covered (see `epf_monthly_ecr_uan_reconciliation.md` for the monthly filing/payment mechanics — deliberately not duplicated here).

## Deadline

Registration: within one month of crossing the threshold. (Monthly payment/return deadlines are covered in the companion ECR procedure, not here, per this project's "expand, don't duplicate" discipline.)

## Prerequisites

- Business PAN, Certificate of Incorporation/registration proof for the entity type, address proof, bank account details, a list of employees with wage data, and a Digital Signature Certificate or Aadhaar-based e-Sign for the authorized signatory.

## Required Information

Entity legal name and type; date of incorporation; nature of business (manufacturing/services/trading); branch locations; total employee count and wage data; bank account for contribution remittance.

## Required Documents

PAN card; incorporation/registration certificate; address proof; cancelled cheque/bank details; employee master list with wages; DSC or Aadhaar e-Sign of the authorized signatory.

## Calculations

See the contribution table above. Contribution wage base = wages as newly defined under the Code (basic + DA + retaining allowance, adjusted upward by the 50% rule where applicable), capped at ₹15,000/month unless both parties elect to contribute on actual wages.

## Step-by-Step Procedure

1. Determine coverage: has the establishment crossed 20 employees (mandatory), or does it wish to opt in voluntarily (majority-consent route)?
2. Register on the Shram Suvidha Portal (shramsuvidha.gov.in) — sign up, select EPFO registration, complete the establishment application form.
3. Upload required documents and digitally sign (DSC or Aadhaar e-Sign).
4. Await verification by the regional PF authority; a 15-digit alphanumeric **Establishment Code** is allotted, typically within 3–15 working days for a complete application.
5. For each covered employee, ensure a UAN exists — **as of 2026, employers can no longer directly create UANs for new employees**; each employee must self-generate their UAN via the UMANG App using Aadhaar Face Authentication Technology (a materially new workflow step versus the pre-2026 employer-initiated allotment).
6. Classify each employee against the "excluded employee" test (wages >₹15,000 at joining) to determine compulsory vs. voluntary coverage.
7. Compute monthly contributions per the table above (see the companion ECR procedure for the filing/payment mechanics).

## Exceptions

- Establishments below 20 employees, no voluntary opt-in: no EPF obligation.
- "Excluded employees" (wage >₹15,000 at joining, no voluntary opt-in): no compulsory coverage for that individual even though the establishment itself is covered.
- Apprentices under the Apprentices Act: excluded (REQUIRES VERIFICATION on exact 2026-Scheme clause).
- Establishments exempted under the Code's exemption provisions (successor to old Section 17) with their own recognized PF trust: subject to inspection charges (0.18% per an August 2026 corrigendum) instead of standard administrative charges — a narrow edge case, not the default path.

## Corrections

Not applicable at the registration stage; see the companion ECR procedure for contribution-period corrections.

## Consequences (of non-registration/non-coverage)

- Interest at 12% p.a. (successor: Section 127 of the SS Code, corresponding to the 1952 Act's Section 7Q) accrues on any unpaid/underpaid dues from the due date.
- Damages under Section 128 of the SS Code (successor to Section 14B of the 1952 Act) — the 2026 Scheme is reported to have **rationalized** the damages structure to a flat **0.25%–1.00% per month** range, replacing the 1952 Scheme's more granular slab structure. **The exact current slab breakpoints were not independently confirmed in this pass — REQUIRES VERIFICATION.**
- A one-time **VISHWAS, 2026** amnesty window (from 29 June 2026, reported as roughly a 6-month window) allows employers to settle pre-existing Section 128/Section 14B damages disputes at reduced rates, provided the full interest (Section 127/7Q) for the default period is paid first. A separate **AMNESTY, 2026** scheme addresses historical compliance issues specifically for recognized PF trusts, and an **Employees' Enrolment Campaign, 2026** targets previously-uncovered workers.

## Reconciliation

Not directly applicable at the registration/applicability stage — see the companion ECR/UAN procedure.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a borderline establishment (e.g., a non-Schedule-I industry, or one with fluctuating headcount around 20) is covered.
- Structuring salary components in light of the Code's 50% wage rule without inadvertently triggering higher-than-intended EPF/ESI/gratuity liabilities.
- Applying for exemption (own PF trust) or navigating the VISHWAS/AMNESTY 2026 settlement schemes.
- Contractor/principal-employer PF liability allocation in multi-contractor engagements (see the companion ECR procedure).

## Sources

`../../01_raw_sources/payroll/epf_registration_applicability_contribution/SOURCES.md` (5 official/T1–T2, 12 secondary T3–T5; 17 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The EPF Scheme 2026 transition itself is well-corroborated across 8+ independent, dated professional-services sources (BDO, WTW, EY, KPMG, TaxGuru) plus an official notification citation, but the notification's own gazette text was not independently fetched. Several specific figures (EDLI admin-charge waiver continuation, exact damages slab breakpoints, apprentice-exclusion clause number) are flagged REQUIRES VERIFICATION. No conflict identified between sources on the core coverage/rate figures.

## Open Questions

1. The exact Code on Social Security section number for the 20-employee Chapter III threshold (only "Chapter III, First Schedule" confirmed, not a specific section citation).
2. Whether the EDLI administrative-charge waiver (0%) explicitly continues under the 2026 Scheme, or has simply not yet been revisited.
3. The exact current damages slab breakpoints within the reported 0.25%–1.00%/month range (successor to Section 14B's graduated slabs).
4. The precise 2026-Scheme paragraph number for the voluntary-coverage mechanism (successor to the 1952 Scheme's Para 26(6)/Section 1(4)).
5. The exact clause excluding apprentices from EPF coverage under the 2026 Scheme.
6. Whether the VISHWAS/AMNESTY 2026 windows remain open as of a later research date (both were time-bound, ~6-month windows opening 29 June 2026).
