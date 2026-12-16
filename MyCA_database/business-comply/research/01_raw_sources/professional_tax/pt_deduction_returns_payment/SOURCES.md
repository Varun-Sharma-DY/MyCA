# Sources — Professional Tax Deduction, Periodic Returns & Payment (State-Dependent)

Research date: 2026-09-13. Procedure ID: `PROC-PT-002` (converts existing `NOT STARTED` placeholder). Governing-law/state-list context cross-referenced from `../pt_registration_enrollment/SOURCES.md`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Maharashtra Profession Tax — PTEC/PTRC slab and return-filing rules | Maharashtra Government | Cited via https://taxguru.in/goods-and-service-tax/maharashtra-professional-tax-guide-ptec-ptrc-reference-with-latest-update.html | Slabs (FY2025-26, gender-based): men from ₹7,500/month; women exempt up to ₹25,000/month; annual cap ₹2,500 (₹200 × 11 months + ₹300 in February). PTEC: flat ₹2,500/year, no return required, only annual payment. PTRC: monthly or annual return depending on prior-year liability (>₹50,000 triggers monthly filing from the *next* FY). Post-February-2026 due dates: PTEC by 15 June; PTRC monthly by 15th of the following month; PTRC annual by 15 March. |
| 2 | Karnataka Commercial Taxes Department — PT return filing | Karnataka Government | Cited via https://www.bankbazaar.com/tax/karnataka-professional-tax-slab-rate.html | Employees ≥₹25,000/month gross: ₹200/month PT (effective July 2026 reference point); below ₹25,000: exempt. Annual cap ₹2,400. Employer due date: 20th of the following month. |
| 3 | West Bengal Directorate of Commercial Taxes | West Bengal Government | wbprofessiontax.gov.in (cited via secondary sources) | Slabs: exempt up to ₹10,000/month, rising across 4 bands to ₹200/month above ₹40,001; annual cap ₹2,400. Employer payment due **31 July** for the full financial year (an annual, not monthly, employer payment cycle — structurally different from Maharashtra/Karnataka's monthly cycle). |

## Tier 3–5 (Secondary)

| # | Source | URL | Used for |
|---|---|---|---|
| 4 | CalcGuru — Professional Tax Maharashtra 2026-27: Slab, PTEC & Interest | https://calcguru.in/professional-tax-maharashtra/ | Maharashtra penalty structure: ₹1,000 per late return + 1.25% interest per month + 10% penalty on unpaid tax. |
| 5 | ANBCA — Professional Tax return For FY 2025-26 Due date, Penalty | https://anbca.com/professional-tax-return-filing-pt/ | Cross-check on Maharashtra penalty figures. |
| 6 | Saral.pro — Professional Tax Slab 2026-27 – Maharashtra, MP, Kerala, Gujarat & All States | https://saral.pro/blogs/professional-tax-slab-rates-in-different-states/ | Gujarat: due date 15th of the following month; salaries up to ₹12,000/month attract no PT following the abolition of the old 4-band schedule. |
| 7 | Multiple sources — Tamil Nadu local-body PT | Cited via https://saral.pro/blogs/professional-tax-slab-rates-in-different-states/ | Tamil Nadu: **half-yearly** deduction (August and January) — a structurally distinct cycle from every other researched state's monthly or annual cycle. |
| 8 | HREngage — Professional Tax in Karnataka 2026 | https://hrengage.ai/compliance/professional-tax/karnataka | Cross-check on Karnataka's 20th-of-month due date and two-band structure. |
| 9 | HREngage — Professional Tax in West Bengal 2026 | https://hrengage.ai/compliance/professional-tax/west-bengal | Cross-check on West Bengal's slab/due-date structure. |

## Search queries run

1. "Professional Tax PTRC PTEC registration Maharashtra slab rates monthly return due date 2026" (shared with `PROC-PT-001`)
2. "Professional Tax Karnataka Gujarat West Bengal slab rates registration due date 2026" (shared with `PROC-PT-001`)

## Known limitations

- **Filing frequency varies structurally by state** (Maharashtra: monthly or annual depending on prior-year liability; Karnataka: monthly; West Bengal: annual employer payment; Tamil Nadu: half-yearly) — this is confirmed as genuine cross-state variation, not a research inconsistency, and MyCA's data model must accommodate all four patterns rather than assuming one universal cycle.
- Penalty/interest figures were confirmed in detail only for Maharashtra (₹1,000/late return + 1.25%/month interest + 10% penalty on unpaid tax); Karnataka, West Bengal, Gujarat, and Tamil Nadu penalty structures were **not independently researched to the same depth** — flagged as REQUIRES VERIFICATION rather than assumed identical to Maharashtra's.
- No official state bare-Act/notification text was independently WebFetched for any state in this pass (same limitation as the companion registration procedure).
- Annual renewal requirements beyond PTEC's flat annual payment were not independently confirmed for the other researched states.
