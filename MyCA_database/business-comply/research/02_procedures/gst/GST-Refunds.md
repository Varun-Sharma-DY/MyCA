# GST Refunds — Complete Application and Processing Workflow

Built from `../../02_extracted_knowledge/gst/gst_refunds.md`. This is the broadest single procedure file in this project to date, per the task's explicit instruction to cover the complete refund ecosystem rather than a single form. Structure follows the task's own requested framing (WHAT/WHO/WHEN/WHY/APPLICABILITY/REQUIRED DATA/DOCUMENTS/PREPARATION/STEP-BY-STEP/PORTAL/VERIFICATION/RECORDS/ERROR HANDLING/CONSEQUENCES/PROFESSIONAL ESCALATION), extended with the `Data Source Mapping`/`MyCA Applicability Connection` sections established elsewhere in this project.

## ⚠️ Read this before anything else in this file

**"GST Refunds" is a family of distinct categories, not one procedure.** Zero-rated exports, SEZ supplies, deemed exports, inverted duty structure, excess cash-ledger balance, and mistaken/wrong-head payments each have their own eligibility conditions, relevant date for the 2-year limitation, and (for some) their own calculation formula. **Do not apply any rule below universally** — every rule is mapped explicitly to the category it governs.

## Procedure Metadata

- **Procedure ID:** PROC-GST-023 (new)
- **Procedure name:** GST Refunds — Complete Application and Processing Workflow
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## WHAT

The complete GST refund ecosystem under **Section 54, CGST Act, 2017** — described by multiple sources as a complete, exhaustive code (no refund can be granted outside its four corners on equity grounds alone) — covering excess cash-ledger balances, zero-rated supplies (exports/SEZ), deemed exports, inverted duty structure, excess/mistaken tax payments, and other Section 54(8)(e) residual categories, from initial eligibility determination through final disbursement.

## WHO

Any GST-registered taxpayer with a valid refund claim under one of Section 54's categories. WHO can claim varies by category (see Applicability below) — notably, for deemed exports, **either** the supplier or the recipient can claim, but not both for the same supply; for SEZ supplies, the **supplier** (not the SEZ unit/developer) is generally the claimant.

## WHEN

Event-driven, per category — an export occurs, an inverted-duty ITC accumulation exists, an excess cash-ledger balance exists, or a mistaken payment is discovered. Subject to the **2-year limitation period from the category-specific relevant date** (Section 54(1)) — **except** excess Electronic Cash Ledger balance claims, which have **no** time limit at all.

## WHY

To return tax that was either never legally due (exports/zero-rated supplies, by design, are not meant to bear domestic GST), over-collected relative to actual liability (inverted duty structure, excess payment), or simply over-deposited by the taxpayer's own cash (excess cash-ledger balance) — preserving GST's core design as a destination-based, value-added tax that should not cascade onto exports or accumulate as a permanent, unusable credit.

## Applicability — Category by Category

| Category | Who can claim | Key condition | Relevant date (2-yr limit) |
|---|---|---|---|
| Export of goods (with IGST payment) | Exporter | Goods physically shipped | Date of shipment |
| Export of goods/services (under LUT, no tax) | Exporter | Valid LUT (RFD-11) on file | Date of shipment / receipt of payment |
| Export of services | Exporter | BRC/FIRC evidencing foreign-currency receipt | Receipt of payment in convertible forex |
| Supply to SEZ unit/developer | Supplier (DTA entity) | SEZ-officer-endorsed receipt proof; SEZ unit/developer non-ITC-availment declaration | Per export-adjacent rules |
| Deemed exports | Supplier OR recipient (not both) | Supply within a notified deemed-export category (e.g., to EOU/EHTP/STP/BTP) | Per category-specific rules |
| Inverted duty structure | Registered person with input-rate > output-rate | Rule 89(5) formula-capped, not full accumulated ITC | Per category-specific rules |
| Excess Electronic Cash Ledger balance | Any taxpayer | Balance exists | **No limitation period** |
| Excess/mistaken tax payment, wrong-head payment | The taxpayer who overpaid | Evidence of the error | Date of payment |
| Other Section 54(8)(e) categories | Varies | Illegal levy, double payment, retrospective notification effect, order cancellation | Varies |

## Required Data — Category by Category

- **All categories:** GSTIN, refund category, claimed amount, bank account for disbursement.
- **Exports:** shipping bill/bill-of-export number and date (goods) or BRC/FIRC (services); export invoice details; **GSTR-1 Table 6A** (exports) reconciled against GSTR-3B.
- **SEZ supplies:** SEZ-officer endorsement reference; **GSTR-1 Table 6B**.
- **Deemed exports:** **GSTR-1 Table 6C**; notified-category confirmation.
- **Inverted duty structure:** turnover of inverted-rated supply; Net ITC on inputs; Adjusted Total Turnover; tax payable on the inverted-rated supply — all as defined specifically for Rule 89(5) (see Calculations below).
- **Excess cash ledger:** the ledger balance itself (auto-populated from the portal).
- **Excess/mistaken payment:** evidence of the erroneous payment and the correct liability figure.

## Required Documents

- **Claims >₹2 lakh (most categories, subject to unjust-enrichment scrutiny):** CA/CWA certificate (Annexure 2 to RFD-01) certifying tax incidence was not passed on.
- **Exports:** shipping bill/BRC/FIRC as above; copy of LUT (if claiming under the without-tax-payment route).
- **SEZ supplies:** SEZ-officer-endorsed proof of receipt; non-availment declaration.
- **General:** the correct category-specific RFD-01 statement/annexure (Statement 1–7 — exact mapping not fully confirmed in this pass, `REQUIRES VERIFICATION`); filing the wrong statement is a common cause of deficiency memos.

## Preparation — GST Data Reconciliation (a Hard Precondition)

**GSTR-1 vs. GSTR-3B reconciliation is a prerequisite for export-related claims** — if declared export values don't agree between the two, the claim will be queried before even reaching provisional sanction. The applicant should have already filed GSTR-1 and GSTR-3B for the period in which the relevant supply was made, with the correct GSTR-1 tables (6A/6B/6C) populated.

## Calculations — Category-Specific Formulas (Do Not Conflate)

### Rule 89(4) — Zero-rated supply (LUT route)
**Refund = (Turnover of zero-rated supply ÷ Adjusted Total Turnover) × Net ITC** (Net ITC here excludes capital goods ITC).

### Rule 89(5) — Inverted duty structure
**[CURRENT, since Notification 14/2022-CT, 5 July 2022]**
**Max Refund = {(Turnover of inverted-rated supply × Net ITC ÷ Adjusted Total Turnover)} − {tax payable on that supply × (Net ITC ÷ ITC on inputs and input services)}**

**[HISTORICAL, before 5 July 2022]**
**Max Refund = {(Turnover of inverted-rated supply × Net ITC ÷ Adjusted Total Turnover)} − tax payable on that supply**

**Net ITC for Rule 89(5) = ITC on inputs ONLY** (excludes both input services and capital goods) — narrower than Rule 89(4)'s own Net ITC definition. The two formulas' Net ITC terms are NOT interchangeable.

### Excess cash ledger / excess payment
Direct figure — no formula, simply the excess amount itself.

## Step-by-Step Workflow

For each stage: what the taxpayer does, what the officer does, required info, form, deadline, portal action, expected output.

### Step 1 — Determine Eligibility
**Taxpayer:** confirms the underlying fact pattern matches a Section 54 category. **Officer:** N/A at this stage. **Output:** category identified.

### Step 2 — Identify Refund Category
**Taxpayer:** maps the fact pattern to the specific category (see Applicability table). **Output:** correct RFD-01 statement/annexure identified.

### Step 3 — Collect Required Data / Step 4 — Collect Supporting Documents
**Taxpayer:** assembles category-specific data and documents (see Required Data/Documents above). **Form:** N/A yet. **Output:** application-ready data set.

### Step 5 — Reconcile Relevant GST Data
**Taxpayer:** reconciles GSTR-1 vs. GSTR-3B (export categories); confirms cash-ledger balance (excess-cash-ledger category). **Output:** internally consistent figures ready for the application.

### Step 6 — Calculate Refund Amount
**Taxpayer:** applies the category-specific formula (Rule 89(4)/89(5)) or takes the direct figure (cash-ledger/excess-payment categories). **Output:** claimed refund amount.

### Step 7 — Determine Applicable Limitation Period
**Taxpayer:** confirms the category-specific relevant date and that the 2-year window (where applicable) has not expired.

### Step 8 — Prepare Application / Step 9 — Submit on GST Portal
**Taxpayer:** files **RFD-01** with the correct statement/annexure and supporting documents, electronically. **Portal action:** submission generates an ARN. **Output:** ARN.

### Step 10 — Acknowledgement
**Officer/system:** issues **RFD-02** if the application is complete. **Deadline:** within a short window of filing (exact figure not independently confirmed — `REQUIRES VERIFICATION`). **Output:** acknowledged application, eligible to proceed.

### Step 11 — Deficiency Handling
**Officer:** issues **RFD-03** within **15 days** of filing if deficient. **Consequence:** the original application is **not** further processed — taxpayer must file a **fresh** RFD-01. **Limitation impact:** the filing-to-memo period is excluded from the 2-year clock.

### Step 12 — Provisional Refund (Where Applicable)
**Officer/system:** issues **RFD-04** — **90%** of the claimed amount — within **7 days** of RFD-02, subject to **system-driven risk-based evaluation**, predominantly for zero-rated-supply (export) claims. **Output:** 90% disbursed on a provisional basis.

### Step 13 — Officer Processing
**Officer:** substantive scrutiny of the full claim and records.

### Step 14 — Clarification/Query Handling
**Officer:** issues **RFD-08** (show cause notice) if any part of the claim appears inadmissible. **Taxpayer:** responds via **RFD-09**.

### Step 15 — Final Sanction/Rejection
**Officer:** issues **RFD-06** (final sanction, replacing/finalizing any RFD-04 provisional order) or rejects the claim (in whole or part) following the RFD-08/RFD-09 exchange. **Deadline:** standard processing timeline is **60 days** from a complete application, beyond which interest becomes payable.

### Step 16 — Refund Order/Payment
**Officer/system:** issues **RFD-05** (payment order); disbursement to the taxpayer's validated bank account.

### Step 17 — Ledger Adjustment (Where Applicable)
**Officer:** issues **RFD-07 Part A** if the refund is adjusted against an outstanding demand, or withholds it under Part B (Section 54(10)/(11) grounds); **PMT-03** re-credits the corresponding amount to the taxpayer's ledger if the claim is rejected after an initial debit.

### Step 18 — Appeal/Reapplication
**Taxpayer:** may appeal a rejection through the standard GST appellate process (mechanics not independently detailed to refund-specific specifics in this pass), or file a fresh RFD-01 after a deficiency memo, within the (adjusted) limitation window.

### Step 19 — Record Retention
**Taxpayer:** retains the application, supporting documents, and all correspondence/orders — specific refund-retention-period figure not independently confirmed in this pass.

## Official Portal

GST Portal (gst.gov.in) — refund applications, LUT filing (RFD-11), and status tracking all conducted electronically.

## Verification

RFD-01 and related filings verified via DSC or EVC, consistent with this project's general GST-filing verification pattern (not independently re-confirmed as refund-specific in this pass).

## Records / Acknowledgement

ARN generated on RFD-01 submission; RFD-02/RFD-03 as the acknowledgment/deficiency-response; RFD-06/RFD-05 as the final sanction/payment record trail.

## Error Handling — Common Rejection/Deficiency Causes

- **GSTR-1/GSTR-3B mismatch** on declared export values — queried before provisional sanction.
- **Wrong RFD-01 statement/category selected** — a commonly cited cause of deficiency memos.
- **Missing/incomplete unjust-enrichment documentation** (CA certificate) for claims >₹2 lakh.
- **Expired limitation period** — the single most consequential error, given the category-specific relevant-date complexity.
- **Invalid or expired LUT** for a without-tax-payment export claim.

## Penalties / Consequences

- **Interest on delayed refund (Section 56) — three distinct scenarios, not one rate:**
  - Standard delay beyond 60 days: **6% per annum** (simple interest).
  - Refund following a favorable appellate/court order, department delay beyond 60 days of the post-appeal application: **9% per annum** (statutory proviso) — though a Supreme Court ruling has reportedly capped this at 6% in at least one case, single-sourced, `REQUIRES VERIFICATION` before relying on 9% as reliably available.
  - Refund withheld under Section 54(11), later found payable: interest **"not exceeding six per cent,"** per Section 54(11) itself — a third, distinct, capped scenario.
- **Consumer Welfare Fund transfer:** a claim failing the unjust-enrichment test is transferred to the CWF (Section 57) rather than paid to the claimant.
- **Withholding/adjustment (Section 54(10)/(11)):** unfiled returns, unpaid dues, or a pending appeal with fraud/malfeasance concerns can result in withholding or adjustment — but courts have held a **mere intention to appeal is insufficient**; an actual pending appeal **and** a stay order are required.

## Special Cases

Deemed exports where both supplier and recipient might otherwise claim (must coordinate to ensure only one does); SEZ supplies requiring SEZ-officer endorsement; the reported (single-sourced) removal of the ₹1,000 minimum-refund threshold for IGST-paid-on-exported-goods, effective per a "Budget 2026" change — `REQUIRES VERIFICATION`.

## Common Errors

Conflating Rule 89(4)'s and Rule 89(5)'s different Net ITC definitions; assuming the 2-year limitation applies to excess-cash-ledger-balance claims (it does not); assuming a uniform interest rate rather than the three distinct Section 56/54(11) scenarios; filing without a valid LUT for a without-tax-payment export claim.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any claim exceeding ₹2 lakh requiring CA/CWA unjust-enrichment certification.
- Inverted duty structure calculations, given the formula's non-obvious Net ITC scope and the 2022 formula change.
- Any RFD-08 show cause notice — responding via RFD-09 with inadequate preparation risks losing an otherwise-legitimate claim.
- Any withholding action under Section 54(10)/(11), particularly where the taxpayer believes the "mere intention to appeal" safeguard should apply.
- Deemed-export scenarios requiring supplier/recipient coordination to avoid double-claiming.
- Any claim approaching the 2-year limitation boundary, given the category-specific relevant-date complexity is, per the sources reviewed, "the most common way a genuine claim becomes time-barred."

## Data Source Mapping and MyCA Automation Analysis (Section F)

This is this procedure's most operationally significant deliverable, directly answering the task's explicit automation question.

| Function | Classification | Notes |
|---|---|---|
| **Eligibility detection** (does a refund situation exist at all — e.g., an export occurred, cash-ledger balance is excessive, an inverted-duty-rate pattern exists) | AUTOMATABLE for clear-cut patterns (e.g., cash-ledger excess is a direct portal-data read); DOCUMENT-DERIVABLE or REQUIRES PROFESSIONAL INPUT for nuanced patterns (e.g., confirming a specific supply genuinely qualifies as a deemed export) | A mixed category — the mechanical/data-driven cases are automatable; the classification-judgment cases are not. |
| **Refund-category identification** | AUTOMATABLE once eligibility is established, given a clear decision-tree mapping fact patterns to categories | The category list itself is well-defined; the harder task is the eligibility-detection step above, not the category-mapping step. |
| **Data collection** (shipping bills, invoices, BRC/FIRC references, ledger balances) | DOCUMENT-DERIVABLE or AUTOMATABLE, where source systems (accounting software, GST portal) already hold the data | Consistent with this project's general pattern — structured data already existing elsewhere is comparatively easy to assemble; genuinely new data entry is not. |
| **GST reconciliation** (GSTR-1 vs. GSTR-3B for export values) | AUTOMATABLE, given both datasets in structured form | Directly analogous to the GSTR-2B/purchase-register matching already assessed as highly automatable in `../../02_procedures/gst/GSTR-2B.md`. |
| **Refund calculation** (Rule 89(4)/89(5) formulas, or direct excess-amount figures) | AUTOMATABLE, given the correct input figures | The formulas themselves are deterministic arithmetic once Net ITC, Adjusted Total Turnover, and turnover figures are correctly assembled — the risk is in assembling the RIGHT figures (a data-quality/classification task), not the arithmetic itself. |
| **Document checklist generation** (what's needed for a given category) | AUTOMATABLE | A direct lookup against the category-to-requirements mapping this document establishes. |
| **Application preparation** (populating RFD-01 with the correct statement/annexure) | AUTOMATABLE for data population; REQUIRES PROFESSIONAL INPUT for final review, especially given "wrong statement selected" is a commonly-cited deficiency-memo cause | MyCA could plausibly pre-fill an application from already-assembled data, but a human/professional check before submission is warranted given the real cost of a deficiency memo (fresh application required, processing restarts). |
| **Deadline tracking** (2-year limitation, category-specific relevant dates) | AUTOMATABLE, given the correct relevant-date rule is correctly coded per category | High-value automation target — this project's own research found relevant-date confusion to be "the most common way a genuine claim becomes time-barred," making a reliable deadline-tracking feature disproportionately valuable relative to its technical simplicity. |
| **Portal workflow guidance** (step-by-step navigation) | AUTOMATABLE as a guided-workflow UI (this project's stated eventual goal for all procedures) | Standard MyCA workflow-engine territory, consistent with every other procedure researched in this project. |
| **Deficiency response tracking** (RFD-03 received, fresh application needed, resubmission deadline) | AUTOMATABLE for tracking/alerting; REQUIRES PROFESSIONAL INPUT for actually curing the deficiency | MyCA can reliably track that a deficiency memo was received and flag the need for a fresh application; understanding and fixing WHY the application was deficient is a judgment task. |
| **CA/CWA certification (unjust enrichment, >₹2 lakh claims)** | REQUIRES PROFESSIONAL INPUT — explicitly, by legal design | This is not merely a "currently non-automatable" task but one **legally required** to involve a qualified professional (CA/CWA) — MyCA cannot substitute for this certification under any circumstances, consistent with `../../CLAUDE.md` §13's standing principle that the platform must not imply it can replace legally-required professional certification. |
| **Actually filing/submitting the refund application on the taxpayer's behalf** | **NOT claimed as automatable in this document** — MyCA's role, per the standing project principle, is guided preparation and data assembly, not autonomous filing action, absent a verified, legally-supported mechanism for MyCA to act as the taxpayer's authorized filer | Stated explicitly per the task's instruction not to claim MyCA can automatically file anything unless the legal and technical mechanism actually supports it — no such mechanism was researched or confirmed in this pass. |

**Overall conclusion:** GST refunds present an unusually **high-value but only partially automatable** workflow. The mechanical layers (data assembly, reconciliation, formula computation, deadline tracking, document checklists) are strongly automatable and would address a real pain point (the relevant-date/limitation-period confusion this research repeatedly found flagged as the most common cause of lost claims). The **judgment layers** (category classification in ambiguous cases, statement selection, deficiency-cause diagnosis, and the legally-mandated CA/CWA certification) are not, and should not be represented to users as automatable.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps documented, not silently fixed. The task specifically flagged refund eligibility as "highly transaction/category-specific" — this is confirmed emphatically by this research.

### Relevant business-profile questions

- `BP-701`/`BP-702`/`BP-703` (import/export activity, goods vs. services) — already exist, and are the closest hook to export-refund eligibility, though (consistent with this project's general pattern) they establish "does this business export at all" at the business-profile level, not "does this specific supply qualify for a specific refund category" at the transaction level.
- `BP-011` (general import/export gateway) — precondition for the above.
- **No BP question exists for**: LUT status, SEZ-supply activity specifically (as distinct from general export), deemed-export activity, inverted-duty-structure exposure, or excess-cash-ledger-balance status.

### Applicability level

**Overwhelmingly transaction/event-level, layered on top of a business-profile-level export/import gate** — the same fundamental two-gate structure already identified for e-invoicing (`../../02_procedures/gst/E-Invoicing.md`), e-way bill, and ITC-04 (`../ITC-04.md`), now confirmed for a fourth, and by far the most category-fragmented, GST procedure in this project. Unlike those procedures, however, refund eligibility doesn't have just two gates — it has **as many distinct eligibility-and-formula combinations as there are Section 54 categories**, each potentially needing its own transaction-level trigger.

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated GST-refund rule exists anywhere in `01_applicability/APPLICABILITY_RULES.md`** — GST refunds are entirely absent from this project's applicability layer, consistent with the pattern now observed across essentially every GST procedure researched beyond the original core-six.
2. **`BP-701`/`BP-702`/`BP-703` can establish general export activity but cannot distinguish among the refund-relevant sub-categories** (LUT-route vs. with-tax-payment export, SEZ supply, deemed export) — a coarseness gap structurally similar to `BP-206`'s ECO-supplier/ECO-itself conflation already flagged in the GSTR-8 research, now recurring for export-refund sub-categorization specifically.
3. **No BP question captures inverted-duty-structure exposure** (input-rate vs. output-rate differential) — this is inherently a product/rate-classification fact, not easily reducible to a simple business-profile Yes/No question, and was not found to have any representation anywhere in this project.
4. **No BP question captures LUT status** — a genuine precondition for the without-tax-payment export route, entirely unaddressed.
5. **Excess-cash-ledger-balance refund eligibility is, notably, the ONE category in this entire research pass requiring NO applicability gate beyond basic GST registration** — worth flagging as a contrast: while every other category needs some transaction/business-model-specific trigger this project's questionnaire doesn't capture, this single category is trivially always-potentially-applicable to any registered taxpayer, and could in principle be surfaced to every user without any new applicability logic at all.
6. **This is the single most applicability-gap-dense procedure researched in this project to date** — a direct consequence of Section 54's own genuinely multi-category structure, not an artifact of incomplete research. Recommend (not implemented here) that any future applicability-engine work treat GST refunds as its own dedicated sub-domain requiring multiple new rules, rather than attempting to force it into a single RULE-GST-REFUND-001-style entry the way most other procedures in this project have been (successfully) modeled.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/refunds/SOURCES.md` (119 sources: 14 official/T1–T2, 105 secondary T3–T5) and `../../02_extracted_knowledge/gst/gst_refunds.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass, though multiple items carry meaningful sourcing caveats flagged inline (RFD-07 Part A/B ambiguity, the Supreme Court 6%-interest-cap claim, the Budget-2026 threshold-removal claim, the two-tier appellate-interest computation) — each single-sourced and explicitly not treated as settled. The Rule 89(4)/89(5) formula distinction, and Rule 89(5)'s current-vs-historical (post-5-July-2022) change, were both cleanly established and kept explicitly separate per the task's instruction. See `../../02_extracted_knowledge/gst/gst_refunds.md`'s Open Questions for the authoritative full list — the longest such list in this project's research to date, reflecting this topic's genuine breadth and complexity.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies by category; the most specific dated anchor is Notification No. 14/2022-Central Tax (5 July 2022, current Rule 89(5) inverted-duty formula).

## Expansion 2026-09-20 — Export refund (IGST paid vs accumulated ITC under LUT) and other refund categories (requested topics 8 and 9; one procedure, ID preserved); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "GST Refund — Export / Accumulated ITC" and "GST Refund — Excess Cash Ledger / Other Eligible Refunds" are both covered by this procedure (`PROC-GST-023`, a family-of-categories procedure with forms RFD-01/02/03/04/05/06/08/09, PMT-03, formulas, unjust enrichment and re-credit) — **expanded, not duplicated**; export zero-rating in `PROC-GST-046`, LUT in `PROC-GST-026`, income-tax refunds in `PROC-ITAX-036`. Sources this pass: official GST portal tutorial on RFD-01 (excess cash-ledger refund; Tier 2, opened); ClearTax on Rule 96 vs Rule 89 (opened, Tier 5); search extracts (RegisterKaro/Razorpay/Patron, IR Global on CBDT 90% provisional refund instruction — the IR Global page returned HTTP 403). Statute/Rules text not opened.

### Findings
- **Export refund — two routes (mutually exclusive for the same supply):**
  | | Export **with payment of IGST** (Rule 96) | Export **under LUT/bond** (Rule 89) — accumulated ITC |
  |---|---|---|
  | Refund of | Exact IGST paid | Unutilised ITC on zero-rated supplies, formula-based (Rule 89(4): turnover of zero-rated supply × net ITC ÷ adjusted total turnover) |
  | Application | Shipping bill deemed to be the refund application after GSTR-1/GSTR-3B filing and customs processing (ICEGATE) | Form GST RFD-01 on the portal |
  | Processed by | Customs/ICEGATE (7–15 days after returns and customs clearance per commentary) | GST jurisdictional officer (30–60 days subject to scrutiny, commentary) |
  | Prerequisite | No LUT/bond | LUT/bond (see `LUT.md`) |
  | Documents | Shipping bill, EGM, GSTR-1, GSTR-3B | LUT/bond, invoices, BRC/FIRC, declarations, bank statements |
  | Provisional refund | Not applicable | 90% possible (RFD-04) |
  ClearTax states the exporter cannot claim both for the same supply.
- **Limitation:** 2 years from the relevant date under s.54 — shipping bill date for goods, BRC/FIRC receipt for services (ClearTax; existing file for other categories). The portal does **not** validate the relevant date; the taxpayer must ensure timely filing (official tutorial extract).
- **Restrictions omitted (single secondary source):** Notification 20/2024-Central Tax, effective 8 Oct 2024, omitted Rule 96(10) (blocking IGST-paid refunds for exporters using Advance Authorisation/EPCG/duty drawback) and Rule 89(4A)/(4B) (ITC exclusions on concessionally sourced inputs) — `REQUIRES VERIFICATION` (notification not opened); existing file states restrictions on certain ITC refunds under s.54(3) proviso — the two must be reconciled before encoding.
- **Provisional refund extension (search extracts):** CBIC Instruction 6/2025 extends 90% provisional refund to **inverted duty structure** claims filed from **1 Oct 2025**, sanctioned through risk-identification and evaluation; the existing file describes provisional refund as predominantly for zero-rated exports — update pending verification from the Instruction text.
- **Excess balance in electronic cash ledger (official tutorial, opened):** RFD-01 → Services > Refunds > Application for Refund → reason "excess balance in Electronic Cash Ledger"; prerequisites: applicable returns (GSTR-1, GSTR-3B, CMP-08 or GSTR-4 annual) filed by due dates and latest GSTR-3B filed for the refund period; the system auto-populates the ledger balance and the claim cannot exceed it; no mandatory statement template; up to 10 supporting documents (5 MB each); a draft can be saved for at most 15 days; ARN issued on filing. Search extract of the tutorial adds that the system does not validate the s.54(1) relevant date and that **no time limit** applies to excess cash-ledger balance refunds; no minimum refund amount.
- **Internal inconsistency in the existing file:** it states both "2 years from the date of payment" and "no 2-year limitation" for excess cash-ledger refunds → conflict `../../05_conflicts_and_review/conflicts/gst_excess_cash_ledger_refund_limitation.md`.
- **Other refund categories (from official tutorial titles / extracts):** supplies to SEZ units/developers (with or without payment of tax), **deemed exports** (refund by the supplier or, in specified cases, by the **recipient** via RFD-01A on the portal), **inverted duty structure** (RFD-01A route on the portal), export/zero-rated, excess payment/other refunds; order-based (appellate) refunds are handled through the order/re-credit process (existing PMT-03/RFD-06 mechanics). Category-wise limitation, documents, jurisdiction and interest beyond the existing file were not re-derived; deficiency (RFD-03), rejection (RFD-08/09 exchange), payment order (RFD-05) and re-credit (PMT-03) remain as documented above.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** supply type (export goods/services, SEZ, deemed export, inverted duty, other); route (IGST paid vs LUT); shipping bill/EGM/BRC-FIRC dates; ITC and turnover data for the Rule 89(4) formula; GSTR-1/GSTR-3B filing status; cash-ledger balance; refund history and pending RFD forms; date of payment/relevant date; scheme use (Advance Authorisation/EPCG/drawback).
**CONDITIONS:** IF exported with IGST payment → shipping-bill/ICEGATE refund (Rule 96); IF exported under LUT → RFD-01 accumulated-ITC refund (Rule 89) with formula; cannot combine for the same supply. IF returns not filed for the period → RFD-01 cannot be filed. IF claim is excess cash-ledger balance → amount ≤ available balance; limitation treatment unresolved. IF inverted duty and filed on/after 1 Oct 2025 → 90% provisional refund possible (verify). IF relevant date + 2 years passed → time-barred (except cash-ledger per unresolved reading). IF refund rejected after debiting ledger → PMT-03 re-credit (existing).
**OUTPUTS:** correct refund route; RFD-01/1A or shipping-bill claim; documents; deadlines; provisional refund (RFD-04) eligibility; escalation for rejections, unjust-enrichment questions and scheme-linked restrictions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Export invoices, shipping bills, BRC/FIRC (dates, values, IGST paid/LUT) | Route, limitation, evidence | GST-023, GST-026, GST-046 | Yes | No | **Yes** | Transaction-level |
| Refund history and pending claims (ARN, status, amount) | Duplicates, follow-up | GST-023 | Yes | No | **Yes** | Yes |
| Cash and credit ledger balances (by head) | Excess cash refund, ITC accumulation | GST-023, GSTR-3B | Yes | **Yes** | **Yes** | Derived (portal data) |
| Input vs output tax rates (inverted duty flag) | Category | GST-023 | Yes | No | No | Later |
| Use of Advance Authorisation/EPCG/drawback | Restrictions (verify) | GST-023, GST-046 | Yes | No | No | Later |
| Bank account details on GST registration | Refund credit | GST-023 | Yes | No | No | Yes |
