# GSTR-9C — Reconciliation Statement

Built from `../../02_extracted_knowledge/gst/gstr_9c.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Three sections beyond the template's own list are used, all already-established additions from prior procedures (`Data Source Mapping`, `MyCA Applicability Connection`, `Reconciliation Flow` — the latter mirroring `GSTR-9.md`'s equivalent section, extended here per this task's own explicit workflow requirement).

## ⚠️ Current-law framing

This file distinguishes **CURRENT** from **HISTORICAL** GSTR-9C rules throughout, per this task's explicit emphasis — most importantly regarding **certification** (see Legal Basis and the dedicated Certification section below). Do not assume any figure or requirement below without checking its label.

## Procedure Metadata

- **Procedure ID:** PROC-GST-008 (new — split from `PROC-GST-007`'s "other GST returns" placeholder; see Status update)
- **Procedure name:** GSTR-9C — Reconciliation Statement
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the filing portal.

## Applicability

- **WHAT is GSTR-9C:** A reconciliation statement comparing the figures already reported in GSTR-9 (the annual return) against the taxpayer's **audited financial statements**, flagging and explaining discrepancies.
- **WHY it is required:** To give tax authorities independent, financial-statement-anchored assurance that a taxpayer's GST filings reflect its true financial position — distinct from GSTR-9's own internal GSTR-1/GSTR-3B/GSTR-2B-based reconciliation.
- **WHO needs it:** Registered taxpayers with **[CURRENT] aggregate turnover exceeding ₹5 crore** in the financial year.
- **WHO does not need it:** Taxpayers with turnover ≤ ₹5 crore (regardless of GSTR-9 status); Input Service Distributors; Section 51/52 (TDS/TCS) registrants; casual taxable persons; non-resident taxable persons.
- **WHAT turnover/other conditions determine applicability:** The ₹5 crore threshold is a strict superset of GSTR-9's own ₹2 crore threshold — every GSTR-9C-liable taxpayer is automatically also GSTR-9-liable.
- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` can potentially be affected, gated by turnover/registration category, not legal form.
- **Relevant financial thresholds:** ₹5 crore (this research did not trace whether this figure itself has a pre-2021 history distinct from the ₹2cr GSTR-9 threshold's own history — flagged as an open question).

## Legal Basis

Section 44, CGST Act, 2017 (current); **[HISTORICAL]** Section 35(5), CGST Act, 2017 (original, mandated CA/CMA certification — omitted by the Finance Act, 2021); Rule 80(3), CGST Rules, 2017; **[CURRENT]** Notification No. 29/2021–Central Tax (30 July 2021, effective 1 August 2021, removed mandatory certification); Notification No. 30/2021–Central Tax (₹5cr threshold confirmation). Full detail: `../../02_extracted_knowledge/gst/gstr_9c.md`'s Legal Basis and Certification History sections.

## Who Must Perform It

The taxpayer's own authorized signatory prepares and self-certifies **[CURRENT]**. No source found any entity-type-specific restriction on who within the business may prepare it, beyond the general authorized-signatory framework already documented across this project's GST procedures.

## Frequency

**Annual** — one filing per financial year, alongside/after GSTR-9.

## Deadline

**[CURRENT]** 31 December following the financial year end — same date as GSTR-9, and subject to the same historically-common-but-not-guaranteed extension pattern documented in `GSTR-9.md`.

## Prerequisites

- **Prerequisites:** GSTR-9 must be filed first — the GST Portal unlocks GSTR-9C only afterward. Audited financial statements for the year must already exist.
- **Required registrations:** GST Registration; no other registration is a GSTR-9C-specific prerequisite.

## Required Information

- **Required business information:** Turnover (to establish the ₹5cr threshold), registration category.
- **Required financial information:** Audited turnover, tax liability, and ITC figures, for comparison against GSTR-9's own reported figures across every rate/head.
- **Required fields/information:** Part A's turnover/tax-paid/ITC reconciliation tables plus the mandatory "reasons for difference" narrative field(s); Part B's self-certification. Field-by-field detail was not researched to instruction-level granularity, consistent with this task's scope boundary.

## Required Documents

- **Required documents:** Audited financial statements (Balance Sheet, P&L/Income & Expenditure Statement) in PDF format; the filed GSTR-9 for the same period.
- **Required forms:** Form GSTR-9C itself; Form DRC-03 (if additional liability is identified).

## How Annual Information Should Be Reconciled / How GSTR-9 Data Feeds This Statement

See the dedicated **Reconciliation Flow** section below.

## Step-by-Step Procedure

High-level only, per this task's scope boundary:

### Step 1
Confirm applicability — turnover exceeding ₹5 crore, and confirm GSTR-9 has already been filed for the same period.

### Step 2
Compare audited financial statements' turnover against GSTR-9's reported turnover (Part A, Turnover Reconciliation).

### Step 3
Compare audited-financials-derived tax liability, rate-wise, against GSTR-9's reported tax liability (Part A, Tax Paid Reconciliation / Table 9).

### Step 4
Compare audited-financials-derived ITC against GSTR-9's reported ITC (Part A, ITC Reconciliation).

### Step 5
For every material difference identified in Steps 2–4, prepare the mandatory reasons-for-difference explanation (Table 10/"9R").

### Step 6
Quantify any additional liability arising from unreconciled differences.

### Step 7
Where additional liability exists, prepare the corresponding Form DRC-03 payment (selecting "Reconciliation Statement" from its dropdown), with interest.

### Step 8
Upload the audited financial statements (PDF) and complete Part B self-certification.

### Step 9
Submit via DSC (companies/LLPs) or EVC (other eligible entity types).

### Step 10
Retain the resulting ARN as proof of filing.

## Official Portal

- **Portal/platform:** GST Common Portal (GSTN)
- **Official portal URL:** https://www.gst.gov.in/

## Payment

GSTR-9C itself creates no new routine payment obligation — any additional liability identified through reconciliation is paid via **Form DRC-03**, in cash, with applicable interest, following the same one-directional-correction asymmetry already documented in `GSTR-9.md` (DRC-03 can add liability/reduce claimed ITC, not the reverse).

## Verification / Certification

**WHAT verification/certification is required:**
- **[CURRENT]** **Self-certification** by the taxpayer's authorized signatory — no independent CA/CMA certification is legally required.
- **[HISTORICAL, up to FY 2019-20]** Mandatory certification by a Chartered Accountant or Cost Accountant, following a formal "GST audit" — this concept has effectively lapsed; searching for "GST audit" today mostly surfaces pre-2021 material.
- **Practical note:** many businesses continue to **voluntarily** involve a CA/CMA for accuracy, even though it is no longer a legal requirement — see Professional Escalation below.

## Records / Acknowledgement

- **Supporting records:** ARN; audited financial statements; the filed GSTR-9; any DRC-03 payment record.
- **Acknowledgement requirements:** ARN, generated on successful filing.
- **Post-filing actions:** None beyond ARN/record retention identified in this pass.

## What Happens When Discrepancies Are Identified

Every material discrepancy between audited financials and GSTR-9 figures requires a **mandatory** explanatory disclosure (Table 10/"9R") — this is not an optional field, regardless of the taxpayer's own view of materiality.

## What Happens When Additional Liability Is Identified

Quantified and paid via **Form DRC-03** (see Payment above). GSTR-9C's own no-revision rule (below) means this determination should be made carefully **before** filing, not corrected afterward through the return itself.

## Amendments / Corrections

**No online revision facility exists.** Once filed, GSTR-9C cannot be replaced through the portal, even where a wrong document was uploaded. Where an error is discovered post-filing:
- **Document-level errors:** voluntary written intimation to the jurisdictional proper officer, with the correct documents submitted alongside the originally-uploaded ones (each marked 'Incorrect'/'Correct'), retaining evidence of the correction for bona fide-error purposes. **This specific mechanism is single-sourced in this research — flagged `REQUIRES VERIFICATION`.**
- **Liability-level errors:** settled via DRC-03, as above.

## Penalties / Consequences

- **Late filing / late fee:** Governed by the **same Section 47(2) tiered structure documented in `GSTR-9.md`** (₹50/₹100/₹200 per day by turnover tier; the >₹20cr tier's cap is a **formally logged, unresolved conflict** — 0.5% vs. 0.25%, see `../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md`). **GSTR-9C-specific mechanism:** the fee clock runs from the later of GSTR-9's filing date or the annual-return due date, and stops only once **both** GSTR-9 and GSTR-9C are filed — a business that files GSTR-9 on time but delays GSTR-9C continues to accrue this joint fee.
- **Interest:** On any DRC-03-settled additional liability, at the same Section 50 rates documented elsewhere in this project (not independently re-verified as GSTR-9C-specific, but no reason to expect otherwise).

## Special Cases

Sub-₹5cr taxpayers (simply out of scope); the single-sourced document-correction mechanism; businesses voluntarily retaining a CA/CMA despite no legal mandate to do so.

## Common Errors

Not independently researched to a sourced GSTR-9C-specific "common mistakes" catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should the business involve a CA or other qualified professional**, per `../../CLAUDE.md` §13 and the facts above:
- **Practically necessary in most real cases**, even though no longer *legally mandatory*: reconciling GST-return figures against audited financial statements is a specialist accounting exercise most SME finance functions will want support for.
- Any material reconciling difference requiring the mandatory Table 10 narrative explanation.
- Any DRC-03 additional-liability determination arising from the reconciliation.
- Post-filing document-correction scenarios, given the unverified specificity of that single-sourced mechanism.
- Any determination resting on the still-open >₹20cr late-fee cap conflict.
- The underlying statutory/tax audit itself (Companies Act, Income-tax Act, etc.) that produces the audited financial statements GSTR-9C reconciles against — a separate, already-professionally-mandated process in its own right (cross-reference `RULE-MCA-002`/`RULE-ITAX-002` in `01_applicability/APPLICABILITY_RULES.md`).

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| GSTR-9 figures (turnover, tax, ITC as reported) | AUTOMATABLE (portal-internal, since GSTR-9C is gated to unlock only after GSTR-9 is filed) | Same portal-internal-automation caveat as documented in `GSTR-9.md`/`GSTR-1.md` — not a MyCA-side integration. |
| Audited financial statements (Balance Sheet, P&L) | DOCUMENT-DERIVABLE (PDF upload) or REQUIRES PROFESSIONAL INPUT (the underlying audit itself) | The audit that *produces* these statements is a separate, already-professional-mandated procedure; GSTR-9C's own requirement is simply to reconcile against the finished output. |
| Turnover (for ₹5cr threshold determination) | BUSINESS PROFILE, or AUTOMATABLE via accounting/GST data **if a verified integration existed** | `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` `BP-012` — no verified integration currently exists in this project. |
| Books of account (underlying the audited financials, for explaining differences) | MANUAL or AUTOMATABLE via accounting software (Tally/Zoho/QuickBooks) **if a verified integration existed** | No such integration currently exists or was verified in this project (consistent with every prior GST procedure's equivalent finding). |
| Reasons-for-difference narrative | REQUIRES PROFESSIONAL INPUT | Inherently a judgment-and-explanation task, not a data-lookup one. |
| DRC-03 additional-liability computation | REQUIRES PROFESSIONAL INPUT | Given the correction asymmetry and interest computation involved. |
| Razorpay/payment-system data (per the task's example source list) | Not applicable / no clear data requirement identified | GSTR-9C reconciles GST-return figures against audited financials, not payment-gateway transaction data directly — flagged rather than forced into a classification, since no source in this pass identified a Razorpay-relevant data point specific to GSTR-9C. |

## Reconciliation Flow

Per the task's explicit requirement, documenting the intended future MyCA workflow as its own artifact — **no automation of filing is implied or built in this research phase; this is a design description only**, extending `GSTR-9.md`'s equivalent flow with GSTR-9C's audited-financials-specific reconciliation axis.

```
BOOKS OF ACCOUNTS  +  GST DATA  +  GSTR-1  +  GSTR-3B  +  GSTR-9
   (audited Balance      (the full year's underlying GST filings,
    Sheet, P&L)            already reconciled once at the GSTR-9
                            stage per GSTR-9.md's own flow)
        │                            │
        └────────────────────────────┘
                     │
                     ▼
              RECONCILIATION
   (audited-financials turnover  ↔  GSTR-9 turnover
    audited-financials tax       ↔  GSTR-9 tax liability, rate-wise
    audited-financials ITC       ↔  GSTR-9 ITC)
                     │
                     ▼
           DIFFERENCE IDENTIFICATION
   (any gap between the audited-financials side and the
    GSTR-9 side, across turnover/tax/ITC)
                     │
                     ▼
                EXPLANATION
   (mandatory Table 10/"9R" narrative for every material
    difference — not optional)
                     │
                     ▼
        ADDITIONAL LIABILITY IF APPLICABLE
   (quantified from the unreconciled differences;
    to be settled via DRC-03, with interest)
                     │
                     ▼
   PROFESSIONAL REVIEW/CERTIFICATION WHERE REQUIRED
   (no longer a *legal* certification requirement, current law —
    but practically where most businesses still engage a CA/CMA,
    given the audited-financial-statement reconciliation's
    specialist nature; this step is genuinely optional under
    current law, unlike the historical pre-August-2021 regime
    where it was mandatory)
                     │
                     ▼
              OFFICIAL SUBMISSION
   (via the GST Common Portal, gated to unlock only after
    GSTR-9 is filed; DSC or EVC authentication per entity type)
                     │
                     ▼
              RECORD RETENTION
   (ARN, audited financials, filed GSTR-9, any DRC-03 payment —
    retained per the general record-retention pattern already
    noted across this project's GST procedures)
```

This chain deliberately marks the "professional review/certification" step as **optional-but-common** under current law, rather than mandatory — a departure from how a pre-August-2021 version of this same workflow would have needed to model it as a **required** gate.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; any gap found is documented here, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-009` (GST registered?) — shared top-level gateway.
- `BP-202` (GST registration category) — determines exclusion (ISD/TDS/TCS/CTP/NRTP entities don't file GSTR-9C).
- `BP-012` (turnover) — **the central determinant**: resolves the ₹5cr GSTR-9C threshold directly (the same question already resolves GSTR-9's ₹2cr threshold, per `GSTR-9.md`'s equivalent finding — no new question needed).

### Entity types

All 12 in `../../00_master/ENTITY_TYPES.md` potentially affected — turnover/registration-category-gated, not entity-type-gated.

### GST registration status

Precondition, same as every other GST procedure in this project.

### Turnover information

`BP-012` resolves both the GSTR-9 (₹2cr) and GSTR-9C (₹5cr) thresholds — no additional turnover-specific question needed.

### Financial-year information

GSTR-9C is inherently tied to the same financial year as GSTR-9 — no separate BP question needed beyond the business's existing operating-period context (`BP-004`, `BP-013`).

### Audit-related information

**No current BP question captures whether a business has already had its financial statements audited**, or by when — this is relevant because GSTR-9C's own deadline (31 December) presupposes audited financials already exist by that point, which in turn depends on the business's own statutory/tax-audit timeline (cross-reference `RULE-MCA-002`/`RULE-ITAX-002`). This is flagged as a genuine sequencing dependency the questionnaire does not currently surface — see gap #1 below.

### GSTR-9 applicability

A precondition — GSTR-9C cannot apply to a business for which GSTR-9 itself doesn't apply (turnover ≤ ₹2cr).

### Conditions that trigger GSTR-9C

Turnover > ₹5 crore, resolved via `BP-012`.

### Conditions that exempt the business

Turnover ≤ ₹5 crore; ISD/TDS/TCS/CTP/NRTP registration category, resolved via `BP-202`.

### Professional certification requirements

**None, under current law** — see Certification History. No BP question is needed to capture a *mandatory* certification requirement, since none currently exists; however, no current question captures whether a business *intends* to voluntarily engage a CA/CMA for GSTR-9C, which could be a useful signal for MyCA's own professional-referral logic (see gap #2 below).

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question or applicability rule captures the audited-financial-statements timing dependency** — GSTR-9C presupposes the business's statutory/tax audit is already complete by the time GSTR-9C is due, but nothing currently connects `RULE-MCA-002`/`RULE-ITAX-002` (audit applicability) to a GSTR-9C-readiness signal. Recommend a future `01_applicability/` revision consider this sequencing explicitly.
2. **No dedicated applicability rule exists for GSTR-9C itself** — same category of gap already flagged for GSTR-9 and GSTR-1 in prior tasks (no `RULE-GST-00X`-equivalent encodes "IF `BP-012` > ₹5cr THEN GSTR-9C applies"). `01_applicability/APPLICABILITY_ENGINE.md`'s "Applicable Procedures" table does not currently name GSTR-9C at all (only GSTR-3B/GSTR-1 were named there originally) — this is a small additional gap beyond what was flagged for GSTR-9.
3. **No BP question captures voluntary CA/CMA-engagement intent for GSTR-9C** specifically — a minor gap relevant to MyCA's potential professional-referral functionality, not a compliance-determination gap per se.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_9c/SOURCES.md` (41 sources: 1 T1 primary-rule citation via secondary quotation, 1 mirrored official form PDF of uncertain currency, 39 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_9c.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No new formal conflict logged this pass (the GSTR-9C-specific late-fee mechanism found layers onto, rather than duplicates, the already-logged GSTR-9 >₹20cr cap conflict). One clearly outdated source was caught and explained (certification claim) rather than treated as a live dispute. This research **resolves** `gstr_9.md`'s previously-open certification-history question — see the Cross-reference note in `../../02_extracted_knowledge/gst/gstr_9c.md`. Remaining `REQUIRES VERIFICATION` points: the single-sourced document-correction mechanism, exact current table numbering, and pre-2021 threshold history — see that file's Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor found is Notification No. 29/2021–Central Tax (30 July 2021, effective 1 August 2021), applicable from FY 2020-21 onward.

## Expansion 2026-09-20 — Annual-return reconciliation applicability: RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Scope:** the annual-return reconciliation decision chain GSTR-9 (aggregate turnover above ₹2 crore mandatory) → GSTR-9C (above ₹5 crore, self-certified from FY 2020-21; CA/CMA certification was historical up to FY 2019-20). Distinguish the financial year from the due-date year: the FY 2025-26 return is due 31 December 2026, a future date relative to September 2026 and subject to the extension pattern in `GSTR-9.md`. Late-fee mechanics are logged in `../../05_conflicts_and_review/conflicts/gstr_9_late_fee_cap_above_20cr.md`. No new primary source was opened in this pass; sources remain those in `../../01_raw_sources/gst/gstr_9c/SOURCES.md` (SUPPORTED; no primary-text fetch).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** GSTIN and registration type (regular / ISD / TDS-TCS deductor / casual / non-resident); aggregate turnover for the FY; audited financial statements available; GSTR-9 filing status and date; book-vs-return differences; additional liability identified.
**CONDITIONS:** IF aggregate turnover > ₹2 crore → GSTR-9 required. IF turnover > ₹5 crore AND not ISD / s.51/52 registrant / casual / non-resident → GSTR-9C required (Rule 80(3)). IF turnover ≤ ₹5 crore → no GSTR-9C. GSTR-9C unlocks only after GSTR-9 is filed. IF additional liability found → DRC-03. Certification: self (current); CA/CMA only historical or voluntary. Due 31 December following the FY. Section 47(2) late fee accrues jointly from the later of GSTR-9 filing date or due date until GSTR-9C is filed (as recorded).
**OUTPUTS:** GSTR-9C required (Y/N); deadline; forms (GSTR-9C, DRC-03); records (audited statements PDF, GSTR-9); escalation for large reconciliation differences.

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Aggregate turnover per GSTIN per FY | ₹2 cr / ₹5 cr thresholds | GSTR-9, GSTR-9C | State-registration level | Yes (annual) |
| GST registration category (ISD, TDS/TCS, casual, NR) | Exclusions | GSTR-9C | No | Yes |
| Whether financial statements are audited and when finalised | Prerequisite | GSTR-9C, PROC-AUDIT-001 | Entity-specific | Yes |
| Multiple GSTINs under one PAN | Per-GSTIN vs PAN-level aggregation | GSTR-9C | State-specific | Yes |
| Special-category-state flags | Threshold conflict interaction | GST conflict log | State-specific | Later |
