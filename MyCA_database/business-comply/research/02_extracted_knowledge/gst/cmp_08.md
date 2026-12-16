# CMP-08 (Statement for Payment of Self-Assessed Tax, Composition Taxpayers) — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/cmp_08/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ The single most important distinction before reading further

**CMP-08 is the QUARTERLY payment statement; GSTR-4 is the ANNUAL return.** They are not alternatives — every composition taxpayer files both. This exact relationship was already established in this project's prior GSTR-4 research (`../gstr_4.md`); this document is CMP-08's own dedicated extraction, not a duplicate of that research, but the two should be read together.

## Procedure

**CMP-08** is the **quarterly statement** every Composition Scheme (Section 10, CGST Act) taxpayer must file, declaring self-assessed tax liability for the quarter (on outward supplies and reverse-charge-liable inward supplies) and simultaneously serving as the **payment challan** for that liability. `[4][7]`

## Legal Basis

- **Section 10, CGST Act, 2017** — the Composition Scheme itself (cross-reference `../gstr_4.md` for full detail — not duplicated here).
- **Rule 62, CGST Rules, 2017** — form and manner of submission of CMP-08 (statement) and GSTR-4 (return) by composition taxpayers. `[1]`

## WHAT CMP-08 Is — Statement AND Challan

CMP-08 serves a **dual function**: it is both the **declaration** of self-assessed tax for the quarter, and the **payment instrument** (challan) through which that tax is actually paid. `[4]` This dual nature distinguishes it from most other periodic filings in this project's research, which typically separate the declaration (return) from the payment step more explicitly.

## Applicability — WHO Must File

Every registered person under the **Composition Scheme** for any part of the relevant quarter — the same population already established for GSTR-4 in `../gstr_4.md` (composition-eligible entities under the current ₹1.5cr/₹75L/₹50L thresholds). CMP-08 is **mandatory even where there is no business activity in the quarter (NIL liability)**. `[4]`

## Trigger

Being registered under the Composition Scheme for any part of a quarter.

## Frequency

**Quarterly** — four times per financial year, distinct from GSTR-4's annual cadence.

## Deadline — Due Date

**18th day of the month succeeding the quarter.** `[1][6][15]` No current-vs-historical due-date change was identified for CMP-08 in this pass (contrast GSTR-4's own due-date history, already documented in `../gstr_4.md`) — CMP-08's 18th-of-next-month deadline appears to have remained stable since Rule 62's introduction.

## Tax Calculation — Rates by Category [CURRENT]

- **Manufacturers and traders:** **1%** of turnover (0.5% CGST + 0.5% SGST/UTGST). `[27][28][29]`
- **Restaurants not serving alcohol:** **5%** of turnover (2.5% CGST + 2.5% SGST/UTGST). `[27]`
- **Service providers / mixed suppliers** (under the separate Section 10(2A) ₹50 lakh scheme, already documented in `../gstr_4.md`): **6%** of turnover (3% CGST + 3% SGST/UTGST). `[27]`

These rates are corroborated across 4+ independent sources but were not independently cross-verified against the primary composition-rate notification in this pass — treated as `SUPPORTED`.

## Supplies Covered

- **Outward supplies** made during the quarter, taxed at the applicable composition rate on turnover (not invoice-wise/rate-wise like a regular taxpayer).
- **Inward supplies attracting reverse charge** — composition taxpayers must still self-assess and pay tax under reverse charge where applicable, despite being unable to claim ITC on it (same principle already documented for GSTR-4's Table 6 in `../gstr_4.md`).

## Reverse Charge Implications

Composition taxpayers remain liable for reverse-charge tax on applicable inward supplies (e.g., specified goods/services, or supplies from unregistered persons where RCM applies) — this liability is self-assessed and declared/paid through CMP-08 for the relevant quarter, consistent with the general reverse-charge principle that composition status does not exempt a taxpayer from RCM obligations.

## Prerequisites

Valid Composition Scheme registration for the relevant quarter (or part of it).

## Required Information

- Outward-supply turnover for the quarter, at the applicable composition rate.
- Reverse-charge-liable inward-supply tax.
- Interest payable, if any (on a previous period's shortfall).
- Adjustment of negative liability from the previous tax period (see below).

## Required Documents / Records

Underlying sales records sufficient to support the declared turnover — composition taxpayers keep simplified records relative to regular taxpayers, consistent with the scheme's compliance-reduction design (same principle already noted in `../gstr_4.md`).

## Payment Mechanism

**Cash only** — composition taxpayers cannot claim ITC, so there is no credit ledger to offset CMP-08 liability against; the entire declared amount must be paid via the Electronic Cash Ledger. `[13]` This mirrors the same cash-ledger-only principle already documented for GSTR-10 in `../gstr_10.md`, though for a structurally different reason there (GSTR-10 excludes ITC-ledger use by rule; CMP-08 excludes it because composition taxpayers structurally have no ITC to begin with).

## Negative Liability Statement — Cross-Reference

CMP-08 is the **origin point** of the negative-liability mechanism already documented in detail in `../gstr_4.md` — where credit notes/adjustments cause a quarter's net liability to compute as negative, the excess is **not refunded**, but recorded on the portal's Negative Liability Statement and **automatically carried forward** to offset the **next quarter's CMP-08 liability**, reflected in that quarter's "Adjustment of negative liability of previous tax period" field. `[16][18][19][20][21]` Full mechanism detail is documented in `../gstr_4.md` and not duplicated here — this document notes only that CMP-08 (not GSTR-4) is where the negative liability actually **arises and is carried forward quarter-to-quarter**; GSTR-4 is where the **year's cumulative CMP-08 figures are reconciled** at year-end.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm composition-scheme registration is valid for the quarter.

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

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as other GST returns researched in this project.

## Verification

DSC (only PAN-based Class II/III accepted) or EVC (OTP to the authorized signatory's registered mobile/email) — consistent with the verification pattern already documented for other GST filings in this project. `[35]`

## Records / Acknowledgement

An ARN is generated on successful filing, with SMS/email confirmation to the registered mobile/email. `[35]`

## Amendments / Corrections

**No amendment/revision mechanism for a filed CMP-08 was found in any source reviewed in this pass.** Sources describe the filing mechanics in detail but not a correction procedure for an already-submitted statement — flagged `REQUIRES VERIFICATION` rather than assumed either way (e.g., whether correction happens only via the next quarter's adjustment fields, or whether some other mechanism exists).

## Late Filing / Late Fee

### Current rule [CURRENT]
₹200 per day (₹100 CGST + ₹100 SGST) for every day of delay, capped at **₹5,000.** `[2][6]`

### Interest
**18% per annum** on the tax liability, in addition to the late fee. `[6]`

**Note the different late-fee cap from GSTR-4**: CMP-08's cap (₹5,000) is higher than GSTR-4's liability-bearing cap (₹2,000, per `../gstr_4.md`) — consistent with CMP-08 being a more frequent (quarterly) filing where a flat daily-rate structure would otherwise compound differently over a filing year; the two returns are governed by separately-stated cap figures, not a single shared cap.

## Consequences

Beyond late fee/interest, specific downstream consequences of late/non-filing (e.g., any blocking mechanism analogous to those documented for GSTR-1/E-Way Bill elsewhere in this project) were not independently identified for CMP-08 in this pass — flagged as an open question rather than assumed.

## Relationship with GSTR-4

CMP-08 (quarterly, payment-focused) and GSTR-4 (annual, reconciliation-focused) are sequential and interdependent: **all four CMP-08 statements for a financial year must be filed and accepted before GSTR-4 for that year can be submitted** — a hard portal precondition, already documented from the GSTR-4 side in `../gstr_4.md`. GSTR-4's Table 6 auto-populates from the year's four CMP-08 filings.

## Relationship with Composition Registration

CMP-08 applicability is entirely derivative of composition-registration status — a taxpayer who exits the composition scheme mid-quarter would file CMP-08 only for the composition-registered portion (exact mid-quarter transition mechanics not independently detailed in this pass, mirroring the same open question already flagged for GSTR-4's own mid-year transition scenario).

## Relationship with GSTR-3B

**None directly** — composition taxpayers do not file GSTR-3B at all (GSTR-3B is a regular-taxpayer return); CMP-08 is composition's own, structurally distinct quarterly-payment mechanism. This is a deliberate non-relationship worth stating explicitly, since a reader might otherwise assume CMP-08 is "the composition-taxpayer equivalent of GSTR-3B" — it is closer to being a combined summary-return-and-challan specific to the composition scheme's own simplified design.

## Special Cases

Mid-quarter opt-in/opt-out of composition scheme; reverse-charge-liable inward supplies in a quarter with otherwise-NIL outward turnover; negative-liability carry-forward across quarters.

## Common Errors

- **DSC/EVC technical issues** — outdated signer software, or OTP-delivery failures to the registered mobile/email. `[35]`
- **Portal error "RET00009"** — a documented technical-glitch error code, resolved by clearing browser cache and retrying. `[35]`
- Negative-liability-statement confusion (cross-reference `../gstr_4.md`'s own common-error documentation of this mechanism).

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any negative-liability-statement discrepancy that fails to auto-adjust correctly.
- Reverse-charge liability determination where inward-supply records are incomplete.
- Confirming whether/how a filed CMP-08 can be corrected, given no mechanism was found in this pass.
- Mid-quarter composition opt-in/opt-out scenarios.

## Sources

See `../../01_raw_sources/gst/cmp_08/SOURCES.md` — 35 sources total (3 official/T1–T2, 32 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. CMP-08's due date, late-fee structure, and composition rates were all consistently corroborated across multiple independent sources with no genuine disagreement found. Several claims flagged `REQUIRES VERIFICATION` (amendment/correction mechanism, mid-quarter transition mechanics, downstream non-filing consequences beyond late fee/interest).

## Open Questions

1. **Whether any amendment/correction mechanism exists for a filed CMP-08** — not found in any source reviewed.
2. **Mid-quarter composition opt-in/opt-out mechanics** — same open question already flagged for GSTR-4.
3. **Downstream consequences of CMP-08 non-filing beyond late fee/interest** (e.g., any blocking mechanism) — not independently identified.
4. **Exact primary-notification anchor for the 1%/5%/6% composition rates** — well-corroborated across secondary sources, not independently verified against primary notification text.
