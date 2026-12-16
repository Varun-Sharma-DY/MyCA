# EPF Monthly ECR Filing, Payment, UAN & Contribution Reconciliation

Built from `../../02_extracted_knowledge/payroll/epf_monthly_ecr_uan_reconciliation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. Deepens `PROC-EPFO-001`'s registration/applicability coverage into the recurring monthly compliance cycle — deliberately not re-deriving the contribution-rate table already established there.

## Procedure Metadata

- **Procedure ID:** PROC-EPFO-002 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** EPF Monthly ECR Filing, Payment, UAN & Contribution Reconciliation
- **Compliance category:** EPFO
- **Authority:** Employees' Provident Fund Organisation (EPFO).

## WHAT / WHY

The recurring monthly obligation for every EPF-covered establishment: compile the wage register, compute contributions, file the Electronic Challan-cum-Return (ECR), and pay — the operational cycle that follows registration under `EPF-Registration-Applicability-Contribution.md`.

## WHEN (Trigger)

The close of each calendar month, for every establishment with active EPF coverage.

## WHAT INFORMATION IS REQUIRED

Per employee: UAN, wages (gross/EPF/EPS/EDLI), contribution amounts, NCP days, advance-refund amounts, joining/exit dates for that month; for contract labour, contractor-level wage/contribution data (Forms X/XI/XII).

## WHAT DOCUMENTS ARE REQUIRED

The monthly ECR file in EPFO's prescribed format; Forms X/XI/XII where contract labour is engaged.

## HOW — Step-by-Step

1. Compile the monthly wage register, applying the excluded-employee and wage-definition rules from `PROC-EPFO-001`.
2. Confirm UAN status for new joiners (self-generated via UMANG/Aadhaar Face Authentication) before including them.
3. Record exits via the "Date of Leaving" field.
4. Upload the ECR file on the EPFO Unified Portal; the portal validates UANs and issues a Temporary Return Reference Number (TRRN).
5. Generate the challan and pay via net-banking, within **15 days of month-close**.
6. For contract labour: contractor submits Form XI data to the principal employer within 10 days of month-close; principal employer files the Form XII abstract with the Commissioner within 20 days.
7. Retain the ECR/challan confirmation.

## WHERE

EPFO Unified Portal (employer interface, unifiedportal-emp.epfindia.gov.in).

## WHAT HAPPENS AFTER

Contributions are credited to each employee's PF account, viewable via the EPFO member portal/UMANG passbook.

## WHAT IF SOMETHING GOES WRONG

- **Late filing**: ₹500/day late fee, capped at the month's administrative charges.
- **Late payment**: 12% p.a. interest (Section 127 SS Code) plus damages under Section 128 SS Code (reported rationalized to 0.25%–1.00%/month).
- **Contractor default**: principal employer becomes liable for both contractor and principal-employer PF shares.
- **New joiner without a generated UAN by the deadline**: no clearly documented current process was found in this research pass — treat as an open operational question requiring EPFO-helpdesk or professional confirmation before assuming a specific workaround.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Contractor/principal-employer liability disputes.
- Establishments with exempted (own-trust) employee groups running parallel to unexempted groups.
- Any EPFO inspection/audit response.
- Historical-default settlement strategy (VISHWAS/AMNESTY 2026).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Monthly wage register compilation | AUTOMATABLE | Given payroll-system wage data per employee. |
| UAN status per employee | PARTIALLY AUTOMATABLE | Employer-side tracking is automatable; UAN generation itself is employee-driven since 2026. |
| NCP days / advance-refund tracking | AUTOMATABLE | Given leave/attendance and prior-advance data. |
| Contractor Form X/XI/XII chain | AUTOMATABLE, with PROFESSIONAL JUDGMENT for contractor-default liability calls | Requires a contractor-registration-status field per contract. |
| ECR filing/payment status and deadline tracking | AUTOMATABLE | Standard deadline-tracking pattern already used elsewhere in this project. |

## MyCA Applicability Connection

### Applicability level

**Establishment-level, recurring monthly**, with a per-employee data dependency inherited from `PROC-EPFO-001`.

### Genuine gaps discovered

1. **No structure tracks UAN self-generation status as a blocking dependency for that month's ECR inclusion** — a new joiner without a UAN cannot be added, and the correct interim treatment is itself unclear from current public guidance (flagged, not resolved).
2. **No structure tracks contractor EPFO-registration status** as the trigger for principal-employer direct liability.
3. **No formal ECR correction/revision workflow was identified** — MyCA should flag this as a genuine gap for later resolution rather than assume a TDS-correction-statement-style mechanism exists.
4. Cross-reference: NCP-day tracking is a shared field relevant to both EPF and ESIC monthly filing (`esic_monthly_contribution_filing.md`) and should be modeled once.

## Sources

`../../01_raw_sources/payroll/epf_monthly_ecr_uan_reconciliation/SOURCES.md` (3 official/T1–T2, 8 secondary T3–T5; 11 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (6 items).

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** EPF Scheme 2026 effective 1 July 2026; contractor Form X/XI/XII provisions and digitisation mandate per the same Scheme.
