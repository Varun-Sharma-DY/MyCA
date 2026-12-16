# Income Tax: Charitable/Business Asset Transfers, Conversion & Succession Tax Implications — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/business_conversion_succession_exit_tax/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Scope Note — Sibling to Amalgamation/Demerger

This file is the sibling procedure to `../amalgamation_demerger_reorganisation.md`: that file covers **company-to-company reorganisation** (amalgamation/demerger under Section 2(1B)/2(19AA)); this file covers two distinct triggers not covered there — **entity-TYPE conversion** (proprietorship/firm succeeding into a company) and the **charitable-trust-specific exit tax** (Section 115TD) on ceasing to be charitable.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 47(xiii) (firm/LLP-to-company conversion exemption), Section 47(xiv) (proprietorship-to-company conversion exemption), Section 115TD (tax on accreted income, Chapter XII-EB, Sections 115TD-115TF).
- **Income-tax Act, 2025**: Section 47(xiii) → **Section 70(1)(zd)** (single-sourced, `REQUIRES VERIFICATION`); Section 115TD → **"Clause 352"** of the Bill only, not confirmed against the enacted Act — `REQUIRES VERIFICATION`.

## Section 47(xiii) — Firm/LLP-to-Company Conversion (Current, 1961 Act)

Exempts capital-asset transfers on a firm's (or LLP's) succession into a company from capital-gains tax, subject to **four cumulative conditions**:
1. All assets/liabilities of the firm relating to the business, immediately before succession, become the company's assets/liabilities.
2. All partners immediately before succession become shareholders of the company **in the same proportion** as their capital-account balances stood in the firm's books.
3. Partners receive **no consideration or benefit other than shares** in the company.
4. The partners' aggregate post-succession shareholding is **not less than 50% of total voting power**, for a minimum retention period (commonly cited as 5 years — `REQUIRES VERIFICATION`, not independently, freshly confirmed).

**Judicial note**: ITAT has upheld this exemption in partnership-to-company succession cases, and a broader-scope interpretation has been judicially confirmed in at least one tribunal ruling (source #7/#8).

## Section 47(xiv) — Sole-Proprietorship-to-Company Conversion (Current, 1961 Act)

A structurally parallel exemption to Section 47(xiii), introduced alongside it to promote corporatisation, with broadly similar conditions (asset/liability continuity, no non-share consideration, minimum shareholding retention). **Judicial clarification**: asset revaluation causing a sole proprietor to receive MORE shares than a strict book-value computation would suggest does **not** itself disqualify the exemption, since it isn't "consideration or benefit other than shares" (source #9).

## Section 115TD — Exit Tax on Accreted Income of Charitable Trusts (Current, 1961 Act)

Part of Chapter XII-EB (Sections 115TD-115TF), inserted by Finance Act 2016, effective 1 June 2016. Imposes tax on a charitable trust/institution's **accreted income** upon any of three triggering events:
1. **Conversion** into a form not eligible for Section 12AA/12AB registration.
2. **Merger** into an entity not having similar objects and not itself registered under 12AA/12AB (or approved under Section 10(23C)).
3. **Failure to transfer assets** to another specified charitable organisation within **12 months** of dissolution.

- **Rate**: **Maximum Marginal Rate (MMR)** on accreted income.
- **Accreted income**: aggregate fair value of total assets, reduced by liabilities, as on the specified triggering date — i.e., the economic benefit accumulated over the years while enjoying tax exemption, clawed back at exit.
- **Cross-reference**: this directly relates to `../itr_7.md`'s own Section 12AB registration-lifecycle documentation (Forms 10A/10AB/10AC) — a trust losing/converting away from that registration status is precisely what can trigger this exit tax.

## Dependencies on Other Procedures

- **Business Reorganisation — Amalgamation, Demerger & Succession** (`../amalgamation_demerger_reorganisation.md`) — the sibling company-to-company reorganisation framework; cross-referenced, not duplicated.
- **ITR-7 / Charitable Trusts** (`../itr_7.md`) — Section 12AB registration status is the direct trigger condition for Section 115TD's "conversion" event.
- **ITR-5** (`../itr_5.md`) — the predecessor firm's own filing obligations up to the point of Section 47(xiii) succession.
- **ITR-6** (`../itr_6.md`) — the resulting company's filing obligations from the point of succession/conversion onward.
- **GST domain** (conceptual cross-reference only, not re-researched) — a business conversion typically also requires GST-registration-continuity handling, a related but distinct compliance dimension.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 47(xiii)/(xiv) conversion — all four conditions must be simultaneously satisfied, and failure converts a tax-neutral succession into a fully taxable transfer.
- Any Section 115TD accreted-income computation and the underlying fair-valuation exercise.
- Any charitable trust considering conversion, merger, or dissolution — the exit-tax exposure should be assessed BEFORE the triggering event, not after.
- The minimum-shareholding-retention-period compliance tracking for Section 47(xiii)/(xiv).

## Sources

See `../../01_raw_sources/income_tax/business_conversion_succession_exit_tax/SOURCES.md` (17 sources: 4 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Section 47(xiii)/(xiv)'s conditions and Section 115TD's triggering-event taxonomy are well-corroborated, including judicial-interpretation cross-checks. Both new-Act mappings rest on limited sourcing (one single-sourced, one Bill-stage-only). No conflict logged.

## Open Questions

1. **Section 115TD's confirmed Income-tax Act 2025 successor section number** — Bill-stage "Clause 352" only, not confirmed against the enacted Act; the single highest-priority item in this file.
2. Section 47(xiii)'s new-Act mapping to "Section 70(1)(zd)" — single-sourced, not independently cross-verified.
3. The exact minimum post-conversion shareholding-retention period for Section 47(xiii)/(xiv) — commonly cited as 5 years but not independently, freshly confirmed.
4. Section 47(xiv)'s own complete, detailed condition list, independently itemized (currently documented only by structural analogy to 47(xiii)).
5. Whether Section 115TD's Maximum Marginal Rate figure has changed in recent Finance Acts.
