# GSTR-5 (Return for Non-Resident Taxable Persons) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_5/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **A "Non-Resident Taxable Person" (NRTP) under GST is NOT the same concept as "non-resident" under income tax law**, and is also distinct from a non-resident **OIDAR** provider (who files GSTR-5A instead — see `../gstr_5a.md`). An NRTP is someone who occasionally undertakes taxable transactions in India (supply of goods/services) without a fixed place of business in India — a fundamentally **transactional/occasional** registration category, not a permanent one.
2. **GSTR-5's due date changed from the 20th to the 13th of the succeeding month, effective for tax periods from October 2022 onwards.** Secondary sources are split roughly evenly between citing "13th" and "20th" — this is a **current-vs-historical** distinction, directly confirmed via the official GST portal, not a genuine unresolved conflict between equally-current sources.

## Procedure

**GSTR-5** is the periodic return that every **Non-Resident Taxable Person (NRTP)** registered under GST must file for each tax period of their (necessarily temporary) registration, reporting outward supplies made in India, imports, input tax credit, tax liability, and tax paid. `[8][13]`

## Legal Basis

- **Section 39(5), CGST Act, 2017** — requires every NRTP to furnish a return for a month (or part thereof) within the prescribed time. `[4]`
- **Rule 63, CGST Rules, 2017** — prescribes the form, content, and manner of filing GSTR-5. `[3]`
- **Sections 24 and 27, CGST Act, 2017** (referenced generally, not independently re-verified in this pass) — NRTP compulsory-registration trigger and the temporary/time-bound nature of NRTP registration.

## WHO Is a Non-Resident Taxable Person

An NRTP is a person who occasionally undertakes transactions involving the supply of goods and/or services, whether as principal or agent, but who has **no fixed place of business or residence in India**. This is a distinct GST registration category (`BP-202` in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` already lists "Non-Resident Taxable Person" as one of the selectable GST registration categories) — separate from a foreign entity that has established a genuine fixed place of business in India (which would register as a regular taxpayer instead).

## Applicability — WHO Must File

Every person registered as an NRTP must file GSTR-5 for each tax period their registration is valid, covering the period from registration to the earlier of (a) the end of the registration validity period or (b) actual cessation of business in India.

### Registration validity and its direct link to GSTR-5's filing window
NRTP registration is inherently **temporary**: valid for the period specified in the registration application, or **90 days from the effective date of registration, whichever is earlier** — extendable only where the authority is satisfied proper reasons exist. `[17]` GSTR-5's own filing obligation is bounded by this same validity window (see Deadline below) — an NRTP does not file GSTR-5 indefinitely the way a regular taxpayer files GSTR-3B/GSTR-1.

## Trigger

Registration as an NRTP, for each month (or part-month) that registration remains valid.

## Frequency

**Monthly** (or part-month, for the registration's final/partial period) — not annual, not quarterly. Distinguishes GSTR-5 from GSTR-4 (annual) and aligns more closely in cadence with GSTR-3B (monthly), though the underlying taxpayer category, required fields, and legal basis are entirely different.

## Deadline — Due Date

### Current rule [CURRENT, tax periods from October 2022 onwards]
**13th of the month succeeding the tax period**, or **within 7 days of the last day of the registration validity period, whichever is earlier.** `[2]` — directly confirmed via the official GST portal FAQ page.

### Historical rule [HISTORICAL, tax periods July 2017 – September 2022]
**20th of the month succeeding the tax period**, or within 7 days of the last day of registration validity, whichever earlier. `[2]`

**This resolves what otherwise appears, across secondary sources, as a genuine conflict** (some sources cite "13th," others "20th," with no qualification) — directly confirmed by fetching the official GST portal's own FAQ page, which states both figures and the October 2022 changeover point explicitly. The specific notification number implementing the October 2022 change was not independently identified in this pass — see Open Questions.

**The "whichever is earlier" qualifier is structurally important and applies under BOTH the current and historical rule**: an NRTP whose registration validity ends mid-month must file within 7 days of that expiry, even if that is earlier than the 13th/20th-of-next-month date.

## Prerequisites

- Valid NRTP registration (GST REG-09-based application, per general GST-registration mechanics — not independently re-detailed in this pass, cross-reference `../gst_registration.md`).

## Required Information

- **Outward supplies:** to both registered (B2B) and unregistered (B2C) persons; B2C large-value interstate supplies (>₹2.5 lakh) require invoice-level reporting, similar in principle to the equivalent B2C-large rule already documented for GSTR-1 in `../gstr_1.md`. `[13]`
- **Imports of goods:** per bill of entry — bill of entry number, date, value, applicable GST rate, taxable value, IGST and cess amounts, and the ITC available on the import. `[13][14]`
- **Input tax credit:** availed on imports and other eligible inward supplies (unlike GSTR-4's composition taxpayers, NRTPs **can** claim ITC — a key distinguishing feature from composition taxpayers, though ITC eligibility for an NRTP is generally understood to be narrower/more conditional than for a regular taxpayer; the precise conditions were not independently re-verified against primary text in this pass).
- **Amendments to outward supplies to registered persons (Table 8A / "8A - Amendment to Outward Supplies (Regd.)")** — amending a previously-reported invoice by referencing its original invoice number and tax period. `[13]`
- **Credit notes and debit notes (Table 8C)** — including amendments to CN/DN from earlier periods, and corrections to unregistered-person supplies reported in previous periods. `[13]`
- **Tax liability and tax paid** for the period.

*(A complete table-by-table field enumeration was not fully reproduced from a primary schema source in this pass; the general structure above is corroborated across 2+ independent secondary sources per item.)*

## Amendment Restrictions

- **A wrong GSTIN cannot itself be amended** — a fresh invoice must be issued instead of attempting to correct the counterparty identity on an existing one. `[20]`
- **Invoice type cannot be changed via amendment** (e.g., a B2B invoice cannot be converted to B2C, or vice versa, through the amendment mechanism). `[20]`

These restrictions were sourced from a single secondary source describing GSTR-5 amendment mechanics specifically — corroborated in principle by the general "amendments cannot change fundamental invoice classification" pattern seen elsewhere in this project's GST research (e.g., e-invoicing's own no-IRP-amendment rule), but not independently cross-verified against a primary GSTR-5-specific source. `SUPPORTED`, not `VERIFIED`.

## Required Documents

- Bills of entry for imported goods (supporting the import-ITC figures).
- Underlying invoices for outward supplies.

## Calculations

Tax liability computed on outward supplies at applicable GST rates; ITC on imports and eligible inward supplies offsets this liability, with any net liability paid in cash/through the electronic cash ledger.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm NRTP registration is valid for the tax period being filed.

### Step 2
Enter outward supply details (B2B, B2C, B2C-large where applicable).

### Step 3
Enter import-of-goods details (bill of entry-wise) and claim eligible ITC.

### Step 4
Enter any amendments to prior-period outward supplies, credit notes, or debit notes.

### Step 5
Review computed tax liability; pay any amount due.

### Step 6
Submit and verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in) — same portal as GSTR-1/GSTR-3B/GSTR-4/GSTR-9.

## Payment

Net tax liability (after ITC offset) paid via the electronic cash/credit ledger mechanism common to GST returns generally.

## Verification

Verified via DSC or EVC — consistent with this project's general GST-return verification pattern. The official GST-portal manual (`[1]`) confirms the workflow proceeds through DSC/EVC authentication as the final step, though it does not itself state whether EVC is available to all NRTPs or restricted to certain entity types — flagged `REQUIRES VERIFICATION`.

## Records / Acknowledgement

An ARN is generated on successful submission, consistent with the pattern documented for other GST returns in this project. Specific record-retention requirements for NRTPs (who, by definition, lack a fixed place of business in India) were not independently researched in this pass — flagged as an open question, and plausibly a scenario requiring professional guidance given the practical complexity of retaining Indian GST records without an Indian fixed establishment.

## Late Filing / Late Fee

### Current rule [CURRENT]
- **With tax liability:** ₹100 per day (₹50 CGST + ₹50 SGST), capped at **₹5,000**. `[17]`
- **NIL return:** ₹20 per day (₹10 CGST + ₹10 SGST) — cap not independently confirmed in this pass for the NIL case specifically (a general ₹500 cap pattern was observed for other forms' NIL returns in this project, e.g., GSTR-4 above, but was not independently confirmed as applying identically to GSTR-5's NIL case) — flagged `REQUIRES VERIFICATION`.
- **Interest:** 18% per annum on unpaid tax, from the day after the due date. `[17]`

## Consequences

**A reported "domino effect"** — where non-filing of GSTR-5 for a period prevents filing the following month's GSTR-5 — was found in a single secondary source (`[6]`), not corroborated by an official source or a second independent secondary source in this pass, and not confirmed to operate via the same Rule 59(6)/Rule 138E mechanisms documented elsewhere in this project for regular taxpayers (which are themselves not confirmed to apply identically to the NRTP registration category). **Treated as `REQUIRES VERIFICATION`, not asserted as confirmed current law.**

## Special Cases

- **Registration expiring mid-tax-period**: the 7-day-from-expiry deadline can be earlier than the standard 13th-of-next-month deadline — see Deadline above.
- **Extension of NRTP registration validity**: where granted, presumably extends the corresponding GSTR-5 filing horizon, though the precise mechanics (does an extension application affect the return due date for periods already covered?) were not independently researched in this pass.
- **No exports typically reported**: NRTPs' Indian operations are generally import/domestic-supply-oriented by the nature of temporary/occasional India-market entry; no source in this pass specifically documented an export-reporting scenario for GSTR-5, consistent with this being an edge case rather than the form's typical use.

## Common Errors

- **Claiming ineligible ITC** — flagged by one source as a common error leading to tax-authority notices. `[20]`
- **Missing transactions**, leading to understated supplies/liability. `[20]`
- **Incorrect tax-rate application** (rate, taxable value, or cess miscalculation). `[20]`

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Structuring the initial NRTP registration and its validity period/extension strategy, particularly for NRTPs with uncertain India-engagement duration.
- Any ITC eligibility question, given ITC rules for NRTPs are understood to be more conditional than for regular taxpayers and were not independently detailed in this pass.
- Any amendment scenario involving a wrong GSTIN or invoice-type error, given the amendment mechanism cannot fix these directly.
- Confirming whether the reported "domino effect" non-filing consequence is real before relying on it for compliance planning.
- General coordination given an NRTP, by definition, lacks a fixed place of business in India — record retention, representative arrangements, and correspondence with GST authorities are all practically harder than for a resident taxpayer.

## Sources

See `../../01_raw_sources/gst/gstr_5/SOURCES.md` — 21 sources total (4 official/T1–T2 — 2 via successful WebFetch, directly resolving the due-date question — and 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` — the apparent 13th-vs-20th due-date split across secondary sources was resolved directly via official-portal WebFetch as a current-vs-historical distinction (October 2022 changeover), not a genuine live conflict. Several claims flagged `REQUIRES VERIFICATION` inline above (the non-filing "domino effect," the amendment-restriction specifics, NIL-return late-fee cap, EVC availability for NRTPs, ITC eligibility conditions).

## Open Questions

1. **Exact notification number implementing the October 2022 due-date change** (20th → 13th) — the change itself is officially confirmed; its specific citation is not.
2. **Whether GSTR-5 non-filing blocks the following month's filing**, and if so, via what mechanism (Rule 59(6)/138E-analogous or something NRTP-specific) — single-sourced, not confirmed.
3. **Precise ITC eligibility conditions for NRTPs** — narrower than regular taxpayers per general understanding, not independently detailed against primary text in this pass.
4. **NIL-return late-fee cap for GSTR-5 specifically** — the per-day rate is sourced, the cap is not independently confirmed for the NIL case.
5. **Record-retention requirements for a taxpayer category that by definition lacks a fixed Indian establishment** — not independently researched.
6. **Mechanics of registration-validity extension and its effect on the GSTR-5 filing horizon** — not independently researched.
