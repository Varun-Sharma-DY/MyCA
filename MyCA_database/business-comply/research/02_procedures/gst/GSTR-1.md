# GSTR-1 — Details of Outward Supplies

Built from `../../02_extracted_knowledge/gst/gstr_1.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Two sections beyond the template's own list are used here, both already-established additions from the prior two procedures (`Data Source Mapping`) or newly added this task and flagged accordingly (`Reconciliation Model`, added because this task explicitly requires documenting the future SOURCE DATA → ... → ACKNOWLEDGEMENT workflow as its own artifact, not folded into the brief "Verification" section).

## Procedure Metadata

- **Procedure ID:** PROC-GST-005 (per `../PROCEDURE_RESEARCH_STATUS.md`)
- **Procedure name:** GSTR-1 — Details of Outward Supplies
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments — GSTN operates the filing portal.

## Applicability

- **WHAT is GSTR-1:** The invoice-level statement of outward supplies a registered person furnishes each tax period — the detailed disclosure return that (since July 2025) directly feeds GSTR-3B's outward-liability figures (see Relationship with GSTR-3B, below).
- **WHO needs to file it:** Normal (regular) taxpayers and casual taxable persons holding an active GST registration. **Not** required from composition taxpayers (GSTR-4 instead), ISDs (GSTR-6), NRTPs (GSTR-5), certain OIDAR providers (IGST Sec. 14 carve-out), TDS deductors, or e-commerce operators' own Section 52 TCS return (GSTR-8) — though e-commerce-*related* data still appears **within** a normal taxpayer's own GSTR-1 (Tables 14/15).
- **Applicable entity types:** All 12 entity types in `../../00_master/ENTITY_TYPES.md` can potentially be affected — driven by GST registration/category, not legal form.
- **Trigger conditions:** Active GST registration as a normal taxpayer or casual taxable person (mirrors GSTR-3B's own trigger).
- **Relevant financial thresholds:** QRMP scheme eligibility (monthly vs. quarterly filing) is turnover-gated at **₹5 crore** aggregate annual turnover. Rule 59's invoice-wise-vs-consolidated reporting granularity threshold is **₹2.5 lakh** for inter-state unregistered-recipient supplies (flagged against a possibly-distinct ₹1 lakh "B2C Large" table-classification figure — see extracted-knowledge Open Question #3).
- **State-specific considerations:** None identified specific to GSTR-1 itself (contrast with GST registration's special-category-state threshold dispute).
- **Industry-specific considerations:** E-commerce (Tables 14/14A/15/15A).

## Legal Basis

Section 37, CGST Act, 2017; Rule 59, CGST Rules, 2017; Rule 46 (invoice numbering); Section 47 (late fee); Notification No. 12/2024–Central Tax (GSTR-1A). Full detail and per-provision confidence: `../../02_extracted_knowledge/gst/gstr_1.md`'s Legal Basis section.

## Who Must Perform It

The registered person, via its authorized signatory (director/designated partner/proprietor/karta/trustee per entity type — cross-reference `../../00_master/ENTITY_TYPES.md`). Filing authentication: EVC (OTP-based) for most entity types; **DSC mandatory for companies and LLPs**.

## Frequency

Monthly (standard) or quarterly (QRMP scheme, turnover ≤ ₹5 crore), with an optional monthly Invoice Furnishing Facility (IFF) available to QRMP filers for the first two months of each quarter.

## Deadline

- Monthly filers: **11th** of the following month (statutory text cites 10th — flagged `REQUIRES VERIFICATION`, treat 11th as current).
- QRMP quarterly filers: **13th** of the month following the quarter.
- IFF (QRMP, optional, M1/M2 only): **13th** of the following month.

## Prerequisites

- **Prerequisites:** Active GST registration; underlying sales/outward-supply records for the period (invoices, credit/debit notes, advance receipts where relevant) already generated/available.
- **Required registrations:** GST Registration (`../../02_procedures/gst/GST-Registration.md`) — no other registration is a prerequisite specifically for GSTR-1.

## Required Information

- **Required business information:** GST registration category, filing frequency (monthly/QRMP), IFF election if QRMP.
- **Required financial information:** Invoice-level and consolidated outward-supply data across every applicable table (B2B, B2C Large/Others, exports, SEZ, deemed exports, credit/debit notes, advances, e-commerce Tables 14/15, HSN-wise summary).
- **Required fields/information:** Per-invoice: invoice number/date, recipient GSTIN (B2B), place of supply, taxable value, tax rate, tax amount by head. Field-by-field detail within each table's UI was not researched in this pass, consistent with the "no step-by-step filing instructions yet" boundary.

## Required Documents

- **Required documents:** None uploaded as part of GSTR-1 itself — it is a data-entry/summary return (via manual entry or JSON upload), not a document-attachment one. Underlying invoices/notes must exist and be retained, but are not submitted with the return.
- **Required forms:** Form GSTR-1 itself; Form GSTR-1A (optional, same-period correction before GSTR-3B filing).

## Step-by-Step Procedure

High-level only, per this task's scope boundary:

### Step 1
Log in to the GST Portal; navigate to Services → Returns → Returns Dashboard; select financial year and tax period.

### Step 2
Choose "Prepare Online" (manual entry) or "Prepare Offline" (upload a JSON export from accounting/GST software).

### Step 3
Review/enter data across the applicable tables — B2B (4A/4B), B2C Large (5), exports/SEZ/deemed exports (6A/6B/6C), B2C Others (7), credit/debit notes (9B) and their amendments (9C), amendments to prior invoices (9A), advances (11), e-commerce (14/14A, 15/15A if applicable), and the HSN-wise summary (12) with its mandatory B2B/B2C split.

### Step 4
Reconcile auto-populated e-invoice records (tagged with Source='E-invoice' and an IRN) against the business's own invoice records — see Reconciliation Model below; note that manually editing an auto-populated record clears its IRN tag.

### Step 5
Submit and file using EVC (OTP) or DSC (mandatory for companies/LLPs).

### Step 6
Retain the generated ARN as proof of filing.

### Step 7 (if a correction to the same period is needed before GSTR-3B filing)
File Form GSTR-1A, available on the portal from the GSTR-1 due/filing date (whichever later) until the corresponding GSTR-3B is filed.

### Step 8 (Nil returns only)
File via the standard portal nil-return flow, or via SMS to 14409 (`NIL R1 <GSTIN> <tax period>`, confirmed via `CNF R1 <code>`) — only if genuinely nothing to report (no supplies, no RCM supply, no amendments, no notes, no service advances) and no unfiled saved draft exists on the portal.

## Official Portal

- **Portal/platform:** GST Common Portal (GSTN)
- **Official portal URL:** https://www.gst.gov.in/

## Payment

GSTR-1 itself carries **no tax-payment obligation** — it is a disclosure return. Tax is paid via GSTR-3B (see `GSTR-3B.md`'s Payment section). Late fee for GSTR-1 (if applicable) is paid in cash, not via ITC, mirroring GSTR-3B's late-fee payment mechanics.

## Verification

**HOW data should be checked before filing:** See the dedicated Reconciliation Model section below for the full SOURCE DATA → ... → ACKNOWLEDGEMENT workflow this task requires documented separately.

**HOW the government verifies it:** GSTR-1 itself is largely a self-reported disclosure without an equivalent officer-verification/approval step (contrast with GST registration's officer-review process) — its "verification" in practice happens through downstream reconciliation (recipients' GSTR-2A/2B, the supplier's own GSTR-3B, and eventual departmental scrutiny/audit), not a pre-filing government check.

## Records / Acknowledgement

- **Supporting records:** ARN (proof of filing); underlying sales invoices, credit/debit notes, e-invoice IRN records (particularly where an auto-populated record was later manually edited, since the GSTR-1 table's own IRN tag resets, though the IRP-side record remains independently retrievable).
- **Acknowledgement requirements:** ARN, generated on successful filing and communicated by SMS/email — this, not the "Submit" click itself, is the actual proof of filing.
- **Post-filing actions:** None beyond ARN retention identified in this pass; downstream, the filing triggers recipients' GSTR-2A/2B updates and (since July 2025) the filer's own GSTR-3B auto-population.

## Exceptions

OIDAR/IGST-Sec.-14 carve-out; nil-filing eligibility conditions (see Special Cases in the extracted-knowledge file); casual taxable persons file alongside normal taxpayers rather than being excluded.

## Amendments / Corrections

Two distinct mechanisms, not interchangeable:
- **Table 9A** (amend a prior period's B2B/export invoices) and **Table 9C** (amend a prior period's credit/debit notes) — both operate **within a later period's GSTR-1**, with any resulting differential tax payable in the period of amendment, not retroactively.
- **Form GSTR-1A** — corrects the **same period's** GSTR-1, after that period's GSTR-1 is filed but before that period's GSTR-3B is filed; optional; has grown materially more important since the July 2025 GSTR-3B hard-locking change (see `GSTR-3B.md`), since it became the primary route to fix outward-liability data before it locks into GSTR-3B.
- **Rectification cutoff:** best-supported current figure is **30 November following the relevant financial year, or before filing the annual return, whichever is earlier** — an older "September/GSTR-3" statutory reference was found and is very likely superseded, but the exact amending instrument is unconfirmed (`REQUIRES VERIFICATION`).

## Penalties / Consequences

- **Late filing:** Late fee under Section 47 — same structure as GSTR-3B (₹50/day with-liability, ₹20/day nil, turnover-tiered caps ₹2,000/₹5,000/₹10,000, nil capped at ₹500).
- **What happens if information is incorrect:** No direct in-return penalty distinct from the late-fee/interest framework was identified specifically for *inaccurate-but-timely* GSTR-1 data in this pass — the practical consequence is downstream: incorrect data propagates into GSTR-3B (post-July-2025 hard-locking) and into recipients' GSTR-2A/2B/ITC claims, which is where real financial consequences (ITC mismatches, department notices) tend to surface. This is a genuine gap in this pass's research — flagged rather than guessed at.
- **What happens if filing is late:** Late fee as above; additionally, two consecutive periods of *GSTR-3B* non-filing blocks *GSTR-1* filing (Rule 59(6), documented in `GSTR-3B.md`) — the inverse dependency (does late/non-filing of GSTR-1 itself block anything else) was not independently identified in this pass.

## Common Errors

Not independently researched to the depth of identifying specific, sourced "common mistakes" in this pass — per `../PROCEDURE_SCHEMA.md`'s note, this field is populated last. Left as "Not yet researched."

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13 and the facts above:
- Reconciling the Rule 59 (₹2.5L) vs. Table 5 (₹1L) threshold discrepancy for a specific business's actual classification needs, until independently resolved.
- Any amendment involving a materially large differential tax liability (Table 9A/9C), given the "payable in the period of amendment" rule's cash-flow implications.
- E-commerce Table 14/15 reporting, given the split responsibility between supplier and ECO under Section 9(5).
- Any GSTR-1/GSTR-3B/books mismatch surfaced during reconciliation that isn't a simple data-entry fix.
- Determining whether a specific supply qualifies for the invoice-wise vs. consolidated reporting distinction at the margins of the disputed threshold figures.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| GST registration category, filing frequency | BUSINESS PROFILE | `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` `BP-202`, `BP-204`. |
| Invoice-level outward-supply data (B2B/B2C/exports/etc.) | AUTOMATABLE (from accounting software, if a verified integration existed) or MANUAL/DOCUMENT UPLOAD (JSON from Tally/other GST-return-prep software) | GSTR-1's own "Prepare Offline" JSON-upload flow is a **portal-native** automation path already in wide practical use (via Tally/other software exporting a compliant JSON) — but this is **not a MyCA-side verified integration**; MyCA would need to build/verify its own such export before claiming this as automated. |
| E-invoice data (IRN, auto-populated tables) | AUTOMATABLE (portal-internal, from the IRP) | This automation exists **within the GST ecosystem itself** (IRP → GST system → GSTR-1), not as a MyCA-built integration — MyCA's role would be to help the user review/reconcile these already-auto-populated records, not to independently source them. |
| Credit/debit notes | DOCUMENT-DERIVABLE or MANUAL | No verified MyCA-side integration; today, sourced from the business's own note-issuance records. |
| Advances received (Table 11) | MANUAL or REQUIRES PROFESSIONAL INPUT | Identifying which receipts constitute a taxable "advance" (vs. e.g. a security deposit) is a judgment call not reliably automatable from raw bank/payment data alone. |
| HSN/SAC classification | REQUIRES PROFESSIONAL INPUT (in ambiguous cases) or BUSINESS PROFILE (where already known/fixed for a business's product line) | Cross-reference `BP-007` (product/service description) as a starting point; exact HSN/SAC-digit determination is a classification judgment call. |
| Place of supply | MANUAL or REQUIRES PROFESSIONAL INPUT | Rule-based in principle (governed by IGST Act place-of-supply provisions, not researched in this pass) but requires correct application per transaction type. |
| E-commerce Table 14/15 data | DOCUMENT-DERIVABLE (from the ECO's own reporting/settlement data) or MANUAL | No verified integration with any specific e-commerce platform exists; the task explicitly lists Razorpay as a payment-system example — Razorpay is a **payment gateway**, not an e-commerce marketplace operator in the Section 52/9(5) sense, so it is unlikely to be the relevant data source for *this specific* table even if it were integrated; flagged rather than assumed. |
| Books of account / sales register (for reconciliation) | MANUAL or AUTOMATABLE via accounting software (Tally/Zoho/QuickBooks) **if a verified integration existed** | No such integration currently exists or was verified in this project (consistent with `GSTR-3B.md`'s equivalent finding). |

## Reconciliation Model

Per the task's explicit requirement, documenting the intended future MyCA workflow as its own artifact — **no automation of filing is implied or built in this research phase; this is a design description only.**

```
SOURCE DATA
   (sales invoices, credit/debit notes, advance receipts,
    e-invoice/IRN records, e-commerce/ECO settlement data)
        │
        ▼
VALIDATION
   (each source record checked for completeness/consistency —
    e.g., invoice numbering per Rule 46, GSTIN format for B2B,
    place-of-supply populated, HSN/SAC assigned)
        │
        ▼
RECONCILIATION
   (a) sales register / books  ↔  GSTR-1 line items
   (b) e-invoice/IRN data      ↔  auto-populated GSTR-1 records
       (flag any manually-edited record — IRN tag is lost)
   (c) e-way bill data         ↔  GSTR-1 supplies
       (expect partial overlap only — not a 1:1 match, since
        e-way bills track goods movement, not every movement
        is a "supply")
   (d) prior-period amendments ↔  Table 9A/9C entries, or
       same-period corrections ↔  GSTR-1A (if used)
        │
        ▼
GSTR-1 PREPARATION
   (populate all applicable tables: 4A/4B, 5, 6A/6B/6C, 7,
    9A/9B/9C, 11, 12 [HSN, B2B/B2C split], 14/14A, 15/15A)
        │
        ▼
USER REVIEW
   (business owner/accountant reviews the prepared return —
    this is the human-in-the-loop checkpoint; MyCA's role stops
    at preparation and review support, not autonomous submission)
        │
        ▼
OFFICIAL GST PORTAL
   (data entered/uploaded via the GST Common Portal itself —
    MyCA does not operate its own filing channel)
        │
        ▼
FILING
   (EVC or DSC authentication, per entity type)
        │
        ▼
ACKNOWLEDGEMENT
   (ARN generated and retained as proof of filing;
    downstream — recipients' GSTR-2A/2B update, and since
    July 2025, the filer's own GSTR-3B Tables 3.1/3.2 auto-populate
    from this filing)
```

This chain is deliberately drawn to end at ACKNOWLEDGEMENT, not to loop back into an automated GSTR-3B filing step — that connection is documented (see Relationship with GSTR-3B below and in `GSTR-3B.md`) but is out of scope to automate in this research phase, consistent with the task's explicit instruction not to automate filing.

## Relationship with GSTR-3B

- GSTR-1 = detailed, invoice-level disclosure; GSTR-3B = summary, self-assessed, tax-paying return.
- **Since July 2025** (cross-confirmed by this GSTR-1 research, via GSTR-1A's documented rise in importance, independently corroborating the date found in `GSTR-3B.md`), GSTR-3B's outward-liability Tables 3.1/3.2 **auto-populate directly from GSTR-1/GSTR-1A and are non-editable** — GSTR-1 (as corrected via GSTR-1A if needed) is now the authoritative upstream source for that data, not a separately-keyed, independently-reconciled return.
- GSTR-1's Tables 14/15 (e-commerce) specifically feed GSTR-3B's Table 3.1.1.
- The dependency runs both ways: GSTR-1 data now feeds GSTR-3B directly (post-July-2025), while separately, **GSTR-3B filing status gates GSTR-1 filing eligibility** — two consecutive periods of GSTR-3B non-filing blocks GSTR-1/IFF filing under Rule 59(6) (pre-existing since December 2020, documented in `GSTR-3B.md`).
- Correction pathways differ by return: GSTR-1 corrections run through Section 37(3) mechanics (Table 9A/9C or GSTR-1A); GSTR-3B corrections run through Section 39(9) mechanics (adjustment in a later period's return) — not interchangeable.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; any gap found is documented here, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-009` (GST registered?) — top-level gateway, shared with GSTR-3B and GST Registration.
- `BP-202` (GST registration category) — determines exclusion (composition/ISD/NRTP/OIDAR-carve-out entities don't file GSTR-1 at all).
- `BP-204` (GST return filing frequency: monthly/QRMP) — **filing-frequency determinant**, directly sets the 11th-vs-13th due-date track.
- `BP-012` (turnover) — **turnover-related determinant**: resolves QRMP's ₹5 crore eligibility threshold (this research's own finding, not previously captured anywhere in `01_applicability/`).
- `BP-210` (goods/services/both) — indirect relevance (advances are predominantly a services-side phenomenon per this research, though the question itself is GST-registration-oriented, not GSTR-1-specific).
- `BP-701`/`BP-702` (import/export) — **export/import determinant**: routes to Table 6A (exports) reporting.
- `BP-206` (e-commerce Y/N) — **e-commerce determinant**: routes to Tables 14/14A (if supplying through an ECO) or 15/15A (if the business *is* an ECO liable under Section 9(5) — a distinction `BP-206` does not currently capture, see gap below).
- `BP-205`/`BP-207`/`BP-208` (inter-state supply, ISD, reverse charge) — shared Section 24/37 relevance signals, already present from the GST Registration/GSTR-3B connections.

### Relevant applicability rules (`../../01_applicability/APPLICABILITY_RULES.md`)

- `RULE-GST-001`/`RULE-GST-002` — govern *whether GST registration applies at all*, which is the precondition for GSTR-1; no GSTR-1-*specific* rule currently exists in `APPLICABILITY_RULES.md` (the file's "Applicable Procedures" table in `01_applicability/APPLICABILITY_ENGINE.md` names GSTR-3B/GSTR-1 as known form names, per `CLAUDE.md`'s own example, but does not yet encode a *distinct* GSTR-1 applicability/frequency rule separate from GST registration's own rule). **This is a genuine gap** — see below.

### Required registrations

GST Registration only (`../../02_procedures/gst/GST-Registration.md`).

### Data requirements triggered by different business activities

- Export activity → Table 6A data requirement.
- SEZ supply activity → Table 6B data requirement.
- E-commerce supply/operation → Tables 14/14A or 15/15A data requirement (split by supplier vs. ECO role).
- Service-heavy business models → Table 11 (advances) becomes materially more relevant, per this research's finding that advances are predominantly a services phenomenon.
- Any reverse-charge-liable inward-affecting activity → Table 4B disclosure (supplier-side reporting of RCM-liable supplies).

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated applicability rule exists for GSTR-1's own filing-frequency/due-date determination.** `RULE-GST-001`/`002` establish *that* GST registration (and therefore, implicitly, GSTR-1 filing) applies — but nothing in `01_applicability/APPLICABILITY_RULES.md` currently encodes "IF `BP-012` ≤ ₹5 crore AND QRMP elected THEN GSTR-1 due 13th quarterly, ELSE due 11th monthly." Recommend a new `RULE-GST-003`-type rule in a future `01_applicability/` revision (not created here, per instruction).
2. **`BP-206` (e-commerce Y/N) cannot distinguish "supplies through an ECO" from "is an ECO liable under Section 9(5)"** — these route to entirely different GSTR-1 tables (14/14A vs. 15/15A) with different reporting granularity (rate-wise for the former's B2C leg vs. invoice-level for B2B in the latter). This is the same underlying question flagged as a gap in `GST-Registration.md`'s applicability-connection section (regarding the e-commerce threshold carve-out) — both point to `BP-206` needing to become a more granular question (or a follow-up sub-question) in a future `BUSINESS_PROFILE_QUESTIONNAIRE.md` revision.
3. **No BP question captures QRMP *election* specifically** (as distinct from `BP-204`'s general "filing frequency" capture) — if `BP-204` already captures this adequately, no gap exists; but the *IFF opt-in* (a sub-choice within QRMP) has no corresponding question at all. Minor gap, flagged for completeness.
4. **No BP question or rule captures HSN/SAC classification** at any level of detail — this affects not just GSTR-1's Table 12 but potentially other domains; flagged here as the point of first discovery in this project's research, not assumed to be GSTR-1-exclusive.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_1/SOURCES.md` (48 sources: 10 official/T1–T2, all cited via secondary description — no direct fetch attempted in this pass — and 38 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_1.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict was formally logged in this pass (unlike the prior two procedures), but multiple `REQUIRES VERIFICATION` points remain — see `../../02_extracted_knowledge/gst/gstr_1.md`'s Open Questions for the authoritative list (not repeated here to avoid drift between the two files).

## Last Verified

- **Last verified date:** 2026-08-21 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; most specific dated anchors found are Notification No. 12/2024–Central Tax (10 July 2024, GSTR-1A) and the January 2024 introduction of Tables 14/15, plus the May 2025 HSN B2B/B2C-split change.
