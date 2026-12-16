# Financial Statement Preparation (Schedule III / AS / Ind AS) — Extracted Knowledge

Sources: `../../01_raw_sources/accounting/financial_statement_preparation/SOURCES.md` ([#]). Procedure `PROC-ACCT-002`. Confidence: **PARTIALLY VERIFIED** (ICAI guidance opened; MCA rule texts not opened).

## What it is
Preparing a company's annual financial statements in the correct **format** (Schedule III division) under the correct **accounting framework** (Ind AS or Accounting Standards), before audit, Board approval and AOC-4 filing.

## Decision 1 — Which accounting framework?
| Test | Result | Source |
|---|---|---|
| Company is covered by the **Ind AS roadmap** (net worth ≥₹500 crore [listed or unlisted]; or unlisted with net worth ≥₹250 crore but <₹500 crore; or listed/in process of listing other than SME-exchange listing; or holding/subsidiary/associate/JV of such company) | **Ind AS** (standalone and consolidated) | [3] |
| NBFC with net worth ≥₹500 crore (from 1 Apr 2018) or ≥₹250 crore <₹500 crore (from 1 Apr 2019), and their group entities | **Ind AS**; NBFCs below ₹250 crore do not apply Ind AS | [3] |
| Company voluntarily opts for Ind AS (non-NBFC) | Ind AS for all subsequent statements (search extract; ICAI states voluntary adoption is not allowed for NBFCs) | [3][4] |
| Everyone else | **Accounting Standards** under the Companies (Accounting Standards) Rules 2021 (Non-Ind AS), incl. SMC relaxations | [2][3] |
- **Net worth** is per s.2(57) Companies Act and is checked as at the end of the latest financial year; once covered, a company continues on Ind AS [3].
- Overseas subsidiaries/associates/JVs may follow local requirements but prepare under Ind AS for consolidation [3].

## Decision 2 — Which Schedule III division?
- **Division I** (Non-Ind AS): applies to all companies except those to which Division II or III applies [1].
- **Division II** (Ind AS companies other than NBFCs); **Division III** (NBFCs complying with Ind AS) [1][search extract].
- Companies in the proviso to s.129(1) — insurance, banking, electricity generation/supply and other classes with a prescribed form — do not use Schedule III [1].

## Decision 3 — SMC status (non-Ind AS companies) [2]
A company qualifies as a **Small and Medium-Sized Company** only if it is unlisted (not in process of listing), not a bank/financial institution/insurance company, turnover (excluding other income) **≤₹250 crore** in the immediately preceding accounting year, borrowings (including public deposits) **≤₹50 crore** at any time in that year, and not a holding/subsidiary of a non-SMC; tested as at the end of the relevant accounting period. SMCs may use relaxations (AS 17 not applicable; specific relaxations in AS 15, AS 19, AS 20 etc.) and must disclose by note that they are SMCs and have complied insofar as applicable [2].

## Statement components and key format rules (Division I) [1]
Balance Sheet, Statement of Profit and Loss, notes (and, where applicable, cash flow statement under AS 3 — SMC treatment of AS 3 not stated in the opened extract). **Current vs non-current** classification uses the operating cycle and the 12-month test [1]. Amendments effective FY beginning **1 Apr 2021** (MCA notification 24 Mar 2021): additional regulatory disclosures — title deeds not in the company's name, ageing schedules (CWIP, intangibles under development, trade receivables/payables), **11 analytical ratios** (current ratio, debt-equity, DSCR, ROE, inventory turnover, receivables turnover, payables turnover, net capital turnover, net profit ratio, ROCE, return on investment) with explanation for variance >25%, undisclosed income, CSR, promoter shareholding, subsidiaries, statements filed with banks for working capital, mandatory rounding [1].

## Preparation workflow (MyCA view)
Books of account (`PROC-ITAX-010` / Companies Act s.128 — not researched here) → trial balance → framework/division decision → prepare statements and notes → statutory audit (`PROC-AUDIT-001`) → Board approval → AGM (`PROC-MCA-015`) → AOC-4/XBRL (`PROC-MCA-001`) and MGT-7 (`PROC-MCA-002`). Consolidated statements where subsidiaries/associates/JVs exist (AS 21/23/27 for non-Ind AS; not detailed).

## Interactions
Statutory audit; CARO 2020 reporting; XBRL filing thresholds (resolved in `PROC-MCA-001`); tax audit (Form 3CD) and ITR-6 computations; CSR (`PROC-MCA-025`); MSME disclosures (`PROC-MSME-001`); related-party disclosures (`PROC-MCA-022`).

## Consequences
Wrong framework/format → audit qualification and AOC-4 rejection risk; penalties under s.129/s.134 not verified here.

## Professional boundary
Framework decisions, Ind AS conversion, consolidation and Schedule III disclosures normally need a CA; simple non-Ind AS SMC accounts may be prepared by accountants under audit.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type (company/other); listed status (main board/SME exchange/in process); net worth (s.2(57)) at last FY-end; unlisted status; NBFC/bank/insurance/electricity flags; holding/subsidiary/associate/JV relations; turnover (excluding other income) and borrowings (incl. public deposits) in the preceding year; group structure; voluntary Ind AS election.
**CONDITIONS:** IF company AND covered by roadmap (net worth ≥₹250 crore for unlisted, ≥₹500 crore any, listed non-SME, or group entity) → Ind AS/Division II (Division III for NBFC) [3][1]. IF NBFC AND net worth <₹250 crore → no Ind AS [3]. IF not Ind AS → AS + Division I [1][2]. IF unlisted AND not bank/FI/insurance AND turnover ≤₹250 crore AND borrowings ≤₹50 crore AND not holding/subsidiary of non-SMC → SMC relaxations [2]. IF FY begins on/after 1 Apr 2021 → amended Schedule III disclosures (ratios etc.) [1]. IF company is in the s.129(1) proviso classes → sector formats, not Schedule III [1].
**OUTPUTS:** framework (Ind AS/AS); Schedule III division; SMC flag; disclosure checklist; escalation for Ind AS transition, consolidation and NBFC cases.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Net worth (s.2(57)) at each FY-end | Ind AS test | ACCT-002, AUDIT-001, MCA-001, MCA-025 | Yes | **Yes** (₹250/500 crore) | No | Yes (annual) |
| Listing status (main board/SME/none/in process) | Roadmap | ACCT-002 | Yes | No | No | Yes |
| Turnover (excl. other income) and borrowings (incl. deposits) | SMC test | ACCT-002, MCA-017/023 | Yes | **Yes** (₹250 crore/₹50 crore) | No | Yes (annual) |
| Group structure (holding/subsidiary/associate/JV) | Ind AS coverage; consolidation | ACCT-002, MCA-* | Yes | No | No | Yes |
| NBFC/bank/insurance flag | Division III / sector formats | ACCT-002 | Yes | No | No | Yes |
| Chosen framework and division per FY | Record | ACCT-002 | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
MCA rule texts (Ind AS Rules 2015 Rule 4; Companies (AS) Rules 2021; Accounts Amendment Rules 2021); voluntary-adoption rules; cash-flow statement requirement for OPC/small/dormant companies; consolidation exemptions; developments after 2022 (including any change to SMC/net worth limits and Schedule III); penalties for non-compliance with s.129.
