# GSTR-7 (Return for GST TDS Deductors)

Built from `../../02_extracted_knowledge/gst/gstr_7.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

**GST TDS (Section 51, CGST Act) is an entirely separate system from Income Tax TDS (Chapter XVII-B, Income-tax Act).** Different statutes, different (largely non-overlapping) deductor populations, different computation bases, different returns. **A single works-contract payment can attract BOTH simultaneously** — satisfying one does not exempt a deductor from the other. This procedure concerns GST TDS only; do not conflate it with the Income Tax TDS obligations already referenced (under generic "TDS" naming) in `BP-401`–`BP-404`/`RULE-TDS-001` — see MyCA Applicability Connection below for why that distinction matters structurally for this project.

## Procedure Metadata

- **Procedure ID:** PROC-GST-015 (new)
- **Procedure name:** GSTR-7 — Return for GST TDS Deductors
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-7:** The monthly return filed by persons required to deduct GST TDS under Section 51, reporting TDS deducted from supplier payments, amounts deposited, and any refund claimed.
- **WHO must deduct (Section 51):** Central/State Government departments/establishments; local authorities; governmental agencies; PSUs and entities with ≥51% government equity; other Central-Government-notified persons/entities.
- **WHO does NOT need to file it:** Ordinary private-sector businesses (an SME will almost never itself be a GST TDS deductor, even though it will very likely be an Income Tax TDS deductor); payments to unregistered suppliers; exempt/non-taxable supplies; composition-scheme suppliers' invoices; contracts below ₹2.5 lakh; reverse-charge supplies; certain inter-government/inter-PSU scenarios.
- **WHEN it applies:** A notified deductor makes a payment exceeding ₹2.5 lakh (single contract, excluding GST) to a registered supplier for taxable goods/services, with no exclusion applying.
- **Applicable entity types:** Not gated by the 12 entity types in `../../00_master/ENTITY_TYPES.md` in the usual sense — gated by governmental/PSU/notified status instead, a fundamentally different applicability axis than most procedures in this project.

## Legal Basis

Section 51, CGST Act, 2017 (deduction requirement, rate, threshold); Rule 66, CGST Rules, 2017 (referenced generally, not independently detailed to the same depth in this pass). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_7.md`.

## Frequency

**Monthly.**

## Deadline

**10th of the month following the month TDS was deducted.**

## Prerequisites

- **Prerequisites:** GST registration as a TDS deductor — a distinct registration category from a regular taxpayer GSTIN.
- **Required registrations:** GST TDS Deductor Registration — cross-reference `../../02_procedures/gst/GST-Registration.md` for general mechanics (deductor-specific process not independently re-detailed to the same depth in this pass).

## Required Information

- Deductor's GSTIN, legal name, tax period.
- Deductee-wise TDS details — supplier GSTIN, contract/invoice value, TDS by tax head (CGST/SGST/IGST).
- TDS paid/payable; any refund claimed.

## Threshold and Rate

- **Threshold:** single contract value exceeds ₹2.5 lakh, excluding GST.
- **Rate [CURRENT]:** 1% CGST + 1% SGST/UTGST (intra-state) = 2% total; 2% IGST (inter-state). Computed on taxable value, excluding tax components. No historical rate change identified in this pass.

## Exclusions from Deduction

Unregistered suppliers; exempt/non-taxable supplies; composition-scheme suppliers; sub-₹2.5-lakh contracts; reverse-charge supplies; certain inter-government/inter-PSU scenarios; certain place-of-supply/registration-state mismatches. List's completeness `REQUIRES VERIFICATION` — rests primarily on one dedicated source.

## Required Documents

Underlying contracts/invoices showing the payment triggering deduction.

## Deduction Timing

At the time of payment or credit to the supplier's account, whichever is earlier (by analogy to the general TDS-timing principle) — single-sourced in this pass, `REQUIRES VERIFICATION`.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm deductor status, contract value >₹2.5 lakh (excluding GST), and no exclusion applies.

### Step 2
Deduct TDS at time of payment/credit.

### Step 3
Deposit deducted TDS.

### Step 4
File GSTR-7 by the 10th of the following month.

### Step 5
GSTR-7A auto-generates on filing.

### Step 6
Deductee reviews GSTR-2A Part C and actively accepts the credit before it reaches their Electronic Cash Ledger.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

TDS deducted must be deposited by the deductor.

## GSTR-7A — TDS Certificate

Auto-generated on GSTR-7 filing. **One certificate per GSTIN per return period**, covering all deductions from that deductee across the period — not one per invoice.

## Recipient (Deductee) Credit Mechanics

1. TDS auto-populates into the deductee's GSTR-2A, Part C, after the due date.
2. Deductee must **actively accept** the credit — not automatic.
3. Only upon acceptance does the amount reach the deductee's Electronic Cash Ledger. This is materially different from ordinary ITC's passive GSTR-2B auto-reflection.

## Verification

Presumed DSC/EVC by analogy to the general GST-return pattern — not independently confirmed for GSTR-7 specifically — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched beyond the general ARN-on-submission pattern.

## Amendments / Corrections

GSTR-7-specific amendment mechanics not extensively detailed in this pass — flagged as an open question.

## Penalties / Consequences — Late Fee, Interest

- **With TDS liability:** ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹5,000**.
- **NIL return:** as of **22 June 2024, no late fee applies at all** — a full waiver, distinct from most other GST returns' reduced (not eliminated) NIL-return fee.
- **No late fee under IGST** — CGST+SGST-only structure even for inter-state deductors.
- **Interest:** 18% per annum, uncapped.
- These figures sourced via general comparison articles — `REQUIRES VERIFICATION` against a dedicated notification.

## Special Cases

Contract-value aggregation across multiple invoices under one contract (mechanics not independently detailed — directly affects threshold determination, flagged as an open question); government-to-government/PSU-to-PSU exclusion scenarios.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Determining whether an entity is a Section 51 "notified person" beyond the clear government/PSU categories — open-ended by design.
- Any scenario where a single payment potentially triggers both GST TDS and Income Tax TDS.
- Contract-value aggregation questions.
- Any deductee failing to see expected cash-ledger credit — requires checking both the deductor's filing status and the deductee's own acceptance step.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Deductor status (government/PSU/notified entity) | BUSINESS PROFILE (gap) | No confirmed BP question captures this specifically — see MyCA Applicability Connection below. |
| Contract/payment data (value, supplier GSTIN) | DOCUMENT-DERIVABLE or AUTOMATABLE (from accounting/ERP/procurement systems) | Government/PSU procurement systems are likely to differ structurally from typical SME accounting software this project has otherwise assumed. |
| Deduction-exclusion classification (unregistered/exempt/composition/RCM supplier) | DOCUMENT-DERIVABLE or REQUIRES PROFESSIONAL INPUT | Requires knowing the supplier's own GST status, not just the transaction data. |
| Deductee acceptance status | AUTOMATABLE (GST-ecosystem-internal, once submitted) — not a MyCA-side data requirement to generate, only to read back | Mirrors the same government-ecosystem-internal automation pattern already noted for e-invoicing/e-way bill interactions. |

**What MyCA would need to know to eventually support this procedure:** given the deductor population is overwhelmingly government departments/PSUs/notified entities rather than ordinary SMEs, this procedure sits at the edge of — or outside — MyCA's apparent core SME focus; if ever supported, MyCA would need (1) a reliable signal that the business itself is a notified Section 51 deductor (not merely that it makes large payments), and (2) supplier-level GST-status data (registered/unregistered/composition) to correctly apply the exclusions.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### The central finding: existing "TDS" questions/rules describe Income Tax TDS, NOT GST TDS

`BP-401` (TAN held?), `BP-402` (payment categories: salary/contractor/professional/rent/interest/commission), `BP-404` (TDS/TCS filing frequency), `RULE-TDS-001` (`../../01_applicability/APPLICABILITY_RULES.md`), and `MASTER_COMPLIANCE_MAP.md`'s "TDS/TCS obligation" rule **all describe Income Tax TDS** (Chapter XVII-B categories: salary, contractor, professional fee, rent, interest, commission) — **none of them reference Section 51's GST-TDS trigger** (government/PSU/notified-entity deductor status) at all. `RULE-TDS-001`'s own IF-condition ("the business has employees... OR makes contractor/professional/rent/interest/commission payments above threshold") is a textbook description of Income Tax TDS applicability with no GST-TDS equivalent anywhere in its logic.

**This means GST TDS (this procedure) has ZERO representation anywhere in `01_applicability/`, despite the existing "TDS"-named questions/rules that might appear, on first glance, to already cover it.** This is precisely the kind of conflation this task's own instructions warned against ("Clearly distinguish GST TDS from Income Tax TDS. Do not mix the two systems.") — except here the conflation risk exists not in this research, but **already, silently, in the project's own existing applicability layer**, via generic "TDS/TCS" naming that doesn't specify which TDS/TCS regime it addresses. Documented here as a discovered gap/naming-collision risk, **not silently fixed**, per the standing instruction.

### Relevant business-profile questions

- **None found that address GST-TDS-deductor status specifically.** `BP-402`/`BP-404` are Income-Tax-TDS-scoped, as established above.
- `BP-009` (GST registered?) — a generic precondition, not GST-TDS-specific.

### Government/notified-entity status, nature of payments/contracts, GST registration, TDS applicability

**None of these four task-specified dimensions have any representation in the current business-profile design for the GST-TDS-specific meaning.** The questionnaire's own apparent orientation (per the domestic-SME framing already noted in the GSTR-5A research) makes this a low-frequency gap in practice — most MyCA users are unlikely to be government departments or PSUs — but the gap is real and, more importantly, is currently **masked** by the existing generically-named TDS questions, which could mislead a future rule-builder into thinking GST TDS is already covered.

### Genuine gaps discovered (documented, not silently fixed)

1. **`BP-401`/`BP-402`/`BP-404` and `RULE-TDS-001` describe Income Tax TDS only, with no GST-TDS (Section 51) equivalent anywhere** — a naming-collision risk in the EXISTING applicability layer, not a defect introduced by this research, but discovered and flagged by it. Recommend (not implemented here) that any future applicability-engine work either rename these to `RULE-ITAX-TDS-001` or similar for clarity, or add a genuinely separate `RULE-GST-TDS-001` for Section 51 — a decision for the user/architect, not made here.
2. **No dedicated GSTR-7 procedure-level rule exists in `01_applicability/`** — consistent with the now-repeated pattern across nine consecutive GST procedures.
3. **No BP question captures government-department/PSU/notified-entity status** — the actual GST-TDS applicability trigger — at all.
4. **Given the deductor population's narrow, largely non-SME profile**, whether GST TDS even warrants a dedicated business-profile question (versus being handled as a rare, professional-referral-only edge case) is itself an open design question — flagged for the user's judgment, not resolved here.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_7/SOURCES.md` (39 sources: 4 official/T1–T2, 35 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_7.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. GST TDS was explicitly and repeatedly distinguished from Income Tax TDS throughout. Several claims flagged `REQUIRES VERIFICATION` (exclusions-list completeness, deduction-timing rule, late-fee/NIL-waiver/no-IGST-late-fee sourcing, verification mechanism, contract-aggregation mechanics, amendment mechanics). See `../../02_extracted_knowledge/gst/gstr_7.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Not independently pinned to a specific recent notification in this pass — Section 51's core rate/threshold structure appears stable since inception, per the sources reviewed, though this was not independently cross-verified against a dedicated rate-history source.
