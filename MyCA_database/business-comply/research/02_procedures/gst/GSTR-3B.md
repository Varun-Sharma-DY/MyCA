# GSTR-3B — Monthly/Quarterly Summary Return

Built from `../../02_extracted_knowledge/gst/gstr_3b.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. One section beyond the template's own list is added — **Data Source Mapping** — to satisfy this task's explicit requirement to classify each required input by how MyCA could eventually obtain it; this mirrors the same kind of minimal, flagged extension already made once before in `PROCEDURE_SCHEMA.md` (which added "Amendments / Corrections").

## Procedure Metadata

- **Procedure ID:** PROC-GST-004 (per `../PROCEDURE_RESEARCH_STATUS.md`)
- **Procedure name:** GSTR-3B — Monthly/Quarterly Summary Return
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the filing portal.

## Applicability

- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` are potentially affected — GSTR-3B applicability is driven by GST *registration status and category*, not by legal entity type as such.
- **Applicability conditions:** The business holds an active GST registration as a **normal (regular) taxpayer** or **casual taxable person**.
- **Trigger conditions:** GST registration already exists (see `../../01_applicability/APPLICABILITY_RULES.md` RULE-GST-001/RULE-GST-002 for when GST registration itself becomes required — this procedure assumes that determination has already been made).
- **Business-profile conditions (cross-referenced to `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`):**
  - `BP-009` (GST registered?) = Yes → gateway into this procedure.
  - `BP-202` (GST registration category) — must be **Regular** or **Casual Taxable Person** for GSTR-3B to apply; if **Composition Scheme**, **Non-Resident Taxable Person**, or (per the flagged open question) **Input Service Distributor**, this procedure does **not** apply.
  - `BP-204` (GST return filing frequency: Monthly / Quarterly-QRMP) — determines which due-date track applies.
  - `BP-005` / `BP-801` / `BP-802` (state(s) of registration) — determines the QRMP 22nd-vs-24th grouping, where relevant.
  - `BP-012` (turnover) — relevant to QRMP *eligibility* (the specific threshold was **not independently verified in this research pass** — see Open Questions in the extracted-knowledge file).
- **Relevant financial thresholds:** None govern GSTR-3B applicability *itself* (it follows from registration, not from a separate threshold). QRMP scheme eligibility is turnover-gated, but that specific figure is unverified (flagged).
- **State-specific considerations:** QRMP quarterly due date is 22nd (Group 1 states/UTs) or 24th (Group 2 states/UTs) of the month following the quarter — grouping listed in the extracted-knowledge file. **Sourced from secondary aggregators only, not cross-confirmed against a primary CBIC notification.**
- **Industry-specific considerations:** None identified.
- **Special cases:** SEZ units/developers registered as normal taxpayers appear to remain subject to GSTR-3B during the year even though their annual reporting is via GSTR-9 — not independently contradicted, but also not deeply verified.

## Legal Basis

- Section 39, CGST Act, 2017 (furnishing of returns) — confirmed as GSTR-3B's statutory basis by the Supreme Court, reversing a contrary Gujarat High Court view.
- Rule 61, CGST Rules, 2017 (form and manner of furnishing return) — **primary text not independently fetched in this pass (CBIC repository fetch failed on a TLS certificate error); relied upon via secondary quotation only.**
- Section 47, CGST Act, 2017 (late fee), as modified by Notification No. 19/2021–Central Tax.
- Section 50, CGST Act, 2017 (interest).
- Rule 59(6), CGST Rules (sequential-filing block), inserted via Notification No. 94/2020–Central Tax.
- Proviso to Section 39 (three-year filing bar), inserted by the Finance Act, 2023, given effect via Notification No. 28/2023–Central Tax.
- Full citation detail and source tiers: `../../02_extracted_knowledge/gst/gstr_3b.md`'s Legal Basis section.

## Who Must Perform It

The registered person itself, via its authorized signatory on the GST Portal (director/designated partner/proprietor/karta/trustee, per the entity type — cross-reference `../../00_master/ENTITY_TYPES.md`'s "Key responsible persons" for the applicable entity type). No GSTR-3B-specific signatory rule beyond the general GST-portal authorized-signatory framework was identified.

## Frequency

Monthly (standard) or quarterly (QRMP scheme, with two interim monthly cash payments via PMT-06).

## Deadline

- Monthly filers: 20th of the following month — **subject to tax-period-specific extension by CBIC notification** (e.g., March 2026 was extended to 21 April 2026 by Notification No. 01/2026–Central Tax; always check for a current-period extension before assuming the 20th).
- QRMP filers: 22nd (Group 1 states) or 24th (Group 2 states) of the month following the quarter.
- QRMP interim monthly payment (PMT-06, not a GSTR-3B filing itself): 25th of the following month, for the first two months of the quarter.

## Prerequisites

- **Prerequisites:** Active GST registration as a normal taxpayer or casual taxable person; the immediately preceding 2 months' (monthly filers) or preceding quarter's (QRMP filers) GSTR-3B already filed (otherwise GSTR-1/IFF filing is auto-blocked under Rule 59(6) — a consequence that then blocks the *next* period's outward-supply reporting); from October 2025, relevant inward invoices processed via IMS (Accept/Reject/Pending) for correct ITC flow; the return's due date must not be more than 3 years in the past (portal-enforced from 1 October 2025).
- **Required registrations:** GST Registration (`../../00_master/REGISTRATION_UNIVERSE.md` §3) — no other registration is a prerequisite specifically for GSTR-3B.

## Required Information

- **Required business information:** GST registration category (`BP-202`), filing frequency (`BP-204`), state(s) of registration (`BP-005`/`BP-801`).
- **Required financial information:** Outward taxable/zero-rated/nil-rated/exempt supply values; inward supplies under reverse charge; e-commerce supplies under Sec. 9(5); inter-state supplies to unregistered/composition/UIN holders; eligible ITC and ITC reversals; net tax payable; interest and late fee where applicable.
- **Required fields/information:** Tables 3.1, 3.1.1, 3.2 (outward liability), Table 4 (ITC), Tables 5–6 (payment/offset) — field-level detail (every line item within each table) was **not** researched in this pass, consistent with the task's "no step-by-step filing instructions yet" boundary; this is deferred to a dedicated later pass if/when this procedure moves toward `03_verified_procedures/`.

## Required Documents

- **Required documents:** None uploaded as part of GSTR-3B itself — it is a self-declared summary return. Figures must be reconcilable against the business's sales/purchase registers and books of account.
- **Required forms:** Form GSTR-3B itself; Form GST PMT-06 (cash-ledger challan, needed for QRMP's interim monthly payments or any cash shortfall); Form GSTR-1A (needed if correcting hard-locked outward-liability figures before filing, subject to the logged date conflict on when hard-locking took effect).

## Step-by-Step Procedure

High-level only, per this task's explicit scope boundary (detailed field-by-field instructions are reserved for a later, dedicated procedure-maturation pass):

### Step 1
Log in to the GST Portal (gst.gov.in) and navigate to Services > Returns > Returns Dashboard.

### Step 2
Select the financial year and tax period (month or quarter, per the taxpayer's filing frequency).

### Step 3
Open Form GSTR-3B and review the values auto-populated from GSTR-1/IFF/GSTR-1A (Tables 3.1/3.2) and from GSTR-2B/IMS (Table 4).

### Step 4
Where outward-liability figures need correction and are hard-locked (subject to the logged effective-date conflict), file Form GSTR-1A for the same period *before* proceeding.

### Step 5
Review/confirm any other editable fields (edited values are highlighted with a warning).

### Step 6
Compute net tax payable; generate a PMT-06 challan if additional cash-ledger balance is required.

### Step 7
Discharge the liability by debiting the Electronic Credit Ledger and/or Electronic Cash Ledger.

### Step 8
Submit and file the return using a Digital Signature Certificate (DSC) or Electronic Verification Code (EVC).

### Step 9 (Nil returns only)
Alternatively, file via SMS to 14409 (`NIL 3B <GSTIN> <MMYYYY>`, then confirm with the OTP via `CNF 3B <code>`) — only if eligible (no pending prior-period liability, all prior GSTR-3B filed, registered as Normal/Casual/SEZ Unit/SEZ Developer, authorized signatory's mobile registered on the portal).

## Official Portal

- **Portal/platform:** GST Common Portal (GSTN)
- **Official portal URL:** https://www.gst.gov.in/ (return filed via Services > Returns > Returns Dashboard)

## Payment

Net tax liability is paid by debiting the Electronic Credit Ledger (ITC) first, with any remaining balance paid via the Electronic Cash Ledger (funded via a PMT-06 challan, payable by net banking, debit/credit card, NEFT/RTGS, or over-the-counter). Late fee and interest, where applicable, are likewise settled via the cash ledger — **ITC cannot be used to pay interest or late fee.**

## Verification

Reconcile GSTR-3B figures against: the business's own books of account/sales and purchase registers; GSTR-1 for the same period (outward-supply detail); and GSTR-2B/IMS-accepted invoices for the same period (inward-supply/ITC detail). Detailed reconciliation mechanics were not researched in this pass.

## Records / Acknowledgement

- **Supporting records:** Underlying sales/purchase registers and books of account supporting every figure reported (general retention-period rules were not independently researched for this specific procedure).
- **Acknowledgement requirements:** An Application Reference Number (ARN) is generated on successful filing (confirmed for the SMS nil-filing route; presumed to apply identically to standard portal filing, consistent with general GST return practice, though not separately re-confirmed for the portal route in this pass).
- **Post-filing actions:** None beyond the ARN/acknowledgement identified in this pass.

## Exceptions

- Composition-scheme taxpayers, non-resident taxable persons, and Sections 51/52 payers (TDS deductors/TCS collectors) do not file GSTR-3B.
- Input Service Distributors' status is **REQUIRES VERIFICATION** (see extracted-knowledge Open Questions — Rule 61's exclusion list as secondarily quoted excludes ISD, but one lower-tier source states otherwise).
- Nil-return SMS filing requires no pending prior-period liability and all prior GSTR-3B already filed.

## Amendments / Corrections

No direct revision of a filed GSTR-3B is possible. Corrections to a prior period's figures are made by adjusting the *current* period's return. **One source states a correction cutoff of 30 November following the relevant financial year, or before filing that year's GSTR-9, whichever is earlier — reported by only one source in this pass and not independently cross-confirmed; treat as `REQUIRES VERIFICATION`.** Since (subject to the logged date conflict) outward-liability figures may be hard-locked, corrections to those specific figures must instead be made via GSTR-1A **before** filing that period's GSTR-3B, not via a later period's adjustment.

## Penalties / Consequences

- **Late filing:** Late fee under Section 47 — ₹50/day (₹25 CGST + ₹25 SGST) with tax liability, or ₹20/day (₹10 CGST + ₹10 SGST) for a nil return, capped by turnover: ₹2,000 (turnover ≤ ₹1.5 crore), ₹5,000 (₹1.5 crore–₹5 crore), ₹10,000 (> ₹5 crore); nil returns separately capped at ₹500. **This late-fee framework is consistently reported across sources but was not independently confirmed against the primary notification text — treat figures as `REQUIRES VERIFICATION` before encoding into a rule.**
- **Interest:** 18% p.a. under Section 50(1) on tax paid late via the cash ledger (computed on the net cash-ledger liability, not the ITC-offset portion); 24% p.a. under Section 50(3) on wrongly-availed-and-utilized ITC.
- **Non-filing for 2 consecutive periods:** Automatically blocks the taxpayer's own GSTR-1/IFF filing for the next period (Rule 59(6)); restored automatically on filing the overdue GSTR-3B, no officer approval needed.
- **Filing beyond 3 years of due date:** Permanently barred from filing that return at all, effective from 1 October 2025 onward for returns whose due date is more than 3 years old. Severe, essentially irreversible — see Professional Escalation.

## Common Errors

Not independently researched to the depth of identifying specific, sourced "common mistakes" in this pass — per `../PROCEDURE_SCHEMA.md`'s own note, this field is expected to be populated last, after real-world/professional-source pattern evidence accumulates. Left as "Not yet researched" rather than populated with plausible-sounding but unsourced guesses.

## Professional Escalation

Per `../../CLAUDE.md` §13, escalate to a CA/tax professional when:
- A business is approaching the 3-year filing-bar cutoff on any overdue GSTR-3B.
- ITC auto-populated via IMS/GSTR-2B doesn't match the business's own purchase records (especially post-October 2025 IMS changes).
- A correction is needed to hard-locked outward-liability figures, requiring a GSTR-1A decision.
- Interest computation is disputed (e.g., cash-ledger-deposit-before-due-date case law referenced but not independently researched here).
- Any point flagged `REQUIRES VERIFICATION` in this document or in `../../02_extracted_knowledge/gst/gstr_3b.md` is actually relevant to the specific business's filing.

## Data Source Mapping

For every major information category GSTR-3B requires, classified per the task's labels — **no integration is claimed unless independently verified as existing; none were verified in this pass, so nothing below is marked as a confirmed live integration.**

| Required information | Classification | Notes |
|---|---|---|
| GSTIN, registration category, filing frequency | DOCUMENT-DERIVABLE | From the GST Registration Certificate / GSTN portal profile — already flagged as such in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` Phase 3 (`BP-201`, `BP-202`, `BP-204`). |
| Outward taxable/zero-rated/nil-rated/exempt supply values (Table 3.1) | AUTOMATABLE (from GSTR-1, if filed) or MANUAL | Auto-populates from GSTR-1/IFF within the GST Portal itself — this is a portal-internal automation, not a MyCA-side integration. From an accounting-software perspective, these figures could be **AUTOMATABLE** if the business's Tally/Zoho/QuickBooks/Razorpay-derived sales ledger is reconciled and integrated — **no such integration currently exists or was verified**; today this is MANUAL entry/reconciliation by the business or its accountant. |
| Inward supplies under reverse charge | MANUAL / REQUIRES PROFESSIONAL INPUT | Requires the business to identify which inward supplies attract reverse charge — a judgment call not reliably automatable from raw transaction data alone without correct vendor/category classification. |
| Input Tax Credit (Table 4) | AUTOMATABLE (from GSTR-2B/IMS, within the GST Portal) or MANUAL | Similarly a portal-internal automation from IMS-accepted invoices; a MyCA-side automation would require an as-yet-unverified integration with the GST Portal/IMS API or with the business's accounting software's purchase ledger. |
| Net tax computation, cash/credit ledger offset | AUTOMATABLE (portal-internal) | The GST Portal itself computes this once the above figures are entered/confirmed — not a distinct MyCA data-collection requirement beyond ensuring the inputs above are correct. |
| Turnover (for QRMP eligibility) | DOCUMENT-DERIVABLE or AUTOMATABLE | Already flagged in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` (`BP-012`) as ideally sourced from filed GST returns or accounting software once such an integration exists — **no such integration currently exists or was verified.** |
| Books of account / sales & purchase registers (for reconciliation) | MANUAL or AUTOMATABLE via accounting software | Would be **AUTOMATABLE** if a verified Tally/Zoho/QuickBooks integration existed; **no such integration currently exists or was verified in this project** — today this is MANUAL. |
| Interest/late-fee applicability judgment calls (e.g., disputed computation basis) | REQUIRES PROFESSIONAL INPUT | Per Professional Escalation above. |

## Sources

See `../../01_raw_sources/gst/gstr_3b/SOURCES.md` (31 sources: 1 directly-fetched official GST Portal page, 1 failed primary-fetch attempt, ~29 secondary sources) and `../../02_extracted_knowledge/gst/gstr_3b.md` (same source numbering, applied to each claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Per the task's explicit instruction, this procedure draft is not being marked as verified. See `../../02_extracted_knowledge/gst/gstr_3b.md`'s Verification Status section for the full reasoning (failed primary-source fetch, one unresolved date conflict, several single-source figures flagged `REQUIRES VERIFICATION`).

**Open questions:** identical to `../../02_extracted_knowledge/gst/gstr_3b.md`'s Open Questions list (ISD status, hard-locking effective date, QRMP eligibility threshold, QRMP state-grouping source, correction-deadline rule, interest case-law point, October 2025 IMS notification number) — not repeated here to avoid drift between the two files; consult that file as the single source of truth for open questions.

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass; see Verification Status)
- **Source publication/update date:** Varies by source; the most recent underlying change identified is the GSTN's 3-year filing-bar enforcement effective 1 October 2025, and the disputed hard-locking dates (April/July/November 2025) — see the logged conflict.
