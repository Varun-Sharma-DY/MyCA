# EPF Final Settlement, Transfers, Withdrawals & Employer Exit Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/payroll/epf_final_settlement_transfer_withdrawal/SOURCES.md`. **New procedure, `PROC-EPFO-003`** — no existing placeholder found in `PROCEDURE_RESEARCH_STATUS.md`; assigned as the next sequential ID after `PROC-EPFO-002`. Governing-law/framework-transition context (EPF Scheme 2026) fully documented in `epf_registration_applicability_contribution.md`.

## Legal Basis

- Employees' Provident Funds Scheme, 2026, Paragraph 46 (partial-withdrawal consolidation) and the claim-settlement-timeline provisions.
- Income-tax Act (current for AY2026-27)/Income-tax Act 2025 (from Tax Year 2026-27), Section 10(12)-equivalent (EPF withdrawal exemption after 5 years of continuous service) — cross-referenced, not re-derived here.

## Applicability

Any employee of an EPF-covered establishment who changes jobs (transfer), withdraws part of the balance for a permitted purpose (partial withdrawal/advance), or permanently exits the workforce/reaches retirement (final settlement); also covers what happens to accumulated balances when an employer/establishment itself exits (closes).

## Trigger

- **Transfer**: employee changes employer while remaining EPF-covered.
- **Partial withdrawal**: a permitted purpose arises (housing, medical treatment, education, marriage) — now consolidated under Paragraph 46.
- **Final settlement**: employee permanently leaves employment (resignation without new EPF-covered employment, retirement, or after a prescribed non-employment period).
- **Employer exit**: establishment closure — **the EPF-specific compliance workflow for this scenario is a genuine, unresolved research gap** (see Open Questions); this project's general entity-closure mechanisms are documented in `ENTITY_TYPES.md` but do not specifically address EPF establishment-level deregistration.

## Frequency

One-off per triggering event (not recurring).

## Deadline

- Claims must be **forwarded within 5 days** (where employer attestation is still required) and **settled by EPFO within 20 days** — enforceable timelines under the 2026 Scheme, replacing the earlier administrative-guideline approach.
- No employer-side "filing deadline" analogous to the monthly ECR — this is an employee-initiated, event-driven process.

## Prerequisites

Active/linked UAN; Aadhaar-linked UAN (for the no-employer-attestation Composite Claim Form route); bank account linked to UAN; KYC completion.

## Required Information

UAN; reason for claim (transfer/partial withdrawal/final settlement); purpose category for partial withdrawals; bank account details; PAN (for TDS-exemption assessment on pre-5-year withdrawals).

## Required Documents

The **Composite Claim Form** (Aadhaar or Non-Aadhaar variant) — this single form has replaced the historical separate **Form 19** (final settlement), **Form 10C** (EPS withdrawal/scheme certificate), **Form 31** (partial withdrawal/advance), and incorporates the historical **Form 13** (transfer) function so a transfer can be requested directly at the time of a job change rather than via a separate form. For pre-5-year withdrawals exceeding ₹50,000 where the employee wishes to avoid TDS, a declaration is required — this project's own prior research (`PROC-TDS-019`) has already flagged that Form 15G/15H are being succeeded by **Form 121** for TDS-exemption declarations from Tax Year 2026-27; this file's independent finding on the same "Form 121" point (source #11) corroborates that prior flag rather than merely repeating it.

## Calculations

- **TDS on withdrawal**: applies only if (a) withdrawal exceeds ₹50,000 AND (b) the employee has **not** completed 5 years of continuous eligible service. Rate: 10% with PAN furnished; a higher rate applies without PAN (cross-referenced to the Section 206AA/397(2) no-PAN framework already documented in `../../income_tax/tds_tcs_interest_penalties_defaults.md`, not re-derived here).
- **5-year continuity**: measured as *total* eligible continuous service, which can span multiple employers **if the PF balance was transferred** (not withdrawn) at each job change — a withdrawal (rather than transfer) at an intermediate job change breaks this continuity chain for the withdrawn portion.
- **Partial withdrawal cap**: up to 75% of the accumulated balance under the consolidated Paragraph 46, with a mandatory 25% floor retained — the exact continuity of the pre-2026 Scheme's purpose-specific withdrawal percentages (which varied by purpose) into this consolidated cap is **REQUIRES VERIFICATION**.

## Step-by-Step Procedure

1. Employee logs in to the EPFO member portal/UMANG app using their UAN.
2. Selects the appropriate claim type (transfer/partial withdrawal/final settlement) via the Composite Claim Form.
3. If Aadhaar-linked: submits online with no employer attestation required; if not: submits the Non-Aadhaar Composite Claim Form to the employer for attestation, then to the jurisdictional EPFO office.
4. For attestation-required claims, the employer must forward the claim within 5 days.
5. EPFO processes and settles the claim within 20 days (statutory timeline under the 2026 Scheme).
6. For pre-5-year withdrawals above ₹50,000, the employee assesses whether a TDS-exemption declaration (Form 121, successor to 15G/15H, per cross-referenced `PROC-TDS-019`) is applicable and needed.
7. **Employer exit/establishment closure**: no clearly documented EPFO-specific deregistration/final-reconciliation workflow was identified in this pass — flagged as an open question for professional/EPFO-helpdesk verification rather than assumed to mirror the individual-employee final-settlement process.

## Exceptions

- Transfer via proper Composite Claim Form process preserves 5-year continuity for tax-exemption purposes; a withdrawal-and-rejoin does not.
- Aadhaar-linked claims bypass employer attestation entirely.

## Corrections

Not independently researched in this pass; a claim rejection/resubmission process was not addressed in the sources consulted.

## Consequences

- TDS deduction as above if the withdrawal is premature and exceeds ₹50,000.
- Delayed claim processing beyond the 20-day statutory window would presumably trigger some escalation/grievance mechanism, but no source consulted specifically detailed this.

## Reconciliation

Employee should reconcile the settled amount against their EPF passbook figures; no formal reconciliation statement beyond the passbook itself was identified.

## Professional Escalation

Per `CLAUDE.md` §13:
- Establishment closure and its EPF-specific deregistration implications (flagged as a genuine current gap in this research).
- Disputed claim rejections or delays beyond the statutory timeline.
- Complex multi-employer service-continuity determinations for the 5-year tax-exemption test.
- TDS-exemption declaration strategy for large pre-5-year withdrawals.

## Sources

`../../01_raw_sources/payroll/epf_final_settlement_transfer_withdrawal/SOURCES.md` (3 official/T1–T2, 9 secondary T3–T5; 12 total).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The employer-exit/establishment-closure EPF workflow is an explicitly flagged, unresolved gap rather than a silently assumed process.

## Open Questions

1. **The EPF-specific compliance workflow when an establishment itself closes** (as distinct from an individual employee's exit) — not addressed in any source consulted; the single most significant open item in this file.
2. The exact successor form number/name (if any) for the historical Form 13/5/10 under the 2026 Scheme's own paragraph numbering, beyond the general "Composite Claim Form" description.
3. Whether the pre-2026 Scheme's purpose-specific partial-withdrawal percentages continue to apply within the new consolidated 75%/25% Paragraph 46 structure, or have been replaced wholesale.
4. Whether the 5-day/20-day claim timeline applies uniformly across transfer, partial-withdrawal, and final-settlement claim types.
5. The claim-rejection/resubmission process, if any.
