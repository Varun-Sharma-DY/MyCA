# GST Input Tax Credit (ITC) — Complete Lifecycle

Built from `../../02_extracted_knowledge/gst/itc.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures). Per the task's explicit structure, each major rule below is presented with APPLICABLE WHEN / NOT APPLICABLE WHEN / REQUIRED INPUT / CALCULATION-LOGIC / ACTION REQUIRED / AUTOMATABLE-OR-JUDGMENT.

## ⚠️ Read this before anything else in this file

ITC eligibility is **layered, not binary**: a claim can pass Section 16's basic conditions and still be **blocked** (Section 17(5)), still need **proportionate reversal** (Rules 42/43), still be **reversed for non-payment** (Rule 37) or **supplier default** (Rule 37A), and still face **utilization restrictions** (Rules 86A/86B) independent of eligibility itself. These gates are cumulative.

## Procedure Metadata

- **Procedure ID:** PROC-GST-028 (new)
- **Procedure name:** GST Input Tax Credit (ITC) — Complete Lifecycle
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); ITC data lives in the Electronic Credit Ledger (`../GST-Payment-and-Ledgers.md`) and is claimed via GSTR-3B (`../GSTR-3B.md`), based on GSTR-2B (`../GSTR-2B.md`).

## Applicability

Every GST-registered normal taxpayer making taxable purchases in the course of business. Composition taxpayers cannot claim ITC at all (`../GSTR-4.md`/`../CMP-08.md`). Full category-by-category APPLICABLE WHEN / NOT APPLICABLE WHEN detail is in each rule section below.

## Legal Basis

Section 16 (eligibility/conditions/time limit), Section 17 (apportionment, blocked credits), CGST Act, 2017; Rules 37, 37A, 42, 43, 86A, 86B, 88D, CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/itc.md`.

## 1. Section 16(2) — Basic Eligibility Conditions

- **APPLICABLE WHEN:** Every ITC claim.
- **Four conditions:** (1) possession of a valid tax invoice/debit note; (2) supplier reported it in GSTR-1, appearing (IMS-accepted) in the recipient's GSTR-2B; (3) goods/services actually received; (4) tax actually paid to government (evidenced via GSTR-2B); plus the recipient's own return must be filed.
- **NOT APPLICABLE WHEN:** Any condition fails.
- **REQUIRED INPUT:** Invoice/debit note; GSTR-2B status; goods-receipt confirmation.
- **CALCULATION/LOGIC:** Binary — all four conditions must hold.
- **ACTION REQUIRED:** Reconcile purchase register against GSTR-2B before claiming.
- **AUTOMATABLE OR JUDGMENT:** Document/GSTR-2B-presence checks — AUTOMATABLE. Actual-receipt confirmation — MANUAL/DOCUMENT-DERIVABLE. Borderline eligibility calls — PROFESSIONAL JUDGMENT REQUIRED.

## 2. Section 16(3) — No Dual Benefit with Depreciation

- **APPLICABLE WHEN:** Capital goods/plant and machinery purchased.
- **CALCULATION/LOGIC:** Choose ITC on the GST component OR income-tax depreciation on it — never both.
- **ACTION REQUIRED:** Segregate GST component from base cost in fixed-asset records if claiming ITC.
- **AUTOMATABLE OR JUDGMENT:** Bookkeeping segregation — PARTIALLY AUTOMATABLE; the election itself — PROFESSIONAL JUDGMENT REQUIRED.

## 3. Section 16(4) — Time Limit for Claiming ITC

- **[CURRENT, since 1 October 2022]** Earlier of **30 November** following the relevant FY, or the date of **filing that year's GSTR-9.**
- **[HISTORICAL, before 1 October 2022]** Due date for the September return following the FY.
- **2020 amendment [effective 1 January 2021]:** debit-note ITC timing delinked from the underlying invoice date — governed by the debit note's own date.
- **Trap:** filing GSTR-9 early closes the window earlier than 30 November.
- **ACTION REQUIRED:** Track unclaimed ITC against this deadline; don't file GSTR-9 prematurely.
- **AUTOMATABLE OR JUDGMENT:** AUTOMATABLE — pure deadline tracking.

## 4. Section 17(5) — Blocked Credits

- **APPLICABLE WHEN:** Purchase falls into a listed blocked category, regardless of Section 16(2) satisfaction.
- **Categories:** motor vehicles ≤13-seat (unless further-supply/passenger-transport/driving-training use); food/beverages/outdoor catering/beauty-health-cosmetic services/club-fitness membership/life-health insurance (unless legally mandated or for further outward supply); works contract/own-account construction of immovable property (except plant & machinery); employee travel benefits (LTC/home travel).
- **CALCULATION/LOGIC:** Categorical exclusion, no proportionality (contrast Rules 42/43 below).
- **ACTION REQUIRED:** Classify each purchase against the blocked list at claim time.
- **AUTOMATABLE OR JUDGMENT:** AUTOMATABLE for clear-cut categories; PROFESSIONAL JUDGMENT REQUIRED for ambiguous cases (disputed plant-and-machinery status, mixed-use vehicles).

## 5. Rules 42/43 — Common-Credit Reversal (Exempt/Non-Business Use)

- **APPLICABLE WHEN:** Inputs/input services/capital goods used partly for taxable, partly for exempt/non-business purposes.
- **Rule 42 formula:** T (total common ITC) → T1 (exclusively non-business) → T2 (exclusively exempt) → T3 (blocked u/s 17(5)) → T4=T−T1−T2−T3 (exclusively taxable) → C2=T4 (common pool) → **D1 = (E/F) × C2**, E=exempt-supply value, F=total state turnover.
- **Rule 43 (capital goods):** 60-month deemed life, monthly reversal by that month's exempt-turnover ratio.
- **ACTION REQUIRED:** Monthly computation, reported in **GSTR-3B Table 4(B)** (`../GSTR-3B.md`).
- **AUTOMATABLE OR JUDGMENT:** Formula computation — AUTOMATABLE once E/F/T1/T2/T3 known; T1/T2/T3 line-item classification — PROFESSIONAL JUDGMENT REQUIRED in ambiguous cases, AUTOMATABLE in clear-cut ones.

## 6. Rule 37 — Reversal for Non-Payment to Supplier Within 180 Days

- **APPLICABLE WHEN:** ITC claimed, supplier unpaid (value+tax) within 180 days of invoice date.
- **CALCULATION/LOGIC:** Reverse proportionately to the unpaid amount, in the GSTR-3B filed after 180 days lapse; Section 50 interest applies on the reversed amount.
- **Reclaim:** available once paid, with **NO Section 16(4) time-limit restriction** on the reclaim itself.
- **ACTION REQUIRED:** Track payables ageing against the 180-day mark per invoice.
- **AUTOMATABLE OR JUDGMENT:** AUTOMATABLE — date/payment-status monitoring.

## 7. Rule 37A — Reversal for Supplier's GSTR-3B Non-Filing

- **APPLICABLE WHEN:** Supplier hasn't filed GSTR-3B by 30 September of the FY following the year ITC was availed.
- **Distinct from Rule 37:** concerns the *supplier's* compliance default, not the recipient's own payment failure.
- **CALCULATION/LOGIC:** Reverse by **30 November** of that following FY if the supplier remains non-compliant, else Section 50 interest applies.
- **Reclaim:** allowed once the supplier files, in a later GSTR-3B, **no stated time limit.**
- **AUTOMATABLE OR JUDGMENT:** Detection — AUTOMATABLE (subject to the GST-portal integration-capability gap already flagged for GSTR-2B); reversal/reclaim entry — mechanical once detected; **overall PARTIALLY AUTOMATABLE**, with the cross-party data dependency as the genuine constraint (echoing `../GSTR-2B.md`'s own "cannot unilaterally resolve a supplier-side problem" finding).

## 8. Rule 88D / DRC-01C — Automated ITC-Mismatch Intimation

- **Legal basis:** Notification No. 38/2023-CT, 4 August 2023.
- **APPLICABLE WHEN:** GSTR-3B ITC exceeds GSTR-2B ITC by more than the **lower of ₹1 lakh or 20%** of GSTR-2B ITC.
- **ACTION REQUIRED (within 7 days):** Pay the excess + Section 50 interest via **DRC-03** (`../GST-Payment-and-Ledgers.md`), or explain on the portal.
- **Related, distinct rule:** Rule 88C/DRC-01B performs the analogous function for GSTR-1-vs-GSTR-3B *liability* mismatches — not independently detailed in this pass.
- **AUTOMATABLE OR JUDGMENT:** Detection/flagging — AUTOMATABLE; the pay-vs-explain response — PROFESSIONAL JUDGMENT REQUIRED.

## 9. Rule 86A — Fraud-Based Blocking of the Credit Ledger

- **Legal basis:** Notification 75/2019-CT, 26 December 2019.
- **APPLICABLE WHEN:** Officer has "reasons to believe" ITC was fraudulently availed AND credit is currently available in the ledger.
- **NOT APPLICABLE WHEN:** No credit balance exists — courts (Bombay HC, October 2025; Supreme Court, June 2026) have held Rule 86A cannot create a negative balance or block future credit.
- **Effect:** temporary restriction, auto-lifts after **1 year.**
- **AUTOMATABLE OR JUDGMENT:** PROFESSIONAL JUDGMENT REQUIRED / USER CONFIRMATION REQUIRED entirely — officer-initiated enforcement, not a taxpayer computation.

## 10. Rule 86B — Mandatory 1% Cash Payment

- **Legal basis:** Notification 94/2020-CT, effective 1 January 2021.
- **APPLICABLE WHEN:** Monthly taxable supply value (excluding exempt/nil-rated/zero-rated) exceeds **₹50 lakh.**
- **CALCULATION/LOGIC:** ITC cannot cover more than **99%** of that month's output liability — at least 1% must be cash.
- **NOT APPLICABLE WHEN:** ≤₹50 lakh monthly taxable supply; certain exemption categories reportedly exist (not independently confirmed to a complete list, `REQUIRES VERIFICATION`).
- **AUTOMATABLE OR JUDGMENT:** AUTOMATABLE — threshold check and payment-mix rule; exemption-eligibility claims — PROFESSIONAL JUDGMENT REQUIRED.

## 11. Special Cases — Imports, RCM, ISD, Job Work

- **Imports:** ITC on IGST paid at import, evidenced by Bill of Entry — cross-reference the "Import of Goods" IMS section (`../GSTR-2B.md`, effective October 2025).
- **Reverse charge:** ITC available subject to timely self-invoicing — **Rule 47A [CURRENT, effective 1 November 2024]** requires self-invoicing for RCM supplies from unregistered persons within **30 days** of receipt; Section 16(4)'s clock runs from the self-invoice's own date/FY.
- **ISD:** distribution flows through GSTR-6 (`../GSTR-6.md`) into recipient GSTR-2B (`../GSTR-2B.md`) — full mechanics there, not re-derived.
- **Job work:** ITC-04 (`../ITC-04.md`) tracks physical goods movement and creates a *reversal risk* (not an eligibility question) if goods aren't returned within 1 year (inputs)/3 years (capital goods).

## Credit/Debit Notes and ITC Impact

Full mechanics in `../GST-Invoicing-Credit-Debit-Notes.md`, cross-referenced not duplicated — including the October 2025 Section 34(2) change requiring recipient ITC reversal as a precondition to the supplier's credit-note-based liability reduction.

## Interest/Penalty Summary

Wrongful ITC availment/utilization: 24% (Section 50, `../GST-Payment-and-Ledgers.md`). Rule 37/37A reversal delays: standard 18%. DRC-01C non-response: potential Section 73/74 escalation, mechanics not independently detailed.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Ambiguous Section 17(5) classification (disputed plant-and-machinery status, mixed-use vehicles).
- Contested Rule 42/43 T1/T2/T3/T4 apportionment.
- Any Rule 86A blocking — an enforcement/legal matter, not computational.
- Rule 86B exemption-eligibility claims.
- DRC-01C responses with a non-obvious explanation.
- Section 16(3) depreciation-vs-ITC election for significant assets.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Purchase invoice data, GSTR-2B status | AUTOMATABLE, via the reconciliation workflow already established in `../GSTR-2B.md` | The primary ITC-eligibility data source is GSTR-2B itself. |
| Goods/services receipt confirmation | DOCUMENT-DERIVABLE or MANUAL | Not typically captured automatically in accounting software without a dedicated goods-receipt module. |
| Section 17(5) blocked-category classification | AUTOMATABLE for clear categories (rule-based tagging); PROFESSIONAL JUDGMENT REQUIRED for ambiguous ones | Directly parallels the same classification finding already made in `../GST-Refunds.md`'s automation analysis. |
| Accounts-payable ageing (Rule 37) | AUTOMATABLE, given standard accounting-software payables data | A well-suited automation target — payment-date tracking against invoice date. |
| Supplier GSTR-3B filing status (Rule 37A) | AUTOMATABLE for detection, if a verified GST-portal integration existed; otherwise a cross-party data gap | Same integration-capability gap already flagged for GSTR-2B/GSTR-2A. |
| Capital-goods fixed-asset register (Rule 43, Section 16(3)) | DOCUMENT-DERIVABLE, from existing fixed-asset accounting records | A genuinely different data source than invoice-level purchase data. |

**What MyCA would need to know to eventually support this procedure:** (1) reliable GSTR-2B data access (shared dependency with `../GSTR-2B.md`); (2) accounts-payable ageing data for Rule 37 monitoring; (3) supplier-level GSTR-3B filing-status visibility for Rule 37A (a cross-party data need with no current integration); (4) a fixed-asset register distinguishing GST component from base cost, for Rule 43/Section 16(3).

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Universal for normal (non-composition) registered taxpayers** — similar in breadth to `../GST-Payment-and-Ledgers.md`'s own near-universal scope, though gated by `BP-202` = Regular (not Composition), since composition taxpayers cannot claim ITC at all (already established in `../GSTR-4.md`).

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated ITC rule exists in `01_applicability/APPLICABILITY_RULES.md`** — but the basic "can this business claim ITC at all" gate is fully derivable from existing `BP-009`/`BP-202` data (registered + Regular category), similar to GSTR-2B's own non-gap finding.
2. **No BP question captures the specific business-model facts that determine Section 17(5)/Rule 42/43 exposure** — e.g., whether the business makes exempt supplies at all (needed to know if Rule 42/43 apportionment is even relevant), or purchases goods/services in the Section 17(5) blocked categories as a matter of course (e.g., a business that regularly buys motor vehicles). This is a **new, specific gap**, distinct from the general transaction-level-data boundary already flagged elsewhere, since it concerns the business's own **supply-side mix** (taxable vs. exempt), not merely transaction-level purchase detail.
3. **No BP question captures Rule 86B's ₹50 lakh monthly-taxable-supply threshold exposure** — a specific, quantifiable threshold with no representation anywhere in this project, distinct from (and more granular than) the general turnover figure (`BP-012`) already used for multiple other thresholds across this project (the recurring "one turnover figure, many different thresholds" pattern first flagged in the E-Invoicing research).

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/itc/SOURCES.md` (85 sources: 2 official/T1, 83 secondary T3–T5) and `../../02_extracted_knowledge/gst/itc.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. Section 16(4)'s current-vs-historical deadline, Rule 88A's ordering, Rule 88D's threshold, and Rule 86A's "no negative balance" judicial principle were all well-corroborated. See `../../02_extracted_knowledge/gst/itc.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchors are Notification 38/2023-CT (Rule 88D/37A, 4 August 2023) and the Rule 47A self-invoice deadline (effective 1 November 2024).
