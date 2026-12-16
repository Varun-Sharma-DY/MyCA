# GST Interest, Late Fee, Penalty & Payment Defaults — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/payment_defaults/SOURCES.md`.

## ⚠️ What This File Is and Isn't

This is a **deliberately synthesizing, orchestration-level document**, not a from-scratch re-research of any single mechanism. Interest (`../rule_88b_interest.md`, `../payment_and_ledgers.md`), DRC-03 voluntary payment (`../payment_and_ledgers.md`), and formal demand escalation (`../demand_adjudication_recovery.md`) are all already fully researched elsewhere in this project and are cross-referenced here, not duplicated. This file's genuinely new content is: (1) the general Section 47 late-fee framework, never previously given dedicated treatment, and (2) the **three-tier routing logic** that classifies any given GST payment/filing default into the correct response track — the thing no existing procedure currently provides as a single coherent view.

## Legal Basis

CGST Act, 2017 — **Section 47** (late fee, new dedicated treatment in this file), **Section 50 + Rule 88B** (interest, cross-referenced), **Section 73/74/74A** (formal demand, cross-referenced). CGST Rules — DRC-03 mechanics (cross-referenced).

## The Three Tiers (Task-Required Distinction)

| Tier | Nature | Who acts | Governing mechanism |
|---|---|---|---|
| **(a) Automatic/computational liability** | Arises mechanically from a missed deadline or unpaid amount — no department action needed to trigger it | System-computed; taxpayer simply owes it | Section 47 late fee (below) + Section 50/Rule 88B interest (`../rule_88b_interest.md`) |
| **(b) Taxpayer-initiated voluntary correction** | The taxpayer discovers and self-corrects an error or shortfall before (or shortly after) department intervention | Taxpayer-initiated | DRC-03 (`../payment_and_ledgers.md`) — pre-SCN or within 30 days of one, materially reducing Section 73/74/74A penalty exposure |
| **(c) Departmental demand/penalty** | The department has identified and formally pursued a discrepancy through adjudication | Department-initiated, taxpayer responds | Section 73/74/74A demand process, DRC-01 through DRC-07 (`../demand_adjudication_recovery.md`); Section 122/125 penalties (`../offences_penalties_prosecution.md`) |

**The critical practical insight**: these three tiers are **sequential, not alternative** — a single default typically starts in tier (a) (interest/late fee accrue automatically the moment a deadline is missed), can be resolved by the taxpayer moving into tier (b) (voluntary correction, cutting off further escalation and materially reducing penalty exposure), or — if left unaddressed — eventually escalates into tier (c) (formal demand, now with full penalty exposure and department-driven process). MyCA's value is helping a user recognize **which tier they're currently in** and understand that **acting in tier (a)/(b) is always preferable to waiting for tier (c)**.

## Tier (a) — Section 47 Late Fee (General Framework)

- **Standard rate**: ₹50/day (₹25 CGST + ₹25 SGST) for a delayed return, accruing from the day after the due date.
- **Nil returns**: ₹20/day (₹10 CGST + ₹10 SGST) — a lower rate for a return with no substantive transactions to report.
- **Turnover-tiered maximum caps**: ₹2,000 (turnover up to ₹1.5 crore), ₹5,000 (₹1.5 crore–₹5 crore), ₹10,000 (above ₹5 crore) — for a standard (non-nil) return; a nil return's cap is ₹500.
- **Payment method**: late fee must be paid **in cash only** — ITC in the Electronic Credit Ledger **cannot** be used to discharge it (consistent with the general principle, already documented in `../payment_and_ledgers.md`, that certain liability categories are cash-only).
- **Per-return variation**: while the above is the general Section 47 framework, **individual returns can carry different figures** — e.g., GSTR-8's late fee is already documented (in `../tcs_compliance.md`) as capped at ₹10,000 rather than the general ₹5,000/₹2,000 tiers; each return's own procedure file remains the authoritative source for its specific figure, cross-referenced rather than overridden by this general framework.
- **Distinct from interest**: late fee is a **flat, transaction-value-independent** charge tied purely to filing delay; interest (Rule 88B, `../rule_88b_interest.md`) is **amount-and-time-dependent**, tied to the actual unpaid tax. **The two accrue independently and simultaneously** for a late-filed return with unpaid tax — a taxpayer can owe both at once, computed on entirely different bases.

## Tier (b) — Voluntary Correction (Cross-Referenced)

Fully documented in `../payment_and_ledgers.md`'s DRC-03 section — restated here only for its role in this file's routing logic: paying via DRC-03 **before** an SCN, or **within 30 days** of one, can reduce Section 73/74/74A penalty exposure to **zero** in non-fraud cases. This is the single most valuable action a taxpayer can take once a default is identified but before formal demand proceedings begin — MyCA should actively surface this option whenever a computational default (tier a) is detected, not simply report the liability.

## Tier (c) — Departmental Demand/Penalty (Cross-Referenced)

Fully documented in `../demand_adjudication_recovery.md` (the DRC-01A→DRC-01→DRC-06→DRC-07 sequence, Section 73/74/74A penalty tiers) and `../offences_penalties_prosecution.md` (Section 122/125 civil penalties, and the more severe Section 129/130/132 tracks for serious cases) — not re-derived here. This file's role is only to mark the **boundary**: once a formal SCN issues, the taxpayer has moved out of tiers (a)/(b) and into a process requiring the professional-judgment-heavy handling already documented in those two files.

## The Complete Default Lifecycle (Task-Required Synthesis)

1. **Deadline missed** → late fee (Section 47) begins accruing automatically; if tax also remains unpaid, interest (Rule 88B) begins accruing simultaneously and independently.
2. **Taxpayer becomes aware** (self-discovery, reconciliation, or informal prompt) → option to self-correct via **DRC-03** (tier b) — the earlier this happens, the lower the ultimate penalty exposure.
3. **If unaddressed and the department identifies the discrepancy** → **DRC-01A** (informal pre-notice) may issue first (cross-referenced to `../GST-Assessment-Scrutiny.md`'s ASMT-10 scrutiny pathway, or directly to `../demand_adjudication_recovery.md`'s DRC-01A) — still an opportunity to resolve via DRC-03 at reduced penalty.
4. **If still unaddressed** → formal **SCN (DRC-01)** issues, moving the matter fully into tier (c) — `../demand_adjudication_recovery.md`'s full process now governs, including the higher penalty tiers.

## What MyCA Can Automate vs. What Requires Review (Task-Required)

| Function | Classification |
|---|---|
| Detecting a missed deadline and computing accruing late fee | AUTOMATABLE |
| Computing accruing interest (via Rule 88B routing, `../rule_88b_interest.md`) | AUTOMATABLE, given correct sub-rule classification |
| Alerting the user to the DRC-03 voluntary-correction option and its penalty-reduction benefit | AUTOMATABLE |
| Preparing DRC-03 data for the user's review | AUTOMATABLE for data population; USER CONFIRMATION REQUIRED for submission |
| Determining whether a specific discrepancy is genuine vs. a timing/reconciliation artifact | PROFESSIONAL JUDGMENT REQUIRED |
| Any response once a formal SCN (DRC-01) has issued | PROFESSIONAL JUDGMENT REQUIRED — outside MyCA's self-service scope, per `../demand_adjudication_recovery.md`'s own escalation findings |

## Dependencies on Other GST Procedures

- **GST Rule 88B Interest Computation** (`../rule_88b_interest.md`, researched in this same task) — the interest-computation engine feeding tier (a).
- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — DRC-03 mechanics feeding tier (b).
- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`) — the full tier (c) process.
- **GST Offences, Penalties & Prosecution** (`../offences_penalties_prosecution.md`) — the penalty structures applicable within tier (c), and the more severe tracks for serious cases.
- **GST Assessment & Scrutiny** (`../assessment_scrutiny.md`) — the ASMT-10 scrutiny pathway as an alternative route into awareness of a discrepancy, parallel to DRC-01A.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any scenario that has reached tier (c) — cross-referenced in full to the professional-escalation guidance already documented in `../demand_adjudication_recovery.md` and `../offences_penalties_prosecution.md`.
- Determining whether a specific discrepancy justifies immediate voluntary correction or warrants further internal investigation first.
- Any dispute over the correct interest sub-rule classification (`../rule_88b_interest.md`'s own escalation guidance).

## Sources

See `../../01_raw_sources/gst/payment_defaults/SOURCES.md` (14 sources: 4 official/T1–T2, 10 secondary T3–T5) — a synthesis document drawing additionally on the already-cited source bases of `../rule_88b_interest.md`, `../payment_and_ledgers.md`, and `../demand_adjudication_recovery.md`.

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 47 general framework is well-corroborated. No conflict logged.

## Open Questions

1. Whether every GST return type follows the general Section 47 rate/cap structure, or whether more returns beyond the already-confirmed GSTR-8 exception carry different figures — not exhaustively reconciled across every return in this pass.
2. Whether any Section 47 amendment has occurred within the 2024-2026 window beyond what's already reflected in per-return figures already documented elsewhere in this project.
