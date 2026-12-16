# Equalisation Levy & Digital Transactions (Current Status: Repealed) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/equalisation_levy_digital_transactions/SOURCES.md`. **New procedure, `PROC-ITAX-025`** — deepens the gap `international_tax_dtaa_transfer_pricing.md` (`PROC-ITAX-016`) explicitly flagged. ⚠️ Read `international_tax_dtaa_transfer_pricing.md` and `section9_deemed_income_nr_taxability.md` (`PROC-ITAX-024`, the now-primary domestic digital-taxation mechanism) first.

## Legal Basis (Historical)

Chapter VIII of the Finance Act, 2016 (the Equalisation Levy's original enactment) and its 2020 expansion (Finance Act 2020) to a 2% levy on e-commerce supply/services by non-resident e-commerce operators. **This entire framework is now HISTORICAL** — see Current Status below.

## ⚠️ Current Status: FULLY REPEALED — Not Applicable from AY 2026-27

**As of March 2026, no Equalisation Levy is in force in India.** Both forms have been abolished:

| Levy | Rate | Scope | Abolition effective |
|---|---|---|---|
| E-commerce supply levy | 2% | Non-resident e-commerce operators' revenue from Indian users | **1 August 2024** (Finance Act 2024) |
| Digital advertising levy | 6% | Online advertising services provided by non-residents | **1 April 2025** (Finance Act 2025) |

**This is a rare instance in this project where the correct current-law answer to "what compliance applies" is "none" — MyCA must not model either levy as an active obligation for any transaction occurring after the above dates.**

## Reason for Repeal

India's abolition of both levies is tied to its commitment to the **OECD/G20 Pillar One framework**, which requires member countries to withdraw unilateral digital services taxes in exchange for a coordinated global approach to allocating taxing rights over digital-economy profits.

## ⚠️ Companion Provision Also Sunset

**Section 10(50)** (the income-tax exemption for income already subjected to Equalisation Levy, preventing double taxation of the same income under both mechanisms) has **itself sunset alongside the levy's repeal** — not merely left dormant, but confirmed gone as a paired finding. MyCA should not reference Section 10(50) as a currently-operative exemption for any post-repeal transaction.

## Successor Mechanism

With the Equalisation Levy gone, **Significant Economic Presence (SEP)** under Section 9 (researched in this same batch as `PROC-ITAX-024`) is now the primary domestic mechanism for taxing non-residents' India-linked digital-economy income — a structurally different mechanism (an income-tax nexus/attribution rule, not a flat-rate turnover levy).

## Unresolved, Flagged Sub-Issues (Not Independently Investigated)

- **Pending assessments for historical (pre-repeal) EL periods** continue under the old framework — a genuine transitional-compliance matter for any taxpayer with EL exposure predating the abolition dates.
- **Withholding controversies**: whether payers who historically withheld EL amounts face any residual issues — not detailed.
- **A "foreign tax credit gap"**: digital services already subject to another country's own digital services tax may lack a corresponding Indian crediting mechanism now that India's own EL (and its Section 10(50) exemption) is gone — flagged as existing commentary, not independently confirmed as a settled practical problem.

## Trigger

Not applicable — no current trigger exists (historical only, for the compliance-period pre-repeal).

## Frequency

Not applicable (historical).

## Deadline

Not applicable (historical); any pending historical-period assessment would follow the general assessment timeline (`PROC-ITAX-018`), not re-derived here.

## Prerequisites / Required Information / Documents / Calculations

Not applicable — no current obligation exists.

## Step-by-Step Procedure

Not applicable for current compliance. For historical reference only: the levy was withheld/deposited by the Indian payer (for the digital-advertising levy) or self-assessed and paid by the non-resident e-commerce operator (for the e-commerce-supply levy) — mechanics not independently detailed in this pass, since the priority finding is the repeal itself.

## Exceptions

Not applicable.

## Corrections

Not applicable to current compliance; historical-period corrections would follow the general framework in force at the relevant time.

## Consequences

Not applicable to current compliance; pending historical-period assessments may still carry consequences under the (then-applicable) old framework — not independently researched.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any taxpayer with pending assessment/dispute exposure for a pre-repeal Equalisation Levy period — a genuinely live, transitional matter despite the levy's current inapplicability.
- Any cross-border digital-service arrangement where a foreign digital-services-tax credit question arises, given the flagged "foreign tax credit gap."

## Sources

`../../01_raw_sources/income_tax/equalisation_levy_digital_transactions/SOURCES.md` (0 official Tier 1-2, 8 secondary T4-T5; 8 total).

## Verification Status

**SUPPORTED for the core repeal finding** — highly consistent across 8 independent secondary sources including mainstream press (Business Standard) and a specialized international-tax publication (International Tax Review), with matching dates (1 August 2024; 1 April 2025). No official primary source was independently fetched to confirm the exact repeal mechanism/statutory section, a gap given the topic's otherwise strong secondary corroboration. The Section 10(50) sunset and the three flagged sub-issues (pending assessments, withholding controversies, FTC gap) rest on a single source each. No conflict logged.

## Open Questions

1. The exact statutory repeal mechanism/section for each levy — not independently confirmed against a primary Finance Act text.
2. Pending-assessment mechanics for historical EL periods.
3. Withholding-controversy details for payers who historically withheld EL amounts.
4. The "foreign tax credit gap" — whether this is a settled, confirmed practical problem or merely flagged commentary.
5. Whether any other digital-economy tax mechanism (beyond SEP) has been introduced or proposed as a further successor.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Repeal dates confirmed as 1 August 2024 (2% levy) and 1 April 2025 (6% levy); status "as of March 2026" per source #2's own framing.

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
