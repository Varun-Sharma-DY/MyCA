# GST TDS Compliance

Built from `../../02_extracted_knowledge/gst/tds_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

**GST TDS (Section 51, CGST Act) is entirely separate from Income Tax TDS (Chapter XVII-B, Income-tax Act)** — different statutes, different deductor populations, different computation bases. A single payment can attract both simultaneously; satisfying one does not exempt a deductor from the other. GSTR-7's own filing mechanics are fully documented in `../GSTR-7.md` (`PROC-GST-015`) — this file covers the surrounding compliance framework: certificate, deductee credit, corrections, and refunds.

## Procedure Metadata

- **Procedure ID:** PROC-GST-048 (new)
- **Procedure name:** GST TDS Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The framework surrounding GST TDS deduction, certification, and downstream credit — covering what happens after a notified deductor deducts tax under Section 51: certificate generation, the supplier's credit-acceptance workflow, correction constraints, and refund of erroneous deductions.

## WHEN (Trigger)

A notified deductor (government department, local authority, governmental agency, ≥51%-government-equity PSU, or other notified entity) makes a payment exceeding ₹2.5 lakh (single contract, excluding GST) to a registered supplier for a taxable, non-exempt, non-composition, non-RCM supply.

## WHAT INFORMATION IS REQUIRED (about both parties)

- **Payer**: is it a notified Section 51 deductor category?
- **Supplier**: is it GST-registered? Is it a composition taxpayer (excluded)?
- **Transaction**: contract value (>₹2.5 lakh threshold), intra-state vs. inter-state, exempt/RCM status.

## WHAT DOCUMENTS ARE REQUIRED

GSTR-7 (deductor's return, `../GSTR-7.md`); Form GSTR-7A (system-generated TDS certificate — not separately filed).

## HOW — Step-by-Step

1. Confirm deductor status and the ₹2.5 lakh threshold.
2. Deduct 1% CGST + 1% SGST/UTGST (intra-state) or 2% IGST (inter-state) on the taxable value.
3. Deposit the deducted amount; file GSTR-7 (`../GSTR-7.md`).
4. **GSTR-7A generates automatically** once GSTR-7 is filed and the deductee accepts the details — no separate certificate-filing action needed.
5. Deductee accepts via the "TDS/TCS Credit Received" facility — credit flows to their Electronic Cash Ledger.
6. **If an error is found after deductee acceptance**: correct in a **subsequent period's** GSTR-7, not a retroactive amendment.
7. **If TDS was excess/erroneous and not yet credited to the deductee**: apply for refund under Section 54 (`../GST-Refunds.md`) within 2 years of the relevant due date.

## WHERE

GST Portal (gst.gov.in) — GSTR-7 filing, GSTR-7A viewing, TDS/TCS Credit Received acceptance.

## WHAT HAPPENS AFTER

Accepted TDS becomes usable cash-ledger balance for the supplier, offsetting their own output tax liability.

## WHAT IF SOMETHING GOES WRONG

- **TDS deducted but deposited late**: Section 50 interest (18%) on the late deposit.
- **GSTR-7 filed late**: ₹200/day late fee (₹100 CGST + ₹100 SGST), capped ₹5,000.
- **Error discovered after deductee acceptance**: cannot amend the original filing — correct in a subsequent period.
- **Excess/erroneous TDS already credited to deductee**: not refundable to the deductor — the deductee simply holds it as cash-ledger balance.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Confirming whether a borderline entity (e.g., a PSU near the 51%-government-equity line) qualifies as a Section 51 deductor.
- Post-acceptance correction and refund-vs-adjustment strategy.
- Interest-computation disputes on late deposits.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Deductor-category and threshold check | AUTOMATABLE, given accurate payer classification data | Deterministic once the payer's institutional category is known. |
| TDS computation (1%+1% / 2%) | AUTOMATABLE | Pure arithmetic on the taxable value. |
| Deductor-category borderline classification | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically resolvable in all cases (e.g., exact government-equity percentage verification). |
| GSTR-7A/credit-acceptance tracking | AUTOMATABLE | A reminder/tracking opportunity for suppliers who may not proactively check for TDS credited to them. |
| Refund-vs-subsequent-period-correction routing | PARTIALLY AUTOMATABLE | Mechanical once it's known whether the deductee has accepted; the underlying error diagnosis needs judgment. |

## MyCA Applicability Connection

### Applicability level

**Business-level for the deductor** (institutional-category-gated, not turnover-gated — a fundamentally different applicability axis, already noted in `../GSTR-7.md`) **combined with transaction-level** (the ₹2.5 lakh per-contract threshold and supply-type exclusions apply per payment) — a hybrid shape similar in kind to the one identified for ECO Compliance in the prior task.

### Genuine gaps discovered

1. **For the overwhelming majority of MyCA's target SME users, this procedure is only ever relevant as a *deductee*, never as a deductor** — a private business is essentially never itself a government/PSU entity. This is worth flagging explicitly: MyCA's primary value here is likely tracking/reminding suppliers to accept TDS credit they're owed, not guiding deduction compliance itself.
2. **No BP question captures whether a business regularly supplies to government/PSU entities** (i.e., is likely to be a TDS deductee) — relevant to prompting proactive GSTR-7A/credit-acceptance monitoring.
3. **The credit-acceptance step is a passive, easily-missed action** — a genuine, low-complexity automation/reminder opportunity distinct from any substantive compliance judgment.

## Sources

`../../01_raw_sources/gst/tds_compliance/SOURCES.md` (23 sources: 5 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; core Section 51 framework unchanged in structure since its 1 October 2018 commencement, no specific 2024-2026 amendment identified in this pass.
