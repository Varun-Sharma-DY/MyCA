# MCA Acceptance of Deposits / Exempt Deposits & DPT Compliance

Built from `../../02_extracted_knowledge/mca/deposits_dpt_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Late DPT-3 filing is a ₹5,000 + ₹500/day matter (Rule 21) — NOT a ₹1 crore matter

Section 76A's ₹1 crore–₹10 crore regime applies to substantive deposit contraventions (accepting deposits in breach of Sections 73/76, or failing to repay), not to a filing default. Much online commentary conflates these. Never present the ₹1 crore figure to a user who merely filed late.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-017 (new)
- **Procedure name:** Acceptance of Deposits / Exempt Deposits & DPT Compliance
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The annual DPT-3 return reporting a company's outstanding deposits, exempted deposits, and amounts not classified as deposits — plus the underlying Section 73 regime restricting which receipts a company may accept at all.

## WHEN (Trigger)

Annual: **30 June** each year, reporting the position as at **31 March**. Applies to every company other than a government company — **including companies that take no deposits at all but hold exempt receipts** such as director loans, bank borrowings, or share application money.

## WHAT INFORMATION IS REQUIRED

All amounts received and outstanding as at 31 March, classified between deposits, exempted deposits, and non-deposits; for private companies relying on the member-deposit exemption, paid-up share capital, free reserves and securities premium (to test the 100% ceiling).

## WHAT DOCUMENTS ARE REQUIRED

DPT-3; audited financials supporting the balances; an auditor's certificate where applicable (not independently confirmed in this pass).

## HOW — Step-by-Step

1. Extract all amounts received/outstanding as at 31 March from the financials.
2. Classify each against the Rule 2(1)(c) exempted-deposit definition — **the list was not catalogued in this pass; treat classification as professional-judgment territory**.
3. For a private company relying on the member-deposit exemption, verify the total does not exceed 100% of paid-up capital + free reserves + securities premium.
4. File **DPT-3 by 30 June**.
5. Note that for the private-company exemption, **filing DPT-3 is itself a condition of the exemption** — non-filing can undermine the exemption being relied on.

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The company's deposit/exempt-receipt position is on the public record for that financial year.

## WHAT IF SOMETHING GOES WRONG

- **Late/non-filing of DPT-3**: Rule 21 — up to ₹5,000 plus up to ₹500/day of continuing default.
- **A receipt reclassified as a non-exempt deposit accepted in contravention**: Section 76A — ₹1 crore–₹10 crore on the company; officers face up to 7 years' imprisonment plus ₹25 lakh–₹2 crore.
- **Private company exceeding the 100% member-deposit ceiling, or not filing DPT-3**: risks losing the exemption, which is the path from the first row to the second.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- **Any deposit/not-deposit classification** — mandatory by default, given the uncatalogued exempt list and the Section 76A exposure.
- Private-company member-deposit headroom computation.
- Any suspicion that deposits were accepted from the public without Section 76 eligibility.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| DPT-3 due-date tracking (30 June) | AUTOMATABLE | Fixed annual calendar date — unusually simple for this domain, where most deadlines are event-anchored. |
| Balance extraction as at 31 March | AUTOMATABLE, given accounting-system access | Same source data as AOC-4. |
| Deposit vs. exempt-deposit classification | PROFESSIONAL JUDGMENT REQUIRED | The governing Rule 2(1)(c) list is uncatalogued; misclassification carries Section 76A exposure. |
| Private-company 100% ceiling test | AUTOMATABLE, given capital/reserves/premium figures | A deterministic arithmetic test once the inputs are known. |

## MyCA Applicability Connection

### Applicability level

**Entity-level and annual, on a fixed calendar date** — and notable for a **near-universal applicability that users routinely under-recognise**: a company with only a director's loan or a bank overdraft still has a DPT-3 obligation. MyCA is well placed to surface an obligation many SMEs do not know they have.

### Genuine gaps discovered

1. **No structure classifies balance-sheet receipts against the deposit/exempt-deposit taxonomy** — and the taxonomy itself is uncatalogued, making this a content gap before it is a data gap.
2. **No structure tests the private-company 100% member-deposit ceiling**, despite that test being simple arithmetic once capital/reserves/premium are known.
3. **The DPT-3 obligation's near-universality is not reflected anywhere** — any applicability logic keyed on "does this company accept deposits?" would wrongly exclude most companies that actually must file.
4. **Overlap with `Share-Allotment-Private-Placement-PAS.md`**: share application money pending allotment is simultaneously a Section 42(4) restriction and a DPT-3 reportable balance — the same money appearing in two procedures' obligations.

## Sources

`../../01_raw_sources/mca/deposits_dpt_compliance/SOURCES.md` (15 sources: 6 official/T1–T2, 9 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (7 items), notably the uncatalogued Rule 2(1)(c) list and the unconfirmed repayment reserve.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** DPT-3 due 30 June 2026 for FY 2025-26; MCA V2 discontinued 18 June 2025.

## Expansion 2026-09-20 — Exempted-deposit list (Rule 2(1)(c)); deposit vs loan vs borrowing boundary; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** the requested "Deposit / Loan / Borrowing Compliance" spans three existing procedures — this one (deposits, DPT-3, exempted deposits), `Loans-Investments-Section-185-186.md` (PROC-MCA-023: loans/guarantees/investments and, now, s.180 borrowing powers) and `Charges-Creation-Satisfaction-CHG.md` (PROC-MCA-006: security). All are **expanded, not duplicated**.

Source this pass: CAIRR reproduction of Rule 2(1)(c), Companies (Acceptance of Deposits) Rules 2014 (opened, Tier 3). Rules PDF not opened; the page's own numbering is inconsistent between (viii) and (ix), so clause numbers below are as reported and the substance matters more than the number. Closes open questions 1 and 3 (exempt list; startup exemption) at Tier-3 level.

### Amounts NOT treated as "deposit" (reported list)
Government/statutory authorities; foreign governments, foreign/international banks, multilateral and development institutions; banking and cooperative bank loans; public financial institutions, regional financial institutions, insurance companies, scheduled banks; commercial paper and RBI-notified instruments; amounts from other companies; **share application money/subscription advances** (only if allotted within 60 days, refund within 15 days after the 60-day mark); **loans from directors** (all companies) and, for private companies, from relatives of directors — each with a written declaration that the money is not borrowed/deposited from others, disclosed in the Board's report; secured debentures (first/pari passu charge on Schedule III assets) or compulsorily convertible within 5 years, capped by a registered valuer's market value; **employee security deposits** (non-interest-bearing, ≤ annual salary); non-interest-bearing trust amounts; business advances (goods/services within 365 days, property, performance security, capital goods, warranty/maintenance); **promoter unsecured loans** required by a lending institution (valid until the institution's loans are repaid); Nidhi companies (s.406); chit funds; collective investment schemes; **start-up convertible notes** (≥₹25 lakh, single tranche, converted/repaid within 5 years); AIFs/DVCFs/mutual funds. The private-company loan from **members** (a further exemption in the Rules, recalled from general knowledge) was **not** in the opened extract → `REQUIRES VERIFICATION`.

### Boundary to other borrowing provisions
- **Deposit (this procedure):** receipts of money by way of deposit/loan/any other form not exempted → s.73/76 regime (eligibility, DPT-3, repayment reserve — see body of file).
- **Loans/guarantees/investments made by the company:** ss.185/186 (PROC-MCA-023).
- **Board borrowing powers:** s.180(1)(c) (see PROC-MCA-023 expansion).
- Exempted deposits are still **reportable** on DPT-3 (existing file: return by 30 June).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** every money-receipt from non-share sources (lender type, amount, date, purpose, security, tenure); lender relationship (director/relative/member/promoter/bank/other company); declaration on file; interest-bearing flag; company type (private/public/government/Nidhi/startup); allotment status of subscription money.
**CONDITIONS:** IF receipt falls in a Rule 2(1)(c) exclusion → not a "deposit" (still DPT-3 reportable). IF director loan AND written no-borrowed-funds declaration → exempt and disclosed in Board's report. IF subscription money allotted within 60 days (refund within 15 days after) → exempt. IF convertible note ≥₹25 lakh single tranche and converted/repaid ≤5 years → exempt (startup). IF none applies → treated as deposit (eligibility test, s.73/76). Existing file: DPT-3 by 30 June; penalties per the "do not conflate" table above.
**OUTPUTS:** classification (deposit / exempt); DPT-3 obligation; declaration and Board's-report disclosure; documents (declarations, agreements); escalation for unclassified receipts and s.73 defaults.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Non-equity funding register (lender, type, amount, date, terms) | Classification | MCA-017, MCA-023, MCA-006 | Yes | **Yes** (₹25 lakh note; 60-day/15-day rules) | **Yes** | Yes (ledger-driven) |
| Lender relationship flags (director/relative/promoter/bank) | Exemption | MCA-017 | Yes | No | **Yes** | Yes |
| Written declarations from lenders | Condition of exemption | MCA-017 | Yes | No | **Yes** | Later (document capture) |
| Whether DPIIT-recognised startup | Startup notes (recognition criteria unresearched) | MCA-017 | Yes | No | No | Later |
