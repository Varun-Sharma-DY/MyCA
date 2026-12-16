# CMP-08 (Statement for Payment of Self-Assessed Tax, Composition Taxpayers)

Built from `../../02_extracted_knowledge/gst/cmp_08.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

**CMP-08 is the QUARTERLY payment statement; GSTR-4 is the ANNUAL return.** Every composition taxpayer files both — they are not alternatives. This procedure documents CMP-08 specifically; full composition-scheme eligibility/threshold detail already lives in `../gstr_4.md` and is cross-referenced, not duplicated, here.

## Procedure Metadata

- **Procedure ID:** PROC-GST-019 (new)
- **Procedure name:** CMP-08 — Statement for Payment of Self-Assessed Tax
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is CMP-08:** The quarterly statement every Composition Scheme taxpayer must file, declaring self-assessed tax on outward supplies and reverse-charge-liable inward supplies for the quarter, and serving simultaneously as the payment challan for that liability.
- **WHO it applies to:** Every registered person under the Composition Scheme for any part of the relevant quarter — same population as `../gstr_4.md`'s composition-eligibility rules (current thresholds: ₹1.5cr goods/regular states, ₹75L special-category states, ₹50L services sub-scheme).
- **WHO it does NOT apply to:** Non-composition taxpayers (file GSTR-3B instead — a structurally different mechanism, not a CMP-08 equivalent).
- **WHEN it applies:** Every quarter, for the duration of composition registration — mandatory even with NIL business activity.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` that hold composition-scheme registration.

## Legal Basis

Section 10, CGST Act, 2017 (Composition Scheme — full detail in `../gstr_4.md`); Rule 62, CGST Rules, 2017 (CMP-08/GSTR-4 form and manner). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/cmp_08.md`.

## Frequency

**Quarterly** — four times per financial year.

## Deadline

**18th day of the month succeeding the quarter.** No current-vs-historical due-date change identified in this pass.

## Tax Calculation — Rates by Category [CURRENT]

- Manufacturers/traders: **1%** (0.5% CGST + 0.5% SGST).
- Restaurants not serving alcohol: **5%** (2.5% + 2.5%).
- Service providers/mixed suppliers (₹50L Section 10(2A) sub-scheme): **6%** (3% + 3%).

## Supplies Covered / Reverse Charge

- Outward supplies taxed at the applicable composition rate on turnover (not invoice-wise).
- **Reverse-charge-liable inward supplies** — composition status does not exempt a taxpayer from RCM obligations; this tax is self-assessed and paid through CMP-08.

## Prerequisites

- **Prerequisites:** Valid Composition Scheme registration for the relevant quarter.
- **Required registrations:** GST Registration under the Composition Scheme (`../../02_procedures/gst/GST-Registration.md`).

## Required Information

Outward-supply turnover for the quarter; reverse-charge-liable inward-supply tax; interest payable on any shortfall; negative-liability adjustment carried forward from the previous quarter.

## Required Documents / Records

Underlying sales records supporting declared turnover (composition taxpayers keep simplified records, consistent with the scheme's design).

## Payment Mechanism

**Cash only, via the Electronic Cash Ledger** — composition taxpayers have no ITC to offset against, since they cannot claim it.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm composition registration is valid for the quarter.

### Step 2
Compute quarterly outward-supply turnover and applicable composition-rate tax.

### Step 3
Compute reverse-charge-liable tax on applicable inward supplies.

### Step 4
Apply any negative-liability adjustment carried forward from the previous quarter.

### Step 5
Pay the net liability via the Electronic Cash Ledger.

### Step 6
File CMP-08; verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Verification

DSC (PAN-based Class II/III only) or EVC (OTP to the registered authorized signatory).

## Records / Acknowledgement

ARN generated on filing, with SMS/email confirmation.

## Amendments / Corrections

**No amendment/revision mechanism for a filed CMP-08 was found in this pass** — `REQUIRES VERIFICATION` rather than assumed either way.

## Negative Liability Statement

Where a quarter's net CMP-08 liability computes as negative (typically credit notes exceeding outward-supply value), the excess is **not refunded** — it is recorded on the portal's Negative Liability Statement and **automatically carried forward** to the next quarter's CMP-08. CMP-08 is where this negative liability **arises and carries forward quarter-to-quarter**; GSTR-4 (`../gstr_4.md`) is where the year's cumulative CMP-08 figures are **reconciled** at year-end. Full mechanism detail lives in `../gstr_4.md`, not duplicated here.

## Penalties / Consequences — Late Fee, Interest

- **[CURRENT]** ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹5,000** — note this cap differs from GSTR-4's own liability-bearing cap (₹2,000, per `../gstr_4.md`); the two returns carry separately-stated caps, not one shared figure.
- **Interest:** 18% per annum on the tax liability, in addition to the late fee.
- Downstream consequences beyond late fee/interest (e.g., any blocking mechanism) not independently identified — flagged as an open question.

## Relationship with GSTR-4

**Interdependent and sequential**: all four CMP-08 statements for a financial year must be filed and accepted before GSTR-4 for that year can be submitted (a hard portal precondition, documented from the GSTR-4 side in `../gstr_4.md`). GSTR-4's Table 6 auto-populates from the year's four CMP-08 filings.

## Relationship with GSTR-3B

**None** — composition taxpayers do not file GSTR-3B at all. Stated explicitly because CMP-08 might otherwise be mistaken for "the composition equivalent of GSTR-3B" — it is closer to a combined summary-return-and-challan specific to composition's own simplified design.

## Special Cases

Mid-quarter composition opt-in/opt-out (transition mechanics not independently detailed, same open question as `../gstr_4.md`); reverse-charge liability in an otherwise-NIL-turnover quarter; negative-liability carry-forward.

## Common Errors

DSC/EVC technical issues (outdated signer software, OTP-delivery failures); portal error "RET00009" (resolved by clearing browser cache); negative-liability-statement confusion (cross-reference `../gstr_4.md`).

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any negative-liability-statement discrepancy that fails to auto-adjust correctly.
- Reverse-charge liability determination where inward-supply records are incomplete.
- Confirming whether/how a filed CMP-08 can be corrected, given no mechanism was found in this pass.
- Mid-quarter composition opt-in/opt-out scenarios.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Composition-scheme registration status | BUSINESS PROFILE | `BP-202` already captures "Composition Scheme" as a GST registration category — same hook already used for GSTR-4. |
| Quarterly outward-supply turnover | DOCUMENT-DERIVABLE or AUTOMATABLE (from accounting/billing software) | Composition taxpayers keep simplified records; turnover-based (not invoice-rate-based) computation is comparatively simple to automate once turnover data is available. |
| Reverse-charge-liable inward supplies | DOCUMENT-DERIVABLE or MANUAL | Requires classifying which inward supplies attract RCM — a judgment task, not pure data entry. |
| Negative-liability-statement balance | AUTOMATABLE (portal-internal, GST-ecosystem-side) | Not a MyCA-side data requirement to generate — only to read back. |

**What MyCA would need to know to eventually support this procedure:** (1) confirmed, current composition registration status; (2) reliable quarterly turnover figures; (3) a mechanism to flag reverse-charge-liable inward supplies specifically (this data need is shared with GSTR-4's own reverse-charge reporting, `../gstr_4.md`).

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Composition taxpayer status

`BP-202` directly captures this, the same hook already documented for GSTR-4 in `../gstr_4.md`'s own Applicability Connection section.

### Applicability level

**Business-level (composition status) combined with periodic-event-level (quarterly filing obligation once composition status is established)** — the same characterization already given to GSTR-4, since CMP-08 and GSTR-4 share their underlying applicability gate entirely; only the filing cadence differs.

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated CMP-08 rule exists in `01_applicability/APPLICABILITY_RULES.md`**, separate from the already-noted absence of a GSTR-4 rule — the same underlying gap (`BP-202` gates registration but no rule connects it to either return-filing procedure) now confirmed a second time for CMP-08 specifically.
2. **The same `BP-012`-turnover-reused-across-different-thresholds gap already flagged in `../gstr_4.md`** applies identically here, since CMP-08's rate determination depends on the same composition-category thresholds.
3. **No new gap distinct from GSTR-4's own findings was discovered for CMP-08** — this is itself a notable (if unremarkable) finding: CMP-08 and GSTR-4 are close enough in applicability structure that CMP-08 introduces no additional applicability-layer complexity beyond what GSTR-4 already surfaced.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/cmp_08/SOURCES.md` (35 sources: 3 official/T1–T2, 32 secondary T3–T5) and `../../02_extracted_knowledge/gst/cmp_08.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. Due date, late-fee structure, and composition rates were all consistently corroborated with no genuine disagreement found. Several claims flagged `REQUIRES VERIFICATION` (amendment/correction mechanism, mid-quarter transition mechanics, downstream non-filing consequences). See `../../02_extracted_knowledge/gst/cmp_08.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; no single dominant recent notification identified for CMP-08's core mechanics in this pass.
