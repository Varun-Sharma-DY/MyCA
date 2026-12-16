# Income Tax Tax Collected at Source (TCS) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tcs_compliance/SOURCES.md`. Governing-law context cross-referenced from `../../income_tax/advance_tax.md`.

## ⚠️ Income Tax TCS Is Not GST TCS

Fully distinguished in the sources file — restated here as the central caution: **Income Tax TCS** (Section 394, Income-tax Act) and **GST TCS** (Section 52, CGST Act, already researched at `../../gst/eco_compliance.md`) are entirely separate statutory regimes with different collector populations, rates, and credit destinations. A business can be a collector under both simultaneously, for different transactions, but they must never be conflated when explaining obligations to a user.

## Legal Basis

- **Income-tax Act, 2025 — Section 394** (TCS, successor to Section 206C, all sub-provisions consolidated), effective 1 April 2026.
- **Finance Act, 2025** — repealed Section 206C(1H) (sale-of-goods TCS) effective **1 April 2025**; raised the LRS TCS threshold from ₹7 lakh to ₹10 lakh.
- **Finance Act, 2026** — reduced LRS education/medical TCS from 5% to 2%; moved overseas tour packages to a flat 2% from the first rupee; rationalized several goods categories (alcohol, scrap, minerals) to 2%.

## ⚠️ REPEALED — Sale of Goods TCS (Old Section 206C(1H))

**Effective 1 April 2025** (before the Income-tax Act 2025 itself even took effect), the **0.1% TCS on sale-of-goods consideration exceeding ₹50 lakh** (old Section 206C(1H)) was **withdrawn** by the Finance Act 2025. **This provision is now historical and does not apply to any current transaction.** This is the single most important current-vs-repealed distinction for MyCA to encode correctly — a business that continues to collect this TCS out of habit, or a MyCA implementation that continues to model it as active, would both be incorrect.

## Current TCS Categories — Business-Relevant Subset (Task-Scoped)

| Category | Rate | Threshold | Notes |
|---|---|---|---|
| **Motor vehicle sale** | **1%** | Sale consideration **exceeding ₹10 lakh** per transaction | Confirmed unchanged. |
| **Alcoholic liquor, scrap, minerals** | **2%** (raised) | — | Rate-rationalization change, Finance Act 2026. |
| **Tendu leaves** | **2%** (reduced) | — | Rate-rationalization change, Finance Act 2026 — moving toward a uniform 2% across several commodity categories. |
| **LRS remittances — education/medical purposes** | **2%** (reduced from 5%) | Cumulative threshold **₹10 lakh** across **all** LRS remittance types in the Tax Year | Effective 1 April 2026 — a major, current rate cut. |
| **LRS remittances — education loan-funded** | **0%** | — | Confirmed continuing exemption regardless of amount. |
| **LRS remittances — overseas tour packages** | **Flat 2%, from the first rupee** | **No threshold** | A structural simplification — previously a tiered/higher-rate structure; now uniform. |
| **LRS remittances — other purposes** | **20%** | Only on the amount **exceeding ₹10 lakh** | The residual/general LRS category. |
| **Sale of goods (general, >₹50 lakh)** | **REPEALED** | N/A | See above — do not apply. |

**Cumulative-threshold mechanic (LRS specifically)**: the ₹10 lakh threshold applies **across all LRS remittance types combined** for an individual in a Tax Year, not per-category — e.g., ₹2 lakh medical + ₹5 lakh tour package + ₹4 lakh education = ₹11 lakh cumulative, exceeding the threshold even though no single category alone did.

## Applicability — Who Collects

Income Tax TCS collectors include: sellers of specified goods (motor vehicles above threshold, and the rate-rationalized commodity categories), **authorized dealers** handling foreign remittances under LRS (typically banks, cross-referenced as an RBI/FEMA-adjacent external-dependency pattern already established in this project's GST-domain export/SEZ research), and tour operators selling overseas tour packages. **Not limited to e-commerce operators** — a structurally different collector population from GST TCS's ECO-only scope.

## Section-Wise Collection Triggers, Timing, TAN/Payment

- **Trigger**: the specific transaction type (sale of a listed good above threshold, receipt of a covered remittance/tour-package payment) occurring.
- **TAN requirement**: collectors require a TAN, the same registration category used for TDS deductors (cross-referenced to `../tds_deductor_compliance.md`'s Section 397(1) findings) — TCS and TDS share the same TAN infrastructure.
- **Payment/deposit**: **⚠️ Resolved 2026-09-16** — confirmed as the **7th day of the following month** via challan (same-day if via book entry), identical in structure to the general TDS deposit deadline (`../tds_deductor_compliance.md`), not merely assumed.
- **Returns**: **Form 143** (successor to Form 27EQ), quarterly — cross-referenced in full to `../tds_returns_certificates.md`, not duplicated.
- **Certificates**: **⚠️ Resolved 2026-09-16** — **Form 27D is renamed Form 133** under the Income-tax Act 2025, effective Tax Year 2026-27 onward, generated/downloaded exclusively via TRACES.

## Consequences

Cross-referenced in full to the general TDS-consequence framework already documented in `../tds_deductor_compliance.md` and `../tds_returns_certificates.md` — interest for late deposit, late-filing fee for the quarterly return, and certificate-issuance penalties follow the same general structural pattern, not independently re-derived here.

## Dependencies on Other Procedures

- **GST ECO Compliance** (`../../gst/eco_compliance.md`) — the parallel, entirely distinct GST TCS mechanism, explicitly not to be conflated.
- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — shared TAN infrastructure.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — Form 143 quarterly return and certificate mechanics.
- **Self-Assessment Tax** (`../../income_tax/self_assessment_tax.md`) — TCS collected feeds into the payer's own final-liability computation as a credit, alongside TDS.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any business still collecting TCS under the repealed Section 206C(1H) sale-of-goods provision — an active compliance error requiring immediate correction.
- Cumulative LRS-threshold tracking across multiple remittance types/purposes for the same individual.
- Cross-border remittance structuring involving education loans (0% rate) vs. other purposes.

## Sources

See `../../01_raw_sources/tds_tcs/tcs_compliance/SOURCES.md` (25 sources: 8 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 206C(1H) repeal, the LRS threshold/rate changes, the motor-vehicle/commodity rates, the deposit deadline, and the Form 27D→133 renumbering are all well-corroborated. No conflict logged.

## Open Questions

1. The complete current rate/threshold table for every Section 394 category beyond the business-relevant subset catalogued here (timber, forest produce, parking/toll/mining/quarrying contracts — themselves already catalogued in `../tcs_special_transactions.md`).
2. ~~TCS-specific deposit deadline.~~ **RESOLVED 2026-09-16 — 7th of the following month (challan) / same-day (book entry).**
3. ~~The specific current form number for the TCS certificate.~~ **RESOLVED 2026-09-16 — Form 133 (successor to Form 27D).**
4. Whether any additional e-commerce-adjacent Income Tax TCS provision exists distinct from the already-researched GST TCS — **remains open; no such provision was found in this pass either, treated as a non-finding rather than a confirmed absence.**
