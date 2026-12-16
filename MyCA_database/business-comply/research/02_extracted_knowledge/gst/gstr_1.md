# Procedure: GSTR-1 (Details of Outward Supplies)

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/gstr_1/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** — no direct primary-text fetch was attempted in this pass (see raw-source limitations); two facts show likely historical evolution flagged `REQUIRES VERIFICATION` rather than presented as settled.

## Purpose of GSTR-1

GSTR-1 is the statement in which a registered person furnishes **invoice-level details of outward supplies** of goods and/or services made during a tax period — the primary, granular source-of-truth return, in contrast to GSTR-3B's self-declared summary [1, 11, 13]. It legally originates from **Section 37, CGST Act, 2017**, read with **Rule 59, CGST Rules, 2017** [1, 13, 14, 15].

## Legal Basis

- **Section 37, CGST Act, 2017** — furnishing details of outward supplies [13, 14].
- **Rule 59, CGST Rules, 2017** — form and manner of furnishing details of outward supplies, including the invoice-wise vs. consolidated reporting thresholds [10, 15].
- **Rule 46, CGST Rules, 2017** — tax invoice content requirements, including invoice numbering [41, 42, 43].
- **Section 47, CGST Act, 2017** — late fee (same statutory basis as GSTR-3B) [25, 26].
- **Notification No. 12/2024–Central Tax**, dated 10 July 2024 — introduced Form GSTR-1A [9, 32, 33].
- **GSTN Advisories** (undated-by-number in this pass, referenced via GST Portal download URLs) — introduced Tables 14/15 (effective January 2024 tax periods) and their amendment counterparts 14A/15A [7, 8, 34, 35, 36].

## Applicability

### Who must file [1, 11, 19, 20]

Every registered person, other than a person referred to in Section 14 of the IGST Act (i.e., OIDAR service providers supplying to unregistered persons — a specific carve-out), required to furnish details of outward supplies under Section 37 — in practice, **normal (regular) taxpayers and casual taxable persons** [11].

### Who is NOT required to file [19, 20]

- **Composition scheme taxpayers** — file GSTR-4 (quarterly) instead.
- **Input Service Distributors (ISD)** — file GSTR-6 instead.
- **Non-Resident Taxable Persons (NRTP)** — file GSTR-5 instead.
- **OIDAR service providers** (specifically those covered by IGST Act Section 14) — separate regime.
- **TDS deductors under GST** (Section 51) — separate return track.
- **E-commerce operators required to collect TCS under Section 52** — file GSTR-8, not GSTR-1, for their own TCS-collection obligation (**note**: this does not mean e-commerce activity is absent from GSTR-1 generally — suppliers selling *through* an e-commerce operator, and ECOs liable under Section 9(5), report specific e-commerce-related data *within* their own GSTR-1 via Tables 14/15, described below — the exemption here is narrowly about the ECO's own Section 52 TCS-collection return, not a blanket e-commerce exclusion) [19, 20, 34, 35, 36].

### Applicability conditions / trigger

Holding an active GST registration as a normal taxpayer or casual taxable person — this mirrors GSTR-3B's own trigger (see `gstr_3b.md`'s Applicability section) and is not independently threshold-gated beyond the underlying GST-registration threshold itself.

## Filing Frequency, Due Dates, and QRMP Relationship

- **Monthly filers:** due by the **11th of the following month** [16, 17, 18]. **Note:** the Section 37 statutory text itself is reported by some sources as specifying the **10th** [13, 14] — this is very likely an early-GST-era provision later superseded by notification (the same kind of evolution documented for GST registration's 3-day→7-day timeline in `gst_registration.md`), but the specific amending notification was **not independently identified in this pass — REQUIRES VERIFICATION.** Treat **11th** as the current operative figure, consistent with every 2026-dated source found, while flagging the statutory-text discrepancy rather than hiding it.
- **QRMP (quarterly) filers:** due by the **13th of the month following the quarter** [16, 18].
- **QRMP eligibility threshold: aggregate annual turnover up to ₹5 crore** [18]. **This resolves an open question flagged in `gstr_3b.md`'s Open Questions #3 ("QRMP scheme eligibility threshold... not independently researched") — recommend cross-referencing this figure back into that file's open-questions tracking, since it was not fixed at the time but is now available.**
- **Invoice Furnishing Facility (IFF):** an **optional** facility for QRMP filers, allowing B2B invoice upload for the first two months (M1, M2) of the quarter so recipients' GSTR-2B updates without waiting for the quarterly GSTR-1; also due by the **13th of the following month** for each of M1/M2 [18]. IFF is elective, not mandatory, for QRMP filers.

## Types of Outward Supplies Reported / Table Structure

GSTR-1's tables, as identified in this pass [22, 23, 24, 38]:

- **Table 4A/4B** — B2B invoices: taxable supplies to registered persons (4A, forward charge / to composition dealers) and supplies where the **recipient** pays tax under reverse charge (4B) [22].
- **Table 5** — B2C Large: inter-state supplies to unregistered persons with invoice value **> ₹1 lakh** [22].
- **Table 6A** — Exports (with or without IGST payment, i.e., under LUT/bond) [22].
- **Table 6B** — Supplies to SEZ units/developers (with or without IGST payment) [22].
- **Table 6C** — Deemed exports [22] (grouped with 6A/6B as "exports/SEZ/deemed-export" invoices per the source structure).
- **Table 7** — B2C Others: consolidated intra-state supplies to unregistered persons (and inter-state supplies to unregistered persons **≤ ₹1 lakh**), by rate [22].
- **Table 9B** — Credit/debit notes issued to registered recipients [22].
- **Table 9A** — Amendments to previously-reported B2B/export invoices (4A, 4B, 6B, 6C) [30].
- **Table 9C** — Amendments to previously-reported credit/debit notes (registered and, separately, unregistered recipients) [30].
- **Table 11** — Advances received (for supplies where invoices haven't yet been issued) and their adjustment against current/future invoices, plus amendments to prior-period advance data [37, 38].
- **Table 12** — HSN-wise summary of outward supplies, now requiring **separate B2B and B2C reporting** (a change effective from **May 2025**, per one source) [21].
- **Table 13** — Documents issued during the tax period (implied by the general table-structure descriptions; not independently detailed field-by-field in this pass).
- **Table 14/14A** — Supplies made **through** an e-commerce operator: 14(a) covers supplies where the ECO must collect TCS (Section 52); 14(b) covers supplies where the **ECO itself is liable to pay tax under Section 9(5)** (not the underlying supplier); 14A is the corresponding amendment table. Effective from **January 2024** tax periods [7, 34, 35, 36].
- **Table 15/15A** — For **e-commerce operators themselves**, reporting supplies on which **they** are liable under Section 9(5): invoice-level detail for B2B; supplier-level, rate-wise, place-of-supply detail for B2C; document-level detail for unregistered-supplier-to-registered-recipient (URP2B) transactions. 15A is the amendment table [7, 8, 34, 36].
- A **catch-all table for nil-rated, exempt, and non-GST supplies** not reported elsewhere, further bifurcated by inter-state/intra-state and registered/unregistered recipient [38].

### Invoice-wise vs. consolidated reporting threshold [10, 15]

Per Rule 59: **invoice-wise** detail is required for (a) all inter-state and intra-state supplies to **registered** persons, and (b) inter-state supplies to **unregistered** persons with invoice value **greater than ₹2.5 lakh**. **Consolidated** (rate-wise) detail suffices for intra-state supplies to unregistered persons, and for inter-state supplies to unregistered persons with invoice value **up to ₹2.5 lakh**, reported state-wise. **Note the apparent inconsistency between this ₹2.5 lakh Rule-59 threshold and the ₹1 lakh figure found for Table 5 "B2C Large" classification** [22] — these may both be independently correct if they answer different questions (Rule 59's ₹2.5 lakh governs the invoice-wise-vs-consolidated *reporting granularity* threshold generally, while Table 5's ₹1 lakh may be the *table-classification* threshold specifically for where a B2C inter-state invoice lands within the form) — but this distinction was **not independently reconciled against a single authoritative source in this pass — REQUIRES VERIFICATION** before treating both figures as simultaneously correct without further checking.

## HSN/SAC Reporting

Table 12 requires HSN-wise summary of outward supplies, with **mandatory separate reporting for B2B and B2C supplies** as a change effective **May 2025** [21]. The specific HSN-digit-count thresholds by turnover (a well-known but distinct GST requirement — e.g., differing digit requirements for different turnover bands) were **not independently researched in this pass** — flagged as an open question rather than asserted from memory.

## E-Invoice / E-Invoicing Relationship

- E-invoices generated via a Invoice Registration Portal (IRP) receive an **Invoice Reference Number (IRN)** and QR code after validation [27, 28, 29].
- Validated e-invoice data is transmitted to the GST system and **auto-populates the relevant GSTR-1 tables**, typically appearing **as "Saved" records within approximately 2 days of IRN generation**, tagged with 'E-invoice' as the source and the IRN/IRN-date shown against each record [27, 28, 29].
- Item-level e-invoice detail is **aggregated at rate-level** for GSTR-1 auto-population purposes [28].
- Auto-populated e-invoice data **can be edited or deleted** by the taxpayer — but doing so **resets the 'Source', 'IRN', and 'IRN date' fields to blank** for that record, meaning the traceability link back to the original e-invoice is lost from the GSTR-1 table's perspective (the e-invoice itself, and its IRN, remain valid and retrievable from the IRP/e-invoice system independently) [29].

## E-Commerce / Operator-Related Reporting

Covered under Table 14/14A (supplier-side) and Table 15/15A (ECO-side) above. The stated purpose of these tables is to **auto-populate GSTR-3B's Table 3.1.1** (e-commerce supplies under Section 9(5)) and to improve cross-correlation between what sellers and ECOs each report [36] — directly connecting this procedure to `gstr_3b.md`'s Table 3.1.1 description.

## Recipient GSTIN Requirements

B2B tables (4A/4B, and by extension 9A/9C amendments to them) require the **recipient's GSTIN** — this is definitional to what makes a supply "B2B" versus "B2C" for GSTR-1 purposes. Beyond this structural point, field-level GSTIN-validation mechanics were not independently researched in this pass.

## Invoice Details, Taxable Value, Tax Rates/Amounts, Place of Supply

- Each B2B/large-B2C/export invoice line requires (at minimum, per the general table descriptions found): invoice number and date, recipient GSTIN (where applicable), place of supply, taxable value, applicable tax rate, and the resulting tax amount split by head (IGST or CGST+SGST) [22, 23, 24, 38].
- **Place of supply** is a required field for determining inter-state vs. intra-state classification and hence IGST vs. CGST/SGST treatment — and, notably, for **advances (Table 11) specifically, the place-of-supply field of an already-furnished line item cannot be amended** once reported [38]. Whether this same non-amendability applies to place-of-supply fields in other tables (not just advances) was **not independently confirmed — REQUIRES VERIFICATION.**

## Reverse-Charge-Related Treatment

Table 4B captures supplies where the **recipient**, not the supplier, is liable to pay tax under reverse charge — the supplier still reports the supply in GSTR-1 (for transparency/tracking), but the tax-payment obligation sits with the recipient under Section 9(3)/9(4)-type reverse-charge provisions (cross-reference the general reverse-charge concept already noted in `gstr_3b.md` and `gst_registration.md`'s Section 24(iii) discussion) [22].

## Document/Invoice Numbering Requirements

Per **Rule 46(b), CGST Rules**: a tax invoice number must be a **consecutive serial number**, unique for a financial year, not exceeding **16 characters**, and may use alphabets, numerals, hyphens, and slashes in any combination [41, 42, 43]. A business may run **multiple invoice series** (e.g., per branch/location/transaction type), and may **change series mid-year**, provided the new series remains distinct and is correctly recorded [42]. This directly matters for GSTR-1 because invoice numbers reported in outward-supply tables should be traceable back to the business's own invoicing system under this rule.

## Advances (Table 11)

- Advances received against future supplies (predominantly relevant for **services**, where advances are more common) are reported in Table 11, along with adjustment of previously-reported advances against invoices issued in the current period [37, 38].
- **No GST is payable on an advance received against an exempt or nil-rated supply** [37].
- **Advances for export of services** (zero-rated) are similarly not charged GST on the advance itself, though the transaction must still be documented and accounted for appropriately [37].
- The place-of-supply non-amendability point noted above applies specifically to this table's line items [38].

## Nil-Rated / Exempt / Non-GST Supplies

Any outward supply that is nil-rated, exempt, or non-GST and not already captured under one of the other tables must be reported in a dedicated catch-all section, further split by inter-state/intra-state and registered/unregistered recipient [38].

## Amendments to Previously Reported Invoices

- **Table 9A** — amend previously-reported B2B invoices (Tables 4A/4B/6B/6C) and export invoices; enter the **original invoice details plus the corrected values**; the amendment then flows through to the recipient's GSTR-2B [30, 31].
- **Table 9C** — amend previously-reported credit/debit notes (separately for registered and unregistered recipients); enter the original note number, then use the "AMEND NOTE" function [30].
- **Tax treatment of amendments:** where an amendment increases liability, the **differential tax is payable in the period the amendment is made**, not retroactively adjusted into the original period [30].
- **GSTR-1A** (new, per Notification 12/2024–CT, effective for periods from July 2024, available on the portal from August 2024): an **optional** facility to add or correct GSTR-1 particulars **for the current tax period**, usable **after filing GSTR-1** but **before filing the corresponding GSTR-3B** for that same period [9, 32, 33]. This is distinct from Table 9A/9C (which amend a *prior* period's GSTR-1 within the *current* period's GSTR-1) — GSTR-1A instead corrects the *same* period's GSTR-1 before that period's GSTR-3B is filed. **GSTR-1A has become significantly more important since the July 2025 GSTR-3B hard-locking change** (documented in `gstr_3b.md`), because once GSTR-3B's outward-liability tables became non-editable from GSTR-1/IFF data, GSTR-1A became the *only* route to correct that data before GSTR-3B filing for the same period [33]. **This independently cross-confirms the July 2025 hard-locking date** flagged as disputed in `gstr_3b.md`'s logged conflict (`05_conflicts_and_review/conflicts/gstr_3b_hard_locking_effective_date.md`) — this GSTR-1 research provides additional, independent corroboration for the July 2025 date specifically, though the conflict itself (regarding the separately-reported November 2025 Table-3.2-specific date) remains formally unresolved and is not being closed out by this cross-reference alone.
- **Statutory rectification cutoff (Section 37(3)):** one source describes the original provision as barring rectification after filing of "the monthly return/GSTR-3 for the month of September following the end of the financial year... or the annual return, whichever is earlier" [13] — this references **GSTR-3**, a return form that was never operationalized in practice (GSTR-3B substitutes for it), strongly suggesting this is **outdated statutory-text wording that predates a later amendment**. Consistent with `gstr_3b.md`'s finding that the modern, practically-applied cutoff is **30 November following the relevant financial year, or before filing the annual return (GSTR-9), whichever is earlier** [46], this extraction treats **30 November** as the better-supported current figure for GSTR-1 corrections too — but the specific amending instrument was **not independently identified — REQUIRES VERIFICATION.**

## Late Filing / Late Fee

Same statutory basis and figures as GSTR-3B (Section 47) [25, 26]: **₹50/day** (₹25 CGST + ₹25 SGST) for a return with supplies to report; **₹20/day** (₹10 CGST + ₹10 SGST) for a nil return; turnover-tiered maximum caps — **₹2,000** (turnover ≤ ₹1.5 crore), **₹5,000** (₹1.5 crore–₹5 crore), **₹10,000** (> ₹5 crore); nil returns capped at **₹500**. Late fee must be paid **in cash** (not via ITC) [25, 26].

## Consequences

- **Late fee** as above.
- **Downstream impact on recipients:** since GSTR-1 data flows into recipients' GSTR-2A/2B and (per the hard-locking change) directly into the supplier's own GSTR-3B Table 3.1/3.2, late or incorrect GSTR-1 filing has knock-on consequences for trading partners' ITC claims, not just the filer's own compliance standing [10, 33, 36].
- **Interest:** GSTR-1 itself does not carry a tax-payment obligation (it's a disclosure return; tax is paid via GSTR-3B) — interest under Section 50 attaches to *late tax payment*, which is a GSTR-3B-side consequence, not a GSTR-1-side one directly. (Cross-reference `gstr_3b.md`'s interest treatment.)

## Special Cases and Exceptions

- Casual taxable persons file GSTR-1 alongside normal taxpayers [11].
- The OIDAR/IGST-Section-14 carve-out (see Applicability).
- Nil filing: via the standard portal flow, or via **SMS to 14409** (`NIL R1 <GSTIN> <tax period>`, confirmed via `CNF R1 <code>` within 30 minutes), available **only if there is truly nothing to report** — no outward supply, no reverse-charge supply, no amendment to past supplies, no credit/debit note (or amendment thereof), and no advance received/adjusted for services during the period [4, 47, 48]. **A saved-but-unfiled draft on the portal blocks SMS nil-filing** until removed or filed through the portal instead [47].

## Common Errors

Not independently researched to the depth of identifying specific, sourced "common mistakes" in this pass — per `../PROCEDURE_SCHEMA.md`'s note, this field is populated last, once real-world/professional-source pattern evidence accumulates. Left as "Not yet researched" rather than populated with unsourced guesses.

## Reconciliation Requirements

The expected reconciliation chain, per multiple converging sources [44, 45, 46]:

1. **Sales register / books of account → GSTR-1** — every invoice in the books should appear in GSTR-1, and vice versa.
2. **GSTR-1 → GSTR-3B** — GSTR-1's invoice-level total taxable value/tax should match GSTR-3B's summary outward-liability figures for the same period (this comparison has become more mechanically enforced since the July 2025 hard-locking change, since GSTR-3B's outward-liability tables now auto-populate directly from GSTR-1/GSTR-1A rather than being independently keyed) [33, 45, 46].
3. **GSTR-1 → e-invoice data** — where e-invoicing applies, auto-populated records should reconcile against the business's own IRP-generated e-invoices; manually-edited records lose their IRN traceability tag (see E-Invoice section above) [27, 28, 29].
4. **GSTR-1 → e-way bill data** — a **partial, not one-to-one** reconciliation: e-way bills capture *movement of goods* (which may or may not constitute a "supply"), so **many e-way bills will legitimately never appear in GSTR-1**, and the reconciliation exercise here is about identifying supplies that *should* have a matching e-way bill (or vice versa) for risk/audit purposes, not expecting a full match [44].
- **Correction mechanism note:** GSTR-1 errors are corrected under **Section 37(3)** mechanics (Table 9A/9C in a later period, or GSTR-1A within the same period); GSTR-3B errors are corrected under **Section 39(9)** mechanics (adjustment in a later period's GSTR-3B, per `gstr_3b.md`) — these are **distinct statutory correction pathways for the two different returns**, not interchangeable [46].

## Relationship with GSTR-3B

- GSTR-1 is the **detailed, invoice-level** disclosure; GSTR-3B is the **summary, self-assessed** return used to actually pay tax [1, 11].
- **Since July 2025** (per `gstr_3b.md`'s finding, cross-confirmed here via GSTR-1A's rising importance [33]), GSTR-3B's Tables 3.1/3.2 outward-liability figures **auto-populate directly from GSTR-1/GSTR-1A and are non-editable** — meaning GSTR-1 (as corrected, if needed, via GSTR-1A) has effectively become the **authoritative source** for GSTR-3B's outward-liability figures, rather than the two returns being independently keyed and separately reconciled after the fact.
- GSTR-1's new Tables 14/15 (e-commerce) specifically feed GSTR-3B's Table 3.1.1 [36].
- Sequential-filing interaction: `gstr_3b.md` documented that **failure to file GSTR-3B for two consecutive periods blocks GSTR-1/IFF filing** under Rule 59(6) — i.e., the dependency between these two returns runs in **both directions**: GSTR-1 data now feeds GSTR-3B directly (post-July-2025), while GSTR-3B *filing status* gates GSTR-1 *filing eligibility* (Rule 59(6), pre-existing since 2020).

## Portal Functionality / Filing, Submission, and Verification Process

High-level, per this task's scope boundary (no step-by-step field-level instructions):

1. Log in to the GST Portal; navigate to Services → Returns → Returns Dashboard; select financial year and period [39, 40].
2. Choose "Prepare Online" (manual entry) or "Prepare Offline" (upload a JSON file generated by accounting/GST software) [39, 40].
3. Enter/review invoice-wise and consolidated details across the applicable tables (B2B, B2C Large, exports, credit/debit notes, HSN summary, etc.), including any e-invoice-auto-populated records.
4. Submit and file using either:
   - **EVC** (Electronic Verification Code) — an OTP sent to the registered mobile/email — available to proprietors and other eligible entity types; or
   - **DSC** (Digital Signature Certificate) — **mandatory for companies and LLPs** [39, 40].
5. On successful filing, an **ARN (Application Reference Number)** is generated and communicated by SMS and email — this ARN, not the act of clicking "Submit," is the actual proof of successful filing [39, 40].
6. **Nil filing alternative:** via the standard portal nil-filing flow, or via SMS (see Special Cases above) [3, 4, 47, 48].

## Records That Should Be Retained

- The ARN as proof of filing.
- Underlying sales invoices, credit/debit notes, and any e-invoice IRN records (particularly important if an auto-populated e-invoice record was later manually edited, since the IRN link is reset in the GSTR-1 table itself but the original e-invoice/IRN remains independently retrievable from the IRP) [29].
- General document-retention-period rules were not independently researched for this specific procedure in this pass (cross-reference whichever general GST record-retention rule applies — not yet researched anywhere in this project).

## Open Questions

1. **"10th" (statutory Section 37 text) vs. "11th" (current practical due date)** — treated as an evolution, but the specific amending notification was not identified. REQUIRES VERIFICATION.
2. **"September/GSTR-3" (older Section 37(3) wording) vs. "30 November" (current practical rectification cutoff)** — same treatment; amending instrument not identified. REQUIRES VERIFICATION.
3. **Rule 59's ₹2.5 lakh invoice-wise-reporting threshold vs. Table 5's ₹1 lakh "B2C Large" classification threshold** — plausibly answering different questions, but not independently reconciled against one authoritative source. REQUIRES VERIFICATION.
4. **Whether the "place of supply cannot be amended" rule is specific to Table 11 (advances) or applies more broadly** — only confirmed for advances in this pass.
5. **HSN-digit-count-by-turnover-band requirements** — not researched in this pass (distinct, well-known GST requirement, deliberately not chased further to avoid scope creep beyond GSTR-1's own core mechanics).
6. **General document/record retention period for GST records** — not researched in any pass to date in this project.
7. **Rejection/error-message handling during GSTR-1 preparation** (beyond the general "common errors — not yet researched" note) — not investigated.

## Cross-reference note for `gstr_3b.md`

This research **resolved one of `gstr_3b.md`'s previously-logged Open Questions** (QRMP eligibility threshold = ₹5 crore turnover) and **independently corroborated** (without fully resolving) the hard-locking-effective-date conflict logged for GSTR-3B. Per the task's instruction to research GSTR-1 only, no edit was made to `gstr_3b.md` itself in this pass — this note is recorded here, and in `RESEARCH_STATUS.md`, so the connection isn't lost; updating `gstr_3b.md`'s own Open Questions list to reflect the resolved QRMP-threshold question is a small, low-risk housekeeping item for a future pass.

## Sources

See `../../01_raw_sources/gst/gstr_1/SOURCES.md` for the full numbered list (48 sources: 10 official/T1-T2 — all cited via secondary description, no direct fetch attempted in this pass — and 38 secondary T3–T5 sources).

## Verification Status

**SUPPORTED — NOT VERIFIED.** No direct primary-source fetch was attempted in this pass. Several points flagged `REQUIRES VERIFICATION` above rather than presented as settled (two likely-evolved figures, one threshold-reconciliation question, HSN-digit rules, retention periods, rejection-handling mechanics).
