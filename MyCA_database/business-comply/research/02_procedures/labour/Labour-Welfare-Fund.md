# Labour Welfare Fund: Applicability, Registration, Contributions & Returns

Built from `../../02_extracted_knowledge/labour/labour_welfare_fund.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Not a Universal Obligation

LWF exists in only **16 of India's states/UTs** — it is entirely absent in Uttar Pradesh, Rajasthan, Bihar, Jharkhand, and others. Applicability must be checked per state before anything else.

## Procedure Metadata

- **Procedure ID:** PROC-LWF-001 (converts existing `NOT STARTED` placeholder)
- **Procedure name:** Labour Welfare Fund — Applicability, Registration, Contributions & Returns
- **Compliance category:** Labour (Shops & Establishments, Factories Act, Contract Labour Act, Apprentices Act, Labour Welfare Fund)
- **Authority:** State Labour Welfare Board (state-specific — no central authority).

## WHAT / WHY

A small, flat per-employee employer-and-employee contribution, remitted by the employer to a state Labour Welfare Board, funding worker-welfare activities — applicable in only 16 states/UTs.

## WHEN (Trigger)

Establishment in an LWF-applicable state crosses that state's employee-count threshold (commonly, but not universally confirmed at, 10 employees).

## WHAT INFORMATION IS REQUIRED

State of operation (gating field); employee headcount.

## WHAT DOCUMENTS ARE REQUIRED

Not independently, exhaustively researched (registers/returns beyond the contribution filing itself were not catalogued).

## HOW — Step-by-Step

1. Check whether the establishment's state is one of the 16 LWF-applicable states.
2. Determine the state's employee-count threshold.
3. Register with the State Labour Welfare Board via that state's own online portal (e.g., Tamil Nadu: labour.tn.gov.in) — **a separate registration is required per state**, even for one legal entity operating across states.
4. Deduct the employee contribution each cycle.
5. Remit employer + employee contributions together per the state's own cycle (monthly/half-yearly/annual — now confirmed for 12 of 16 states, see extracted-knowledge). **Kerala note**: rate/cycle differ by establishment type (₹50/month shops-commercial vs. ₹45/half-year other establishments) — the only researched state with this structural split.

## WHERE

State Labour Welfare Board's own online portal (state-specific — no single national portal).

## WHAT HAPPENS AFTER

Funds go to state-administered worker-welfare schemes; no individual employee credit/benefit tracking analogous to EPF/ESI was identified.

## WHAT IF SOMETHING GOES WRONG

**⚠️ PARTIALLY RESOLVED 2026-09-13**: a general penalty framework is confirmed — up to **₹5,000 per employee**, plus interest up to **25% per annum**, with prosecution exposure in some states. This is an aggregate secondary-source figure, **not independently attributed to any single named state's Act** — verify against the specific applicable state before relying on it for a precise penalty computation.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Confirming state-specific applicability, threshold, rate, and cycle before relying on any figure in this file for a jurisdiction beyond the 5 with confirmed rates.
- Any state with a recent rate/threshold change (Karnataka 2025, Maharashtra 2024) — verify currency before use.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| State-of-operation LWF-applicability check | AUTOMATABLE | Given a maintained 16-state applicability list (needs periodic refresh, since states can add/remove LWF). |
| Employee-count threshold test | AUTOMATABLE, but per-state threshold table is incomplete | Only Karnataka's 10-employee threshold (effective 7 January 2026) is confirmed with specificity. |
| Contribution computation | AUTOMATABLE for 12 of 16 states with confirmed rates | Only Chandigarh requires further research before automation (rate unconfirmed after 3 passes). Kerala requires an establishment-TYPE field (shops/commercial vs. other), not just a flat rate. |
| Registration-per-state tracking | AUTOMATABLE | Given a state-registration-status field per establishment location. |

## MyCA Applicability Connection

### Applicability level

**State-level**, structurally similar to Professional Tax's state-dependency but with a materially smaller footprint (16 states vs. PT's broader coverage) and flat per-employee amounts rather than wage-linked slabs.

### Genuine gaps discovered

1. **Only Chandigarh (of 16 LWF-applicable states) still has no researched rate data** after three expansion passes — MyCA should not present a precise LWF compliance amount for Chandigarh without further research. Kerala is now fully resolved but requires an establishment-type field, a genuinely new data requirement not needed for any other researched state.
2. **Registration is now confirmed as a per-state, per-portal process** — MyCA must track registration status independently for each state an establishment operates in, not as a single national flag.
3. **The confirmed penalty framework (₹5,000/employee, 25% p.a. interest) is an aggregate figure, not state-attributed** — treat as an approximate risk indicator, not a precise per-state computation, until reconciled against individual state Acts.
4. Cross-reference: the state-applicability-lookup pattern established here should share infrastructure with the Professional-Tax procedures' state-routing logic, even though the two lists of applicable states differ.

## Sources

`../../01_raw_sources/labour/labour_welfare_fund/SOURCES.md` (0 official/T1–T2, 17 secondary T3–T5; 17 total).

## Verification Status

**PARTIALLY VERIFIED.** The 16-state list and **12 of 16 states' rates** are SUPPORTED via cross-corroborated secondary sources; registration process and a general penalty framework are confirmed. No primary state-Act text fetched. **Chandigarh remains the sole unresolved rate gap after three research passes.** No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Karnataka threshold/rate revision effective 7 January 2026; Haryana rate revision effective 1 January 2026; Maharashtra rate increase (March 2024); West Bengal rate increase effective January 2024; Kerala rates as currently reported; Madhya Pradesh/Chhattisgarh/Andhra Pradesh/Odisha enactment confirmed from April 2026; other figures as currently reported in 2026-dated secondary guides.

## Expansion 2026-09-20 — Chandigarh candidate value (conflict logged); RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Chandigarh:** a search-extract (secondary, not opened) suggests ₹5 employee + ₹20 employer per month (effective 1 Apr 2025), 10+ employees, deadlines 15 October / 15 April — which conflicts with the "monthly cycle" recorded above. UNRESOLVED; logged in `../../05_conflicts_and_review/conflicts/chandigarh_lwf_rate_and_cycle.md`. Do not encode. LWF remains a state-only obligation; no central rule. The penalty framework (₹5,000/employee, interest up to 25% p.a.) remains an aggregate secondary figure not tied to any state's Act. Primary state LWF Acts were not opened in this pass.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** state of each establishment; employee headcount per establishment; establishment type (Kerala); month/half-year; registration status per state.
**CONDITIONS:** IF state not among the 16 LWF states → no LWF obligation (list must be maintained; e.g., absent in UP, Rajasthan, Bihar, Jharkhand per this file). IF state in list AND headcount ≥ state threshold (Karnataka 10 from 7 Jan 2026 confirmed; others unconfirmed) → registration with that state's Board (separate per state). IF Kerala → rate depends on shops/commercial (₹50/month) vs other (₹45/half-year). Cycle per state: monthly/half-yearly/annual (12 of 16 confirmed).
**OUTPUTS:** LWF applicable (Y/N by state); registration required; contribution amount (12 states); cycle and due date; escalation for Chandigarh/unconfirmed states and recent rate changes (Karnataka 2025, Maharashtra 2024).

### Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding? |
|---|---|---|---|---|
| Work-states and headcount per state/establishment | Threshold per state | LWF, SE, PT | State-specific | Yes |
| Establishment type (shop/commercial vs other) | Kerala rate | LWF | State-specific (Kerala) | Later |
| LWF registration per state (numbers, dates) | Per-state tracking | LWF | State-specific | Yes |
| Which staff are counted (managerial/excluded) | Some states' coverage definitions | LWF | State-specific | Later (unresearched) |
