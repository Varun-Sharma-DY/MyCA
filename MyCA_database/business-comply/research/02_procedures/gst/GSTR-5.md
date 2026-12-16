# GSTR-5 (Return for Non-Resident Taxable Persons)

Built from `../../02_extracted_knowledge/gst/gstr_5.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **A Non-Resident Taxable Person (NRTP) is a distinct, temporary GST registration category** — someone who occasionally undertakes taxable transactions in India without a fixed place of business here. Not the same as income-tax "non-resident" status, and not the same as a non-resident **OIDAR** provider (who files GSTR-5A instead — `../gstr_5a.md`, and is explicitly distinguished there).
2. **GSTR-5's due date changed from the 20th to the 13th of the succeeding month, for tax periods from October 2022 onwards.** Sources split roughly evenly between the two figures — this is confirmed, via direct official-portal fetch, to be a current-vs-historical distinction, not a live conflict.
3. **Unlike GSTR-4's composition taxpayers, NRTPs CAN claim ITC** — a key structural difference between these two "non-standard taxpayer" return categories.

## Procedure Metadata

- **Procedure ID:** PROC-GST-012 (new)
- **Procedure name:** GSTR-5 — Return for Non-Resident Taxable Persons
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-5:** The periodic return every Non-Resident Taxable Person must file for each tax period of their registration, reporting outward supplies made in India, imports, ITC, tax liability, and tax paid.
- **WHO is an NRTP:** A person occasionally undertaking taxable supply transactions in India, as principal or agent, with **no fixed place of business or residence in India** — distinct from a foreign entity with a genuine Indian fixed establishment (which registers as a regular taxpayer instead).
- **WHO it applies to:** Every person registered as an NRTP, for each tax period their registration remains valid.
- **WHO does NOT file GSTR-5:** Regular taxpayers (file GSTR-1/GSTR-3B instead); composition taxpayers (file GSTR-4 instead — `../gstr_4.md`); non-resident OIDAR service providers specifically (file GSTR-5A instead — `../gstr_5a.md`).
- **Registration validity and its link to filing:** NRTP registration is temporary — valid for the period specified in the application, or **90 days from the effective registration date, whichever is earlier**, extendable only for proper reasons. GSTR-5's filing obligation is bounded by this same window.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` could in principle register as an NRTP if operating in India without a fixed establishment, though this is most commonly relevant to foreign entities.

## Legal Basis

Section 39(5), CGST Act, 2017 (return-furnishing requirement); Rule 63, CGST Rules, 2017 (form/content/manner). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_5.md`.

## Frequency

**Monthly** (or part-month for a partial registration period) — not annual (contrast GSTR-4), not tied to a calendar-year cycle.

## Deadline

**[CURRENT, tax periods from October 2022 onwards]** 13th of the month succeeding the tax period, or within 7 days of the last day of registration validity, whichever is earlier. **[HISTORICAL, July 2017 – September 2022]** 20th of the succeeding month, same "or 7 days from expiry" qualifier. The 7-day-from-expiry rule can produce an earlier deadline than the standard monthly date under BOTH the current and historical rule — always check registration validity, not just the calendar date.

## Prerequisites

- **Prerequisites:** Valid NRTP registration (GST REG-09-based application).
- **Required registrations:** NRTP GST Registration — cross-reference `../../02_procedures/gst/GST-Registration.md` (general registration mechanics; NRTP-specific registration process not independently re-detailed to the same depth in this pass).

## Required Information

- **Outward supplies:** B2B and B2C; B2C-large interstate supplies (>₹2.5 lakh) require invoice-level reporting.
- **Imports of goods:** bill-of-entry-wise — number, date, value, GST rate, taxable value, IGST/cess, and ITC available.
- **Input tax credit:** claimable on imports and other eligible inward supplies (unlike composition taxpayers under GSTR-4).
- **Amendments to outward supplies to registered persons** (Table 8A) — referencing the original invoice number/period.
- **Credit notes and debit notes** (Table 8C), including amendments to CN/DN from earlier periods.

## Amendment Restrictions

- A **wrong GSTIN cannot be amended** on an existing invoice — a fresh invoice is required instead.
- **Invoice type cannot be changed** via amendment (e.g., B2B cannot become B2C through the amendment mechanism).

## Required Documents

Bills of entry (imports); underlying invoices for outward supplies.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm NRTP registration validity for the tax period.

### Step 2
Enter outward supply details (B2B, B2C, B2C-large).

### Step 3
Enter bill-of-entry-wise import details; claim eligible ITC.

### Step 4
Enter amendments to prior-period supplies, credit notes, or debit notes.

### Step 5
Review computed liability; pay any amount due.

### Step 6
Submit and verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

Net liability (after ITC offset) paid via the electronic cash/credit ledger mechanism.

## Verification

DSC or EVC, consistent with this project's general GST-return verification pattern. Whether EVC is available to all NRTPs or restricted by entity type was not independently confirmed — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

ARN generated on submission. NRTP-specific record-retention requirements (for a taxpayer category that by definition lacks a fixed Indian establishment) not independently researched — flagged as a likely professional-escalation scenario given the practical complexity involved.

## Amendments / Corrections

See Amendment Restrictions above (GSTIN and invoice-type changes require a fresh invoice rather than amendment).

## Penalties / Consequences — Late Fee, Interest

- **With tax liability:** ₹100/day (₹50 CGST + ₹50 SGST), capped at **₹5,000**.
- **NIL return:** ₹20/day (₹10 CGST + ₹10 SGST) — cap not independently confirmed for GSTR-5's NIL case specifically — `REQUIRES VERIFICATION`.
- **Interest:** 18% per annum on unpaid tax.
- **A reported "domino effect"** (non-filing of one month blocks the next month's filing) was found in a single, uncorroborated source — **not confirmed as current law**, `REQUIRES VERIFICATION`.

## Special Cases

Registration expiring mid-tax-period (7-day rule can produce an earlier deadline than the standard date); registration-validity extension (mechanics not independently researched); export reporting is atypical for this form (NRTP activity is generally import/domestic-supply-oriented by nature).

## Common Errors

- Claiming ineligible ITC.
- Missing transactions (understated supplies/liability).
- Incorrect tax-rate/taxable-value/cess computation.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Structuring initial NRTP registration and its validity/extension strategy.
- Any ITC eligibility question — NRTP ITC rules are understood to be more conditional than for regular taxpayers and were not independently detailed in this pass.
- Any amendment scenario involving a wrong GSTIN or invoice-type error.
- Confirming whether the reported non-filing "domino effect" is real before relying on it for compliance planning.
- General coordination given an NRTP lacks a fixed Indian establishment — record retention, representative arrangements, and correspondence with authorities are all practically harder than for a resident taxpayer.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| NRTP registration status, validity window | BUSINESS PROFILE | `BP-202` already captures "Non-Resident Taxable Person" as a selectable GST registration category; the specific validity-period/expiry date is not captured by any confirmed BP question — see gap below. |
| Outward supply data (B2B/B2C/B2C-large) | DOCUMENT-DERIVABLE or AUTOMATABLE | Depends on the NRTP's own record-keeping system in India, which by definition has no fixed local establishment — likely thinner automation potential than a resident taxpayer. |
| Bill-of-entry import data | DOCUMENT-DERIVABLE | Derived from customs documentation (bills of entry) — outside any GST-specific system. |
| ITC eligibility on imports/inward supplies | REQUIRES PROFESSIONAL INPUT | NRTP ITC conditions are narrower/more conditional than for regular taxpayers per general understanding, not independently detailed in this pass. |
| Amendment/CN-DN data | DOCUMENT-DERIVABLE | Same general classification as documented for GSTR-1's own amendment tables. |
| Authorized-representative/filing-access details | MANUAL or REQUIRES PROFESSIONAL INPUT | Not a data point in the usual sense — an operational/legal arrangement, likely requiring professional coordination given the NRTP's lack of fixed Indian presence. |

**What MyCA would need to know to eventually support this procedure:** (1) NRTP registration status and precise validity window/expiry date — a time-bounded fact, not a static business-profile attribute; (2) a reliable channel for the NRTP's India-side transaction data, given the entity has no fixed local establishment to anchor conventional accounting-software integration; (3) whether an authorized representative relationship exists and who holds filing access.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Relevant business-profile questions (`../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md`)

- `BP-202` (GST registration category) — **directly** captures "Non-Resident Taxable Person" as a selectable value, the same clear hook already noted for GSTR-4's composition-scheme value in this same question.
- `BP-009` (GST registered?) — precondition.
- No confirmed BP question captures **registration validity period/expiry date** — a fact fundamentally different in kind from most other BP questions (most of which describe relatively stable business attributes; NRTP validity is an inherently time-bounded, expiring fact).

### GST registration type

`BP-202` directly captures NRTP status — same strength of hook as GSTR-4's composition-scheme value.

### Nature of operations / registration validity

**Registration validity is a transaction-adjacent, time-bounded fact with no clear home in the current business-profile design**, which otherwise models relatively stable business attributes (entity type, turnover, state, sector). This is a **different kind of gap** than the transaction-level gaps already flagged for E-Way Bill/E-Invoicing (those concern per-transaction data; this concerns a single but *time-decaying* registration-level fact that needs periodic re-checking, not one-time onboarding capture).

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question captures NRTP registration validity period or expiry date** — unlike most business-profile facts, this is inherently time-bounded and would need either a re-ask mechanism or a linked expiry-date field, neither of which the current questionnaire design (a largely static onboarding intake) appears to support. Flagged as a distinct sub-type of applicability gap from the transaction-level gaps already found in E-Way Bill/E-Invoicing research.
2. **No dedicated GSTR-5 rule exists in `01_applicability/APPLICABILITY_RULES.md`** — the sixth consecutive GST procedure (after GSTR-9, GSTR-9C, E-Way Bill, E-Invoicing, GSTR-4) found to have no individual-return-level applicability rule.
3. **NRTP ITC eligibility conditions have no representation anywhere in this project** — flagged as a related, unresearched sub-topic.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_5/SOURCES.md` (21 sources: 4 official/T1–T2 — 2 via successful WebFetch, directly resolving the due-date question — 17 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_5.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` — the apparent 13th-vs-20th due-date split across secondary sources was resolved directly via official-portal WebFetch as current-vs-historical (October 2022 changeover), not a genuine live conflict. Several claims flagged `REQUIRES VERIFICATION` (the non-filing "domino effect," amendment-restriction specifics, NIL-return late-fee cap, EVC availability, ITC eligibility conditions). See `../../02_extracted_knowledge/gst/gstr_5.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific dated anchor is the official GST portal's confirmation of the October 2022 due-date changeover (exact notification number not independently identified).
