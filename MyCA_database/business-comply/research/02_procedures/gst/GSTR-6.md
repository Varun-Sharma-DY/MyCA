# GSTR-6 (Return for Input Service Distributors)

Built from `../../02_extracted_knowledge/gst/gstr_6.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

**ISD registration became MANDATORY effective 1 April 2025** (Finance Act 2024, notified via Notification No. 16/2024-CT). Before that date, using the ISD mechanism was a business choice (with cross-charge as an alternative); it is now a compulsory registration category (Section 24(viii)) for any office meeting the Section 2(61) definition. This document's research date (2026-08-27) is well after the transition — "current" throughout means post-1-April-2025.

## Procedure Metadata

- **Procedure ID:** PROC-GST-014 (new)
- **Procedure name:** GSTR-6 — Return for Input Service Distributors
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-6:** The monthly return every Input Service Distributor (ISD) must file, reporting common input services received centrally on behalf of multiple branches and how the corresponding ITC was distributed.
- **WHAT is an ISD:** An office (head office, corporate office, regional office, centralized unit) of a business that receives invoices for input services benefiting multiple GSTIN-registered units of the same PAN ("distinct persons," Section 25), and distributes the related ITC per Section 20.
- **WHO it applies to [CURRENT, since 1 April 2025]:** Mandatory for any office meeting the Section 2(61) ISD definition — compulsory registration under Section 24(viii).
- **WHO it does NOT apply to:** Offices that don't receive common input-service invoices spanning multiple GSTINs; ordinary single-GSTIN businesses with no branch structure.
- **[HISTORICAL, before 1 April 2025]:** ISD registration was optional — businesses could alternatively use cross-charge. The current interaction between mandatory ISD registration and continued cross-charge availability was not fully resolved in this pass.
- **Applicable entity types:** Multi-branch/multi-GSTIN structures across any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` — most relevant to businesses operating across multiple states or with centralized procurement of common services.

## Legal Basis

Section 2(61), CGST Act, 2017 (ISD definition); Section 20, CGST Act, 2017 (distribution manner); Rule 39, CGST Rules, 2017 (distribution procedure); Rule 65, CGST Rules, 2017 (GSTR-6 form/manner); Notification No. 16/2024-Central Tax (mandatory-registration effective date, 1 April 2025). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_6.md`.

## Frequency

**Monthly** — one GSTR-6 per tax period, regardless of transaction volume.

## Deadline

**13th of the month following the tax period**, unless extended by notification.

## Prerequisites

- **Prerequisites:** ISD registration (Section 24(viii), current since 1 April 2025); GSTR-6A available for review before submission.
- **Required registrations:** ISD Registration — cross-reference `../../02_procedures/gst/GST-Registration.md` for general registration mechanics (ISD-specific process not independently re-detailed to the same depth in this pass).

## Required Information

- **Table 5/8:** distribution of ITC — ISD invoices and credit notes to recipient units.
- **Table 9:** ITC available and eligible/ineligible ITC redistributed.
- GSTIN, legal/trade name, tax period.
- Debit/credit note details affecting distributed credit.

## ITC Distribution Mechanics — Rule 39

- **Exclusively attributable services:** the entire credit goes to the one specific recipient it relates to — never distributed proportionately.
- **Services benefiting multiple units:** distributed pro rata by turnover — **C1 = (T1/T) × C**. Recipients with multiple locations in one state/UT have their turnovers summed for this purpose.
- **Same-state recipient:** CGST + SGST/UTGST. **Different-state recipient:** IGST.
- CGST/SGST/IGST credit distributed **separately**, never commingled.

## Required Documents

Underlying vendor tax invoices for input services; GSTR-6A; ISD invoices issued to recipient units.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Review GSTR-6A (auto-populated from vendors' GSTR-1).

### Step 2
Add, correct, or delete details as needed.

### Step 3
Classify each input service as exclusively attributable or multi-unit-benefiting (Rule 39).

### Step 4
Compute per-recipient distribution, correctly split by CGST/SGST or IGST.

### Step 5
Issue ISD invoices to recipient units.

### Step 6
File GSTR-6; verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

GSTR-6 does not typically involve a cash payment by the ISD itself — it is a credit-distribution mechanism, not a tax-liability return in the GSTR-3B sense.

## Verification

DSC or EVC, consistent with this project's general GST-return verification pattern.

## Records / Acknowledgement

Retention period not independently confirmed — flagged as an open question.

## Amendments / Corrections

Beyond the GSTR-6A add/correct/delete workflow at filing time, GSTR-6-specific amendment mechanics were not extensively detailed in this pass — `REQUIRES VERIFICATION`.

## Penalties / Consequences — Late Fee, Interest

- ₹50/day (₹25 CGST + ₹25 SGST) with distributable credit; ₹20/day (₹10+₹10) NIL — matching GSTR-4's pattern. Exact cap not independently confirmed for GSTR-6 — `REQUIRES VERIFICATION`.
- **Missing the deadline blocks recipient branches from seeing distributed ITC in their own GSTR-2B**, forcing them to pay liabilities in cash despite the credit genuinely existing at HO/ISD level — a cash-flow consequence cascading across GSTINs, not merely a late-fee issue.
- Interest treatment not independently detailed — GSTR-6 doesn't typically carry its own cash liability, so the conventional 18%-on-unpaid-tax framing may not directly apply the same way — flagged as an open question.

## Common Errors

- Distributing credit for **blocked items** (Section 17(5)) — penalty exposure lands on the **recipient** branch, not the ISD.
- **Incorrect tax-head selection** — CGST/SGST distributed as IGST or vice versa.
- **Excess credit distribution** — recipient branch faces reversal, interest, penalty exposure.

## Special Cases

Multi-location recipients within one state/UT (turnovers summed); debit/credit notes affecting previously-distributed credit under the post-2025 rules; the ISD-vs-cross-charge interaction post-mandatory-registration.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Determining whether an input service is "exclusively attributable" or must be proportionately distributed.
- Any blocked-credit distribution error, given penalty exposure lands on the recipient branch.
- Structuring the ISD-vs-cross-charge decision for group/branch structures post-1-April-2025.
- Any excess-distribution correction spanning multiple recipient GSTINs.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| ISD registration status, branch/GSTIN structure | BUSINESS PROFILE (partial) | `BP-207` already captures "Acts as Input Service Distributor" as a Yes/No flag — see MyCA Applicability Connection below. |
| Common input-service invoices received centrally | DOCUMENT-DERIVABLE or AUTOMATABLE | Auto-populated GSTR-6A data originates from vendors' own GSTR-1 filings — a GST-ecosystem-internal automation, not a MyCA-built one, but potentially readable if MyCA has portal access. |
| Recipient-branch turnover data (for Rule 39 proportion) | DOCUMENT-DERIVABLE or AUTOMATABLE (from accounting/ERP) | Needed per recipient GSTIN, per period — a multi-entity data-aggregation requirement more complex than most single-GSTIN procedures researched in this project. |
| Exclusively-attributable-vs-multi-unit classification | REQUIRES PROFESSIONAL INPUT | A judgment call with direct downstream ITC consequences for multiple GSTINs — not a simple data-lookup. |
| Blocked-credit (Section 17(5)) screening | REQUIRES PROFESSIONAL INPUT | Directly determines recipient-branch penalty exposure. |

**What MyCA would need to know to eventually support this procedure:** (1) whether the business operates a multi-GSTIN branch structure at all — a structural fact not obviously reducible to a single existing BP question; (2) turnover data for every recipient branch, not just the business as a whole; (3) a reliable mechanism for classifying input services as exclusively-attributable vs. multi-unit — likely requiring professional input rather than pure automation given the judgment involved.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-207` (Does the business act as an Input Service Distributor for any group/branch structure?) — **directly** captures ISD status as a Yes/No flag, gating compulsory GST registration (per `MASTER_COMPLIANCE_MAP.md`'s existing IF/THEN logic: `BP-207 = Yes` → compulsory registration regardless of turnover). This is a clean, already-existing hook — the strongest found for any of this batch's three procedures.
- `BP-009` (GST registered?) — precondition.

### ISD status, multiple registrations/branches, common input services, distribution of ITC

**`BP-207` captures the existence-level fact** ("does this business act as an ISD") but, consistent with the pattern already observed for E-Way Bill/E-Invoicing/GSTR-5A, **does not capture the transaction/operational-level data GSTR-6 actually needs to execute**: which specific branches exist and their GSTINs, their respective turnovers (for Rule 39 proportioning), or which specific input services are common vs. exclusively attributable. `BP-207`'s note in `QUESTION_DEPENDENCIES.md` also flags it as "relevant to Phase 11 (group-structure) questions" — suggesting some group-structure detail may exist elsewhere in the questionnaire's later phases, though this was not independently confirmed in this pass (would require inspecting Phase 11 directly, outside this task's scope).

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated GSTR-6/ISD rule exists in `01_applicability/APPLICABILITY_RULES.md`** — the eighth consecutive GST procedure (after GSTR-9, GSTR-9C, E-Way Bill, E-Invoicing, GSTR-4, GSTR-5, GSTR-5A) found to have no individual-return-level applicability rule, though `BP-207` itself IS referenced by the existing `RULE-GST-002`-style compulsory-registration logic — meaning the registration **trigger** is captured, but the **downstream return-filing procedure** (GSTR-6 itself) is not connected to it anywhere in `01_applicability/`.
2. **No BP question captures per-branch turnover data** — necessary for Rule 39's proportionate-distribution formula, and structurally a multi-entity data requirement unlike almost every other procedure researched in this project (which operate at the single-business-profile level).
3. **The mandatory-registration change itself (1 April 2025) has no representation in `01_applicability/`** — `BP-207` is phrased as a simple Yes/No without reference to the underlying legal change that made ISD registration compulsory (as opposed to elective) as of that date; not necessarily a defect (the question's Yes/No framing may not need to encode this), but worth noting since a business's "correct" answer to `BP-207` may itself depend on the mandatory-registration rule the questionnaire doesn't reference.
4. **Whether Phase 11's group-structure questions (referenced but not inspected in this pass) already address any of gaps #2–3** was not confirmed — flagged for whoever next reviews the full questionnaire, since resolving it might close some of these gaps without new research.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_6/SOURCES.md` (45 sources: 6 official/T1–T2, 39 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_6.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. One source's outlier claim (mandatory-registration date "1 April 2026") was investigated, found contradicted by 8+ independent sources, and treated as an isolated error rather than a genuine conflict — documented transparently rather than silently dropped. Several claims flagged `REQUIRES VERIFICATION` (exact late-fee cap, amendment mechanics, record retention, post-mandatory-registration ISD/cross-charge interaction, interest treatment). See `../../02_extracted_knowledge/gst/gstr_6.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is Notification No. 16/2024-Central Tax, dated 6 August 2024 (mandatory ISD registration effective 1 April 2025).
