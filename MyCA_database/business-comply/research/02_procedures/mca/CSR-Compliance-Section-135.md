# MCA Corporate Social Responsibility (CSR) — Section 135

Built from `../../02_extracted_knowledge/mca/csr_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Threshold-lowering Bill is pending, not law — use the current thresholds

The Companies (Amendment) Bill, 2025 has not been passed as of this research date. Apply ₹500cr net worth / ₹1,000cr turnover / ₹5cr net profit — not the lower proposed figures.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-025 (new — substituted for this batch's Topic 10, which was found substantially covered elsewhere; see the SOURCES.md substitution note)
- **Procedure name:** Corporate Social Responsibility (CSR) — Section 135
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

The obligation for companies crossing net worth/turnover/net profit thresholds to constitute a CSR Committee, adopt a CSR Policy, and spend at least 2% of average net profits on Schedule VII activities — resolving an open question `AOC-4-Financial-Statements.md` itself flagged regarding the CSR-2-linked filing requirement.

## WHEN (Trigger)

Annually reassessed: any one of net worth ≥₹500 crore, turnover ≥₹1,000 crore, or net profit ≥₹5 crore in the immediately preceding financial year triggers applicability for the following year.

## WHAT INFORMATION IS REQUIRED

Net worth, turnover, and net profit for the preceding financial year; average net profit over the preceding 3 years (or fewer, if the company is newer); unspent-amount project-allocation status.

## WHAT DOCUMENTS ARE REQUIRED

CSR Policy; CSR Committee constitution records; CSR-2 (linked to AOC-4, `AOC-4-Financial-Statements.md`); CSR-1 (for implementing agencies, not deeply researched here).

## HOW — Step-by-Step

1. Test the three thresholds against the preceding financial year's figures; if any one is met, CSR applies for the following year.
2. Constitute a CSR Committee and adopt a CSR Policy.
3. Compute 2% of average net profit over the preceding 3 financial years (or fewer, if applicable).
4. Spend on Schedule VII activities; file CSR-2 alongside AOC-4.
5. For any unspent amount: if allocated to an ongoing project, transfer to the Unspent CSR Account within 30 days of FY end (spend within 3 years); if not allocated, transfer to a Schedule VII fund within 6 months of FY end.

## WHERE

Internal board process; CSR-2 filed with AOC-4 on MCA V3.

## WHAT HAPPENS AFTER

CSR spending and unspent-amount handling are reported through CSR-2 and the Board's Report.

## WHAT IF SOMETHING GOES WRONG

- Consequence provisions for shortfall/non-compliance were not exhaustively researched in this pass.
- **Unspent amount misclassified or transferred late**: a compliance defect against the applicable 30-day/6-month deadline.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Applicability determination at the margins.
- Net-profit computation for the 2% obligation.
- Unspent-CSR classification and transfer-rule application.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold test (net worth/turnover/net profit) | AUTOMATABLE | Given the prior year's financial figures. |
| 2% average-net-profit computation | AUTOMATABLE | Given 3 years of net-profit data. |
| Unspent-amount classification and deadline routing | AUTOMATABLE, given project-allocation data | The two-track deadline structure is a direct rule lookup once allocation status is known. |
| CSR Policy/Committee substance | PROFESSIONAL JUDGMENT REQUIRED | Governance-design decisions. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, annually re-tested against an "any one, once triggered" threshold rule** — structurally similar to the small-company test in `MGT-7-MGT-7A-Annual-Return.md`, but inverted: here, meeting *any one* of three thresholds triggers the *heavier* obligation, whereas small-company status requires meeting *both* conditions to unlock a *lighter* one.

### Genuine gaps discovered

1. **No structure tracks the 3-year net-profit average** needed for the 2% computation — a multi-year data requirement.
2. **No structure classifies unspent CSR amounts by project-allocation status**, which determines which of two different deadline/destination rules applies.
3. **No mechanism monitors the pending Bills' enactment status** — this procedure's own thresholds could become outdated the moment either Bill passes, and nothing currently tracks that.
4. **This procedure resolves a gap another procedure (`AOC-4-Financial-Statements.md`) explicitly flagged as missing** — a good example of this project's cross-referencing discipline paying off across separate research batches.

## Sources

`../../01_raw_sources/mca/csr_compliance/SOURCES.md` (17 sources: 6 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the pending-Bill status requiring future re-checking.

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** Current thresholds per enacted Section 135; Companies (Amendment) Bill 2025 introduced 5 December 2025, status pending as of this research date.

## Expansion 2026-09-20 — Pending CSR proposals now two competing Bills; CSR Committee threshold; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass: Mondaq/S.S. Rana on the Corporate Laws (Amendment) Bill 2026 s.135 changes (Mondaq opened, dated 1 Jun 2026); PRS Bill Track (opened; JPC report tabled 3 Aug 2026); Companies (Amendment) Bill 2025 search extracts (Mondaq/Argus/Acuity; not opened). Statute text of s.135 and CSR Rules 2021 not re-opened.

### Findings
- **Current law (unchanged):** CSR applies where, in the immediately preceding financial year, net worth ≥₹500 crore, or turnover ≥₹1,000 crore, or net profit ≥₹5 crore (thresholds stated as current in the Bill articles).
- **CSR Committee:** Mondaq (2026 Bill) states companies with CSR obligation of **₹50 lakh or less** are currently exempt from constituting a CSR Committee — partially answers open question 5.
- **Unspent amounts:** the Bill article states the current transfer window is 30 days after FY end (consistent with the existing file for ongoing projects/unspent account).
- **Two pending, inconsistent proposals — neither is law:**
  1. **Companies (Amendment) Bill 2025** (Rajya Sabha, 5 Dec 2025): ₹100 crore net worth / ₹500 crore turnover / ₹3 crore net profit; broader CSR-committee expertise (search extracts).
  2. **Corporate Laws (Amendment) Bill 2026** (Lok Sabha 23 Mar 2026; JPC report tabled 3 Aug 2026): net profit ₹5 crore → ₹10 crore "or such sum as may be prescribed"; net worth/turnover unchanged; unspent transfer window 30 → 90 days; CSR-Committee exemption threshold ₹50 lakh → ₹1 crore or higher; power to exempt classes of companies. JPC reportedly recommended a fixed ₹50,000 penalty for certain non-compliances and in-kind CSR for eligible small companies (search extract, not opened).
  Logged: `../../05_conflicts_and_review/conflicts/csr_pending_bills_threshold_proposals.md`. Existing statement that the 2025 Bill is "pending" remains correct; the 2026 Bill's JPC stage is new.
- **Not researched:** Schedule VII list, CSR-1 registration mechanics, CSR-2 filing (as part of AOC-4), impact assessment threshold (₹10 crore average CSR obligation is recalled from general knowledge — not sourced; do not encode).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** net worth, turnover and net profit for the immediately preceding FY (audited); average net profit of the preceding three FYs (as defined for CSR — computation not researched here); CSR obligation amount; unspent amount; project status (ongoing/other); CSR Committee constituted (Y/N); company type (section 8 nuance open).
**CONDITIONS:** IF net worth ≥₹500 cr OR turnover ≥₹1,000 cr OR net profit ≥₹5 cr → s.135 applies (current). IF CSR obligation ≤₹50 lakh → CSR Committee not required (Board discharges functions) [per Bill article; verify]. IF unspent on ongoing projects → Unspent CSR Account within 30 days of FY end; other unspent → fund per existing file. Pending Bills change thresholds/committee/window only if enacted (do not encode).
**OUTPUTS:** CSR applies (Y/N); CSR spend (2% of average net profit — per existing file); CSR Committee needed; disclosure in Board's report; form CSR-2; escalation for threshold-boundary years and in-kind/impact-assessment questions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Preceding-FY net worth, turnover, net profit (audited) | Applicability | MCA-025, MCA-022 | Yes | **Yes** | No | Yes (annual) |
| Three-year average net profit basis | Spend computation | MCA-025 | Yes | **Yes** | No | Derived |
| CSR spend and unspent project-wise tracker | Unspent account rules | MCA-025 | Yes | No | **Yes** | Later |
| CSR Committee composition | Committee requirement | MCA-025 | Yes | **Yes** (₹50 lakh) | No | Later |
