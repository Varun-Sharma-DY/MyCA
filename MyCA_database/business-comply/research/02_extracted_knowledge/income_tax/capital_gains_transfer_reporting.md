# Capital Gains, Transfer of Assets & Reporting — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/capital_gains_transfer_reporting/SOURCES.md`. **New procedure, `PROC-ITAX-014`**. ⚠️ Read `depreciation.md` (`PROC-ITAX-012`) first for the depreciable-asset/block-of-assets overlap (Section 50).

## Legal Basis

Income-tax Act, 1961 — Sections 45 (basic charge), 48 (computation), 50 (depreciable assets), 50B (slump sale), 50C (stamp-duty-value deeming rule), 54/54B/54D/54EC/54F (reinvestment exemptions), 55 (cost of acquisition), 55A (valuation), 111A/112/112A (special rates), 2(47) (definition of transfer). Income-tax Act, 2025 — **only broad range clusters confirmed**: reinvestment exemptions now clustered around new **Sections 85-88**; the general capital-gains chapter uses new clauses in the **Sections 196-203** range. **Exact individual section numbers for the majority of provisions named above are NOT confirmed** — the single largest gap in this procedure.

## Applicability

Any person (individual, HUF, firm, company) transferring a capital asset — securities, immovable property, business undertakings (slump sale), or other property — during the tax year.

## Current Rates (Tax Year 2026-27)

| Category | Rate | Note |
|---|---|---|
| LTCG — listed equity/equity mutual funds (111A/112A-successor) | **12.5%** on gains above **₹1.25 lakh** | |
| LTCG — most other long-term assets | **12.5%, generally WITHOUT indexation** | Reflects a general policy shift toward flat rates. |
| STCG — listed equity/equity mutual funds (111A-successor) | **20%** | **Raised from 15%.** |
| **Transitional carve-out** — resident individuals/HUFs, land/building acquired **before 23 July 2024** | Taxpayer's choice: **12.5% without indexation OR 20% with indexation**, whichever gives the lower tax | **A genuine, still-current exception to the "indexation removed" narrative — must not be flattened into a blanket statement that indexation no longer applies anywhere.** |

## Reinvestment Exemptions (Sections 54/54B/54D/54EC/54F)

Exemptions available on reinvesting capital-gains proceeds into a new residential property (54/54F), agricultural land (54B), land/building for industrial undertaking relocation (54D), or specified bonds (54EC). One source states these exemptions apply **up to ₹10 crore** if reinvested — **not independently cross-verified against a second source**, `REQUIRES VERIFICATION`.

## Loss Set-Off

**Short-term capital loss** may be set off against **both STCG and LTCG**. **Long-term capital loss** may be set off **only against LTCG** — a structurally asymmetric rule with real planning consequences.

## Not Independently Researched in Depth (Named But Unexplored)

- **Section 50 (depreciable assets)**: capital gains on transfer of a depreciable asset are always treated as short-term, regardless of holding period — a well-known general rule not independently re-confirmed with a fresh citation in this pass; cross-reference `depreciation.md`.
- **Section 50B (slump sale)**: computation mechanics for a business-undertaking transfer as a going concern for a lump-sum consideration — entirely unresearched in this pass beyond naming its existence.
- **Section 50C**: the stamp-duty-value deeming rule for immovable property transfers (full value of consideration deemed to be at least the stamp-duty value) — entirely unresearched beyond naming its existence.
- **Section 55/55A**: cost-of-acquisition determination (including the "fair market value as on 1 April 2001" indexed-cost-of-acquisition mechanic historically used) and valuation-officer reference mechanics — entirely unresearched.
- **Section 2(47)**: the definition of "transfer" itself (including deemed-transfer scenarios) — entirely unresearched.

## Trigger

Any transfer of a capital asset during the tax year.

## Frequency

Per transaction; reported annually via the taxpayer's ITR.

## Deadline

Same as the taxpayer's general ITR filing deadline — cross-reference `ITR-1-2-3-4.md`/`ITR-5.md`/`ITR-6.md`, not independently re-derived.

## Prerequisites

Determination of asset holding period (to classify short-term vs. long-term), cost of acquisition/improvement, and full value of consideration.

## Required Information

Asset category, acquisition date/cost, transfer date/consideration, any reinvestment claimed under Sections 54/54B/54D/54EC/54F.

## Required Documents

Sale/purchase deeds or contract notes, valuation reports (where Section 50C/55A applies), proof of reinvestment for exemption claims.

## Calculations

Capital gain = Full value of consideration − (cost of acquisition + cost of improvement + transfer expenses), with the indexation election available only in the narrow transitional carve-out described above. Full computation mechanics for Sections 50/50B/50C were not independently researched.

## Step-by-Step Procedure

1. Determine whether the asset transferred is short-term or long-term (holding-period test — exact current thresholds per asset class not independently re-confirmed in this pass).
2. Compute the gain: consideration minus cost (with the indexation election only for the transitional land/building carve-out).
3. Apply the applicable rate (12.5% LTCG generally; 20% STCG for listed equity/equity MF; 12.5% LTCG for listed equity/equity MF above ₹1.25 lakh).
4. Claim any available reinvestment exemption (54/54B/54D/54EC/54F).
5. Apply loss set-off rules (short-term loss vs. both STCG/LTCG; long-term loss vs. LTCG only).
6. Report via the applicable ITR form's capital-gains schedule (cross-reference `ITR-1-2-3-4.md`/`ITR-6.md`, not re-derived here).

## Exceptions

The transitional land/building indexation carve-out (above) is the only exception independently confirmed in this pass.

## Corrections

Not independently researched — cross-reference the general Rectification procedure (`PROC-ITAX-018`) for the general mechanism, not a capital-gains-specific one.

## Consequences

Not independently researched — cross-reference the general Penalties/Interest procedure (`PROC-ITAX-020`).

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any slump sale (Section 50B) — inherently a complex corporate-restructuring transaction.
- Any Section 50C stamp-duty-value dispute (where the transaction value differs materially from stamp-duty value).
- Determining the correct exemption chain (54 vs. 54F vs. 54EC) for a specific reinvestment scenario.
- Any transaction involving the transitional indexation-election carve-out, given the two-way computation required to determine which option is lower.

## Sources

`../../01_raw_sources/income_tax/capital_gains_transfer_reporting/SOURCES.md` (0 official Tier 1-2, 8 secondary T4-T5; 8 total).

## Verification Status

**PARTIALLY VERIFIED.** Current LTCG/STCG rates (12.5%/20%) and the transitional land/building carve-out are corroborated across multiple sources (SUPPORTED). The Income-tax Act 2025 section-by-section mapping is almost entirely unconfirmed (REQUIRES VERIFICATION) — only broad range clusters are known. Sections 50/50B/50C/55/55A/2(47) mechanics are entirely unresearched beyond naming their existence. No conflict logged.

## Open Questions

1. Exact Income-tax Act 2025 section numbers for 45, 48, 50, 50B, 50C, 54/54B/54D/54EC/54F individually, 55, 55A, and 2(47) — only broad range clusters (85-88, 196-203) are known.
2. Section 50B slump-sale computation mechanics — entirely unresearched.
3. Section 50C stamp-duty-value deeming-rule mechanics — entirely unresearched.
4. The ₹10 crore reinvestment-exemption cap claim — single-sourced.
5. The Section 87A rebate's interaction with special-rate capital-gains income (a "trap" flagged by one source, not investigated).
6. Whether indexation is available for any asset class beyond the pre-23-July-2024 land/building carve-out.
7. Current holding-period thresholds per asset class (equity vs. immovable property vs. unlisted shares, etc.) — not independently re-confirmed in this pass.
8. Reporting-schedule mechanics (ITR Schedule CG's current structure) — cross-reference only, not independently researched here.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Rates cited as applicable for Tax Year 2026-27 under the Income-tax Act 2025.
