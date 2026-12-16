# GST TDS Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/tds_compliance/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 51** (deduction of TDS: sub-sections cover the deduction obligation, rate, threshold, certificate requirement (51(7)), and interest on late deposit (51(8))). **Section 54** (refund, applied to excess/erroneous TDS). Cross-referenced in full to `../gstr_7.md` (`PROC-GST-015`) for the GSTR-7 return-filing mechanics themselves.

## ⚠️ GST TDS Is Not Income Tax TDS — Restated and Extended

`../gstr_7.md` already establishes the core distinction (different statutes, different deductor populations, a single payment can attract both simultaneously). This file extends that distinction with the specific angle MyCA needs: **what information about both parties determines whether GST TDS applies** — since GST TDS (unlike Income Tax TDS) is **not** a function of the recipient's own income/turnover, but almost entirely a function of the **deductor's own institutional category** (government/PSU/notified status) plus a simple per-contract value threshold.

## What MyCA Needs to Know About Both Parties (Task-Required)

| Fact needed | About which party | Why it matters |
|---|---|---|
| Is the **payer** a notified deductor category (government department, local authority, governmental agency, ≥51%-government-equity PSU, or other Central-Government-notified entity)? | Payer (deductor) | This is the **entire gate** — an ordinary private business, however large, is essentially never a GST TDS deductor |
| Is the **supplier** GST-registered? | Supplier (deductee) | TDS does not apply to payments to unregistered suppliers |
| Is the single contract value **> ₹2.5 lakh**, excluding GST? | The transaction itself | Below this, no deduction obligation regardless of deductor status |
| Is the supply exempt/non-taxable, or from a composition-scheme supplier? | The supply itself | Both are excluded from TDS |
| Is this a reverse-charge supply? | The supply itself | Excluded — TDS and RCM do not stack on the same supply |

## TDS Rate and Computation (Cross-Checked, Consistent with `../gstr_7.md`)

- **1% CGST + 1% SGST/UTGST** for intra-state payments; **2% IGST** for inter-state payments — deducted on the **taxable value only** (excluding the GST component shown on the invoice).

## The Certificate — Form GSTR-7A

- **System-generated**, not separately filed by the deductor or deductee — it becomes available automatically once the deductor files GSTR-7 **and** the deductee accepts the corresponding TDS details on the portal.
- Functions as the deductee's formal proof of TDS deducted, analogous in spirit (though mechanically different) to an Income Tax TDS certificate (Form 16A) — this parallel is a useful one for MyCA's user-facing explanation, while keeping the two systems' actual mechanics clearly distinct.
- `REQUIRES VERIFICATION` — the exact prescribed timeframe for certificate availability (older sources cite a 5-day manual-issuance rule that may have been superseded by the current auto-generated-on-acceptance mechanism).

## Deductee-Side Credit — Electronic Cash Ledger

- TDS deducted and deposited by the deductor is credited to the **deductee's (supplier's) Electronic Cash Ledger** — but **only after the deductee actively accepts** the TDS details via the "TDS/TCS Credit Received" facility on the GST Portal (the identical mechanism already documented for TCS credit in `../eco_compliance.md` — TDS and TCS credit acceptance share the same portal workflow, differing only in which section of law generated the credit).
- Once accepted and credited, the amount is ordinary cash-ledger balance, usable against the deductee's own output tax liability like any other cash deposit.

## Corrections and Amendments — A Genuine Constraint

- **Once a deductee has accepted TDS details in a given GSTR-7 filing, that period's GSTR-7 cannot be amended** for that entry — this is a hard constraint, not a minor inconvenience.
- If the deductor made an error (wrong amount, wrong deductee) **and** the deductee has already accepted it, the correction must be made through a **subsequent period's** GSTR-7 return, not a retroactive amendment of the original filing.
- If the deductee has **not yet accepted** (or has rejected) the details, amendment of the original entry remains possible.

## Interest and Late Fee

- **Interest**: Section 50 interest (18% per annum, cross-referenced to `../payment_and_ledgers.md`) applies where TDS was deducted but **not deposited to the government on time** — i.e., the interest exposure is on late *deposit*, not on the deduction itself.
- **Late fee** (for late GSTR-7 filing): ₹200/day (₹100 CGST + ₹100 SGST), capped at ₹5,000 — cross-referenced to `../gstr_7.md` for full confirmation, restated here for completeness.

## Refund of Excess/Erroneous TDS

- Governed by the **general Section 54 refund framework** (cross-referenced to `../gst_refunds.md`, not re-derived here).
- **Critical limitation**: if the excess/erroneous TDS amount has **already been credited to the deductee's own Electronic Cash Ledger** (i.e., the deductee accepted it), it is **no longer refundable to the deductor** — the deductee simply holds that amount as usable cash-ledger balance instead. The refund route is only available for amounts that have **not** yet flowed through to a deductee's ledger.
- **Limitation period**: refund application within **2 years** from the relevant due date (either the deductor or deductee may apply, as eligible, depending on who ultimately bears the erroneous amount).

## Dependencies on Other GST Procedures

- **GSTR-7** (`../gstr_7.md`) — the deductor's own return-filing mechanics, fully documented there.
- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — Section 50 interest mechanics, Electronic Cash Ledger credit-acceptance workflow (shared structurally with TCS).
- **GST Refunds** (`../gst_refunds.md`) — the general Section 54 refund-application mechanics.
- **GST TCS Compliance** (`../tcs_compliance.md`, researched in this same task) — TDS and TCS share the same "TDS/TCS Credit Received" acceptance mechanism on the deductee/supplier side, though they arise from entirely separate legal bases (Section 51 vs. 52) and deductor/collector populations.
- **GST Registration** (`../gst_registration.md`) — TDS deductor registration is a distinct registration category, cross-referenced there.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific entity qualifies as a notified deductor (particularly the "≥51% government equity" and "other Central-Government-notified persons" categories, which can require case-specific verification) can require professional confirmation.
- Any correction scenario where a deductee has already accepted incorrect TDS details — the subsequent-period correction mechanics and any resulting refund-vs-adjustment decision benefit from professional guidance.
- Interest computation disputes on late-deposited TDS.

## Sources

See `../../01_raw_sources/gst/tds_compliance/SOURCES.md` (23 sources: 5 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 51 framework, rate, threshold, and GSTR-7A/credit-acceptance mechanics are well-corroborated, consistent with the already-researched `../gstr_7.md`. No conflict logged.

## Open Questions

1. The exact current prescribed timeframe for GSTR-7A certificate availability (possible supersession of an older 5-day manual rule by auto-generation) — `REQUIRES VERIFICATION`.
2. The precise statutory text of Section 51(7)/51(8) — assembled from secondary aggregation, not primary text.
3. Whether any Section 51 amendment has occurred specifically within the 2024-2026 window — no such amendment found in this pass, but not exhaustively confirmed as unchanged.
4. The complete, current list of "other Central-Government-notified persons/entities" as TDS deductors beyond the commonly-cited government/PSU categories.
