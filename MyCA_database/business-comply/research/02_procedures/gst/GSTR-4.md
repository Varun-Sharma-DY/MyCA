# GSTR-4 (Annual Return for Composition Taxpayers)

Built from `../../02_extracted_knowledge/gst/gstr_4.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **GSTR-4 is the ANNUAL return; CMP-08 is the QUARTERLY payment statement.** Every composition taxpayer files both — they are not alternatives, and GSTR-4 cannot be submitted until all four of the year's CMP-08 statements are filed.
2. **GSTR-4's due date changed from 30 April to 30 June, effective FY2024-25 onwards** (Notification 12/2024-CT). A GSTR-4 for FY2023-24 was due 30 April 2024; for FY2024-25 onwards, 30 June.
3. **GSTR-4 was historically a quarterly return** (pre-FY2019-20) before being converted to annual, with CMP-08 created to carry the quarterly payment function. Any pre-2019 description of GSTR-4 describes a different mechanism than the one documented here.

## Procedure Metadata

- **Procedure ID:** PROC-GST-011 (new)
- **Procedure name:** GSTR-4 — Annual Return for Composition Taxpayers
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-4:** The annual return every Composition Scheme (Section 10, CGST Act) taxpayer must file, reconciling the year's four quarterly CMP-08 self-assessed payments against actual annual outward supplies, inward/reverse-charge supplies, and tax paid.
- **WHO it applies to:** Every registered person under the Composition Scheme for any part of the financial year.
- **WHO does NOT file GSTR-4:** Non-Resident Taxable Persons (file GSTR-5 instead — `../gstr_5.md`); Casual Taxable Persons; Input Service Distributors; TDS/TCS deductors/collectors; OIDAR service providers (file GSTR-5A instead — `../gstr_5a.md`); manufacturers of ice cream/pan masala/tobacco (barred from composition regardless of turnover); inter-state suppliers of goods (subject to the e-commerce carve-out below); e-commerce operators themselves (Section 52 TCS collectors).
- **Current composition-scheme eligibility thresholds [CURRENT]:** ₹1.5 crore (goods, regular states); ₹75 lakh (goods, special-category states); ₹50 lakh (separate Section 10(2A) scheme for service providers).
- **The e-commerce carve-out [CURRENT since 1 October 2023]:** composition taxpayers may now supply **goods** (not services) through an e-commerce operator for **intra-state** supply only — inter-state e-commerce goods supply remains barred.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` that meet the composition-eligibility conditions.

## Legal Basis

Section 10, CGST Act, 2017 (Composition Scheme); Rule 62, CGST Rules, 2017 (GSTR-4/CMP-08 form and manner); Notification No. 12/2024-Central Tax (current 30 June due date, effective FY2024-25 onwards — `SUPPORTED`, gazette text not independently fetched); Finance Act 2023 amendment to Section 10 (e-commerce-goods carve-out, effective 1 October 2023). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_4.md`.

## Frequency

**Annual** — one GSTR-4 per financial year, distinct from CMP-08's quarterly cadence.

## Deadline

**[CURRENT, FY2024-25 onwards]** 30 June following the end of the relevant financial year. **[HISTORICAL, up to FY2023-24]** 30 April following the end of the relevant financial year. Do not merge these — check which financial year is being filed before assuming the due date.

## Prerequisites

- **Prerequisites:** Valid Composition Scheme registration for the relevant financial year (or part of it); **all four CMP-08 quarterly statements for the year filed and accepted** — this is a hard portal-enforced precondition, not just good practice.
- **Required registrations:** GST Registration under the Composition Scheme (`../../02_procedures/gst/GST-Registration.md`).

## Required Information

- **Table 6:** auto-populated from the year's four CMP-08 filings — outward-supply tax, reverse-charge tax on inward supplies, tax paid, interest paid.
- **Outward supplies:** annual summary at the applicable composition rate (not invoice-wise).
- **Inward supplies, including reverse-charge-liable supplies:** must still be reported and taxed under reverse charge, despite no ITC being claimable on them.
- **Amendments** to prior-period figures, where applicable.

## Required Documents

- The four filed CMP-08 statements for the year (a portal precondition, not a separate upload).
- Underlying sales/purchase records supporting the annual summary.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm all four CMP-08 statements for the financial year are filed and accepted.

### Step 2
Access GSTR-4; Table 6 auto-populates from CMP-08 data.

### Step 3
Complete remaining sections (outward supply summary, inward/reverse-charge supplies, amendments).

### Step 4
Pay any residual liability beyond what CMP-08 already covered.

### Step 5
Verify and submit via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as GSTR-1/GSTR-3B/GSTR-9, not a separate system.

## Payment

Any additional liability beyond the four CMP-08 payments, settled at filing.

## Negative Liability Statement

Where CMP-08 figures net to a **negative** liability for a quarter (typically because credit notes exceed outward supply value), the excess is **not refunded** — it is recorded on the portal's Negative Liability Statement and **automatically carried forward** to offset the next period's liability. Cannot be used against non-return-related liabilities. This operates primarily at the CMP-08 level but directly shapes the figures GSTR-4 reconciles at year-end.

## Verification

Verified via DSC or EVC, consistent with this project's general GST-return verification pattern.

## Records / Acknowledgement

An ARN is generated on successful submission. Composition-scheme-specific record-retention period not independently researched — flagged as an open question rather than assumed to match the general GST retention period.

## Amendments / Corrections

GSTR-4-specific amendment mechanics were not extensively detailed in this pass; assumed by analogy to other annual returns' no-in-year-revision pattern (correction via a later period), not independently confirmed for GSTR-4 specifically — `REQUIRES VERIFICATION`.

## Penalties / Consequences — Late Fee, Interest

- **With tax liability:** ₹50/day (₹25 CGST + ₹25 SGST), capped at **₹2,000**.
- **NIL return:** ₹20/day (₹10 CGST + ₹10 SGST), capped at **₹500** — a NIL GSTR-4 is still mandatory even with zero business activity.
- **Interest:** 18% per annum on unpaid/short-paid tax.
- Specific notification anchoring these exact figures not independently identified — `REQUIRES VERIFICATION`.
- Whether non-filing triggers a blocking mechanism analogous to Rule 59(6)/138E (documented for GSTR-1/e-way bill elsewhere in this project) — not independently confirmed for composition taxpayers — `REQUIRES VERIFICATION`.

## Special Cases

Mid-year opt-in/opt-out of the composition scheme (GSTR-4 covers only the composition-registered portion of the year — transition mechanics not independently detailed); negative liability carry-forward; the e-commerce-goods carve-out (intra-state only, since 1 October 2023).

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any negative-liability-statement discrepancy that fails to auto-adjust correctly.
- Confirming composition-scheme eligibility where turnover is close to the ₹1.5cr/₹75L/₹50L thresholds, or where an exclusion category (specified manufacturing, inter-state supply, e-commerce) might apply ambiguously.
- Determining reverse-charge liability on inward supplies where record-keeping is incomplete.
- Any mid-year opt-in/opt-out scenario.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Composition-scheme registration status, entity type | BUSINESS PROFILE | `BP-202` already captures "Composition Scheme" as a selectable GST registration category. |
| Aggregate turnover (for eligibility gate) | BUSINESS PROFILE | `BP-012`, though the composition-specific ₹1.5cr/₹75L/₹50L thresholds are not the same figure as e-invoicing's or GST-registration's own turnover gates — a distinct threshold set. |
| CMP-08 quarterly payment data (feeds Table 6) | AUTOMATABLE, if a verified MyCA-side integration existed; otherwise DOCUMENT-DERIVABLE | No verified MyCA-side integration exists; the data originates from the taxpayer's own prior CMP-08 filings on the GST portal. |
| Outward supply annual summary | DOCUMENT-DERIVABLE or AUTOMATABLE (from accounting/billing software) | Composition taxpayers keep simplified records relative to regular taxpayers, per the scheme's design. |
| Inward supplies / reverse-charge-liable supplies | DOCUMENT-DERIVABLE or MANUAL | Requires identifying which inward supplies attract reverse charge — a classification task, not pure data entry. |
| Negative liability statement balance | AUTOMATABLE (portal-internal, GST-ecosystem-side) | Not a MyCA-side data requirement to generate — only to read back, if MyCA later wants to surface this to the taxpayer. |
| Exclusion-category status (manufacturer of specified goods, e-commerce operator, etc.) | REQUIRES PROFESSIONAL INPUT or BUSINESS PROFILE (partial) | No confirmed dedicated BP question captures the specific exclusion list — see gap below. |

**What MyCA would need to know to eventually support automated GSTR-4 preparation:** (1) confirmation the business is currently, and was throughout the relevant FY, composition-registered; (2) whether all four CMP-08s for the year are filed (a hard precondition); (3) a reliable way to classify inward supplies for reverse-charge applicability; (4) whether the business falls into any composition-exclusion category.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-202` (GST registration category) — **directly** captures "Composition Scheme" as a selectable value; this is the single clearest existing hook for GSTR-4 applicability of any procedure researched in this project to date.
- `BP-012` (turnover) — relevant to the composition-eligibility thresholds, though (as with e-invoicing's own AATO-history nuance) the composition thresholds are a **different figure** from other GST thresholds already keyed to `BP-012` elsewhere — the questionnaire does not appear to distinguish which threshold a given `BP-012` answer is being checked against.
- `BP-009` (GST registered?) — precondition, same role as in every other GST procedure researched so far.
- `BP-005`/`BP-801` (state) — relevant to the special-category-state ₹75L threshold, and directly connects to the **already-logged** `gst_special_category_states_threshold` conflict in `../../05_conflicts_and_review/conflicts/` (that conflict concerns the special-category-state list generally, not GSTR-4 specifically, but the same underlying state-list data would govern this procedure's own threshold determination too — worth noting as a second consumer of that same unresolved conflict).
- `BP-206` (e-commerce) — relevant to the e-commerce-goods carve-out, though (per the same coarse-Y/N limitation already flagged repeatedly in this project's GSTR-1/E-Way-Bill research) it cannot distinguish "supplies goods intra-state via e-commerce" from other e-commerce-adjacent scenarios.

### GST registration status / composition status

`BP-202` directly captures this — the strongest existing applicability hook found for any procedure in this project's research so far.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question captures the composition-scheme exclusion list** (specified-goods manufacturing, inter-state goods supply, e-commerce-operator-under-Section-52 status) as a dedicated flag — `BP-006`/`BP-007` (nature of business) might partially infer manufacturing category, but this was not confirmed in this pass.
2. **`BP-012`'s turnover figure is used to gate multiple, DIFFERENT thresholds across different procedures** (e-invoicing's ₹5cr/AATO-since-2017-18, GST registration's own threshold, and now GSTR-4/composition's ₹1.5cr/₹75L/₹50L) — the questionnaire and `01_applicability/APPLICABILITY_RULES.md` do not appear to structurally distinguish which threshold a given turnover answer should be checked against for a given procedure. This is a **generalization of the AATO-history gap** already flagged in the E-Invoicing research, now observed a second time with a different threshold set — reinforcing that this is a systemic pattern, not a one-off.
3. **No dedicated GSTR-4/composition-annual-return rule exists in `01_applicability/APPLICABILITY_RULES.md`** — consistent with the now-repeated pattern (GSTR-9, GSTR-9C, E-Way Bill, E-Invoicing) of individual-return-level applicability being absent from that file's 33 rules, this being the **fifth** consecutive GST procedure with this same gap.
4. **CMP-08 itself has no procedure file, tracking row, or applicability presence anywhere in this project** — GSTR-4 depends on CMP-08 as a hard prerequisite, but CMP-08 has not been separately researched; flagged as a related gap, not addressed as this task's own subject (per the standing instruction not to research unrelated procedures).

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_4/SOURCES.md` (48 sources: 6 official/T1–T3, 42 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_4.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The due-date change (30 April → 30 June) and the e-commerce-goods carve-out (1 October 2023) both resolved cleanly as current-vs-historical/dated legal changes. Several claims flagged `REQUIRES VERIFICATION` (late-fee anchoring notification, amendment mechanics, non-filing blocking-consequence analogy, record-retention period, precise e-commerce-amendment notification number). See `../../02_extracted_knowledge/gst/gstr_4.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is Notification No. 12/2024-Central Tax (current 30 June due date, effective FY2024-25 onwards) and the Finance Act 2023 Section 10 amendment (e-commerce-goods carve-out, effective 1 October 2023).
