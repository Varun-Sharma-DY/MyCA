# TDS on Rent — Section 194-I — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/tds_rent_194i/SOURCES.md`. Fills the gap `../special_high_value_transactions.md` (`PROC-TDS-004`) left open by treating 194-I as the "routine category" it cross-referenced without researching.

## ⚠️ The 194-I and 194-IB Thresholds Have Converged — Effective 1 April 2025

Section 194-I's threshold has historically been lower (in monthly-equivalent terms) than Section 194-IB's ₹50,000/month. **Finance Act 2025 raised Section 194-I's threshold from ₹2.4 lakh/year to ₹6 lakh/year (₹50,000/month), effective 1 April 2025.** The two provisions now share the **same** threshold, differing purely by **who the payer is**, not by how much rent triggers TDS at all.

## Legal Basis

**Income-tax Act, 1961 — Section 194-I** (current for AY 2026-27), as amended by the **Finance Act, 2025**.

## Rate Split by Asset Category (Current)

| Asset type | Rate |
|---|---|
| Plant, machinery, or equipment | **2%** |
| Land, building (incl. factory building), or furniture/fittings | **10%** |

## Threshold (Current)

**₹6,00,000/year (₹50,000/month)**, effective 1 April 2025 — raised from the historical ₹2,40,000/year.

## 194-I vs. 194-IB — Now Distinguished Only by Payer Category (Task-Required Distinction)

| | Section 194-I (this file) | Section 194-IB (`../special_high_value_transactions.md`) |
|---|---|---|
| Who pays | Businesses/companies; **individuals/HUFs who WERE subject to tax audit** in the preceding FY | Individuals/HUFs **NOT** liable to tax audit |
| Threshold | ₹50,000/month (post-1-April-2025) | ₹50,000/month |
| Rate | **2%/10% split** by asset type | **Flat 2%** regardless of asset type (per `../special_high_value_transactions.md`'s existing finding) |

**Since the thresholds converged, the only remaining functional differences are the payer's audit status and the rate structure (split-by-asset-type vs. flat).** MyCA's routing logic between these two provisions now depends entirely on the payer's own Section 44AB audit-liability status, not on any threshold comparison.

## Section 194-IC — Identified, Not Researched

A related provision covering TDS on payments under a Joint Development Agreement was identified alongside 194-IB in one source but **not independently researched** — flagged as an open question, outside this file's core scope.

## Dependencies on Other Procedures

- **TDS — Special Provisions & High-Value Transactions** (`../special_high_value_transactions.md`) — Section 194-IB, now threshold-aligned with this file's Section 194-I.
- **Tax Audit** (`../../income_tax/tax_audit.md`) — the Section 44AB audit-liability determination that routes a payer to 194-I vs. 194-IB.
- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the general Section 393 framework this file's rate/threshold currency update applies to.

## Professional Escalation

Per `CLAUDE.md` §13:
- Payer audit-liability determination for 194-I vs. 194-IB routing.
- Composite lease arrangements spanning both asset-rate categories.
- Section 194-IC (JDA payments) applicability.

## Sources

See `../../01_raw_sources/tds_tcs/tds_rent_194i/SOURCES.md` (10 sources: 4 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The rate split and the 1 April 2025 threshold increase are well-corroborated across multiple independent sources. No conflict logged.

## Open Questions

1. Section 194-IC (JDA payments) — identified, not researched.
2. Section 393 payment-code specifics for the 2% vs. 10% sub-categories.
3. The exact Finance Act 2025 clause/notification citation for the threshold increase.
4. Exemptions from Section 194-I (e.g., payments to government bodies).
