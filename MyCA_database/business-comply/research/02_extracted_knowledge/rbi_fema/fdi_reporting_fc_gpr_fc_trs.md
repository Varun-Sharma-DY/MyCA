# FDI Reporting (FC-GPR / FC-TRS / FLA) — Extracted Knowledge

Sources: `../../01_raw_sources/rbi_fema/fdi_reporting_fc_gpr_fc_trs/SOURCES.md` ([#]). Procedure `PROC-RBIFEMA-002`. Confidence: **PARTIALLY VERIFIED** (two sources opened; RBI/FEMA texts not opened; LSF details conflicting).

## What it is
Post-transaction **reporting** to the RBI (through the authorised dealer bank and the FIRMS portal) when an Indian entity receives foreign direct investment or when capital instruments change hands between a resident and a non-resident. It is separate from (a) whether the investment is permitted (route, cap, pricing) and (b) company-law filings (PAS-3, share transfer records).

## Which form applies — do not assume FC-GPR
| Event | Form / module | Deadline | Source |
|---|---|---|---|
| **Fresh issue** of equity instruments (or compulsorily convertible instruments) by an Indian company to a non-resident, reckoned as FDI | **FC-GPR** (SMF module) | **30 days** from the date of issue (one extract adds: not later than one year from incorporation) | [1][3] |
| **Transfer** of capital instruments between resident and non-resident (either direction) | **FC-TRS** through the AD bank | **60 days** of transfer or receipt/remittance of funds, whichever is earlier | [3] |
| Investment in an LLP | LLP-I / LLP-II | per SMF | [3] |
| Convertible notes, ESOP, DRR, downstream investment, investment vehicles | CN, ESOP, DRR, DI, InVi | per SMF | [3] |
| Annual return of foreign liabilities and assets | **FLA return** | **15 July** (position at 31 March) | [1] |
All these (except FLA per its own portal) are filed via the **Single Master Form (SMF) on the RBI FIRMS portal** [3].
Only FDI-reckoned issues use FC-GPR; other foreign inflows (e.g., FPI, ECB, loans, non-FDI capital) follow other regimes (not researched).

## Prerequisites
Entity registered on FIRMS (Entity Master Form), authorised business users; AD bank; the foreign investor's remittance received (FIRC) [1].

## Documents (FC-GPR) [1]
FIRC; KYC report of the foreign investor's bank; Company Secretary certificate on compliance; valuation certificate confirming FEMA pricing compliance; board resolution authorising allotment; declaration confirming no regulatory investigations. AD bank verification within 5 working days [1]. Also expected: PAS-3 for company-law filing (`PROC-MCA-013`) with FDI-compliant allotment; share-certificate issue (`PROC-MCA-026`).

## Late submission
**RBI Circular No. 16 (30 Sep 2022) formula [2]:** non-flow returns (FLA etc.) ₹7,500; flow returns (FC-GPR, FC-TRS and others) **₹7,500 + 0.025% × A × n** (A = amount involved; n = years of delay, rounded to the nearest month), **capped at 100% of the amount involved**; LSF available up to **three years** from the due date; LSF advice valid 30 days. Beyond that or on failure to pay → penal action/**compounding** under FEMA s.13 (penalty up to three times the amount involved) [2][3]. CAClubIndia's ₹5,000/1% version conflicts — see conflict file.

## Interactions
Company-law: allotment (`PROC-MCA-013`), share transfer (`PROC-MCA-026`), valuation and pricing; income tax: valuation, TDS/withholding on non-resident transfers (`PROC-TDS-006`, capital gains); FCRA (foreign contribution to NGOs — different regime, `PROC-FCRA-001/002` NOT STARTED); ODI (`PROC-RBIFEMA-003`, NOT STARTED); DPIIT startup recognition may relate to convertible note treatment (not researched).

## Consequences
LSF and compounding; possible enforcement under FEMA; AD bank may not process/accept incomplete reports.

## Professional boundary
FEMA/FDI reporting normally involves a CS/CA/lawyer (CS certificate, valuation, pricing compliance, sectoral conditions, compounding). Determining permissibility/route requires professional analysis.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type (company/LLP); investor residency; instrument type (equity, CCPS, CN, warrants, ESOP); issue/transfer date; amount involved; whether transfer is resident↔non-resident; sector/route; FIRMS registration; AD bank; date of receipt of funds; filing date.
**CONDITIONS:** IF Indian company issues equity/compulsorily convertible instruments to a non-resident and it is FDI → FC-GPR within 30 days of issue [1][3]. IF transfer of capital instruments between resident and non-resident → FC-TRS within 60 days of transfer or funds movement, whichever earlier [3]. IF entity holds foreign investment or liabilities → FLA return by 15 July [1]. IF filing late → LSF: flow returns ₹7,500 + 0.025% × A × n, cap 100% of A, up to 3 years [2]; beyond → compounding. IF LLP → LLP-I/LLP-II [3]. Not every non-resident receipt is FDI — classification precedes reporting.
**OUTPUTS:** form (FC-GPR / FC-TRS / LLP-I/II / others); deadline; documents (FIRC, KYC, CS and valuation certificates, board resolution); AD bank steps; LSF estimate; escalation for pricing, route, compounding.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Foreign shareholding/investors flag; residency of each shareholder | Reporting trigger | RBIFEMA-002, MCA-013, MCA-026, MCA-014 | Yes | No | **Yes** | Yes (cap-table) |
| Issue/transfer log (date, instrument, price, parties, amount) | Deadlines and LSF | RBIFEMA-002 | Yes | **Yes** (LSF cap) | **Yes** | Event log |
| FIRMS entity registration status and business users | Prerequisite | RBIFEMA-002 | Yes | No | No | Later |
| Sector and FDI route | Permissibility and conditions | RBIFEMA-002 | Yes | **Yes** (sectoral caps) | No | Later |
| Valuation reports (FEMA pricing) | FC-GPR/FC-TRS document | RBIFEMA-002, MCA-013 | Yes | No | **Yes** | Later |
| AD bank details | Filing route | RBIFEMA-002 | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
Rules/Master Direction text; whether LSF circular of 2022 remains the current framework; FC-GPR one-year-from-incorporation statement; FLA due date details; FEMA compounding fees; route and cap analysis; convertible notes/ESOP reporting mechanics; LLP reporting specifics.
