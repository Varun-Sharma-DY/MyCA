# Refund of Excess TDS/TCS: Deductor-Side (Form 26B/139) & Deductee-Side Mechanisms — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/refund_excess_tds_tcs/SOURCES.md`. Fills a gap unaddressed by `../interest_penalties_defaults.md` (which covers under-deduction/default consequences) and `../tds_returns_certificates.md` (which documents the tax-credit record but not the refund mechanism).

## ⚠️ Two Genuinely Different Refund Populations — Do Not Conflate

| | Deductor-side | Deductee-side |
|---|---|---|
| Who claims | The **company/person who deducted/deposited** TDS in excess (e.g., duplicate challan) | The **taxpayer whose TDS/TCS was correctly deducted** but who has no offsetting liability |
| Mechanism | **TRACES "Request for Refund" / Form 26B** | Their **own income-tax return**, using the Form 26AS/AIS credit |
| Interest basis | From the **date of filing the Form 26B claim** (not the original deposit date) | **Section 244A**, 6% p.a., if delayed beyond 3 months from the relevant assessment year's end |

## Legal Basis

TRACES-administered deductor-side refund process (Form 26B); **Section 244A** (deductee-side refund interest); Sections 237/239 (general refund provisions, not substantively researched here).

## Deductor-Side Refund — Form 26B (Current)

1. Submit a **"Request for Refund"** on TRACES.
2. **Form 26B** is generated as the **acknowledgement receipt**, to be submitted **within 14 days** to the Assessing Officer with supporting documents.
3. Track status via **"Track Refund Request"** under TRACES's **"Statements/Payments"** tab.
4. **Interest runs from the date the Form 26B claim is filed — not from the original excess-deposit date** — until the refund is granted. This timing detail is easily missed and materially affects the interest amount for any claim filed long after the original over-deposit.
5. **Refunds exceeding ₹1 lakh or ₹10 lakh require prior approval** from the Additional Commissioner or Commissioner respectively — the exact mapping between the two figures and the two approval levels was **not precisely reconciled** in this pass.

## ⚠️ "Form 139" — a Single-Sourced Renumbering Claim With a Naming-Collision Risk

One source states Form 26B is renumbered to **"Form 139"** under the new Act. **This is single-sourced and not independently corroborated.** Separately — purely as a clarity note, not a substantive conflict — "Form 139" as a label risks being confused with the **income-tax-return forms family**, since ITR filings are governed by **Section 139** under the 1961-Act numbering convention. **MyCA must never conflate a "Form 139" refund-acknowledgement document with an income-tax return.**

## Deductee-Side Refund — Section 244A (Current)

Claimed through the taxpayer's **own income-tax return**, drawing on the TDS/TCS credit reflected in **Form 26AS/AIS** (`../tds_returns_certificates.md`'s already-documented reconciliation framework). **Interest at 6% per annum** applies **from the date of payment to the date of refund**, where the refund is **delayed beyond 3 months from the end of the relevant assessment year**.

## Dependencies on Other Procedures

- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — the Form 26AS/AIS credit record underlying the deductee-side claim, and the correction-statement mechanism that may be a prerequisite if the excess arose from a filing error.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — the mirror-image scenario (under-deduction/default) this file's over-deduction/refund scenario complements.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any large-value deductor-side refund claim, particularly given the Additional Commissioner/Commissioner approval layer.
- Refund claims where a TDS assessment/demand proceeding is already underway (case law suggests this can complicate a Form 26B claim).
- Section 244A interest computation disputes.

## Sources

See `../../01_raw_sources/tds_tcs/refund_excess_tds_tcs/SOURCES.md` (13 sources: 6 official/T1–T2 including one official TRACES FAQ page, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Form 26B process, the interest-timing rule (from claim-filing date, not deposit date), and Section 244A's 6%/3-month structure are well-corroborated. The approval-threshold split and the "Form 139" renumbering are single-sourced/imprecisely stated. No conflict logged.

## Open Questions

1. The precise ₹1 lakh/₹10 lakh approval-authority threshold mapping.
2. Whether Form 26B is genuinely renumbered to "Form 139" — single-sourced, unconfirmed.
3. Sections 237/239's detailed current mechanics.
4. Whether a Form 26B claim can be filed once a TDS assessment/demand is already underway.
5. Form 26QB's own refund mechanism, as possibly distinct from the general Form 26B process.
