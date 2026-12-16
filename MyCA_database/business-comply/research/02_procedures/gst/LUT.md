# Letter of Undertaking (LUT, Form RFD-11)

Built from `../../02_extracted_knowledge/gst/lut.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures). **This procedure was explicitly identified as an unresearched prerequisite during this project's earlier GST Refunds research** (`../GST-Refunds.md`) — this file closes that gap.

## ⚠️ Read this before anything else in this file

**There is no late-filing provision for LUT.** Miss the window and the business must pay IGST on its exports until the LUT is actually filed — no retroactive protection. This is one of the few procedures in this project's research where a missed deadline has an immediate, unavoidable cash-flow consequence rather than merely a late fee.

## Procedure Metadata

- **Procedure ID:** PROC-GST-026 (new)
- **Procedure name:** Letter of Undertaking (LUT) for Zero-Rated Export
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is it:** A declaration in Form GST RFD-11, under which a registered person undertakes to export goods/services without paying IGST upfront.
- **WHO can file:** Any GST-registered exporter (goods or services) or SEZ supplier — no minimum turnover threshold.
- **WHO cannot file:** Exporters prosecuted for an offence with tax evasion exceeding ₹250 lakh under CGST/IGST Act or existing law — must furnish a **Bond** (with bank guarantee) instead.
- **WHEN it applies:** Annually, for each financial year (1 April–31 March) the exporter wants to use the without-tax-payment route.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` engaged in export or SEZ supply.

## Legal Basis

Rule 96A, CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/lut.md`.

## Frequency

Annual — one LUT per financial year; renewal is simply a fresh RFD-11, no separate renewal form.

## Deadline

No statutory late-filing provision — best practice is filing before 31 March for continuity from 1 April.

## Prerequisites

Valid GST registration; PAN.

## Required Information / Documents

Financial year; two independent witnesses (name, address, occupation each); self-declarations; PAN card, GST Registration Certificate, authorized signatory's ID proof, export agreements (where applicable).

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm eligibility (no disqualifying ₹250 lakh tax-evasion prosecution).

### Step 2
GST Portal: Services → User Services → Furnish Letter of Undertaking.

### Step 3
Select financial year (GSTIN/name pre-populate); enter witness details and self-declarations.

### Step 4
SAVE → PREVIEW to verify.

### Step 5
Sign via DSC (companies/LLPs) or EVC.

### Step 6
Submit — instant deemed approval, ARN issued immediately.

## Official Portal

GST Portal (gst.gov.in), Services → User Services → Furnish Letter of Undertaking.

## Payment

No fee.

## Verification

DSC or EVC.

## Records / Acknowledgement

ARN issued immediately on submission (no separate review/wait period).

## Compliance Timelines After Filing

- **Goods:** exported within **3 months** of invoice date — extendable by the Commissioner.
- **Services:** payment realized within **1 year**, or the FEMA-prescribed period (currently 15 months per RBI), **whichever is later**.

## Penalties / Consequences

If the deadline is missed and the resulting IGST isn't paid within **15 days**: **IGST + 18% interest** becomes due, and the **LUT facility is deemed withdrawn** until paid. Restored on payment. While withdrawn, the exporter must use a **Bond** for further exports. Repeated failures compound this risk.

## Relationship with GST Refunds

LUT is the precondition for the without-tax-payment export route documented in `../GST-Refunds.md`. Without a valid, current-FY LUT, an exporter must pay IGST upfront and claim it back via the ordinary RFD-01 zero-rated-supply refund process (Rule 89(4), fully documented there, not re-derived here).

## Special Cases

SEZ supplies (treated alongside exports for LUT purposes, consistent with `../GST-Refunds.md`'s own SEZ category); mid-year ineligibility onset (not independently addressed — flagged as an open question).

## Common Errors

Missing the pre-FY-start filing window (unavoidable IGST-payment gap); failing to track per-invoice export/payment-realization deadlines, triggering unexpected IGST+interest and LUT withdrawal.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any exporter approaching or exceeding the ₹250 lakh prosecuted-tax-evasion ineligibility threshold.
- Any goods-export (3-month) or services-realization (1-year/FEMA-period) deadline at risk.
- Structuring the Bond alternative (bank-guarantee negotiation) where LUT ineligibility applies.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Export/SEZ-supply activity itself | BUSINESS PROFILE | `BP-701`/`BP-702`/`BP-703` (import/export activity) already exist and are the closest hook, though — consistent with the coarseness gap already flagged in `../GST-Refunds.md` — they cannot distinguish LUT-route-intending exporters from with-tax-payment exporters. |
| ₹250 lakh prosecuted-tax-evasion eligibility screen | REQUIRES PROFESSIONAL INPUT | Not a data-lookup task — requires knowledge of the business's own legal/enforcement history. |
| Witness details | MANUAL | Genuinely new, per-filing information with no existing-system source. |
| Per-invoice export/payment-realization deadline tracking | AUTOMATABLE, given invoice-date and shipping/payment data already exists | A pure date-arithmetic monitoring task, directly analogous to ITC-04's own deadline-tracking automation potential already identified in `../ITC-04.md`. |
| LUT filing itself (RFD-11 submission) | AUTOMATABLE for data population; REQUIRES PROFESSIONAL INPUT or human sign-off for actual submission, given DSC/EVC signing requires the authorized signatory's own action | Consistent with this project's general pattern for filings requiring signatory authentication. |

**What MyCA would need to know to eventually support this procedure:** (1) confirmed export/SEZ-supply activity, ideally distinguished from with-tax-payment exporters (a refinement of the existing `BP-701`/`BP-702`/`BP-703` coarseness gap); (2) the business's own eligibility status relative to the ₹250 lakh threshold; (3) per-invoice export-shipment and payment-realization dates, to power the high-value deadline-tracking automation this procedure shares in kind with ITC-04.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Business-level (export/SEZ-supply activity) combined with an annual renewal event** — a two-part structure: a relatively stable business-model fact (does this business export) gates whether LUT is ever relevant, while the annual filing itself is a recurring, date-bound event distinct from the underlying business fact.

### Genuine gaps discovered (documented, not silently fixed)

1. **`BP-701`/`BP-702`/`BP-703` establish general export activity but cannot distinguish LUT-route (without-tax-payment) exporters from with-tax-payment exporters** — this directly extends the same coarseness gap already flagged in `../GST-Refunds.md`'s own applicability research (that research flagged the gap in general; this procedure is one of the two concrete routes the gap actually blocks distinguishing).
2. **No dedicated LUT rule exists in `01_applicability/APPLICABILITY_RULES.md`.**
3. **No BP question captures the ₹250 lakh prosecuted-tax-evasion eligibility screen** — a narrow but consequential exclusion criterion with no representation anywhere in this project.
4. **The annual, financial-year-bound renewal nature of LUT has no representation in the current business-profile design**, which (per observations already made for GSTR-5's registration-validity gap and GST Registration Amendment's own change-tracking gap) is oriented toward point-in-time onboarding capture rather than recurring, date-bound obligations — a now-recurring category of gap across multiple procedures in this project.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/lut/SOURCES.md` (44 sources: 5 official/T1–T2, 39 secondary T3–T5) and `../../02_extracted_knowledge/gst/lut.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. Annual validity, eligibility/ineligibility thresholds, witness requirements, and non-compliance consequences were all well-corroborated. This procedure's Rule 89(4)/refund-route relationship is fully consistent with, not contradictory to, the earlier GST Refunds research. One claim (Bond bank-guarantee percentage) flagged `REQUIRES VERIFICATION`. See `../../02_extracted_knowledge/gst/lut.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Not independently pinned to a specific recent notification in this pass — Rule 96A's core mechanics appear stable, per the sources reviewed.

## Expansion 2026-09-20 — LUT: official portal workflow, approval status conflict, cross-references; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "GST LUT" is this procedure (`PROC-GST-026`); general export/zero-rating research stays in `PROC-GST-046` (`export_zero_rated.md`) and refunds in `PROC-GST-023` — cross-referenced, not repeated. **Expanded, not duplicated.** Sources this pass: official GST portal tutorial "Furnishing of Letter of Undertaking for Export of Goods or Services" (Tier 2, opened); search extracts for Rule 96A (RegisterKaro, TaxTMI, Patron Accounting).

### Findings (official portal guide)
- **Eligibility:** any registered person making zero-rated supplies (exports, SEZ supplies, international services) who **has not been prosecuted for tax evasion of ₹2.5 crore or above** (= ₹250 lakh) under the CGST/IGST Acts or existing law (opened guide; consistent with the existing file).
- **Timing:** the LUT must be furnished **before** the zero-rated supply (Rule 96A) and is valid for one financial year.
- **Form and path:** GST RFD-11 — Services > User Services > Furnish Letter of Undertaking (LUT); select the financial year; **two independent witnesses** (name, address, occupation); select the primary/other authorised signatory; sign with **DSC/EVC**; optional upload of a previous manually approved LUT (single PDF/JPEG up to 2 MB); ARN generated with SMS/email.
- **Application statuses on the portal:** Submitted, Pending for Clarification, Pending for Order (after a 15-day reply period), Approved, Rejected, **Deemed Approved (if the tax official takes no action within 3 working days)**, Expired (financial-year end).
- **Conflict with the existing file:** this file records "instant deemed approval — ARN issued immediately"; the official guide describes officer review with deemed approval after 3 working days → `../../05_conflicts_and_review/conflicts/lut_approval_instant_vs_3_working_days.md` (UNRESOLVED; the guide is undated).
- **Renewal:** no separate renewal form — file a fresh RFD-11 for each financial year (existing); commentary: file before 1 April to cover the first export of the year.
- **Export-condition consequences (existing file, corroborated by extracts):** goods to be exported within 3 months of invoice (extendable by the Commissioner); services — payment realisation within 1 year or the FEMA period; failure → IGST with 18% interest payable; LUT facility historically introduced by Notification 37/2017-Central Tax of 4 Oct 2017 (extract).
- **Alternative to LUT:** export **with payment of IGST** and claim refund via the shipping bill (Rule 96) — see `GST-Refunds.md` expansion; exporter cannot claim both for the same supply (ClearTax).
- **Note:** Rule 96(10) and Rule 89(4A)/(4B) restrictions were omitted from 8 Oct 2024 (Notification 20/2024-CT per ClearTax) — relevant to LUT exporters using Advance Authorisation/EPCG/duty drawback (single secondary source; see refund expansion).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** GST registration status; zero-rated supply type (goods export, service export, SEZ); prosecution history (evasion amount); LUT for the FY (Y/N, ARN, status); export invoice date; shipping bill/let-export date; services payment realisation date; authorised signatory and DSC/EVC; two witnesses.
**CONDITIONS:** IF zero-rated supply without IGST AND no prosecution ≥₹2.5 crore → LUT permitted. IF LUT not furnished before the supply → cannot export without IGST payment. IF new financial year → fresh LUT. IF goods not exported within 3 months (no extension) → pay IGST with 18% interest (existing). IF services payment not realised within the prescribed period → IGST with interest. IF prosecuted ≥₹2.5 crore → bond route rather than LUT (bond details not researched).
**OUTPUTS:** RFD-11 filing before supplies; annual validity; status tracking; witnesses and signatory; IGST/interest payment on breach; escalation for bond route and extension requests.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Export status (goods/services/SEZ) | LUT applicability | GST-026, GST-046, GST-023 | Yes | No | **Yes** | Yes |
| LUT registry by FY (ARN, status, validity) | Coverage check | GST-026 | Yes (per GSTIN) | No | No | Yes |
| Prosecution history flag | Eligibility | GST-026 | Yes | **Yes** (₹2.5 crore) | No | Later |
| Export invoices, shipping bills, BRC/FIRC dates | 3-month/1-year conditions | GST-026, GST-046 | Yes | No | **Yes** | Transaction-level |
| Authorised signatory DSC/EVC and witness details | Filing | GST-026 | Yes | No | No | Later |
