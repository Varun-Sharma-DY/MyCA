# LLP Audit — Extracted Knowledge

Sources: `../../01_raw_sources/llp/llp_audit/SOURCES.md` ([#]). Procedure `PROC-AUDIT-002`. Confidence: **SUPPORTED** (s.34 and Rule 24(1)–(8) full text opened); auditor removal/resignation mechanics `REQUIRES VERIFICATION`.

## What it is
The audit-of-accounts regime for a Limited Liability Partnership — a distinct compliance layer from `PROC-LLP-001`'s Form 8 filing, covering the **books-of-account content standard**, the **auditor-appointment mechanics**, and the **small-LLP audit exemption** under LLP Act s.34 and LLP Rules 2009 Rule 24.

## Books-of-account obligation (s.34(1); Rule 24(1)–(3)) [1][2]
- LLP must maintain proper books of account for each year of its existence, on cash or accrual basis, double-entry system, at its **registered office**, for a **prescribed retention period** — **8 years from the date the books are made** (Rule 24(3)).
- Books must **disclose with reasonable accuracy** the LLP's financial position at any time, and **enable** the designated partners to ensure the Statement of Account & Solvency (PROC-LLP-001) complies with the Act.
- Content must include: particulars of all money received/expended and the matters to which they relate; a record of assets and liabilities; statements of cost of goods purchased, inventories, work-in-progress, finished goods and cost of goods sold; and any other particulars the partners decide.

## Statement of Account & Solvency (s.34(2)–(3); Rule 24(4)–(7)) — cross-reference
Prepared within 6 months of FY-end, signed by designated partners, filed as **Form 8** with the Registrar within 30 days of the end of 6 months from FY-end (i.e., by 30 October for a 31 March year-end) — this filing mechanics layer is already fully documented in `PROC-LLP-001` and not repeated here.

## Audit requirement and exemption (s.34(4); Rule 24(8)) [1][2]
- LLP accounts **shall be audited** in accordance with the LLP Rules, **unless** the Central Government exempts a class of LLPs by Gazette notification.
- **Small-LLP exemption (Rule 24(8)):** an LLP whose turnover **does not exceed ₹40 lakh**, OR whose contribution **does not exceed ₹25 lakh**, in any financial year is **not required** to get its accounts audited.
- **Partner opt-in override:** if the partners of such a small LLP nonetheless **decide** to get the accounts audited, the audit must be conducted in accordance with the Rules (i.e., voluntary audit is permitted and, once chosen, must follow the same rules as a mandatory audit).

## Auditor appointment mechanics (Rule 24(9), as far as opened) [2]
- **First financial year:** designated partners may appoint the auditor **at any time before the end of the first financial year**.
- **Subsequent years:** appointment must be made **at least 30 days before the end of** each financial year (other than the first).
- Appointment is also used **to fill a casual vacancy** in the office of auditor, or to fill a vacancy caused by **removal** of an auditor. (The precise removal/resignation procedural mechanics beyond this reference were not independently extracted this pass — `REQUIRES VERIFICATION`.)

## Penalties [1]
| Default | LLP penalty | Designated-partner penalty |
|---|---|---|
| s.34(3) — Form 8 not filed | ₹100/day, capped **₹1,00,000** | ₹100/day, capped **₹50,000** per designated partner |
| s.34(1)/(2)/(4) — books/Statement-preparation/audit non-compliance | Fine **₹25,000 to ₹5,00,000** | Fine **₹10,000 to ₹1,00,000** per designated partner |

Note: these are the LLP Act's own penalty figures for the **underlying books/audit obligations**; PROC-LLP-001's ₹100/day late-fee figure for Form 8 itself is the Registrar-fee-schedule late fee, a distinct mechanism from the s.34(3) statutory penalty above — both may potentially apply, `REQUIRES VERIFICATION` for how they interact in practice.

## Interactions
`PROC-LLP-001` (Form 8 filing — the output the audit feeds into); `PROC-ACCT-001` (the parallel Companies Act s.128 books obligation, for contrast — LLPs are NOT subject to s.128, only to LLP Act s.34); `PROC-AUDIT-001` (Statutory Audit — Companies Act audit, a different regime for companies).

## Consequences
Failure to get accounts audited where required is an s.34(4) default, attracting the fine range above; failure extends to Form 8 filing risk, since the Statement of Account & Solvency (PROC-LLP-001) cannot properly reflect audited figures without a completed audit where one is mandatory.

## Professional boundary
The audit itself is, by statutory design, a Chartered Accountant's function; determining small-LLP exemption eligibility (turnover/contribution threshold check) is mechanical, but the audit engagement, auditor appointment documentation, and audit-report preparation require a CA.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** LLP's turnover (current FY); LLP's contribution amount; partner decision on voluntary audit (if below threshold); financial year (first vs. subsequent); auditor appointment date; casual-vacancy/removal event.
**CONDITIONS:** IF turnover ≤₹40 lakh AND contribution ≤₹25 lakh → audit exemption applies, unless partners opt in [2]. IF turnover >₹40 lakh OR contribution >₹25 lakh → audit mandatory [2]. IF first financial year → auditor may be appointed any time before FY-end [2]. IF subsequent financial year → auditor must be appointed ≥30 days before FY-end [2]. IF s.34(3) (Form 8) default → ₹100/day penalty, capped ₹1,00,000 (LLP) / ₹50,000 (per designated partner) [1]. IF s.34(1)/(2)/(4) default → fine ₹25,000–₹5,00,000 (LLP) / ₹10,000–₹1,00,000 (per designated partner) [1].
**OUTPUTS:** audit-applicability flag (small-LLP exemption test); auditor-appointment-deadline compliance-calendar trigger (30 days before FY-end for subsequent years); dual-penalty exposure flag (s.34(3) statutory penalty vs. Form 8 late fee).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| LLP turnover and contribution (current FY) | Small-LLP audit-exemption test | AUDIT-002, LLP-001 | Yes | **Yes** (₹40L/₹25L) | No | Yes (annual) |
| Auditor appointment date | 30-day-before-FY-end deadline (subsequent years) | AUDIT-002 | Yes | No | No | Yes (annual) |
| Partner opt-in-to-audit decision (small LLPs) | Voluntary-audit override | AUDIT-002 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Full Rule 24 text beyond sub-rule (9) (auditor removal/resignation procedural mechanics, audit-report content/format); interaction between the s.34(3) statutory penalty and PROC-LLP-001's ₹100/day Registrar late fee for the same Form 8 default; any post-2009 amendment to the ₹40 lakh/₹25 lakh thresholds.
