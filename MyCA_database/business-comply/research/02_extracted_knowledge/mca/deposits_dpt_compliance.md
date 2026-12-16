# MCA Acceptance of Deposits / Exempt Deposits & DPT Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/deposits_dpt_compliance/SOURCES.md`.

## ⚠️ Do Not Tell a Late Filer They Face ₹1 Crore — Two Different Penalties Are Routinely Conflated

| Default | Provision | Consequence |
|---|---|---|
| **Mere non-filing / late filing of DPT-3** | **Rule 21**, Companies (Acceptance of Deposits) Rules, 2014 | Fine up to **₹5,000**, plus up to **₹500/day** of continuing default |
| **Substantive contravention** — accepting deposits in breach of Sections 73/76, or failing to repay deposits/interest | **Section 76A** | **₹1 crore–₹10 crore** on the company; officers: imprisonment up to **7 years** plus **₹25 lakh–₹2 crore** |

Much secondary commentary presents the Section 76A figure as the consequence of *not filing DPT-3*. It is not. The two provisions attach to **different acts**. MyCA must keep them apart: a company that filed late faces thousands of rupees; a company whose receipt turns out not to qualify for its claimed exemption faces crores.

## Legal Basis

**Companies Act, 2013 — Section 73** (prohibition on acceptance of deposits from the public), **Section 76** (deposits from the public by eligible companies — not researched here), **Section 76A** (punishment), read with the **Companies (Acceptance of Deposits) Rules, 2014**, principally **Rule 16** (return of deposits) and **Rule 21** (penalty).

## DPT-3 — the Annual Return (Current)

- **Who**: every company **other than a government company** (Rule 16). **No OPC/small-company/Section 8 relaxation was established** in this pass.
- **When**: on or before **30 June** each year. For FY 2025-26: **30 June 2026**.
- **As at**: **31 March** of the relevant year.
- **What it reports**: outstanding **deposits**, **exempted deposits**, and amounts received that are **not classified as deposits**.

**The crucial practical point**: DPT-3 is **not only for companies that take deposits**. A company with ordinary exempt receipts — director loans, bank borrowings, share application money pending allotment, advances against goods/services — still files DPT-3 to report them as exempt. Many owner-managed SMEs in MyCA's target segment will have at least one such balance and therefore a live DPT-3 obligation they may not realise exists.

## Private-Company Member-Deposit Exemption (Current)

A private company is **exempt from the conditions in clauses (a)–(e) of Section 73(2)** for deposits **from its members**, provided:
- the amount does **not exceed 100% of the aggregate of paid-up share capital, free reserves and securities premium account**, and
- the details are filed in **DPT-3**.

**Note the structure**: the exemption is itself *conditional on filing DPT-3*. Failing to file does not merely attract the Rule 21 fine — it can undermine the exemption the company is relying on, which is exactly the path from a modest filing default into Section 76A territory.

## ⚠️ The Rule 2(1)(c) Exempt-Deposit List Was NOT Catalogued — the Dominant Gap

Whether a given receipt **is** a "deposit" is decided by the exempted-deposit definition in **Rule 2(1)(c)** — covering amounts from directors, from banks/financial institutions, share application money pending allotment, advances against goods/services, amounts from a holding/subsidiary/associate company, and roughly a dozen further categories. **This list was not exhaustively catalogued in this pass.** Since DPT-3 compliance and the entire deposit/not-deposit classification turn on it, this file establishes the *filing framework* but **not** the classification test.

## Unconfirmed Items — Explicitly Not Asserted

- **Deposit repayment reserve** (commonly cited as 20% of deposits maturing in the following financial year, by 30 April): searched for specifically, **not confirmed** — `REQUIRES VERIFICATION`.
- **Startup-specific exemption** (convertible notes; a ₹25 crore figure is sometimes cited): searched for, **not confirmed** — `REQUIRES VERIFICATION`.

## Dependencies on Other Procedures

- **Share Allotment / Private Placement** (`../share_allotment_private_placement_pas.md`) — **share application money pending allotment** is an exempt-deposit category, and the Section 42(4) rule that money cannot be used until allotment and PAS-3 filing creates a direct overlap: money sitting un-allotted is simultaneously a PAS-3 concern and a DPT-3 reportable balance.
- **Charges** (`../charges_creation_satisfaction_chg.md`) — secured bank borrowings are exempt deposits and also trigger charge registration; the interaction was not independently researched.
- **AOC-4** (`../aoc4_financial_statements.md`) — the balance-sheet figures underlying DPT-3 come from the same audited financials.
- **Statutory Registers** (`../statutory_registers_records.md`) — a register of deposits is prescribed under the Deposit Rules (not independently confirmed in this pass).

## Professional Escalation

Per `CLAUDE.md` §13:
- **Any deposit/not-deposit classification** — given the uncatalogued Rule 2(1)(c) list and the Section 76A exposure if a classification is wrong, this should default to professional review.
- Private-company member-deposit headroom computation against the 100% capital-plus-reserves-plus-premium ceiling.
- Any situation where a company may have accepted deposits from the public without qualifying under Section 76.

## Sources

See `../../01_raw_sources/mca/deposits_dpt_compliance/SOURCES.md` (15 sources: 6 official/T1–T2, 9 secondary T3–T5, one retained deliberately as an example of the misconception this file corrects).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 30 June DPT-3 deadline, Rule 16's government-company-only carve-out, the private-company 100% member-deposit exemption, and the Rule-21-vs-Section-76A distinction are well-corroborated. The Rule 2(1)(c) exempt list, the repayment reserve, and the startup exemption are **not** established. No conflict logged — the ₹1 crore framing is treated as resolvable source imprecision, not a genuine authority conflict, because the refuting source supplies the adjudicating mechanism.

## Open Questions

1. **The exhaustive Rule 2(1)(c) exempted-deposit list** — the dominant gap; it decides the classification everything else depends on.
2. The deposit repayment reserve requirement (20%/30 April figures unconfirmed).
3. The startup-specific exemption and any ₹25 crore threshold.
4. Whether OPCs/small companies/Section 8 companies have any DPT-3 relaxation (only government companies are confirmed exempt).
5. DPT-1/DPT-2/DPT-4 mechanics.
6. Section 76 (public deposits by eligible public companies).
7. Whether a statutory register of deposits is prescribed, and its requirements.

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
