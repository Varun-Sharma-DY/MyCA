# GST Invoicing, Credit Notes & Debit Notes

Built from `../../02_extracted_knowledge/gst/invoicing.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures). **This procedure covers ordinary GST invoicing — explicitly distinct from, and cross-referenced rather than duplicated from, `../E-Invoicing.md`.**

## ⚠️ Read this before anything else in this file

**Every GST-registered supplier making a taxable supply must issue a compliant tax invoice under Section 31/Rule 46 — this is universal.** **E-invoicing (IRN via IRP) is a SEPARATE, ADDITIONAL layer** applying only to a subset of B2B/export invoices from businesses crossing the current ₹5 crore AATO threshold (`../E-Invoicing.md`). Below-threshold and B2C invoices remain fully valid without an IRN/QR code.

## Procedure Metadata

- **Procedure ID:** PROC-GST-029 (new)
- **Procedure name:** GST Invoicing, Credit Notes & Debit Notes
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); no separate portal filing for ordinary invoices themselves (their data is reported via GSTR-1, `../GSTR-1.md`).

## Applicability

Every GST-registered person making a taxable supply of goods/services must issue a tax invoice (or Bill of Supply for exempt supplies/composition taxpayers). Universal, like `../GST-Payment-and-Ledgers.md` and `../GST-ITC.md`.

## Legal Basis

Section 31 (invoice/bill of supply/vouchers), Section 34 (credit/debit notes), CGST Act, 2017; Rules 46 (particulars), 46(b) (numbering), 47A (self-invoice deadline), 49–52 (bill of supply/vouchers), 55/55A (delivery challan/accompanying documents), CGST Rules, 2017. Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/invoicing.md`.

## Tax Invoices — WHO, WHEN

Every registered person making a taxable supply.

| Supply type | Time of issue |
|---|---|
| Goods | On/before removal, or at delivery. |
| Services | Within 30 days of provision (45 days for banks/insurers). |
| Continuous supply of goods | Before/at each statement or payment. |
| Services ceasing under a contract | At the time supply ceases. |

**Miss the deadline → time of supply is deemed the actual removal/completion date regardless of actual invoice date — GST becomes payable from that date.**

## Required Particulars — Rule 46 (16 Mandatory Fields)

Supplier name/address/GSTIN; consecutive serial number (≤16 characters, unique per FY); date; recipient GSTIN/UIN (or delivery address+state code if unregistered and value >₹50,000); HSN/SAC, description, quantity; taxable value; tax rate/amount by head (CGST/SGST/IGST/UTGST/Cess); place of supply + state name for inter-state; delivery address if different; reverse-charge indicator; signature; QR+IRN **only where e-invoicing applies**. **Missing even one field can invalidate the document for the recipient's ITC purposes** (`../GST-ITC.md`).

## Invoice Numbering — Rule 46(b)

Consecutive, unique per financial year, ≤16 characters. **Restarting at 1 each FY is NOT strictly mandated** (common misconception) but is widely followed best practice. Multiple series permitted (per branch/vertical/location).

## Other GST Documents

| Document | Rule | Purpose |
|---|---|---|
| Bill of Supply | 49 | Exempt supplies / composition taxpayers (no separate GST charge). |
| Receipt Voucher | 50 | On receipt of an advance. |
| Refund Voucher | 51 | Advance refunded without supply materializing. |
| Payment Voucher | 52 | RCM self-payment to an (often unregistered) supplier. |
| Delivery Challan | 55 | Goods movement without invoice (job work — full mechanics in `../ITC-04.md`). |
| Accompanying documentation | 55A | Related, distinct requirement, not independently detailed to a full standalone treatment in this pass. |

## Reverse Charge — Self-Invoicing

Section 31(3)(f) requires a self-invoice for RCM supplies from unregistered persons. **Rule 47A [CURRENT, effective 1 November 2024]: within 30 days of receiving the supply.** Section 16(4)'s ITC clock (`../GST-ITC.md`) runs from the self-invoice's own date/FY, not the underlying transaction date.

## Credit Notes — Section 34

**Circumstances:** original invoice overcharged; goods returned; supply found deficient.

**Reporting deadline:** **30 November of the following FY, or the annual-return (GSTR-9) filing date, whichever is earlier** — the identical structural deadline as ITC claims under Section 16(4) (`../GST-ITC.md`). **No restriction on when a credit note can be physically issued** — only on when it can be reported for tax-adjustment purposes.

### ⚠️ Major recent change [CURRENT since 1 October 2025]
**Section 34(2) amendment (Finance Bill 2025):** a supplier's output-liability reduction via credit note is now **conditional** on the **recipient reversing the attributable ITC** (or proof tax incidence wasn't passed on). **[HISTORICAL, before 1 October 2025]** the supplier could reduce liability regardless of recipient ITC reversal — a closed revenue-leakage gap.

**Exception [Circular 251/08/2025-GST, 12 September 2025]:** a pure **financial/commercial credit note** (discount/rebate, no GST adjustment) is **excluded** — no recipient ITC reversal required. Well-corroborated across 5+ sources; primary circular text not independently fetched, `REQUIRES VERIFICATION`.

## Debit Notes — Section 34

**Circumstances:** original invoice undercharged (mirror of credit notes). **No deadline restriction at all** — can be issued anytime, an explicit asymmetry with credit notes' 30 November cutoff. Increases the recipient's available ITC, subject to ordinary Section 16 conditions (`../GST-ITC.md`).

## Recipient/Supplier Implications Summary

| | Credit Note | Debit Note |
|---|---|---|
| Supplier's liability | Reduced (conditional on recipient ITC reversal since Oct 2025, unless financial/commercial) | Increased |
| Recipient's ITC | Must reverse attributable ITC (since Oct 2025, unless financial/commercial) | May claim additional ITC |
| Reporting deadline | 30 Nov of following FY / annual-return date, whichever earlier | None |

## Invoice Compliance

Cancellation/amendment of an ordinary (non-e-invoice) tax invoice is governed by GSTR-1's own amendment mechanics (Table 9A/9C, `../GSTR-1.md`), not a separate invoicing-specific process. Common-errors catalogue (duplicate invoices, incorrect GSTIN/rate/place-of-supply/value, missing particulars) not independently researched to a dedicated source in this pass.

## Relationship with GSTR-1 / GSTR-3B / GSTR-2B-IMS / E-Invoicing / E-Way Bill

- **GSTR-1** (`../GSTR-1.md`): invoice-level data (B2B/B2C-large/exports/SEZ/credit-debit notes) reported here.
- **GSTR-3B** (`../GSTR-3B.md`): aggregate liability derives from underlying invoices/notes.
- **GSTR-2B/IMS** (`../GSTR-2B.md`): a recipient's ITC claim on a purchase, and the ITC impact of a received credit note, both flow through here and are subject to Accept/Reject/Pending. The October 2025 Section 34(2) change and October 2025 IMS credit-note refinements landing in the same month is plausibly coordinated, though not independently confirmed as a documented, named connection.
- **E-Invoicing** (`../E-Invoicing.md`): cross-referenced, not duplicated — see the warning at the top of this file.
- **E-Way Bill** (`../E-Way-Bill.md`): invoice data (value, HSN, parties) feeds e-way bill Part A where goods movement crosses the applicable threshold.

## Official Portal

No separate filing portal for ordinary invoices themselves — their data reaches the GST system via GSTR-1 (`../GSTR-1.md`).

## Records / Acknowledgement

Not applicable in the filing sense — invoices/credit-debit notes are retained business records, reported (not separately "filed") via GSTR-1.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Post-October-2025 credit notes where it's unclear whether a note is "financial/commercial" (exempt from recipient-ITC-reversal) or GST-adjusting (subject to it) — given the financial stakes of misclassification.
- Disputed invoice-particulars completeness threatening a recipient's ITC claim.
- Reverse-charge self-invoicing at risk of missing the 30-day Rule 47A deadline.
- Complex continuous-supply invoicing-timing determinations.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Invoice generation itself (particulars, numbering) | AUTOMATABLE, given accounting/billing software already generates most fields | A mature, well-understood automation space (most accounting software already does this). |
| Rule 46 field-completeness validation | AUTOMATABLE | A direct checklist validation against the 16-field list this document establishes. |
| Credit-note financial-vs-GST-adjusting classification (post-Oct-2025) | PROFESSIONAL JUDGMENT REQUIRED | A new, high-stakes classification task this project has not previously encountered in this specific form — misclassification risks incorrect ITC reversal (or its omission) on both sides of a transaction. |
| Recipient ITC reversal triggered by a received credit note | PARTIALLY AUTOMATABLE | Detecting that a credit note was received (via GSTR-2B/IMS, `../GSTR-2B.md`) is automatable; determining whether it's the financial/commercial exception is a judgment call. |
| Self-invoice generation and 30-day deadline tracking (RCM) | AUTOMATABLE | Pure date-arithmetic deadline tracking, directly analogous to Section 16(4)'s own automation classification. |

**What MyCA would need to know to eventually support this procedure:** (1) integration with the business's invoicing/billing system to validate Rule 46 completeness at generation time; (2) a reliable classification mechanism (or a mandatory user-confirmation step) for the new financial-vs-GST-adjusting credit note distinction; (3) RCM-supply detection to trigger the Rule 47A 30-day self-invoice deadline tracker.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Universal for any GST-registered person making taxable supplies** — the third procedure in this task sharing this near-universal applicability scope (alongside `../GST-Payment-and-Ledgers.md` and `../GST-ITC.md`), reinforcing that these three foundational GST mechanics are structurally different in applicability breadth from almost every other procedure researched in this project, which are typically gated by specific business-model facts.

### Genuine gaps discovered (documented, not silently fixed)

1. **No dedicated invoicing rule exists in `01_applicability/APPLICABILITY_RULES.md`** — again plausibly a non-gap given universal applicability derivable from `BP-009` alone, consistent with the pattern now established for all three procedures in this task.
2. **No BP question captures whether a business issues credit/debit notes as a matter of course** (e.g., a retail/return-heavy business vs. a services business with few returns) — a business-model fact that would materially affect how much of the new October 2025 Section 34(2) compliance burden actually falls on a given business, with no representation anywhere in this project.
3. **No BP question or applicability structure addresses the financial-vs-GST-adjusting credit note distinction at all** — this is a **brand-new applicability dimension** introduced by very recent law (1 October 2025), meaning this gap could not have been identified by any earlier procedure in this project's research, since the underlying rule itself didn't exist until this pass's own research date range.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/invoicing/SOURCES.md` (57 sources: 3 official/T1–T2, 54 secondary T3–T5) and `../../02_extracted_knowledge/gst/invoicing.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. Rule 46 particulars, time-of-issue rules, and the credit/debit-note deadline asymmetry were all well-corroborated. **The October 2025 Section 34(2) amendment is this document's most significant finding** — well-corroborated for substance/dates across 5+ sources, but not independently verified against primary circular/notification text, flagged `REQUIRES VERIFICATION` accordingly. See `../../02_extracted_knowledge/gst/invoicing.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the most specific and recent dated anchor is the Section 34(2) amendment (effective 1 October 2025) and Circular No. 251/08/2025-GST (12 September 2025).
