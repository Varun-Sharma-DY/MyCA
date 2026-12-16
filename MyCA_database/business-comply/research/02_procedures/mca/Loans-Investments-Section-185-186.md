# MCA Loans, Guarantees, Securities & Investments by Company — Section 185/186

Built from `../../02_extracted_knowledge/mca/loans_investments_section185_186.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Section 186 board approval must be unanimous — quorum is not enough

Unlike the general board-quorum rule in `Board-General-Meetings.md` (one-third or 2 directors, whichever higher), Section 186 requires every director present to consent, at a duly convened meeting — not by circulation, not by committee.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-023 (new)
- **Procedure name:** Loans, Guarantees, Securities & Investments by Company — Section 185/186
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

Section 185 prohibits loans/guarantees/security to directors and director-connected persons (subject to narrow exceptions); Section 186 regulates the company's general loans/investments/guarantees/securities within a monetary limit (60% of capital+reserves+premium, or 100% of reserves+premium, whichever higher), requiring unanimous board approval always and shareholder special-resolution approval above the limit.

## WHEN (Trigger)

Any proposed loan, guarantee, security, or investment by the company.

## WHAT INFORMATION IS REQUIRED

Whether the recipient is a director or director-connected person (Section 185 screen); the company's paid-up capital, free reserves, and securities premium (Section 186 limit computation); cumulative existing exposures.

## WHAT DOCUMENTS ARE REQUIRED

Unanimous board resolution (Section 186, every case); shareholder special resolution (where the Section 186 limit is exceeded); the MBP-2 register entry (`Statutory-Registers-Records.md`).

## HOW — Step-by-Step

1. Screen the recipient: is this a director or a director-connected person? If so, apply Section 185 — prohibited unless a specific exception applies (MD/WTD employment terms, ordinary-course lending business, wholly-owned-subsidiary guarantee).
2. If not director-connected, apply Section 186: compute the current cumulative exposure against the 60%/100% limit.
3. Obtain a **unanimous board resolution at a duly convened meeting** — regardless of amount.
4. If the proposed transaction pushes cumulative exposure above the Section 186 limit, obtain a **shareholder special resolution**.
5. Record the loan/investment/guarantee/security in the **MBP-2 register**.

## WHERE

Internal board/shareholder process; not a routine ROC e-filing in itself (the MBP-2 register is maintained at the registered office).

## WHAT HAPPENS AFTER

The loan/investment/guarantee/security proceeds and is recorded in MBP-2.

## WHAT IF SOMETHING GOES WRONG

- **Section 185 violation**: imprisonment up to 6 months and/or fine up to ₹25 lakh.
- **Section 186 limit exceeded without shareholder approval, or board approval not unanimous**: non-compliance (specific penalty figures not confirmed in this pass).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Identifying Section 185 "director-connected persons."
- Section 186 exception qualification.
- Ensuring the unanimous-consent requirement is properly met and minuted.
- Cumulative-limit computation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Director-connected-person screening (Section 185) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires a director-relationship graph not currently modeled anywhere in this project. |
| Section 186 monetary-limit computation | AUTOMATABLE | Given capital/reserves/premium figures and cumulative exposure data. |
| Unanimous-consent verification | NOT AUTOMATABLE — requires an actual meeting record | The system can flag the requirement; it cannot substitute for the meeting itself. |
| MBP-2 register maintenance | AUTOMATABLE as a byproduct | Cross-referenced to `Statutory-Registers-Records.md`. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with a director-connection screen feeding a binary prohibited/regulated branch** — the first procedure in this domain where the same underlying act (a loan) is either flatly prohibited or merely regulated depending entirely on who the recipient is.

### Genuine gaps discovered

1. **No structure screens transaction counterparties against a director-connected-persons list** — the same underlying gap already flagged in `Director-Qualification-Vacation-Disqualification.md` and `Related-Party-Transactions-Section-188.md`, now appearing a third time. This is a recurring, high-value data model MyCA needs once, not three separate times.
2. **No structure tracks cumulative Section 186 exposure** across all outstanding loans/investments/guarantees/securities against the 60%/100% limit.
3. **No structure distinguishes the ordinary board-quorum rule from Section 186's stricter unanimous-consent requirement** — a rule-specific override of the general meetings framework.

## Sources

`../../01_raw_sources/mca/loans_investments_section185_186/SOURCES.md` (20 sources: 7 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; includes a February 2026-dated ICSI source.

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
