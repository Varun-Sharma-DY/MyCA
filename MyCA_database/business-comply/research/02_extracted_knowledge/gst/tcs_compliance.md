# GST TCS Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/tcs_compliance/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 52** (collection of tax at source by ECO), **Section 52(9)** (discrepancy communication), **Section 54** (refund, applied to TCS-sourced cash-ledger balance). **Income-tax Act, 1961 — Section 206C** (Income Tax TCS — an entirely separate mechanism, distinguished below). **Notification No. 15/2024-CT** (0.5% current rate, cross-referenced in full to `../eco_compliance.md`).

## ⚠️ GST TCS Is Not Income Tax TCS

| | GST TCS (Section 52) | Income Tax TCS (Section 206C) |
|---|---|---|
| Legal basis | CGST Act | Income-tax Act |
| Who collects | **E-commerce operators only** | Sellers of **specified goods** (alcohol, coal, scrap, etc.) and, under Section 206C(1H), sellers of goods generally, above a turnover/receipt threshold |
| Applicability trigger | Any taxable supply made **through** the ECO's platform by a third-party supplier | Specified goods categories, or (206C(1H)) seller turnover **>₹10 crore** collecting **>₹50 lakh** from a single buyer in a FY |
| Rate | 0.5% (current, since July 2024) of net taxable supply value | Varies by category (206C specified goods) or 0.1% (206C(1H), on receipts above the ₹50 lakh threshold) |
| Credit destination | Supplier's **GST Electronic Cash Ledger** | Buyer's **income tax account** (adjustable against income tax liability) |

**Practical consequence for MyCA**: an e-commerce seller can be simultaneously subject to **both** systems on economically related transactions — GST TCS on the platform sale itself, and potentially Income Tax TCS considerations elsewhere in their business (e.g., as a buyer of specified goods) — the two must never be conflated when explaining compliance obligations to a user, exactly as already established for the TDS pairing in `../tds_compliance.md`.

## Core Section 52 Mechanics (Cross-Referenced, Not Duplicated)

Rate, computation base, the Section 9(5)-exclusion rule, matching against the supplier's GSTR-1, and the supplier-side credit-acceptance workflow are all fully documented in `../eco_compliance.md` — restated here only where directly relevant to this file's incremental scope.

## No Separate TCS Certificate Form — A Genuine Structural Difference from TDS

Unlike GST TDS, which generates a system-issued certificate (**GSTR-7A**, cross-referenced to `../tds_compliance.md`), **GST TCS has no equivalent separate certificate form** — no "GSTR-8A" was found to exist in current practice. The supplier's TCS credit is visible and actionable directly through the **matching mechanism** (GSTR-8 vs. the supplier's own GSTR-1/GSTR-3B) and the same **"TDS/TCS Credit Received"** acceptance facility shared with the TDS system (cross-referenced to `../tds_compliance.md` and `../payment_and_ledgers.md`). This is a confirmed structural difference between the two mechanisms, not a research gap — MyCA should not expect or look for a "TCS certificate" document analogous to GSTR-7A.

## Section 52(9) — Discrepancy Communication

Where the ECO's GSTR-8-reported outward-supply details **do not match** the supplier's own GSTR-1/GSTR-3B figures, the discrepancy is **communicated to both parties** (already summarized in `../eco_compliance.md`'s general mismatch-handling section) — Section 52(9) is the specific statutory basis for that communication requirement, and the mechanism by which an unresolved mismatch escalates to added output-tax liability for the supplier.

## Refund of TCS-Sourced Cash-Ledger Balance

- TCS credited to a supplier's Electronic Cash Ledger (once accepted, per the shared TDS/TCS credit workflow) is usable against output tax liability, or **refundable** under the general Section 54 framework if it remains unutilized.
- **Refund eligibility conditions** (per secondary-source aggregation, `REQUIRES VERIFICATION` against primary text): the supplier must have **filed both GSTR-1 and GSTR-3B** for the relevant period, and have **no outstanding non-compliance** — a refund is not available to a supplier who is otherwise delinquent, even if the specific TCS-sourced balance itself is genuinely excess.

## Interest and Late Fee

- **Interest**: Section 50 (18% per annum) on TCS collected but **not deposited on time** — the identical structural principle already established for TDS (`../tds_compliance.md`) and general GST payment (`../payment_and_ledgers.md`).
- **Late fee** (GSTR-8 late filing): **₹200/day** (₹100 CGST + ₹100 SGST), capped at **₹10,000** — notably a **higher cap than GSTR-7's ₹5,000 cap**, a distinction worth preserving precisely rather than assuming the two late-fee structures are identical.

## Non-Compliance Consequences

Non-collection, under-collection, or non-payment of TCS is treated as a serious compliance failure — potentially triggering a Section 46-type non-filer notice process and, in persistent cases, feeding into the general offences/penalties framework already documented in `../offences_penalties_prosecution.md` (cross-referenced, not re-derived here).

## Dependencies on Other GST Procedures

- **GST ECO Compliance** (`../eco_compliance.md`) — the primary, already-researched procedure for Section 52's substantive mechanics; this file's content is deliberately incremental.
- **GSTR-8** (`../gstr_8.md`) — the ECO's own return-filing mechanics.
- **GST TDS Compliance** (`../tds_compliance.md`, researched in this same task) — shares the same "TDS/TCS Credit Received" acceptance workflow and the general TDS-vs-TCS-vs-Income-Tax-equivalents distinction pattern.
- **GST Refunds** (`../gst_refunds.md`) — the general Section 54 refund-application mechanics for unutilized TCS-sourced balance.
- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — Section 50 interest.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any single-transaction/multiple-ECO scenario (not deeply researched in this pass) warrants professional confirmation of correct TCS allocation.
- Refund applications where the supplier has any outstanding compliance issue require professional resolution of the underlying issue first.
- Distinguishing GST TCS exposure from Income Tax TCS exposure for a business that is both an e-commerce seller and a buyer/seller of Section 206C-specified goods.

## Sources

See `../../01_raw_sources/gst/tcs_compliance/SOURCES.md` (22 sources: 6 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core distinctions and the confirmed absence of a separate TCS certificate form are well-corroborated. No conflict logged.

## Open Questions

1. The precise, primary-text-confirmed refund-eligibility conditions (GSTR-1/GSTR-3B filing status, no-outstanding-non-compliance) — assembled from secondary aggregation.
2. The single-transaction/multiple-ECO TCS-allocation edge case — not deeply researched.
3. Income Tax TCS (Section 206C)'s complete current scope — outside this file's GST-domain focus, flagged for the still-unresearched `tds_tcs` domain.
4. Whether any Section 52 amendment beyond the July 2024 rate cut has occurred within the 2024-2026 window.
