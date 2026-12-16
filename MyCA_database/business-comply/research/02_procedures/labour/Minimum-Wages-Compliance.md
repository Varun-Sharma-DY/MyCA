# Minimum Wages: Applicability, Wage Structure, Rates & Compliance

Built from `../../02_extracted_knowledge/labour/minimum_wages_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. ⚠️ Read `Labour-Codes-Transition-Status.md` (`PROC-LC-001`) first — minimum wages are especially state-dependent.

## Procedure Metadata

- **Procedure ID:** PROC-MW-001 (**new**)
- **Procedure name:** Minimum Wages — Applicability, Wage Structure, Rates & Compliance
- **Compliance category:** Labour
- **Authority:** Central Government (floor wage); State Governments (specific rates).

## WHAT / WHY

The continuous obligation to pay every employee at least the applicable minimum wage, which must itself be at least the (not-yet-notified) national floor wage.

## WHEN (Trigger)

Continuous — applies to every wage payment.

## WHAT INFORMATION IS REQUIRED

Employee state of work; skill category (unskilled/semi-skilled/skilled/highly skilled — four-tier classification confirmed 2026-09-15) and zone; applicable current state rate (representative sample only).

## WHAT DOCUMENTS ARE REQUIRED

Wage registers (see `Payment-of-Wages-Compliance.md`).

## HOW — Step-by-Step

1. Determine state(s) of employment and each employee's skill category.
2. Look up the current applicable state minimum-wage rate — a representative sample now exists for **9 states**: Maharashtra (₹12,962–₹15,766), Karnataka (₹19,319–₹31,114), Delhi (~₹20,000 unskilled), Tamil Nadu (₹13,823–₹14,743), Uttar Pradesh (₹11,313.65), West Bengal (₹11,500–₹12,500, range only), Gujarat (₹12,000–₹13,000, range only), Kerala (₹401/day), and Punjab (**⚠️ CONFLICTING — see below**); a full state table remains out of scope.
3. **Punjab requires special handling**: two comparable-tier sources give materially different unskilled-worker figures (₹9,907/month per a Tribune India news report vs. ₹11,389/month per an aggregator source) — a formal conflict has been logged at `../../05_conflicts_and_review/conflicts/punjab_minimum_wage_unskilled_rate.md`. Do not assert either figure as settled for a Punjab employer; treat as `REQUIRES VERIFICATION` until resolved against Punjab's own official gazette notification.
4. For VDA-linked states (confirmed for Maharashtra), account for the Basic+HRA+VDA composite wage, revised twice yearly (1 Jan/1 Jul).
5. Ensure wages paid meet or exceed that rate, itself constrained to be ≥ the national floor wage (once notified).
6. Track periodic state rate revisions.

## WHERE

State Labour Department (rate notifications); Central Government (floor wage, once notified).

## WHAT HAPPENS AFTER

Ongoing compliance monitoring; no periodic filing in itself (payment mechanics are `Payment-of-Wages-Compliance.md`'s domain).

## WHAT IF SOMETHING GOES WRONG

Minimum-wage-specific penalty structure not independently researched in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Multi-state rate-table management.
- Whether a specific employment category falls within the Code's reportedly universal scope.
- Sub-minimum-wage payment disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| State/skill-category rate lookup | PARTIALLY AUTOMATABLE for 9 sampled states | A representative table exists for Maharashtra/Karnataka/Delhi/Tamil Nadu/Uttar Pradesh/West Bengal/Gujarat/Kerala/Punjab; the remaining ~19 states/UTs require a dedicated, maintained, periodically-refreshed reference data source. |
| Punjab rate lookup | NOT AUTOMATABLE until the logged conflict resolves | Two conflicting figures exist (₹9,907 vs. ₹11,389); MyCA must not silently pick one — surface as `REQUIRES VERIFICATION` to the user until resolved against an official source. |
| VDA twice-yearly revision tracking | AUTOMATABLE for VDA-linked states | Confirmed for Maharashtra (1 Jan/1 Jul, CPI-linked); needs per-state confirmation elsewhere. |
| Floor-wage-vs-state-rate constraint check | AUTOMATABLE once both figures are known | Floor wage not yet notified. |

## MyCA Applicability Connection

### Applicability level

**State-and-skill-category-level**, structurally the most granular state-dependency yet encountered in this project — more granular than Professional Tax's state-level slabs, since minimum wages vary by skill category and sometimes by zone/district within a state too.

### Genuine gaps discovered

1. **A full state minimum-wage rate table still does not exist in this project** — a representative 9-state sample is now available, but building and maintaining a complete 28-state/8-UT table (given its scale and twice-yearly revision frequency) remains a major, dedicated future research/data-engineering task.
2. **The Basic+HRA+VDA composite-wage structure (confirmed for Maharashtra) may not generalize** to every state — MyCA should not assume a single flat-figure model applies everywhere.
3. **The floor-wage mechanism is a "watch for a future notification" fact** — MyCA needs a monitoring mechanism for when this is eventually notified, since it will then constrain every state's rates.
4. **The "universal scope" (scheduled-employment elimination) claim needs independent verification** before being used to justify covering employment categories previously excluded.
5. **Punjab's unskilled-worker rate is a formally logged, unresolved conflict** (`../../05_conflicts_and_review/conflicts/punjab_minimum_wage_unskilled_rate.md`) — the first genuine conflict encountered in this specific procedure; MyCA's rate-lookup data model needs a way to represent "conflicting sources, unresolved" distinctly from "not yet researched," so the UI can surface it rather than silently defaulting to one figure.
6. **West Bengal and Gujarat figures are ranges, not point values** — MyCA's rate-storage schema needs to tolerate a range (not just a single number) for states where sourcing hasn't narrowed to one confirmed figure.

## Sources

`../../01_raw_sources/labour/minimum_wages_compliance/SOURCES.md` (3 official/T1–T2, 23 secondary T3–T5; 26 total).

## Verification Status

**PARTIALLY VERIFIED.** This procedure now includes a representative 9-state rate sample (Maharashtra/Karnataka/Delhi/Tamil Nadu/Uttar Pradesh/West Bengal/Gujarat/Kerala/Punjab) but remains far short of a full state table — flagged prominently. **One conflict formally logged** (Punjab unskilled rate, 2026-09-16) — `REQUIRES VERIFICATION`, not resolved.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Code on Wages (Central) Rules 2026 notified 8 May 2026; Code operationalized 21 November 2025 (central sphere); state-sphere timing per `PROC-LC-001`.
