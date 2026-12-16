# EPF Final Settlement, Transfers, Withdrawals & Employer Exit Compliance

Built from `../../02_extracted_knowledge/payroll/epf_final_settlement_transfer_withdrawal.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-EPFO-003 (**new** — no existing placeholder; next sequential EPFO ID)
- **Procedure name:** EPF Final Settlement, Transfers, Withdrawals & Employer Exit Compliance
- **Compliance category:** EPFO
- **Authority:** Employees' Provident Fund Organisation (EPFO).

## WHAT / WHY

The event-driven (not recurring) EPF processes that apply when an employee changes jobs (transfer), needs a partial withdrawal for a permitted purpose, or permanently exits the workforce (final settlement) — plus the largely undocumented question of what happens to EPF compliance when the employer/establishment itself closes.

## WHEN (Trigger)

Job change (transfer); a permitted partial-withdrawal purpose (housing/medical/education/marriage, consolidated under Paragraph 46); permanent exit/retirement (final settlement); establishment closure (employer exit — open question, see below).

## WHAT INFORMATION IS REQUIRED

UAN; claim type and purpose; bank account linked to UAN; PAN (for TDS-exemption assessment); prior-employer service history (for the 5-year continuity test).

## WHAT DOCUMENTS ARE REQUIRED

The Composite Claim Form (Aadhaar or Non-Aadhaar variant) — successor to the separate Form 19 (final settlement), Form 10C (EPS withdrawal), Form 31 (partial withdrawal), and Form 13 (transfer). A TDS-exemption declaration (Form 121, successor to Form 15G/15H per `PROC-TDS-019`) where applicable.

## HOW — Step-by-Step

1. Employee logs in via UAN on the EPFO member portal/UMANG app.
2. Selects claim type via the Composite Claim Form.
3. Aadhaar-linked: submits online, no employer attestation needed. Non-Aadhaar: employer attestation required, forwarded within 5 days.
4. EPFO settles within 20 days (statutory timeline).
5. For pre-5-year withdrawals above ₹50,000, assess TDS-exemption declaration need (Form 121).
6. **Establishment closure**: no clearly documented EPFO-specific process was identified — escalate to a professional/EPFO helpdesk rather than assume a specific workflow.

## WHERE

EPFO member portal / UMANG app.

## WHAT HAPPENS AFTER

Funds are credited to the employee's linked bank account (withdrawal/final settlement) or transferred to the new employer's PF account (transfer), preserving service continuity for the 5-year tax-exemption test if done via proper transfer rather than withdraw-and-rejoin.

## WHAT IF SOMETHING GOES WRONG

- **Premature withdrawal (before 5 years, above ₹50,000)**: 10% TDS with PAN, higher without — cross-referenced to the Section 206AA/397(2) no-PAN framework in `../../income_tax/tds_tcs_interest_penalties_defaults.md`.
- **Withdrawal instead of transfer at a job change**: breaks the 5-year continuity chain for that portion, exposing it to TDS on a later withdrawal.
- **Establishment closure**: treat as an unresolved process pending professional/EPFO-helpdesk confirmation — do not assume it mirrors the individual final-settlement process.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Establishment closure and EPF deregistration.
- Disputed or delayed claims.
- Multi-employer service-continuity determination for the 5-year exemption test.
- Large premature-withdrawal TDS-exemption strategy.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Claim type/purpose selection | AUTOMATABLE | Given an employee-initiated event trigger (job change, exit, withdrawal request). |
| 5-year continuity computation | AUTOMATABLE | Given prior-employer transfer history vs. withdrawal history per employee. |
| TDS applicability on withdrawal | AUTOMATABLE | Given withdrawal amount, PAN availability, and continuity-test result. |
| Establishment-closure EPF workflow | NOT CURRENTLY MODELABLE | Genuine research gap — flag for professional escalation rather than automate. |

## MyCA Applicability Connection

### Applicability level

**Employee-event-level** for transfer/withdrawal/final settlement; **establishment-level** for the unresolved closure scenario.

### Genuine gaps discovered

1. **No structure exists (and no source found) for EPF establishment-closure compliance** — this is the most significant gap in this procedure and should be prioritized for a dedicated follow-up research pass rather than left implicit.
2. **No structure tracks the transfer-vs-withdrawal distinction's effect on 5-year continuity** — this is a cross-employer, longitudinal data need that a single-employer payroll system cannot supply on its own; MyCA would need to rely on the employee's own EPFO passbook history.
3. Cross-reference: the TDS-exemption Form 121 dependency is shared with `PROC-TDS-019` (PAN-Aadhaar-Declarations-15G-15H-27C) — should be modeled as one shared declaration-tracking field, not duplicated.
4. Cross-reference: this procedure's "employer exit" question should eventually connect to the general Business Closure/Dissolution category (`PROCEDURE_CATEGORIES.md` #26) once that category is researched — flagged for future cross-linking, not researched further here per CLAUDE.md §16.

## Sources

`../../01_raw_sources/payroll/epf_final_settlement_transfer_withdrawal/SOURCES.md` (3 official/T1–T2, 9 secondary T3–T5; 12 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The establishment-closure gap is explicitly flagged rather than silently resolved.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** EPF Scheme 2026 effective 1 July 2026 (Paragraph 46 partial-withdrawal consolidation; 5-day/20-day claim timelines).
