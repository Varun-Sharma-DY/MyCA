# Income Tax TDS: Special TDS Provisions & High-Value Transactions — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/special_high_value_transactions/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`. **This file resolves the open questions in `../tds_deductor_compliance.md` regarding Sections 194Q, 194-O, and 194S**, and adds the one-off/high-value categories that file deliberately did not cover.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Sections 194N, 194-IA, 194-IB, 194M, 194Q, 194-O, 194R, 194S.
- **Income-tax Act, 2025**: All consolidated into **Section 393**, differentiated by payment code/serial number (confirmed mappings below).

## Confirmed Section 393 Mappings (Resolving `tds_deductor_compliance.md`'s Open Questions)

| Legacy section | Current rate | Current threshold | Section 393 mapping |
|---|---|---|---|
| 194N (cash withdrawal) | 2% (ITR filers, >₹1 crore); non-filers: 2% on ₹20L–₹1cr, 5% above ₹1cr; co-op societies threshold ₹3 crore | ₹1 crore (₹20 lakh for non-filers) | **Section 393(3)** |
| 194-IA (property purchase) | 1% | Sale consideration/stamp-duty value ≥₹50 lakh | Payment code **1010** |
| 194-IB (rent, individual/HUF non-audit) | **2%** (reduced from 5%, effective 1 Oct 2024) | Rent >₹50,000/month, deducted once/year | Payment code **1007** |
| 194M (contractor/professional/commission, individual/HUF non-audit) | **2%** (reduced from 5%, effective Oct 2024) | ₹50 lakh aggregate/year (TDS on the ENTIRE amount once crossed, not just the excess) | Payment code **1025** |
| 194Q (purchase of goods) | Rate not independently re-confirmed in this pass beyond general knowledge — `REQUIRES VERIFICATION` | Buyer turnover >₹10 crore (preceding year); purchase value >₹50 lakh from a resident seller | **Section 393(1)** |
| 194-O (e-commerce operator → resident participant) | **0.1%** (reduced from 1%, effective 1 Oct 2024); **5%** if no PAN/Aadhaar | ₹5 lakh/year for individual/HUF participants (with PAN/Aadhaar); **no threshold** for companies/firms/LLPs | Section 393(1), **Sl. 8(v)**, payment code **1035** |
| 194R (benefits/perquisites) | 10% | >₹20,000/recipient/year; payer must be above the Section 44AB tax-audit threshold (₹1cr business/₹50L profession) | Not independently mapped to a specific 393 payment code in this pass — `REQUIRES VERIFICATION` |
| 194S (virtual digital assets) | 1% | >₹10,000/year (aggregate) | Payment code **1036** (individual/HUF payer specifically confirmed; general/business-payer code not independently confirmed) |

## Why These Are "Special" (Task-Required Distinction from PROC-TDS-003)

Unlike the routine recurring-payment categories in `../tds_deductor_compliance.md` (contractor payments, professional fees, rent-by-business, commission, interest), these categories share one or more of the following distinguishing features:
- **Individual/HUF payers who are not otherwise TDS deductors at all** become deductors solely because of this specific transaction type (194-IA property buyers, 194-IB tenants, 194M payers) — a genuinely different applicability trigger than "any business making a routine payment."
- **One-off/infrequent transactions** rather than recurring monthly/periodic payments (property purchase, cash withdrawal above threshold).
- **PAN/Aadhaar-linked rate escalation built directly into the category's own rule** (194-O's 5% no-PAN rate, distinct from the general Section 397(2)/206AA 20% rate — see `../tds_tcs_interest_penalties_defaults.md`), and **ITR-filing-history-linked rate escalation** (194N's non-filer 2%/5% structure) as a category-specific mechanic, not the general (now-repealed) 206AB mechanism.
- **Benefit/perquisite-in-kind valuation** (194R) rather than a cash-payment amount.

## Deductor Applicability — Who Becomes a Deductor Under These Provisions

| Category | Who must deduct |
|---|---|
| 194N | Banks, co-operative societies, post offices (as payer of the withdrawal) |
| 194-IA | The buyer of immovable property, regardless of whether they are otherwise a TDS deductor |
| 194-IB | Individuals/HUFs paying rent >₹50,000/month, **not liable to tax audit** (if liable to audit, the routine 194-I/Section 393 rent provision applies instead — cross-referenced to `../tds_deductor_compliance.md`) |
| 194M | Individuals/HUFs making contractor/professional/commission payments >₹50 lakh/year, **not liable to tax audit** |
| 194Q | Buyers with turnover >₹10 crore in the preceding year |
| 194-O | E-commerce operators, on payments to resident participant-sellers |
| 194R | Any person above the Section 44AB tax-audit threshold, providing a benefit/perquisite |
| 194S | Any person paying consideration for VDA transfer (with a specified-person/individual-HUF distinction affecting who bears the compliance burden — not independently deeply researched) |

## Deposit, Return, and Certificate Mechanics (Cross-Referenced, Not Re-Derived)

These categories generally follow the same TAN requirement, monthly deposit deadline (7th of the following month, 30 April for March), and quarterly-return/certificate framework already documented in `../tds_deductor_compliance.md` and `../tds_returns_certificates.md`. **Exception**: 194-IA, 194-IB, and 194M historically used a **challan-cum-statement** mechanism (a combined payment-and-return form, e.g. Form 26QB for property) **rather than a separate quarterly return**, because the payer is often a one-off individual deductor without a TAN — cross-referenced conceptually; the current-Act successor form number for this challan-cum-statement mechanism was **not independently identified** in this pass, flagged as an open question.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework and routine-category rates this file's special categories sit alongside.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — the quarterly-return/certificate mechanics for categories using the standard TAN-based route.
- **Income Tax TCS** (`../tcs_compliance.md`, `../tcs_special_transactions.md`) — 194Q's historical interplay with the now-repealed Section 206C(1H) sale-of-goods TCS.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../tds_tcs_interest_penalties_defaults.md`, researched in this same task) — the Section 397(2)/206AA no-PAN 20% rate as a backstop where a category's own no-PAN rate isn't specified, and the general default/penalty consequences.
- **Books of Account** (`../../income_tax/books_of_account.md`) — property-purchase, high-value-cash, and VDA-transaction record-keeping.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a payer is "liable to tax audit" for the 194-IB/194M non-audit-individual/HUF gate.
- Section 194R benefit/perquisite valuation disputes (in-kind benefits).
- Section 194Q-vs-194-O overlap scenarios.
- Any VDA (194S) transaction with cross-border or exchange-intermediary complexity.

## Sources

See `../../01_raw_sources/tds_tcs/special_high_value_transactions/SOURCES.md` (24 sources: 10 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 393 payment-code mappings for 194-IB/194-IA/194M/194-O/194S are well-corroborated (5+ independent sources for the mapping table itself). 194Q's current rate and 194R's payment-code mapping were not independently confirmed. No conflict logged.

## Open Questions

1. Section 194Q's current TDS rate (not independently re-confirmed to a specific figure in this pass — commonly cited historically as 0.1%, `REQUIRES VERIFICATION`).
2. Section 194R's specific Section 393 payment-code mapping.
3. The current-Act successor to the challan-cum-statement mechanism (e.g., Form 26QB) for 194-IA/194-IB/194M.
4. The exhaustive CBDT-guideline list of what constitutes a Section 194R "benefit or perquisite."
5. The Section 194Q-vs-194-O interaction for marketplace-facilitated goods purchases exceeding both provisions' thresholds.
