# GSTR-4 (Annual Return for Composition Taxpayers) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_4/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Three things to get right before reading further

1. **GSTR-4 is the ANNUAL return; CMP-08 is the QUARTERLY payment statement.** They are not alternatives — every composition taxpayer files both, and GSTR-4 reconciles the year's four CMP-08 payments against actual annual figures. `[15][16][20]`
2. **The modern (post-FY2019-20) GSTR-4 is an ANNUAL return.** GSTR-4 was historically a **quarterly** return (pre-FY2019-20); it was converted to an annual return, with the quarterly payment function split off into the newly-created CMP-08. Do not treat any pre-2019 description of GSTR-4 as describing the current form. `[15]`
3. **GSTR-4's current due date (30 June) is itself a recent change** — historical due date was 30 April; the extension to 30 June applies from FY2024-25 onwards, per Notification 12/2024-CT. Do not assume 30 April for any FY from 2024-25 onward.

## Procedure

**GSTR-4** is the **annual return** that every taxpayer registered under the GST **Composition Scheme** (Section 10, CGST Act) must file for each financial year, summarizing outward supplies, inward supplies (including reverse-charge liability), and the total tax paid during the year — reconciling the four quarterly CMP-08 self-assessed payments against the year's actual figures. `[7][15]`

## Legal Basis

- **Section 10, CGST Act, 2017** — the Composition Scheme itself (who may opt in, rate structure, conditions).
- **Rule 62, CGST Rules, 2017** — form and manner of submission of statement (CMP-08) and return (GSTR-4) by composition taxpayers. `[1]`
- **Notification No. 12/2024-Central Tax** — extended the GSTR-4 due date from 30 April to 30 June, effective from FY2024-25 onwards, per the 53rd GST Council Meeting (10 July 2024) recommendation. `[4][26][28][29]` — `SUPPORTED` (the notification's existence/number/date/effect is corroborated by 4 independent sources including a CA-authored one citing it directly; the CBIC gazette text itself was not independently fetched).
- **Section 10 amendment (Finance Act 2023)** — removed the prior bar on composition taxpayers supplying **goods** (not services) through e-commerce operators, for **intra-state** supply only, effective **1 October 2023**. `[45][46][47][48]` — the amendment's existence, scope (goods only, intra-state only), and effective date are corroborated by 4 independent sources; the precise anchoring notification number is less certain — see SOURCES.md limitation #3.

## Applicability — WHO Must File

### WHO it applies to
Every registered person who was under the **Composition Scheme** (Section 10) for any part of the relevant financial year must file GSTR-4 for that year — including a taxpayer who opted in or opted out partway through the year (for the portion of the year composition status applied). `[7][25]`

### Current composition-scheme eligibility thresholds [CURRENT]
- **₹1.5 crore** aggregate turnover — manufacturers and traders, in regular (non-special-category) states.
- **₹75 lakh** — manufacturers and traders, in special-category states (Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura, Himachal Pradesh, Uttarakhand). `[41][42][43][44]`
- **₹50 lakh** — a **separate** sub-scheme (Section 10(2A)) for **service providers** (and mixed suppliers), who are otherwise ineligible for the goods-based composition scheme. `[41]`

**Note on scope boundary:** this document treats the above as the current composition-eligibility figures as found in this pass; it does not re-verify them against `../gst_registration.md`'s own composition-related content (if any) or against a primary CGST notification, since that verification is out of this procedure's own scope — flagged as an internal cross-check to perform in a future verification pass.

### WHO does NOT file GSTR-4 (composition-ineligible or otherwise out of scope)
- **Non-Resident Taxable Persons** — ineligible for composition scheme; file GSTR-5 instead (`../gstr_5.md`).
- **Casual Taxable Persons** — ineligible for composition scheme.
- **Input Service Distributors (ISD)**.
- **TDS/TCS deductors and collectors under GST**.
- **OIDAR service providers** — file GSTR-5A instead (`../gstr_5a.md`).
- **Manufacturers of specified goods** (ice cream, pan masala, tobacco products) — statutorily barred from composition scheme regardless of turnover.
- **Inter-state suppliers of goods** (composition taxpayers may only supply intra-state, subject to the e-commerce-goods carve-out below).
- **E-commerce operators required to collect tax under Section 52** (the operator itself, not a supplier merely selling through one — see below). `[40][43]`

*(One lower-quality source claimed casual taxable persons file "GSTR-9A" as their annual return — this conflates casual-taxable-person obligations with the separate, and itself only partially-researched, composition-taxpayer annual-return history. This claim was **not used**; GSTR-9A's current status remains an open question carried over from `../gstr_9.md`'s own research, not resolved here.)*

### The e-commerce carve-out [CURRENT since 1 October 2023 — do not apply to periods before this date]
Composition taxpayers may now supply **goods** (not services) through an e-commerce operator, but **only for intra-state supply** — inter-state supply of goods through an e-commerce operator remains barred for composition taxpayers. This reverses a previously-absolute bar. `[45][46][47][48]`

## Trigger

Being registered under the Composition Scheme for any part of a financial year triggers the obligation to file GSTR-4 for that year, regardless of whether any business activity occurred (a NIL return is still required — see Deadline/Late Fee below).

## Frequency

**Annual** — one GSTR-4 per financial year, distinct from CMP-08's quarterly cadence.

## Deadline — Due Date

### Current rule [CURRENT, from FY2024-25 onwards]
**30 June** following the end of the relevant financial year. `[4][10][18][26][28][29][31]`

### Historical rule [HISTORICAL, up to and including FY2023-24]
**30 April** following the end of the relevant financial year, per Rule 62(1)'s original text. `[1][4]`

**Do not merge these** — a GSTR-4 for FY2023-24 was due 30 April 2024; a GSTR-4 for FY2024-25 is due 30 June 2025; for FY2025-26, 30 June 2026.

## Prerequisites

- Valid GST registration under the Composition Scheme for the relevant financial year (or part of it).
- **All four CMP-08 quarterly statements for the financial year must be filed and accepted on the portal before GSTR-4 can be submitted** — CMP-08 data forms the basis for the tax-paid figures GSTR-4 reconciles against. `[15][16][20]`

## Required Information

- **Table 6 (tax liability/payment summary):** auto-populated from the four CMP-08 filings for the year, consolidating outward-supply tax, reverse-charge tax on inward supplies, tax paid, and interest paid. `[6]`
- **Outward supplies:** summary of supplies made during the year (composition taxpayers report supply value and tax at their applicable composition rate, not invoice-wise like regular taxpayers).
- **Inward supplies, including reverse-charge-liable supplies:** composition taxpayers must report inward supplies and discharge tax under reverse charge where applicable, **despite being unable to claim ITC on them.** `[6]`
- **Import of services** (where applicable), attracting reverse charge.
- **Amendments** to supplies/tax figures from earlier periods, where applicable. `[32][33]`

*(A complete table-by-table field enumeration comparable to what this project achieved for GSTR-1/GSTR-9 was not fully reproduced in this pass — general structure is well-corroborated; exact table numbering beyond Table 6 was not independently verified against a primary source.)*

## Required Documents

- The four filed CMP-08 statements for the year (prerequisite, not a separate upload).
- Underlying sales/purchase records sufficient to support the annual summary figures (composition taxpayers keep simplified records relative to regular taxpayers, consistent with the scheme's compliance-reduction purpose).

## Calculations

- **No ITC may be claimed** — a composition taxpayer's tax cost includes GST paid on purchases, which is not recoverable. `[6]`
- **Reverse-charge tax liability is still computed and paid** on applicable inward supplies, notwithstanding the no-ITC rule — the composition taxpayer bears this as a cost, same as any other reverse-charge-liable recipient, but cannot offset it with ITC.
- **Composition tax itself** is computed on turnover at the applicable composition rate (rate structure itself not independently re-verified in this pass — treated as within `../gst_registration.md`'s existing scope, not duplicated here).

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm all four CMP-08 statements for the financial year have been filed and accepted on the portal.

### Step 2
Access GSTR-4 on the GST portal; Table 6 auto-populates from the CMP-08 data.

### Step 3
Review/complete remaining sections (outward supply summary, inward supplies including reverse charge, amendments).

### Step 4
Verify and submit via DSC or EVC (consistent with the verification mechanism used across other GST returns in this project's research).

### Step 5
Pay any residual liability (beyond what was already paid via CMP-08) before/at submission.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as GSTR-1/GSTR-3B/GSTR-9, not a separate system (contrast with e-way bill/e-invoicing's dedicated portals).

## Payment

Any additional tax liability beyond the four CMP-08 payments already made must be settled at the time of GSTR-4 filing.

## Negative Liability Statement — a Composition-Scheme-Specific Mechanism

Where CMP-08 figures (net of credit notes, debit notes, and adjustments) produce a **negative** liability for a quarter — most commonly because credit notes exceed the value of outward supplies for that quarter — the excess is **not refunded**. Instead, it is recorded on the portal's **Negative Liability Statement** and **automatically carried forward** to offset the liability of the **next** tax period(s), reflected in the "Adjustment of negative liability of previous tax period" field of the following quarter's CMP-08. `[2][35][36][37][39]`

**Restriction:** a negative liability arising from return-related figures **cannot** be used to offset **non-return-related** liabilities (e.g., a demand raised separately). `[35]`

This mechanism operates primarily at the **CMP-08** (quarterly) level but directly affects the **figures GSTR-4 reconciles** at year-end, which is why it is documented here rather than deferred entirely to a (currently non-existent) dedicated CMP-08 procedure file.

## Verification

Verified via DSC (mandatory for companies/LLPs) or EVC, consistent with this project's general GST-return verification pattern (see `../gstr_1.md`/`../gstr_3b.md`).

## Records / Acknowledgement

An Acknowledgement Reference Number (ARN) is generated on successful submission, consistent with the pattern documented for other GST returns in this project. Specific record-retention-period figures for composition-scheme records were not independently researched in this pass — flagged as an open question rather than assumed to match the general GST retention period documented elsewhere.

## Amendments / Corrections

Amendment mechanics specific to GSTR-4 (as opposed to CMP-08) were not extensively detailed in the sources reviewed in this pass — general GST amendment principles (correction in a subsequent period's return, since GSTR-4 itself has no in-year revision facility being an annual filing) are assumed to apply by analogy to `../gstr_1.md`'s and `../gstr_9.md`'s own no-revision patterns, but this analogy was not independently confirmed for GSTR-4 specifically — flagged `REQUIRES VERIFICATION`.

## Late Filing / Late Fee

### Current rule [CURRENT]
- **With tax liability:** ₹50 per day (₹25 CGST + ₹25 SGST), capped at **₹2,000**. `[7][9][23][24]`
- **NIL return:** ₹20 per day (₹10 CGST + ₹10 SGST), capped at **₹500**. `[9]`
- **Interest:** 18% per annum on unpaid/short-paid tax, from the day after the due date until payment. `[9]`

**A NIL GSTR-4 is still mandatory** even where no business activity occurred during the year — non-filing is not excused by inactivity. `[9]`

*(These figures were found via general "GSTR-4 late fee" searches rather than a single dedicated notification citation; a specific notification number anchoring the current ₹50/₹20-per-day structure — analogous to the Notification 07/2023-CT anchor found for GSTR-9's late-fee structure in this project's prior research — was not independently identified in this pass. Treated as `SUPPORTED`, not `VERIFIED`.)*

## Consequences

Beyond late fee/interest: unfiled GSTR-4 blocks that year's compliance record and may affect the taxpayer's standing for related filings (by analogy to the blocking mechanisms documented for other returns in this project — not independently confirmed as applying identically to GSTR-4 in this pass, flagged `REQUIRES VERIFICATION`).

## Special Cases

- Taxpayer opts into or out of the composition scheme mid-year — GSTR-4 covers only the composition-registered portion of the year (mechanics of the transition itself not independently detailed in this pass).
- Negative liability carry-forward (see above).
- The e-commerce-goods carve-out (intra-state goods supply only, since 1 October 2023).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any negative-liability-statement discrepancy that fails to auto-adjust correctly on the portal.
- Confirming composition-scheme eligibility where turnover is close to the ₹1.5cr/₹75L/₹50L thresholds, or where any of the exclusion categories (specified manufacturing, inter-state supply, e-commerce) might apply ambiguously.
- Determining reverse-charge liability on inward supplies where the composition taxpayer's own record-keeping is incomplete.
- Any scenario involving mid-year opt-in/opt-out from the composition scheme.

## Sources

See `../../01_raw_sources/gst/gstr_4/SOURCES.md` — 48 sources total (6 official/T1–T3, 42 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The due-date change (30 April → 30 June) resolved cleanly as current-vs-historical, anchored to a named notification (12/2024-CT) corroborated by multiple independent sources including a CA-authored one, though the CBIC gazette text itself was not independently fetched. The e-commerce-goods carve-out similarly resolved cleanly as a dated (1 October 2023) legal change. Several claims flagged `REQUIRES VERIFICATION` inline above (late-fee anchoring notification, amendment mechanics, non-filing blocking-consequence analogy, record-retention period) rather than asserted as settled fact.

## Open Questions

1. **Exact notification number anchoring the current ₹50/day (cap ₹2,000) and ₹20/day (cap ₹500) late-fee structure** — found via general searches, not a dedicated primary citation.
2. **Whether GSTR-4 non-filing triggers a blocking mechanism** analogous to Rule 59(6)/Rule 138E (documented for GSTR-1/e-way bill in this project) — not independently confirmed for composition taxpayers specifically.
3. **Precise notification implementing the Section 10 e-commerce-goods amendment** — the amendment's existence/scope/date is well-corroborated; the specific notification number is less certain (see SOURCES.md limitation #3).
4. **Full table-by-table GSTR-4 field enumeration** beyond Table 6 — general structure corroborated, not exhaustively verified against a primary form source.
5. **GSTR-4 amendment/correction mechanics** — assumed by analogy to other annual returns' no-revision pattern, not independently confirmed for GSTR-4.
6. **Composition-scheme record-retention period** — not independently researched; do not assume it matches the general GST retention period without checking.
