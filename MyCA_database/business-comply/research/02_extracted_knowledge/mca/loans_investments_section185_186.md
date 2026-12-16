# MCA Loans, Guarantees, Securities & Investments by Company — Section 185/186 — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/loans_investments_section185_186/SOURCES.md`. Complements `../statutory_registers_records.md`, which names Form MBP-2 without researching the substantive rule.

## Legal Basis

**Companies Act, 2013 — Section 185** (loan to directors, etc.) and **Section 186** (loan and investment by company) — two related but distinct provisions.

## Section 185 vs. Section 186 — Scope Distinction (Task-Required)

| | Section 185 | Section 186 |
|---|---|---|
| Scope | **Prohibits** loans/guarantees/security to **directors or director-connected persons** specifically | **Regulates** (does not prohibit) loans/investments/guarantees/securities made by the company **generally** |
| Default position | Prohibited, subject to narrow exceptions | Permitted, subject to a monetary limit and approval tiers |

## Section 185 — the Prohibition and Its Exceptions (Current)

**Prohibited**: a company may not advance a loan (including a loan represented by a book debt), or give a guarantee/security for a loan, to a director or **any other person in whom a director is interested** (the exact statutory list of "connected persons" was not exhaustively catalogued — identified generally as covering a director's relative/partner, connected firms, and connected private companies/body corporates).

**Exceptions**:
- Loans to a **managing or whole-time director**, as part of conditions of service extended to all employees, or under a scheme approved by special resolution.
- Loans made by a company in its **ordinary course of lending business**, at an interest rate not below the prevailing yield of specified government securities.
- A **holding company guaranteeing/securing a loan to its wholly-owned subsidiary**, in the ordinary course of business.

**Penalty**: imprisonment up to **6 months**, and/or fine up to **₹25 lakh**.

## Section 186 — the General Loan/Investment Framework (Current)

### Monetary Limit

A company may not exceed, without shareholder approval, the **higher of**:
- **60% of (paid-up share capital + free reserves + securities premium account)**, or
- **100% of (free reserves + securities premium account)**.

### Approval Tiers

| Amount | Approval |
|---|---|
| Any amount | **Board approval, always required** |
| Above the Section 186 limit | **Additionally, a shareholder special resolution** |

### ⚠️ The Unanimous-Board-Resolution Requirement — a Genuinely Stricter Mechanic

Board approval under Section 186 must be by a **unanimous resolution passed at a duly convened meeting, with the consent of all directors present**. **Resolution by circulation is NOT sufficient, and approval by a committee of directors is NOT sufficient.** This is a materially stricter mechanic than the ordinary board-quorum rules documented generally in `../board_general_meetings.md` (one-third of total strength or 2 directors, whichever higher) — for Section 186 purposes specifically, **every director present must consent**, not merely a quorum-sized majority.

## Section 186's Own Exceptions — Not Exhaustively Researched

Loans/investments by banking/insurance/housing-finance companies in their ordinary course of business, companies whose principal business is acquiring securities, and certain inter-corporate loans between group companies were identified as existing carve-outs but **not exhaustively researched** in this pass.

## Dependencies on Other Procedures

- **Statutory Registers** (`../statutory_registers_records.md`) — Form MBP-2, the register this file's substantive rules feed.
- **Director Interest / Section 184** (`../director_interest_related_party.md`) — a director-connected loan under Section 185 will often also implicate Section 184's interested-director disclosure.
- **Board/General Meetings** (`../board_general_meetings.md`) — the general board-quorum framework this file's unanimous-consent requirement overrides for Section 186 purposes specifically.
- **Related Party Transactions** (`../related_party_transactions_section188.md`) — a director-connected loan or investment can also implicate Section 188 depending on the counterparty's related-party status.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 185 applicability determination (identifying director-connected persons).
- Section 186 exception qualification (ordinary-course lending, wholly-owned-subsidiary guarantees, financial-company carve-outs).
- Ensuring the unanimous-board-consent requirement is properly met and minuted.
- Cumulative-limit computation across all outstanding Section 186 exposures.

## Sources

See `../../01_raw_sources/mca/loans_investments_section185_186/SOURCES.md` (20 sources: 7 official/T1–T2 including two dedicated ICSI perspectives papers, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 185 prohibition/exceptions/penalty, the Section 186 monetary limit, and the unanimous-board-resolution requirement are well-corroborated, including by two Tier-3 ICSI sources. Section 186's own exceptions and penalty figures are not exhaustively established. No conflict logged.

## Open Questions

1. The exhaustive Section 185 "connected persons" list, clause-by-clause.
2. Section 186's own complete exceptions list (financial companies, group inter-corporate loans).
3. Section 186's specific penalty figures.
4. Whether the Section 186 monetary limit is tested cumulatively across all outstanding exposures or per-transaction.
5. The precise boundary between Section 185 and Section 186 for a transaction that could implicate both.

## Expansion 2026-09-20 — Section 180 borrowing powers and Board approvals; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Scope note: sections 185/186 content above is unchanged. This expansion adds the **borrowing-power restrictions** (s.180) and the Board-approval layer (s.179(3)) that the requested "Deposit / Loan / Borrowing Compliance" needs. Related: deposits/exempt deposits in `Deposits-DPT-Compliance.md` (PROC-MCA-017); charges in `Charges-Creation-Satisfaction-CHG.md` (PROC-MCA-006). Sources (CAIRR reproductions, opened): s.180, s.179, s.117, Rule 24.

### Findings
- **s.180(1)(c):** the Board may borrow, apart from temporary loans obtained from the company's bankers in the ordinary course of business, only with the consent of the company by **special resolution** where the money to be borrowed, together with money already borrowed, will **exceed the aggregate of paid-up share capital and free reserves**. Temporary loans = repayable on demand or within six months (per CAIRR) excluding loans for capital expenditure (the CAIRR extract omits the capital-expenditure exclusion — `REQUIRES VERIFICATION`).
- **s.180(2):** the special resolution must specify the total amount up to which the Board may borrow. **s.180(5):** a lender/purchaser acting in good faith without notice of the excess is protected.
- **s.180(1)(a):** sale/lease/disposal of the whole or substantially the whole of an undertaking — undertaking defined by investment >20% of net worth or generating >20% of total income; **(b)** investment of merger/amalgamation compensation in trust securities; **(d)** remission or extension of time for repayment of a debt due from a director.
- **Private company exemption:** CAIRR reports an exemption for private companies under GSR 464(E) (2015), conditional on filing compliance. **Which sub-clauses and exact conditions are unverified** → `REQUIRES VERIFICATION`; do not assume s.180 never applies to private companies.
- **Board layer (s.179(3), Rule 8):** borrowing, lending and investment decisions are taken by Board resolution at a meeting (delegable to committee/officers per Board resolution — delegation text not read); section 8 companies may use circulation for these matters if no filing default (GSR 466(E)).
- **MGT-14:** special resolutions and resolutions relating to s.180 powers are filed within 30 days (s.117(3)) — see `Board-General-Meetings.md` expansion.
- **Charge registration:** secured borrowing triggers CHG-1 (existing procedure).
- Penalty for s.180 contravention: not in the opened extract (residual penalty section not opened) → unknown.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** paid-up share capital; free reserves; existing borrowings; proposed borrowing; nature (temporary bank loan vs term loan); lender; date; special-resolution date and specified limit; company type (private/public/section 8); default status on financial statements/annual returns; transaction type for s.180(1)(a) (undertaking sale; investment and income %).
**CONDITIONS:** IF (existing + new borrowings) > (paid-up capital + free reserves) AND not a temporary bank loan → special resolution required, stating a maximum amount (s.180(1)(c),(2)). IF special resolution passed → MGT-14 within 30 days. IF Board takes a borrowing/lending/investment decision → at a Board meeting (or, for section 8 with no default, by circulation). IF private company → possible exemption (unverified conditions). IF disposal of an undertaking (>20% net worth or income) → special resolution (s.180(1)(a)).
**OUTPUTS:** special resolution required (Y/N); MGT-14; CHG-1 for secured borrowing; documents (Board resolution, special resolution, explanatory statement); escalation for borderline "free reserves" computation and private-company exemption.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Paid-up capital and free reserves (audited) | Borrowing limit | MCA-023, MCA-017 | Yes | **Yes** | No | Yes (annual) |
| Borrowing ledger (outstanding, new, temporary loans) | Limit test | MCA-023, MCA-006 | Yes | **Yes** | **Yes** | Yes |
| Current special-resolution borrowing limit and date | Headroom | MCA-023, MCA-015 | Yes | **Yes** | No | Later |
| Undertaking investment/income data | s.180(1)(a) | MCA-023 | Yes | **Yes** (20%) | **Yes** | Transaction-level |
