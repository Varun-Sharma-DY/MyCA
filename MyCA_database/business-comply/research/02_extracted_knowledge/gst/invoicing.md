# GST Invoicing, Credit Notes & Debit Notes — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/invoicing/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template. **This procedure covers ordinary GST invoicing — explicitly distinct from the separate e-invoicing (IRN/IRP) requirements already researched in `../e_invoicing.md`/`../../02_procedures/gst/E-Invoicing.md`, which are cross-referenced, not duplicated.**

## ⚠️ Ordinary Invoicing vs. E-Invoicing — the Central Distinction

**Every GST-registered supplier making a taxable supply must issue a compliant tax invoice under Section 31/Rule 46 — this is universal.** **E-invoicing (IRN generation via the IRP) is a SEPARATE, ADDITIONAL layer of requirements that applies only to a subset of B2B/export invoices from businesses crossing the current ₹5 crore AATO threshold** (`../e_invoicing.md`). An invoice from a business below that threshold, or a B2C invoice from any business, is still a fully valid tax invoice under Section 31/Rule 46 **without** an IRN/QR code — e-invoicing adds authentication on top of, not instead of, ordinary invoicing's own particulars requirements.

## Tax Invoices — Legal Basis

**Section 31, CGST Act, 2017**; **Rule 46, CGST Rules, 2017** (particulars). `[1][2][15]`

## WHO Must Issue, and WHEN (Time of Issue)

Every registered person making a taxable supply of goods or services must issue a tax invoice.

| Supply type | Deadline |
|---|---|
| **Goods** | On or before removal of goods for supply, or at the time of delivery/making available to the recipient. |
| **Services** | Before, or within **30 days** of, providing the service. |
| **Services — banking/insurance companies** | Within **45 days.** |
| **Continuous supply of goods** (successive statements/payments) | Before or at the time each statement is issued or payment received. |
| **Services ceasing under a contract before completion** | At the time the supply ceases. |

`[4][11][13][14]`

### Consequence of missing the deadline
If the invoice isn't issued within the prescribed time, the **time of supply is deemed to be the actual removal/service-completion date regardless of the actual invoice date** — GST becomes payable from that deemed date, irrespective of when the invoice is eventually issued. `[4]`

## Required Particulars — Rule 46 (16 Mandatory Fields)

- Supplier's name, address, GSTIN.
- **Consecutive serial number**, unique for a financial year, **not exceeding 16 characters** (alphanumeric plus hyphen "-" and slash "/").
- Date of issue.
- Recipient's GSTIN/UIN (mandatory if registered); if **unregistered and supply value exceeds ₹50,000**, delivery address and state code required.
- HSN/SAC code, description, quantity.
- Taxable value.
- Tax rate and amount, split by **CGST/SGST/IGST/UTGST/Cess** as applicable.
- **Place of supply**, plus state name, for **inter-state** supplies.
- Delivery address, where different from the billing address (bill-to-ship-to).
- **Reverse-charge indicator**, where applicable.
- Signature (physical or digital) of the authorized signatory.
- **QR code with IRN, under Rule 48(4)** — **only where e-invoicing applies** (`../e_invoicing.md`) — not a universal Rule 46 requirement for all invoices.

`[1][7][8][9][10]` Missing even one required field can **invalidate the document for ITC purposes** on the recipient's side (cross-reference `../itc.md`'s Section 16(2) documentation-possession condition). `[7]`

## Invoice Numbering — Rule 46(b)

- Serial number must be **consecutive, unique for a financial year**, ≤16 characters.
- **Restarting the numbering at 1 each financial year is NOT strictly mandated** by the rule itself — a common misconception — but is **widely followed as best practice** (e.g., `INV/25-26/001`). `[45][47][49][50]`
- **Multiple invoice series are permitted**, provided conditions are met — e.g., separate series per branch, business vertical, or location. `[47]`

## B2B/B2C Distinctions

Not independently detailed to a dedicated, separate primary-source treatment in this pass beyond the recipient-GSTIN/delivery-address distinction already captured in the Rule 46 particulars above — B2B invoices require the recipient's GSTIN; B2C invoices (unregistered recipient) trigger the >₹50,000 delivery-address/state-code requirement instead. For B2C-specific dynamic QR code requirements at the ₹500 crore AATO threshold, cross-reference `../e_invoicing.md`'s own explicit disambiguation of that separate provision.

## Export/SEZ Invoices

Cross-referenced to, not duplicated from, `../gst_refunds.md`'s and `../lut.md`'s own dedicated documentation of export-invoice/shipping-bill/BRC-FIRC requirements and SEZ-supply treatment.

## Other GST Documents

| Document | Rule | Purpose |
|---|---|---|
| **Bill of Supply** | Rule 49 | Issued instead of a tax invoice for exempt supplies or by a composition taxpayer (who cannot charge GST separately — cross-reference `../gstr_4.md`/`../cmp_08.md`). |
| **Receipt Voucher** | Rule 50 | Issued on receipt of an advance payment. |
| **Refund Voucher** | Rule 51 | Issued where an advance is refunded without any supply materializing — must reference the original receipt voucher's number/date, describe the goods/services, and state the tax amount(s) refunded. |
| **Payment Voucher** | Rule 52 | Issued by a recipient liable under **reverse charge**, at the time of payment to the (often unregistered) supplier. |
| **Delivery Challan** | Rule 55 | For goods movement without a tax invoice (e.g., job work) — already fully documented from the job-work-specific angle in `../itc_04.md`, not re-derived here. |
| **Tax invoice/bill of supply to accompany transport** | Rule 55A | A related, distinct requirement (accompanying documentation during goods transport) — identified but not independently researched to a full standalone treatment in this pass. |

`[19]`–`[28]`

## Reverse Charge — Self-Invoicing

Where a registered person receives a supply from an **unregistered** person under reverse charge, **Section 31(3)(f)** requires the recipient to issue a **self-invoice**. **Rule 47A [CURRENT, effective 1 November 2024, per the Finance Act 2024 amendment]** sets the deadline: **within 30 days of receiving the supply.** The Section 16(4) ITC time limit for such credit runs from the **self-invoice's own issuance date/financial year**, not the underlying transaction date. `[51]`–`[57]` — cross-referenced in full from `../itc.md`'s own ITC-timing treatment; documented here from the invoicing-obligation side.

## Credit Notes — Section 34

### Legal basis and circumstances for issue
A registered supplier may issue one or more credit notes where:
- The taxable value or tax charged on the original invoice **exceeds** the actual taxable value/tax payable (overcharging).
- Goods are **returned** by the recipient.
- Supplied goods/services are found to be **deficient.**

`[29][31]`

### Time limit for REPORTING (not issuing)
A credit note relating to a supply made in a financial year must be **reported** (for tax-adjustment purposes) **no later than 30 November of the following financial year, or the date of filing that year's annual return (GSTR-9), whichever is earlier** — **the identical structural deadline already documented for ITC claims under Section 16(4)** (`../itc.md`), a deliberate legislative parallel. **There is no legal restriction on when a credit note can be physically issued** — the restriction is specifically on when it can be reported for GST-liability-reduction purposes. `[29]`

### ⚠️ Major Recent Change — Recipient ITC Reversal as a Precondition [CURRENT since 1 October 2025]

**Section 34(2) was amended (Finance Bill 2025, effective 1 October 2025):** a supplier's output-tax-liability reduction via a credit note is **no longer automatic** — it is now **conditional** on **either**:
(a) the **recipient** (if registered) having **reversed the ITC attributable to that credit note**, **or**
(b) the tax incidence having been demonstrated as **not passed on** to another person.

**HISTORICAL [before 1 October 2025]:** a supplier could reduce their output liability via credit note **regardless of** whether the recipient had reversed the corresponding ITC — a recognized revenue-leakage gap the 2025 amendment specifically closes. `[37][39]`

### Exception — Financial/Commercial Credit Notes [CURRENT, per Circular No. 251/08/2025-GST, dated 12 September 2025]

A **purely commercial/financial credit note** (e.g., a post-sale discount or rebate with **no GST adjustment** — the underlying supply's tax treatment is unaffected) is **explicitly excluded** from this recipient-ITC-reversal requirement — **the recipient does not need to reverse ITC** on such a note, since it carries no GST liability change on either side. `[40]`

**This is corroborated by 5+ independent sources but the primary CBIC circular/notification text was not independently fetched in this pass** — flagged `REQUIRES VERIFICATION` for exact statutory wording despite strong secondary corroboration of both the substance and the specific dates involved.

## Debit Notes — Section 34

### Legal basis and circumstances for issue
Issued where the taxable value or tax charged on the original invoice is **less than** the actual taxable value/tax payable (undercharging) — the mirror scenario to a credit note. `[34][36]`

### Time limit
**No equivalent cut-off deadline exists for debit notes** — a supplier can issue a debit note for an original supply **at any time**, even after the 30 November date that would bar an equivalent credit note. `[29]` This is an explicit, deliberate asymmetry between the two documents' reporting deadlines.

### ITC implications
A debit note increases the recipient's available ITC (subject to the same Section 16 conditions as any other document, `../itc.md`) — not independently detailed to further nuance in this pass beyond this general principle.

## Recipient/Supplier Implications Summary

| | Credit Note | Debit Note |
|---|---|---|
| Supplier's liability | Reduced (conditional on recipient ITC reversal, since Oct 2025, unless a financial/commercial note) | Increased |
| Recipient's ITC | Must reverse the attributable ITC (since Oct 2025, unless financial/commercial) | May claim additional ITC |
| Reporting deadline | 30 November of following FY / annual-return date, whichever earlier | No deadline |

## Invoice Compliance — Cancellation, Amendment, and Common Errors

- **Cancellation/amendment of an ordinary (non-e-invoice) tax invoice**: governed by the general GSTR-1 amendment mechanics (Table 9A/9C, already documented in `../gstr_1.md`) rather than a distinct invoicing-specific cancellation process — not re-derived here.
- **Duplicate invoices, incorrect GSTIN, incorrect tax rate, incorrect place of supply, incorrect taxable value, missing mandatory particulars**: not independently researched to a dedicated common-errors catalogue specific to ordinary invoicing in this pass — flagged as an open question, though the general principle (a defective invoice can invalidate the recipient's ITC claim, per Rule 46's field-completeness requirement above) is well established.

## Relationship with GSTR-1

Invoice-level data (B2B, B2C-large, exports, SEZ, credit/debit notes) is reported in GSTR-1's own tables — full mechanics already documented in `../gstr_1.md`, not re-derived here.

## Relationship with GSTR-3B

Aggregate liability figures in GSTR-3B derive from the underlying invoices/credit-debit-notes issued during the period — full mechanics in `../gstr_3b.md`.

## Relationship with GSTR-2B/IMS

A **recipient's** ITC claim on a purchase invoice, and the ITC-impact of a **received** credit note, both flow through GSTR-2B and are subject to IMS Accept/Reject/Pending actions — full mechanics in `../gstr_2b.md`, cross-referenced not duplicated. The October 2025 Section 34(2) amendment's recipient-ITC-reversal requirement is expected to interact with IMS's own credit-note-handling refinements (also dated October 2025, per `../gstr_2b.md`'s own research) — **both changes landing in the same month is unlikely to be coincidental**, though this specific integration was not independently confirmed as a documented, named interaction in either research pass.

## Relationship with E-Invoicing

**Explicitly cross-referenced, not duplicated, per the task's own instruction.** Ordinary invoicing (this document) governs every taxable supply's baseline documentation requirements; e-invoicing (`../e_invoicing.md`) adds IRN/QR-code authentication for the subset of B2B/export invoices from AATO-threshold-crossing businesses. Credit/debit notes from e-invoicing-mandated businesses, for B2B/export supplies, similarly require their own IRN generation — already noted in `../e_invoicing.md`'s own document-type coverage, not re-derived here.

## Relationship with E-Way Bill

Where a taxable supply also involves physical goods movement above the applicable value threshold, the underlying tax invoice's data (value, HSN, parties) feeds the e-way bill's own Part A — full mechanics already documented in `../e_way_bill.md`, not re-derived here.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any credit note scenario post-October-2025 where it's unclear whether the note qualifies as a "financial/commercial" credit note (exempt from the recipient-ITC-reversal requirement) or a GST-adjusting one (subject to it) — given the practical and financial stakes of misclassification.
- Disputed invoice-particulars completeness where a recipient's ITC claim is at risk.
- Any reverse-charge self-invoicing scenario at risk of missing the 30-day Rule 47A deadline.
- Complex continuous-supply invoicing-timing determinations.

## Sources

See `../../01_raw_sources/gst/invoicing/SOURCES.md` — 57 sources total (3 official/T1–T2, 54 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. Rule 46's particulars, the goods/services time-of-issue rules, the Rule 49–52 voucher framework, and the credit-note/debit-note deadline asymmetry were all well-corroborated. **The October 2025 Section 34(2) amendment is this document's most significant finding** — well-corroborated across 5+ independent sources for its substance and dates, but not independently verified against primary CBIC circular/notification text, flagged `REQUIRES VERIFICATION` accordingly rather than asserted as fully settled.

## Open Questions

1. **Exact primary-source text of the Section 34(2) amendment and Circular 251/08/2025-GST** — well-corroborated via secondary sources, not independently fetched.
2. **Complete common-errors catalogue for ordinary invoicing** (duplicate invoices, incorrect GSTIN/rate/place-of-supply/value) — not independently researched to a dedicated source in this pass.
3. **Whether the October 2025 Section 34(2) change and the October 2025 IMS credit-note refinements (`../gstr_2b.md`) are formally linked/coordinated** — plausible given the timing, not independently confirmed as a documented connection.
4. **Full B2B/B2C-specific invoicing distinctions** beyond the Rule 46 recipient-GSTIN/delivery-address requirements already documented.
5. **Rule 55A's own standalone mechanics** — identified but not independently detailed.
