# Income Tax Presumptive Taxation (Sections 44AD, 44ADA, 44AE & Non-Resident Regimes 44B/44BB/44BBA/44BBB/44D/44DA) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/presumptive_taxation/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ Distinct From, Not a Duplicate Of, Existing Research

`../itr_1_2_3_4.md` covers presumptive taxation only at the **routing level** (does the taxpayer qualify for ITR-4?), and `../advance_tax.md` covers only the **single-instalment timing relief**. This file is the **dedicated computational and eligibility rule engine** — the actual income-calculation formulas, exclusions, and consequences of the presumptive schemes themselves.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)** — Section 44AD, Section 44ADA, Section 44AE.
- **Income-tax Act, 2025 — Section 58** (consolidated successor to all three, using an internal serial-number system to distinguish general business/transport business/specified professions — the same consolidation pattern already observed for Section 393/TDS and Section 206/MAT-AMT). Not yet practically operative for the current filing cycle.

## The Three Schemes — Clearly Distinguished (Task-Required)

| | Section 44AD | Section 44ADA | Section 44AE |
|---|---|---|---|
| Who | Resident individuals, HUFs, **partnership firms** (not LLPs) | Resident individuals/firms in **specified professions** (legal, medical, engineering, accountancy, technical consultancy, interior decoration, others) | Anyone owning **≤10 goods carriages** at any time in the year |
| Eligible activity | General eligible business (excludes brokerage/commission income, cross-referenced from `../itr_1_2_3_4.md`) | Specified professional services | Goods-transport business |
| Threshold | Turnover **≤₹2 crore** | Gross receipts **≤₹50 lakh** | No turnover ceiling — capped by **vehicle count** (≤10) instead |
| Presumptive income | **8%** of turnover generally; **6%** of the portion received via digital/banking channels | **50%** of gross receipts | **Heavy vehicle** (GVW/unladen weight >12,000 kg): **₹1,000/ton/month** (or part); **Light vehicle**: **₹7,500/vehicle/month** (or part) |
| Can declare higher actual profit | Yes | Yes | Yes |

## Eligibility Exclusions (Task-Required)

- **Section 44AD**: excludes LLPs (only firms, not LLPs, are eligible among partnership-type entities); excludes brokerage/commission income entirely; excludes non-residents.
- **Section 44ADA**: limited to the **specifically listed** professions — a profession not on the list cannot use this scheme regardless of receipts level (routes to ITR-3 with regular books instead).
- **Section 44AE**: exceeding 10 vehicles at any point in the year disqualifies the **entire** business from the scheme for that year, not just the excess vehicles.

## Digital-Receipt Condition (Section 44AD)

The **lower 6% rate** applies specifically to the portion of turnover **received through prescribed electronic/banking modes** (account payee cheque, bank draft, ECS, or other notified digital modes) rather than cash — an incentive structure rewarding digital transaction volume. The **8% rate** applies to the remaining (typically cash-received) portion. A business with fully digital receipts can therefore have its **entire** turnover taxed at the lower 6% rate.

## Consequence of Declaring Lower Income (Task-Required)

If a taxpayer eligible for Section 44AD/44ADA **declares income below** the presumptive rate (i.e., reports less than 6%/8%/50% of turnover/receipts as profit) **and** their total income exceeds the basic exemption limit, they are pushed **out of the presumptive-scheme's compliance relief** for that year specifically — they must then **maintain books of account** (`../books_of_account.md`, researched in this same task) **and undergo a mandatory tax audit** (`../tax_audit.md`) for that year, **regardless of** whether their turnover would otherwise be below the general Section 44AB audit threshold. This is a distinct, presumptive-scheme-specific audit trigger, separate from the general turnover-based Section 44AB thresholds already documented in `../tax_audit.md`.

## The Five-Year Lock-In / Opt-Out Consequence (Task-Required)

Once a taxpayer **opts into** Section 44AD and subsequently **opts out** (i.e., declares actual profit below the presumptive rate, or otherwise does not use the scheme) in a later year, **the scheme becomes unavailable to them for the following 5 years**. During that 5-year exclusion period (if income exceeds the basic exemption limit), the taxpayer must maintain books of account and undergo tax audit, just as if they had never been eligible for the presumptive scheme at all. This is a materially significant compliance-planning consideration — opting in/out is not a purely year-by-year free choice once the scheme has been used.

## Entity/Taxpayer Types — Availability Matrix (Task-Required)

| Entity type | 44AD | 44ADA | 44AE |
|---|---|---|---|
| Resident individual | Yes | Yes (if specified profession) | Yes |
| Resident HUF | Yes | Yes (if specified profession) | Yes |
| Resident partnership firm | Yes | Yes (if specified profession) | Yes |
| LLP | **No** | **No** | `REQUIRES VERIFICATION` — not independently confirmed either way in this pass |
| Company | No (not an eligible assessee category for any of the three schemes) | No | No |
| Non-resident | No | No | `REQUIRES VERIFICATION` |

## What MyCA Needs to Determine Eligibility and Calculate Presumptive Income (Task-Required)

| Data point | Determines |
|---|---|
| Entity type (individual/HUF/firm vs. LLP/company) | Baseline eligibility for any of the three schemes |
| Nature of business/profession (general business vs. specified profession vs. goods transport) | Which of the three schemes, if any, applies |
| Turnover or gross receipts for the year | The ₹2 crore / ₹50 lakh ceiling check (44AD/44ADA) |
| Number of goods carriages owned during the year | The ≤10-vehicle ceiling check (44AE) |
| Vehicle weight classification (heavy vs. light) | The applicable 44AE per-vehicle rate |
| Proportion of turnover received digitally vs. in cash | The 6%-vs-8% rate split (44AD) |
| Prior-year presumptive-scheme usage and opt-out history | The five-year lock-in check |
| Actual computed profit, if higher than the presumptive rate | Whether to declare the higher actual figure instead |

## ⚠️ Expansion 2026-09-16 — Non-Resident/Foreign-Company Presumptive Regimes

**These are structurally distinct from 44AD/44ADA/44AE**: applicable specifically to non-residents and foreign companies (not residents), each covering a narrow, specific business activity.

| Section | Who | Activity | Presumptive rate |
|---|---|---|---|
| **44B** | Non-resident individuals/foreign companies | Shipping business (carriage of passengers/livestock/mail/goods from India) | **7.5%** of the specified sum |
| **44BB** | Non-residents | Plant/machinery hire connected with oil exploration/mining | **10%** of the gross amount |
| **44BBA** | Non-residents | Aircraft operation | **5%** of the specified sum |
| **44BBB** | **Foreign COMPANIES only** (not individuals) | Civil construction/plant erection/testing-commissioning for **Central-Government-approved turnkey power projects** | **10%** of the specified sum |

**All four permit declaring a lower actual profit instead, PROVIDED the taxpayer maintains books under Section 44AA(2) and obtains a tax audit report under Section 44AB** — the same "opt for actual, but then be bound by full compliance" principle already confirmed for 44AD/44ADA/44AE.

## Royalty/FTS for Non-Residents — Section 44D (Historical) and Section 44DA (Current)

**Section 44D is now substantially HISTORICAL**: it governed royalty/FTS received by a foreign company from Government/an Indian concern under agreements entered into **BEFORE 1 April 2003**, with a flat 20% deduction from gross royalty/FTS applicable only up to 31 March 1976 (an even older sub-period within 44D's own history). **For current agreements, Section 44DA has superseded it.**

**Section 44DA (CURRENT)**: royalty/FTS received by a non-resident/foreign company is computed as ordinary **business income** (NOT a flat presumptive percentage) WHERE the recipient has a **Permanent Establishment (PE)** in India (or a fixed place of profession) and the income is effectively connected to it. Deductions are restricted to PE-connected expenditure; **remittances to head office (other than actual-expense reimbursements) are NOT deductible.** Where royalty/FTS is received under a Government/Indian-concern agreement WITHOUT a PE, a flat **10%** rate is reported to apply instead — this appears to reference Section 115A's own special rate, **not independently cross-confirmed against 115A specifically** — `REQUIRES VERIFICATION`.

## New-Act Consolidation — A Wider Merger Than 44AD/44ADA/44AE's Own Section 58

One source cites **"Clause 61" of the Income Tax BILL 2025** as merging Sections 44B, 44BB, 44BBA, 44BBB, **and two further sections not otherwise researched in this pass — 44BBC and 44BBD** — into a single consolidated provision, structurally parallel to (but a SEPARATE consolidation from) Section 58's merger of 44AD/44ADA/44AE. **This is a Bill-stage citation, unconfirmed against the final enacted Act** — `REQUIRES VERIFICATION`, per this project's established Bill-vs-Act caution. **Sections 44BBC and 44BBD's own subject matter is a genuine, unexplored gap.**

## Dependencies on Other Procedures

- **ITR-1/2/3/4** (`../itr_1_2_3_4.md`) — the ITR-4 routing test this scheme feeds into.
- **Advance Tax** (`../advance_tax.md`) — the single-instalment (15 March) timing relief for presumptive-scheme taxpayers.
- **Books of Account** (`../books_of_account.md`, researched in this same task) — the consequence of opting out or declaring below the presumptive rate.
- **Tax Audit** (`../tax_audit.md`) — the presumptive-scheme-specific audit trigger, distinct from the general Section 44AB thresholds.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific profession qualifies as a Section 44ADA "specified profession."
- Any decision to opt out of a presumptive scheme, given the five-year lock-in consequence.
- Mixed-income scenarios (e.g., a business with both eligible presumptive income and excluded brokerage income).
- Vehicle-weight classification disputes for Section 44AE.

## Sources

See `../../01_raw_sources/income_tax/presumptive_taxation/SOURCES.md` (29 sources: 6 official/T1–T2, 23 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The three resident schemes' framework, rates, and thresholds are well-corroborated. **⚠️ Expanded 2026-09-16**: the four non-resident/foreign-company regimes (44B/44BB/44BBA/44BBB) and their rates (7.5%/10%/5%/10%) are corroborated across multiple sources; Section 44D's historical status and Section 44DA's PE-based current framework are corroborated. The Section 58 consolidation (resident schemes) is cross-referenced from independently-corroborated prior research; the separate "Clause 61" consolidation (non-resident schemes, plus unresearched 44BBC/44BBD) rests on a single, unconfirmed Bill-stage citation. No conflict logged.

## Open Questions

1. LLP eligibility for Section 44AE specifically (44AD/44ADA's LLP exclusion is confirmed; 44AE's is not).
2. Non-resident eligibility for Section 44AE.
3. The precise internal Section 58 sub-clause structure distinguishing the three resident-scheme legacy sections.
4. Whether any Finance Act 2025/2026 amendment changed the digital-receipt percentage threshold for the 6% rate.
5. The declared-lower-income audit-trigger consequence — confirmed by general professional knowledge but not freshly re-verified against a primary source in this pass.
6. **New**: Sections 44BBC and 44BBD's own subject matter — entirely unresearched, named only as part of the same "Clause 61" merger as 44B/44BB/44BBA/44BBB.
7. **New**: the confirmed enacted-Act section number for the non-resident-regime consolidation ("Clause 61" is Bill-stage only).
8. **New**: Section 115A's exact role in the no-PE royalty/FTS 10% rate — not independently cross-confirmed.
