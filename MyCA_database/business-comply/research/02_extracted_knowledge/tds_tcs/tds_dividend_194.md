# Income Tax TDS on Dividend (Section 194) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_dividend_194/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md`, which did not previously cover Section 194.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 194 — TDS on dividend paid by an Indian company to a resident.
- **Income-tax Act, 2025**: **Section 393** (confirmed consolidation, consistent with the entire 194-series pattern) — specific payment code/serial number `REQUIRES VERIFICATION`.

## Core Rule (Current)

An Indian company paying dividend to a **resident** deducts TDS at **10%** where the **aggregate dividend paid to that recipient in the financial year exceeds ₹10,000**. **Budget 2025 raised this threshold from ₹5,000 to ₹10,000**, effective FY 2025-26 — a recent, currently-applicable rate/threshold change directly relevant to any dividend-paying company or dividend-receiving individual MyCA's users represent.

## Deduction Timing (Current)

TDS is deducted at the time of payment/credit of dividend to the recipient — consistent with the general Section 393 timing principle already documented in `../tds_deductor_compliance.md`.

## Distinguishing Section 194 from Adjacent Provisions (Task-Required)

| Provision | Covers |
|---|---|
| **Section 194 (this file)** | Dividend paid by an Indian company to a resident |
| Section 194A (`../tds_deductor_compliance.md`) | Interest **other than** interest on securities |
| Section 193 (`../tds_interest_securities.md`, researched in this same task) | Interest **on securities** specifically |

These three are commonly confused given their numeric proximity and shared "passive-income payment" character — MyCA should treat them as three distinct categories with distinct thresholds/rates, not a single "investment income TDS" bucket.

## No-PAN Escalation (Cross-Referenced, Not Independently Re-Derived)

Section 194 dividend payments are presumed subject to the same general Section 397(2)/206AA no-PAN 20%-floor rule already documented in `../interest_penalties_defaults.md`, applicable across TDS categories generally — **not independently, separately confirmed for dividend specifically** in this pass, flagged as an assumption pending verification.

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework this file's dividend-specific category sits within.
- **TDS on Interest on Securities** (`../tds_interest_securities.md`, researched in this same task) — the closely adjacent, easily-confused provision.
- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — the general no-PAN escalation and default-consequence framework.
- **ITR-1/2/3/4** (`../../income_tax/itr_1_2_3_4.md`) — dividend income and its TDS credit feed into the recipient's own return.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any dispute over whether a specific distribution qualifies as "dividend" for Section 194 purposes (e.g., deemed dividend under Section 2(22)).
- Cross-border dividend payments (which instead fall under Section 195/393(2), `../tds_non_resident_195.md`, not this resident-focused provision).

## Sources

See `../../01_raw_sources/tds_tcs/tds_dividend_194/SOURCES.md` (8 sources: 4 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The ₹10,000 threshold (raised from ₹5,000 via Budget 2025) and the 10% rate are well-corroborated. The Section 393 consolidation is confirmed at the general level; the specific payment code is not. No conflict logged.

## Open Questions

1. The specific Section 393 payment code/serial number for dividend TDS.
2. Whether the ₹10,000 threshold applies per-payer-company or in aggregate across all dividend-paying companies for a given recipient.
3. Section 194's exemption list (e.g., dividends to LIC/GIC/insurers, or paid in specified non-cash forms).
4. The Section 397(2)/206AA no-PAN escalation's specific applicability to dividend payments (assumed, not independently confirmed).
