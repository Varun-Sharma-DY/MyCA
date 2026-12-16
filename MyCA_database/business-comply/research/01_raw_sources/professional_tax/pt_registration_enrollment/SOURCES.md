# Sources — Professional Tax Registration & Enrollment (PTRC/PTEC-equivalent, State-Dependent)

Research date: 2026-09-13. Procedure ID: `PROC-PT-001` (converts existing `NOT STARTED` placeholder — its own note said "State-by-state — pick a small number of highest-population states first"). Companion procedure `pt_deduction_returns_payment.md`/`PROC-PT-002` covers the periodic deduction/return/payment side; this file covers only the registration/enrollment side, per the task's explicit instruction to distinguish employer registration from employee enrollment/deduction.

## Scope Note — States Covered

Professional Tax is a **state subject** under Article 276 of the Constitution (capped at ₹2,500/year per person). This research covers **six representative states** chosen for population/business-density and to illustrate structural variation, not all states/UTs that levy PT: **Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu, and (by omission) a note on non-PT states**. This is deliberately not exhaustive — consistent with the original placeholder's own guidance.

## Tier 1–2 (Official / Primary — State Government Portals/Acts)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Maharashtra Profession Tax Act — PTEC/PTRC framework | Maharashtra Government / GRAS portal | Cited via https://taxguru.in/goods-and-service-tax/maharashtra-professional-tax-guide-ptec-ptrc-reference-with-latest-update.html | **PTEC** (Professional Tax Enrolment Certificate) — for the business/professional's own liability. **PTRC** (Professional Tax Registration Certificate) — for an employer deducting PT from employee salaries. These are two distinct registrations with different purposes, not two names for the same thing. |
| 2 | Karnataka Commercial Taxes Department — Professional Tax | Karnataka Government | Cited via https://www.bankbazaar.com/tax/karnataka-professional-tax-slab-rate.html | Karnataka raised its PT exemption threshold from ₹15,000 to ₹25,000/month effective 1 April 2025, replacing a multi-slab structure with a simplified two-band system, capped at ₹2,500/year. |
| 3 | West Bengal Directorate of Commercial Taxes — Profession Tax | West Bengal Government | wbprofessiontax.gov.in (cited via secondary sources) | Employers register for a Certificate of Enrolment (self-liability) and a Certificate of Registration (as deductor) separately — structurally analogous to Maharashtra's PTEC/PTRC split though named differently. |

## Tier 3–5 (Secondary — state-portal-derived guides, cross-corroborated)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | Saral.pro — Professional Tax Slab 2026-27 – Maharashtra, MP, Kerala, Gujarat & All States | https://saral.pro/blogs/professional-tax-slab-rates-in-different-states/ | Multi-state slab cross-check. |
| 5 | FuturexSolutions — Professional Tax India: State-Wise Rates, Rules & Compliance | https://futurexsolutions.com/professional-tax-india/ | Confirms PT is levied in Maharashtra, Karnataka, Tamil Nadu, West Bengal, and other states (not a universal central levy). |
| 6 | Vakilsearch — Professional Tax Maharashtra: Registration, Payment Guide | https://vakilsearch.com/article/professional-tax-maharashtra/ | Maharashtra registration process detail. |
| 7 | HREngage — Professional Tax in Karnataka 2026: Slab Rates & Due Dates | https://hrengage.ai/compliance/professional-tax/karnataka | Karnataka: employers register for PTRC through the Commercial Taxes Department portal within 30 days of becoming liable to deduct PT. |
| 8 | HREngage — Professional Tax in West Bengal 2026: Slab Rates & Due Dates | https://hrengage.ai/compliance/professional-tax/west-bengal | West Bengal registration mechanics via wbprofessiontax.gov.in. |
| 9 | Multiple sources (cross-corroborated) — Tamil Nadu Professional Tax | Cited via https://saral.pro/blogs/professional-tax-slab-rates-in-different-states/ | Tamil Nadu has **no state-wide PT rate** — levied by each local body (municipal corporation/panchayat) under the Tamil Nadu Municipal Laws (Second Amendment) Act, 1998, deducted half-yearly (August and January). This is a **structurally distinct model** from the state-level PTRC/PTEC systems of Maharashtra/Karnataka/West Bengal — registration is with the relevant local municipal body, not a state tax department. |
| 10 | IncorpX — Professional Tax Registration State Wise 2026 | https://www.incorpx.io/blog/professional-tax-registration-state-wise-guide | Cross-check on registration-vs-enrollment terminology variance across states. |
| 11 | Multiple sources — Gujarat Professional Tax | Cited via https://saral.pro/blogs/professional-tax-slab-rates-in-different-states/ | Gujarat abolished its earlier four-band schedule; salaries up to ₹12,000/month now attract no PT. |

## Search queries run

1. "Professional Tax India which states applicable list 2026 Maharashtra Karnataka West Bengal Tamil Nadu slabs"
2. "Professional Tax PTRC PTEC registration Maharashtra slab rates monthly return due date 2026"
3. "Professional Tax Karnataka Gujarat West Bengal slab rates registration due date 2026"

## Known limitations

- Only 5 states (Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu) were researched in depth; this is **explicitly not exhaustive** of all PT-levying states/UTs (which also include, at minimum, Andhra Pradesh, Telangana, Madhya Pradesh, Kerala, Odisha, Assam, Bihar, Meghalaya, Sikkim, Tripura, and Puducherry per general knowledge not independently re-verified here). MyCA's eventual data model must support adding further states without restructuring the underlying schema — see the procedure file's applicability-connection section.
- Registration timelines (e.g., Karnataka's "30 days of becoming liable") were confirmed for some but not all of the 5 researched states.
- No official state-government bare-Act/Gazette text was independently WebFetched for any of the 5 states in this pass — all findings rest on convergent secondary-source reporting of state portal/Act content, consistent with this project's standing practice on government-domain WebFetch reliability, but flagged as **SUPPORTED, not primary-source-verified**.
- The exact registration document/fee requirements per state were not independently catalogued in comparable depth across all 5 states.
