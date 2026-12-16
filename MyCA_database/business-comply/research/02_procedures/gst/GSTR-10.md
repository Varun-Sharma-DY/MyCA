# GSTR-10 (Final Return)

Built from `../../02_extracted_knowledge/gst/gstr_10.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

**GST registration cancellation and GSTR-10 are two different, sequential steps, not the same event.** Cancellation is confirmed by the officer's order (Form GST REG-19), whether triggered by the taxpayer's own application (REG-16) or by officer-initiated action. GSTR-10's 3-month filing clock starts only once that cancellation is confirmed — GSTR-10 is the closing return that *follows* cancellation, not the cancellation itself. **GST Registration Cancellation is its own separate, currently-unresearched procedure in this project** (`PROC-GST-003`, `NOT STARTED`) — this file documents GSTR-10 only, referencing cancellation as necessary context, not as its own subject.

## Procedure Metadata

- **Procedure ID:** PROC-GST-017 (new)
- **Procedure name:** GSTR-10 — Final Return
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central) and state GST departments; filed via the main GST Portal (gst.gov.in).

## Applicability

- **WHAT is GSTR-10:** The one-time, final return every regular registered taxpayer whose GST registration has been cancelled or surrendered must file — declaring closing stock as of the day before cancellation, reversing/paying tax on the related ITC, and settling outstanding liability.
- **WHO it applies to:** Every regular taxpayer whose registration is cancelled — voluntarily (REG-16) or by officer action (Section 29(2) grounds).
- **WHO does NOT need to file it:** Composition-scheme taxpayers; Input Service Distributors; Non-Resident Taxable Persons; TDS (Section 51)/TCS (Section 52) deductors/collectors — all excluded, corroborated by 3 independent source descriptions converging on the same list.
- **WHEN it applies:** Once GST registration cancellation is confirmed via Form GST REG-19.
- **Applicable entity types:** Any of the 12 entity types in `../../00_master/ENTITY_TYPES.md` that held a regular (non-excluded-category) GST registration and subsequently had it cancelled.

## Legal Basis

Section 45, CGST Act, 2017 (final-return requirement); Rule 81, CGST Rules, 2017 (form/manner). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/gstr_10.md`.

## Frequency

**One-time / event-based** — filed once, upon cancellation.

## Deadline

**The later of:** (a) three months from the effective date of cancellation, or (b) three months from the date of the cancellation order (REG-19). Example: effective cancellation 1 January 2026, REG-19 order issued 5 January 2026 → deadline 5 April 2026.

## Prerequisites

- **Prerequisites:** GST registration cancellation confirmed via REG-19; **all GSTR-3B and GSTR-1 filings up to the effective cancellation date completed first** — a hard portal precondition.
- **Required registrations:** N/A (this procedure follows the *end* of a registration, not a new one). Cross-reference the future `PROC-GST-003` (GST Registration Cancellation, currently `NOT STARTED`) for the preceding step.

## Required Information

- Closing stock as of the day before cancellation: inputs held; inputs in semi-finished goods; inputs in finished goods; capital goods/plant and machinery.
- Tax payable / ITC to reverse on each category.
- Any other outstanding liability.

## Required Documents

Underlying stock records/inventory as of the cut-off date; records supporting original ITC availment on goods now being reversed.

## Calculations — ITC Reversal / Tax Payable

- **General rule:** payable amount = the **higher of** ITC involved in closing stock, or output tax payable on that stock (as if sold at current value).
- **Capital goods formula** (deemed 5-year/60-month useful life): **ITC to reverse = ITC availed − (ITC availed × months of use ÷ 60)**; final payable = the higher of this result or tax on the capital good's current transaction value.
- **Payment via Electronic Cash Ledger ONLY** — the Electronic Credit Ledger (remaining ITC balance) cannot be used to discharge this liability.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Confirm cancellation is finalized (REG-19 issued).

### Step 2
Ensure all GSTR-3B/GSTR-1 up to the effective cancellation date are filed.

### Step 3
Compile closing-stock details as of the day before cancellation.

### Step 4
Compute ITC-reversal/output-tax figures, applying the capital-goods formula where relevant.

### Step 5
Pay any liability via the Electronic Cash Ledger.

### Step 6
File GSTR-10; verify via DSC (PAN-based Class II/III only) or EVC.

### Step 7 (if no stock/ITC/liability)
File a NIL GSTR-10 — no CA certificate required.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

Electronic Cash Ledger only (see Calculations above).

## Verification

DSC (PAN-based Class II/III only) or EVC.

## Records / Acknowledgement

ARN generated on submission. **GSTR-10 cannot be edited once filed** — terminal, no-revision return.

## Amendments / Corrections

None — not revisable once submitted.

## Penalties / Consequences — Late Fee, Interest

- **[CURRENT]** ₹200/day (₹100 CGST + ₹100 SGST), capped at **₹10,000**.
- **[HISTORICAL, expired]** A GST Amnesty Scheme reduced GSTR-10 late fees from 1 April 2023 to 30 June 2023 — **no longer available.** Do not confuse with Section 128A (effective 1 Nov 2024), which is a separate, unrelated Section-73-demand relief measure with no GSTR-10-filing connection.
- **NIL-return cap** not independently confirmed as distinct from the general figure — `REQUIRES VERIFICATION`.
- **Single-sourced, unconfirmed claim:** "with effect from February 2026," interest on a late-filed final GSTR-3B is collected *through* GSTR-10 rather than the ordinary mechanism — not cross-verified, `REQUIRES VERIFICATION` before relying on it.
- **Revocation does NOT erase the GSTR-10 obligation.** Where a suo motu cancellation is later sought to be revoked (Form GST REG-21, Rule 23 — available only for suo motu cancellations), officers commonly treat GSTR-10 filing (or clearing all pending returns) as a practical precondition for considering revocation, and Section 29(3) preserves pre-cancellation liabilities regardless of any later revocation. This directly counters the intuitive-but-wrong assumption that reversing a cancellation removes the need to have filed GSTR-10.

## Special Cases

Officer-initiated cancellation followed by a revocation application (see above); NIL GSTR-10; the unconfirmed February-2026 GSTR-3B-interest-via-GSTR-10 interaction.

## Common Errors

- Incorrect/incomplete closing-stock reporting.
- Overlooking ITC reversal on stock still held at cancellation.
- Missing the 3-month deadline (computed from the *later* of effective-date or order-date, not the application date).

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Computing the capital-goods ITC-reversal formula for assets with irregular usage histories.
- Any officer-initiated cancellation where revocation is being considered.
- Confirming the February 2026 GSTR-3B-interest claim before relying on it.
- Significant closing-stock value, given the "higher of ITC-reversal or output-tax" rule can produce a non-obvious result.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Cancellation status, effective date, REG-19 order date | BUSINESS PROFILE (event-triggered, not currently captured) | No BP question captures registration-cancellation intent/status at all — see gap below; this is fundamentally a business-closure-adjacent event, not a standing profile attribute. |
| Closing stock (inputs, semi-finished, finished goods) | DOCUMENT-DERIVABLE or AUTOMATABLE (from inventory/accounting software) | Standard inventory-valuation data, if the business maintains it in a system MyCA could read. |
| Capital goods register (for the 60-month formula) | DOCUMENT-DERIVABLE | Requires original purchase date/value and ITC-availed history per asset — a fixed-asset-register-style data need not otherwise emphasized in this project's prior Data Source Mapping sections. |
| Prior periodic-return filing status (GSTR-3B/GSTR-1 up to cancellation date) | AUTOMATABLE (GST-ecosystem-internal, once portal-verifiable) | Mirrors the same precondition-checking pattern already noted for GSTR-4/CMP-08. |

**What MyCA would need to know to eventually support this procedure:** (1) that a cancellation event is occurring or has occurred at all — a fundamentally different kind of trigger than any turnover/threshold-based applicability rule researched elsewhere in this project, since it depends on business-closure or deregistration intent rather than an ongoing business characteristic; (2) a capital-goods/fixed-asset register with purchase dates and original ITC-availed amounts, not just current inventory; (3) confirmation that prior periodic returns are fully filed.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Registration cancellation and cancellation date

**No business-profile question anywhere in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` captures GST-registration-cancellation intent, status, or date.** This is consistent with — and a direct instance of — the already-documented, broader **"business closure/dissolution intake explicitly out of scope"** gap noted in `00_master/RESEARCH_STATUS.md`'s own status log for the business-profile questionnaire, and the **"Business closure" applicability category flagged as having no rule at all (not partial — absent)** in `01_applicability/APPLICABILITY_ENGINE.md`. GSTR-10 is a concrete, fully-researched procedure that sits squarely inside this already-known gap — this research does not discover a new gap so much as confirm that a previously-abstract "business closure isn't modeled yet" finding has a real, now-documented procedure waiting on the other side of it.

### Applicability level

**Event-level, not business-profile-level.** GSTR-10's applicability cannot be determined from a static business profile at all — it is triggered by a specific event (registration cancellation) that itself has no representation anywhere in this project's current design. This is a **different category of applicability gap** from the transaction-level gaps already found for E-Way Bill/E-Invoicing/GSTR-5A/GSTR-8 (which concern per-transaction data within an ongoing business) and from GSTR-5's registration-validity-expiry gap (a time-decaying but still onboarding-adjacent fact) — GSTR-10 concerns a **terminal, one-directional business-lifecycle event** that the questionnaire's current onboarding-oriented design does not address at all.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question or applicability rule addresses GST registration cancellation or the resulting GSTR-10 obligation** — confirming and giving concrete shape to the already-known "business closure" gap.
2. **`PROC-GST-003` (GST Registration Cancellation itself) remains `NOT STARTED`** in `../PROCEDURE_RESEARCH_STATUS.md` — GSTR-10 depends on this preceding procedure, which has not yet been researched; flagged as a related, not-addressed-here gap, consistent with this task's own instruction not to research unrelated procedures.
3. **No dedicated GSTR-10 rule exists in `01_applicability/APPLICABILITY_RULES.md`** — though this is a less meaningful observation here than for other procedures, since the entire *category* (business closure) is already known to be absent, not merely this one return within an otherwise-populated category.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_10/SOURCES.md` (48 sources: 4 official/T1–T2, 44 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_10.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` for GSTR-10 specifically (a separate conflict was logged for the sibling procedure, GSTR-11). The historical amnesty scheme resolved cleanly as expired/historical. The cancellation-vs-GSTR-10 distinction and the revocation-does-not-erase-the-obligation nuance were both explicitly documented per the task's specific emphasis. Several claims flagged `REQUIRES VERIFICATION` (the February 2026 GSTR-3B-interest claim, NIL-return late-fee cap, exact revocation-precondition mechanics). See `../../02_extracted_knowledge/gst/gstr_10.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-27 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; no single dominant recent notification identified for GSTR-10's core mechanics — the most specific (and least-confirmed) dated claim is the single-sourced "February 2026" procedural interaction with GSTR-3B interest, flagged for verification above.
