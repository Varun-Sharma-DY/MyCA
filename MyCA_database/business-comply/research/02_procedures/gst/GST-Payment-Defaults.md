# GST Interest, Late Fee, Penalty & Payment Defaults

Built from `../../02_extracted_knowledge/gst/payment_defaults.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

This is a **synthesis/orchestration procedure**, not a re-research of interest, DRC-03, or demand mechanics — all fully documented elsewhere (`../GST-Rule-88B-Interest.md`, `../GST-Payment-and-Ledgers.md`, `../GST-Demand-Adjudication-Recovery.md`) and cross-referenced, not duplicated. Its purpose is the **three-tier routing logic** — distinguishing automatic/computational liability, voluntary correction, and departmental demand — that no existing procedure currently provides as a single coherent lifecycle view.

## Procedure Metadata

- **Procedure ID:** PROC-GST-053 (new)
- **Procedure name:** GST Interest, Late Fee, Penalty & Payment Defaults
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal; jurisdictional proper officer (tier c).

## WHAT / WHY

The complete lifecycle of a GST payment/filing default — from the moment a deadline is missed (automatic late fee/interest), through the taxpayer's opportunity to self-correct (DRC-03), to eventual departmental demand if left unresolved. Exists to give MyCA users a clear picture of where they stand and what their best next action is, at any point in that lifecycle.

## WHEN (Trigger)

Any missed GST deadline or unpaid liability.

## WHAT INFORMATION IS REQUIRED

- The specific missed deadline and days elapsed.
- Whether tax remains unpaid (interest) in addition to the return being late (late fee) — both can apply independently.
- Whether an SCN has issued (determines whether tier (b) voluntary correction is still available at reduced penalty, or whether the matter has moved to tier (c)).

## WHAT DOCUMENTS ARE REQUIRED

DRC-03 (tier b, cross-referenced to `../GST-Payment-and-Ledgers.md`); DRC-01/DRC-06/DRC-07 (tier c, cross-referenced to `../GST-Demand-Adjudication-Recovery.md`).

## HOW — The Three-Tier Routing Logic

1. **Deadline missed** → late fee (Section 47: ₹50/day standard, ₹20/day nil returns, turnover-tiered caps ₹2,000/₹5,000/₹10,000, cash-only payment) begins accruing automatically; interest (Rule 88B, `../GST-Rule-88B-Interest.md`) accrues independently and simultaneously if tax remains unpaid.
2. **Taxpayer becomes aware** → self-correct via **DRC-03** before an SCN, or within 30 days of one — this is always the lower-cost path, materially reducing Section 73/74/74A penalty exposure (potentially to zero, non-fraud cases).
3. **If unaddressed, department identifies the discrepancy** → informal pre-notice (DRC-01A or ASMT-10 scrutiny, `../GST-Assessment-Scrutiny.md`) — still an opportunity to resolve via DRC-03.
4. **If still unaddressed** → formal **SCN (DRC-01)** issues — the matter is now fully in tier (c), governed by `../GST-Demand-Adjudication-Recovery.md`'s full process.

## WHERE

GST Portal (gst.gov.in) — late fee/interest auto-computed at filing/payment; DRC-03 filed via Services → User Services → My Applications.

## WHAT HAPPENS AFTER

Tier (a)/(b) resolution closes the matter with minimal-to-no penalty exposure. Tier (c) proceeds through the full demand/appeal lifecycle already documented.

## WHAT IF SOMETHING GOES WRONG

- **Ignoring an accruing tier (a) liability**: risk of escalation to tier (c) with full penalty exposure.
- **Waiting past the 30-day post-SCN window to voluntarily pay**: loses the reduced-penalty benefit.
- **Treating a genuine timing/reconciliation difference as requiring DRC-03**: unnecessary voluntary payment where the underlying position may actually be correct — professional review first is advisable.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any matter that has reached tier (c) — full escalation to the professional-judgment guidance already documented in `../GST-Demand-Adjudication-Recovery.md` and `../GST-Offences-Penalties-Prosecution.md`.
- Determining whether a discrepancy is genuine or a reconciliation artifact before deciding to self-correct.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Late-fee computation (given days late, return type, turnover tier) | AUTOMATABLE | Direct arithmetic against the Section 47 table. |
| Interest computation | AUTOMATABLE, given correct Rule 88B routing | Cross-referenced to `../GST-Rule-88B-Interest.md`. |
| Tier classification (a/b/c) for a given default | AUTOMATABLE, given SCN-issuance status | Deterministic once it's known whether an SCN has issued. |
| Surfacing the DRC-03 option and its benefit at the right moment | AUTOMATABLE | A genuine, high-value proactive-alert opportunity. |
| Discrepancy-genuineness determination | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically resolvable from transaction data alone. |

## MyCA Applicability Connection

### Applicability level

**Hybrid — event-level trigger (a missed deadline) with a computational core (interest/late-fee arithmetic) and a time-sensitive routing state (which tier the taxpayer is currently in)**. This is the first procedure in this project explicitly designed as an **orchestration layer** over several already-researched procedures, rather than documenting new substantive law itself.

### Genuine gaps discovered

1. **No structure currently tracks "which tier a given default is in" as a first-class state** — every existing procedure documents its own piece (late fee, interest, DRC-03, demand) but nothing currently models the transition logic between them. This is the clearest architectural gap this procedure surfaces: a default's tier is itself a piece of state MyCA needs to track and update over time (a≥b≥c is a one-way ratchet within a single default's lifecycle, absent successful voluntary resolution).
2. **Confirms the value of an orchestration-layer procedure type** distinct from both substantive-law procedures and single-mechanism computational procedures (like `../GST-Rule-88B-Interest.md`) — worth recognizing as a third procedure archetype in this project going forward, alongside "substantive law" and "computational engine."
3. **No BP question or structure captures a business's overall "compliance health" state** (how many open tier-a defaults exist, their aggregate age) — a genuinely valuable dashboard-level data aggregation this procedure's routing logic depends on being fed by.

## Sources

`../../01_raw_sources/gst/payment_defaults/SOURCES.md` (14 sources: 4 official/T1–T2, 10 secondary T3–T5, plus cross-referenced source bases of three already-researched procedures).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (2 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; Section 47's general framework is long-standing, with per-return-specific figures already tracked in each return's own procedure file.
