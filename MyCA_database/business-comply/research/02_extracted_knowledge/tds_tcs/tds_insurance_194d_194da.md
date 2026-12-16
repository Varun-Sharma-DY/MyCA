# Income Tax TDS on Insurance Commission & Life Insurance Policy Payouts (Sections 194D/194DA) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_insurance_194d_194da/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 194D (insurance commission), Section 194DA (life insurance policy payout).
- **Income-tax Act, 2025**: **Section 393(1)** (confirmed successor to Section 194D; 194DA assumed same family, not independently confirmed).

## Section 194D — Insurance Commission (Current)

| Fact | Current figure | Effective date |
|---|---|---|
| Rate | **2%** (reduced from 5%) | 1 April 2025 |
| Threshold | **₹20,000** (raised from ₹15,000) | 1 April 2025 |

Applies to commission/brokerage payments made to a resident insurance agent or intermediary. **Two distinct favorable changes (rate cut and threshold increase) both took effect on the same date (1 April 2025)** — a notable compliance-relief bundling worth flagging to users who may only be aware of one of the two changes.

## Section 194DA — Life Insurance Policy Payout (Current)

| Fact | Current figure | Effective date |
|---|---|---|
| Rate | **2%** (reduced from 5%) | 1 October 2024 |

Applies to the **taxable portion** of a payout to a resident policyholder — i.e., TDS is levied only on the sum exceeding what is exempt under **Section 10(10D)** (the general life-insurance-maturity exemption provision). **The precise Section 10(10D) exemption boundary itself was not independently, deeply researched in this pass** — a materially important gap, since it determines Section 194DA's entire taxable base, not merely its rate.

## Why These Two Are Grouped Together (Task-Required Rationale)

Both concern payments within the insurance ecosystem but target **different parties in different roles**: 194D taxes commission earned by an **agent/intermediary** (income from services rendered), while 194DA taxes the **policyholder's own payout** (a return-of/return-on-investment characterization, subject to the 10(10D) exemption carve-out). They share a rate (2%, following their respective 2024/2025 rate cuts) but are otherwise structurally distinct — grouped in one procedure for domain-adjacency (insurance-sector TDS) rather than because they share a computation model.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393(1) framework this file's insurance-specific categories sit within.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — the general no-PAN escalation and default-consequence framework, presumed applicable but not independently re-confirmed for these provisions.
- **ITR-1/2/3/4** (`../../income_tax/itr_1_2_3_4.md`) — the Section 10(10D) exemption computation ultimately feeds into the policyholder's own return, an out-of-scope adjacent topic not duplicated here per `CLAUDE.md` §16.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining the exact taxable (non-exempt) portion of a life insurance payout under Section 10(10D) for Section 194DA purposes.
- Any insurance-agent commission-structuring question affecting Section 194D applicability.

## Sources

See `../../01_raw_sources/tds_tcs/tds_insurance_194d_194da/SOURCES.md` (8 sources: 5 official/T1–T2, 3 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Section 194D's rate/threshold changes and its Section 393(1) mapping are well-corroborated. Section 194DA's own distinct Section 393 mapping and the Section 10(10D) exemption boundary were not independently confirmed. No conflict logged.

## Open Questions

1. **The Section 10(10D) exemption boundary** determining Section 194DA's taxable base — the single highest-priority item in this file.
2. Section 194DA's own distinct Section 393 serial number/payment code.
3. Section 194D's ₹20,000 threshold basis (per-policy, per-agent-aggregate, or per-payment).
4. The specific Section 393(1) serial number/payment code for Section 194D itself.
