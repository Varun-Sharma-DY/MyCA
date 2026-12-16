# EPF Registration, Applicability & Employer/Employee Contribution Compliance

Built from `../../02_extracted_knowledge/payroll/epf_registration_applicability_contribution.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Framework Transition — EPF Scheme 2026 (effective 1 July 2026)

EPF is now governed by the **Employees' Provident Funds Scheme, 2026** under **Chapter III of the Code on Social Security, 2020**, replacing the Employees' Provident Funds Scheme, 1952. Coverage threshold (20 employees), the ₹15,000 wage ceiling, and the 12%/12% contribution rates are all **confirmed unchanged** — this is a legal-framework and procedural overhaul, not a rate change. See extracted-knowledge for full detail.

## Procedure Metadata

- **Procedure ID:** PROC-EPFO-001 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** EPF Registration, Applicability & Employer/Employee Contribution Compliance
- **Compliance category:** EPFO
- **Authority:** Employees' Provident Fund Organisation (EPFO), Ministry of Labour and Employment.

## WHAT / WHY

The Employees' Provident Fund is a mandatory retirement-savings scheme for employees of covered establishments — a portion of wages is compulsorily set aside by both employer and employee every month, supplemented by a pension component (EPS) and a life-insurance component (EDLI), administered by EPFO.

## WHEN (Trigger)

An establishment crosses **20 employees** (mandatory registration within one month), or elects voluntary coverage below that threshold with majority-employee consent.

## WHAT INFORMATION IS REQUIRED

Entity legal name/type/incorporation date; nature of business; branch locations; employee headcount and wage data; bank account details; whether any employee's wage exceeds ₹15,000/month at joining (excluded-employee test); salary-structure breakdown (basic/DA vs. allowances) for the Code's 50% wage-definition rule.

## WHAT DOCUMENTS ARE REQUIRED

PAN; incorporation/registration certificate; address proof; cancelled cheque; employee master list with wages; DSC or Aadhaar e-Sign of the authorized signatory.

## HOW — Step-by-Step

1. Determine coverage (20-employee mandatory threshold, or voluntary opt-in).
2. Register on the Shram Suvidha Portal (shramsuvidha.gov.in) — sign up, select EPFO registration, complete the establishment form, upload documents, digitally sign.
3. Receive the 15-digit Establishment Code (typically 3–15 working days).
4. Ensure each covered employee has a UAN — **employees now self-generate their own UAN via the UMANG App using Aadhaar Face Authentication**; employers can no longer create UANs directly.
5. Classify each employee (excluded vs. covered) based on wages at joining.
6. Structure salary components with the Code's 50% wage-definition rule in mind — if allowances (HRA, conveyance, bonus, etc.) exceed 50% of total remuneration, the excess is added back into the EPF contribution base.
7. Compute and remit monthly contributions (mechanics detailed in the companion ECR procedure — not duplicated here).

## WHERE

Shram Suvidha Portal (shramsuvidha.gov.in) for registration; the EPFO Unified Portal for ongoing employer/employee services.

## WHAT HAPPENS AFTER

The establishment receives a permanent Establishment Code; monthly contribution/filing obligations begin from the first covered wage month (see the companion ECR/UAN procedure).

## WHAT IF SOMETHING GOES WRONG

- **Late/non-registration**: interest (12% p.a., Section 127 SS Code / erstwhile Section 7Q) and damages (Section 128 SS Code / erstwhile Section 14B, now reported as a rationalized 0.25%–1.00%/month range) apply from the point coverage should have begun.
- **Misclassification of an "excluded employee"**: risk of under-contribution and downstream damages exposure if a wrongly-excluded employee is later found compulsorily covered.
- **Historical non-compliance**: the time-bound **VISHWAS, 2026** and **AMNESTY, 2026** windows (opened 29 June 2026) allow settlement at reduced rates, provided accrued interest is paid first — availability at any later date should be re-verified, as these were reported as time-bound windows.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Borderline coverage determinations (non-Schedule-I industries, fluctuating headcount near 20).
- Salary-structuring decisions that interact with the Code's 50% wage rule.
- Exemption applications (own PF trust) or VISHWAS/AMNESTY settlement strategy.
- Contractor/principal-employer PF liability allocation (see the companion ECR procedure for detail).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Employee headcount (20-employee threshold) | AUTOMATABLE | Given a payroll/HR employee-count feed. |
| Excluded-employee test (wage >₹15,000 at joining) | AUTOMATABLE | Given a joining-wage data field per employee. |
| 50% wage-definition rule (basic+DA vs. total remuneration) | AUTOMATABLE, with PROFESSIONAL JUDGMENT for structuring decisions | Requires a salary-component breakdown field per employee; flags when structuring approaches the 50% boundary. |
| UAN existence/status per employee | PARTIALLY AUTOMATABLE | Employer can track UAN status but cannot generate it directly since 2026 — depends on employee self-action via UMANG/Aadhaar FAT. |
| Establishment Code / registration status | AUTOMATABLE | Given portal-confirmed registration data. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level** for the registration trigger (20-employee threshold), with a **per-employee** dependency for excluded-employee classification and contribution computation.

### Genuine gaps discovered

1. **No structure currently tracks salary-component breakdown (basic/DA vs. allowances) as a field needed for the Code's 50% wage rule** — this is a new, materially important computation MyCA must support post-transition; it also affects gratuity and other wage-linked benefits (flagged for cross-procedure awareness, not researched further here per CLAUDE.md §16).
2. **No structure tracks per-employee joining wage vs. current wage** — needed for the excluded-employee test, which is fixed at the joining date and does not change even if wages later cross ₹15,000.
3. **UAN self-generation dependency**: MyCA needs to model UAN status as an employee-driven, not employer-driven, data point since 2026 — a workflow the pre-2026 employer-initiated model did not require.
4. **No structure tracks the time-bound VISHWAS/AMNESTY 2026 settlement windows** as an actionable compliance opportunity for establishments with historical PF defaults.
5. Cross-reference: the 50% wage-definition rule is a **shared field** relevant to EPF, ESIC (see `esic_registration_applicability_contribution.md`), and payroll-TDS salary structuring (see `payroll_tds_data_layer.md`) — should be modeled once, not duplicated three times.

## Sources

`../../01_raw_sources/payroll/epf_registration_applicability_contribution/SOURCES.md` (5 official/T1–T2, 12 secondary T3–T5; 17 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (6 items) for specific unresolved figures.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** EPF Scheme 2026 effective 1 July 2026 (G.S.R. 525(E) dated 29 June 2026); wage-ceiling notification dated 29 May 2026; SS Code Central Rules notified 8 May 2026.

## Expansion 2026-09-20 — Registration applicability vs individual coverage/contribution; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Distinction (kept explicit):** (1) *Establishment registration applicability* — the 20-employee trigger (or voluntary opt-in) and Shram Suvidha registration; versus (2) *individual employee coverage/contribution* — excluded-employee test (wage above ₹15,000 at joining), the 50% wage-definition rule, 12%/12% rates and UAN — handled in the companion `EPF-Monthly-ECR-UAN-Reconciliation.md` (PROC-EPFO-002). Content above was researched 2026-09-13/15; the EPF Scheme 2026 (effective 1 July 2026) and VISHWAS/AMNESTY 2026 windows are recorded as reported by secondary sources — official notifications were not re-opened in this pass (REQUIRES VERIFICATION).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type; headcount; majority-consent for voluntary coverage; date headcount crossed 20; employee joining wage; salary-component breakdown; UAN status; establishment codes held; industry (Schedule-I status is an open question).
**CONDITIONS:** IF headcount ≥ 20 → registration mandatory within one month. IF headcount < 20 AND majority consent → voluntary registration. IF employee wage at joining > ₹15,000 → excluded-employee test (per file). IF allowances > 50% of total remuneration → excess added to contribution base. IF registered → 15-digit Establishment Code; UAN self-generated by employee via UMANG with Aadhaar face authentication. IF late registration → interest 12% p.a. and damages 0.25%–1.00%/month (reported).
**OUTPUTS:** EPF registration required (Y/N); deadline one month; portal Shram Suvidha; records (employee master, wages); contribution rates 12%/12% (see PROC-EPFO-002); escalation for borderline coverage, own PF trust exemption, VISHWAS/AMNESTY.

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Total headcount over time (incl. contract/apprentice split) | 20-employee trigger | EPFO-001/002, ESIC | Not state-specific | Yes |
| Date headcount first crossed 20 | Deadline and back-dated liability | EPFO-001 | No | Yes |
| Employee joining wage and salary structure | Excluded-employee, 50% rule | EPFO-001/002, ESIC | No | Payroll-level |
| Existing EPFO establishment code(s) and sub-codes | Avoid duplicate registration | EPFO | Branch-level | Yes |
| Contractor-employed workers | Principal-employer liability | EPFO-002 | No | Later |
