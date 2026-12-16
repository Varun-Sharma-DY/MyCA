# Equalisation Levy & Digital Transactions (Current Status: Repealed)

Built from `../../02_extracted_knowledge/income_tax/equalisation_levy_digital_transactions.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-025 (**new**)
- **Procedure name:** Equalisation Levy & Digital Transactions (Current Status: Repealed)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT (historical); OECD/G20 Pillar One framework (context for the repeal).

## WHAT / WHY

**A historical digital-economy levy, now fully repealed** — documented here specifically so MyCA does not mistakenly model it as a current obligation, and so historical-period compliance/dispute exposure is not confused with current-law requirements.

## WHEN (Trigger)

**None — no current trigger exists.** Historical triggers (pre-repeal): non-resident e-commerce operator revenue from Indian users (2% levy, repealed 1 August 2024); online advertising services by non-residents (6% levy, repealed 1 April 2025).

## WHAT INFORMATION IS REQUIRED / WHAT DOCUMENTS ARE REQUIRED

Not applicable — no current obligation.

## HOW — Step-by-Step

**Not applicable for current compliance.** For any pending historical-period matter: cross-reference `Assessments-Notices-Rectification-Reassessment.md` (`PROC-ITAX-018`) for the general assessment framework governing pre-repeal-period disputes.

## WHERE

Not applicable currently.

## WHAT HAPPENS AFTER

Non-resident digital-economy income is now addressed via **Significant Economic Presence** under Section 9 (`Section9-Deemed-Income-NR-Taxability.md`, `PROC-ITAX-024`), a structurally different income-tax mechanism, not a turnover levy.

## WHAT IF SOMETHING GOES WRONG

Pending historical-period assessments continue under the framework in force at the relevant time — not independently detailed in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any taxpayer with pending assessment/dispute exposure for a pre-repeal Equalisation Levy period.
- Any cross-border digital-service arrangement raising the flagged "foreign tax credit gap" question.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Current-applicability flag | AUTOMATABLE | A simple, high-value negative check: MyCA should actively flag "not applicable, repealed" rather than silently omitting the topic, to prevent a user or an outdated data source from assuming it still applies. |
| Historical-period exposure screening | NOT AUTOMATABLE | Requires case-specific review of any pre-repeal transaction history. |

## MyCA Applicability Connection

### Applicability level

**None currently** — this procedure exists specifically to document a NEGATIVE finding (repeal), which is itself valuable data.

### Genuine gaps discovered

1. **This fills a gap this project's own prior batch explicitly flagged** (`PROC-ITAX-016`'s Open Question on Equalisation Levy status) — and resolves it cleanly: fully repealed, not merely uncertain.
2. **This is a template case for how MyCA should represent repealed-but-recently-relevant provisions**: not simply omitted from the knowledge base (which could look like an oversight), but explicitly documented as "was in force, now repealed as of [date]" — directly analogous to this project's prior handling of the repealed Section 206C(1H) sale-of-goods TCS provision.
3. **The paired Section 10(50) exemption sunset is a subtle, easy-to-miss companion fact** — a system that remembered the levy's repeal but not its exemption's parallel sunset could produce an incorrect "this income is EL-exempt" result long after both provisions are gone.
4. **Historical-period pending-assessment exposure remains a genuine, unresearched gap** for any MyCA user who was subject to EL before the repeal dates.

## Sources

`../../01_raw_sources/income_tax/equalisation_levy_digital_transactions/SOURCES.md` (0 official Tier 1-2, 8 secondary T4-T5; 8 total).

## Verification Status

**SUPPORTED for the core repeal finding** (highly consistent across 8 sources including mainstream press). No official primary source independently fetched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Repeal dates 1 August 2024 (2% levy) / 1 April 2025 (6% levy); status confirmed as of March 2026.

## Expansion 2026-09-20 — Residual issues after the repeal (historical labelled as HISTORICAL); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** the repeal is already documented above (2% e-commerce levy abolished 1 Aug 2024; 6% online-advertisement levy abolished 1 Apr 2025; no active obligation). This expansion adds only the **residual/historical items** the request asks for. Sources this pass: TaxTMI article on the withdrawal (opened, Tier 5); search extracts (Business Standard, YourStory, IncomeTaxIndia EL page — not opened).

### Findings — HISTORICAL vs CURRENT
- **CURRENT law (from the dates above):** no equalisation levy applies to consideration received/receivable on or after **1 Apr 2025** — Finance Act 2025 amended ss.163 and 165 of the Finance Act 2016; the 2% e-commerce levy ended earlier on **1 Aug 2024** (Finance Act 2024).
- **Transactions/periods still relevant [HISTORICAL but live]:** consideration received before the cut-off dates remains chargeable — no retrospective effect; straddle cases turn on the **date-of-consideration test** (advance received before 1 Apr 2025 stays chargeable even if the service is rendered later) (TaxTMI).
- **Pending assessments, demands, refunds, appeals:** the withdrawal does **not** invalidate pending demands or refund claims for earlier periods; assessments for periods before the cut-off continue under the pre-amendment framework, and the Commissioner (Appeals)/ITAT retain jurisdiction over EL disputes (TaxTMI; search extract). The 2016-Act rates (6% online advertisement; 2% e-commerce before 1 Aug 2024) apply to those disputes.
- **Final filing/payment implications [HISTORICAL]:** the Equalisation Levy Statement (Form 1) is required only for FY 2024-25 and earlier periods; post-1 Apr 2025 compliance shifts to the ordinary income-tax framework (TaxTMI, single source — `REQUIRES VERIFICATION`). No new EL payment/return obligation exists for post-cut-off receipts.
- **Section 10(50) exemption sunset:** the income-tax exemption for receipts already subjected to EL ceases from **AY 2026-27**; income received after the cut-off falls under s.9 (significant economic presence), treaty provisions or normal classification, and Indian payers must move from an EL/10(50) view to **s.195 withholding** based on treaty treatment (TaxTMI; existing file).
- **Foreign tax credit gap:** non-residents taxed on both EL and a foreign digital services tax have no clear credit route; FTC is "generally unavailable on EL"; MAP suggested (TaxTMI) — commentary, unverified.
- **Transition from old law to current law:** post-cut-off digital-service income → s.9 SEP/treaty rules and s.195/393 withholding (see `PROC-ITAX-024`, `PROC-TDS-006`); pre-cut-off periods → EL Act procedures and general assessment/appeal timelines (`PROC-ITAX-018`, `-019`).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** date consideration was received/receivable; nature of service (online advertisement / e-commerce supply); EL paid or pending demand for pre-cut-off periods; open EL assessments/appeals/refund claims; payer's withholding treatment; payee treaty country.
**CONDITIONS:** IF consideration date ≥1 Apr 2025 → no EL (current). IF e-commerce consideration ≥1 Aug 2024 → no 2% EL. IF consideration date before the relevant cut-off → HISTORICAL EL rate/liability applies (6% ad; 2% e-commerce). IF pending EL assessment/refund/appeal → continues under pre-amendment framework. IF s.10(50) previously relied on → not available from AY 2026-27; evaluate s.9/treaty/s.195.
**OUTPUTS:** no current EL filing/payment; historical exposure flag; assessment/appeal handling; withholding reclassification; escalation to tax counsel for straddle periods, open disputes and FTC/MAP questions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Whether business paid/received digital services from/to non-residents before Apr 2025 | Residual exposure | ITAX-025, ITAX-024, TDS-006 | Yes | No | **Yes** | Later |
| Dates of receipt/advance for such services | Date-of-consideration test | ITAX-025 | Yes | No | **Yes** | Transaction-level |
| Open EL assessments/appeals/refunds | Live disputes | ITAX-025, ITAX-018/019 | Yes | No | No | Later |
| Non-resident payee treaty status | Post-repeal withholding | ITAX-025, ITAX-016 | Yes | No | **Yes** | Later |
