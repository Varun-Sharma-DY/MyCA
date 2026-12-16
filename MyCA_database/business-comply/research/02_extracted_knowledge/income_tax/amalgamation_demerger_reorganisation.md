# Income Tax: Business Reorganisation — Amalgamation, Demerger & Succession — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/amalgamation_demerger_reorganisation/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ Internal Inconsistency — New-Act Section Number Not Reconciled

Sources disagree on the Income-tax Act 2025's amalgamation/loss-carry-forward provision number: one cites **"Clause 116"** of the *Bill* (unconfirmed against the enacted Act), another independently states **"Section 65"**. **Not reconciled in this pass** — flagged as an internal inconsistency in secondary material per `CLAUDE.md` §7, not escalated to a formal conflict, since the two may describe different sub-aspects (definitions vs. operative loss-carry-forward mechanics) rather than genuinely contradicting each other on the same point.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 2(1B) (amalgamation definition), Section 2(19AA) (demerger definition), Section 2(19B) (resulting company), Section 47(vi)/(vib) (tax-neutral transfer exemption), Section 72A (loss/unabsorbed-depreciation carry-forward in amalgamation/demerger).
- **Income-tax Act, 2025**: successor numbering unresolved/inconsistent across sources ("Clause 116" Bill-stage vs. "Section 65" — see banner above); `REQUIRES VERIFICATION`.

## Definitions (Current, 1961 Act)

- **Amalgamation (Section 2(1B))**: the merger of one or more companies with another company, or the merger of two or more companies to form a new company — subject to specified statutory conditions.
- **Demerger (Section 2(19AA))**: the transfer, pursuant to a Companies Act scheme of arrangement, by a demerged company of one or more undertakings to a resulting company — subject to its own specified statutory conditions.
- **Resulting company (Section 2(19B))**: the entity that results from an amalgamation or demerger.

`REQUIRES VERIFICATION`: the complete, detailed statutory condition checklists for both definitions (asset/liability vesting specifics, shareholder-value-continuity thresholds, book-value-transfer requirements) were identified only at a general/summary level in this pass, not exhaustively catalogued — this is consequential, since failing the conditions converts a tax-neutral reorganisation into a fully taxable transfer.

## Section 47(vi)/(vib) — Tax-Neutral Treatment (Current, 1961 Act)

Where the Section 2(1B)/2(19AA) conditions are satisfied, capital-asset transfers pursuant to the amalgamation/demerger are **NOT regarded as a "transfer"** for capital-gains purposes — **no capital-gains tax** for the transferor company or its shareholders at the point of reorganisation itself. This is the central mechanism making genuine corporate reorganisations tax-neutral, structurally analogous to (but a distinct provision from) the Section 47(xiii)/(xiv) firm/proprietorship-to-company conversion exemptions documented in `../business_conversion_succession_exit_tax.md`.

## Section 72A — Loss & Unabsorbed-Depreciation Carry-Forward (Current, 1961 Act)

Permits the amalgamated/resulting company to carry forward and set off the **accumulated business losses and unabsorbed depreciation** of the amalgamating/demerged company — a materially valuable exception to the general Section 79 shareholding-continuity restriction already documented in `../losses_set_off_carry_forward.md` (which would otherwise block loss carry-forward on a change of control). For **demergers specifically (Section 72A(4))**, only losses/depreciation **directly relatable to the transferred undertaking** carry forward to the resulting company — not the demerged company's entire loss pool.

**⚠️ Finance Act 2025 rationalisation, not deeply researched**: Sections 72A/72AA were amended by the Finance Act 2025 — the specific substantive content of this rationalisation was identified as having occurred but not independently, deeply researched in this pass, flagged as a priority open item given its direct currency to AY 2026-27.

## Practical/Current Risk — Fast-Track Demergers

A genuinely current, practitioner-flagged risk: **fast-track merger/demerger schemes under Companies Act Section 233** (a simplified NCLT-bypass approval route) may not automatically satisfy all of Section 2(19AA)'s specific statutory conditions for tax-neutral demerger treatment. A reorganisation can be validly approved under corporate law via the fast-track route while still failing the SEPARATE tax-neutrality qualification under the Income-tax Act — a dual-compliance trap not previously documented anywhere in this project.

## Dependencies on Other Procedures

- **Losses — Set-Off, Carry-Forward & Return-Filing Conditions** (`../losses_set_off_carry_forward.md`) — Section 72A is a specific, valuable exception to that file's own Section 79 shareholding-continuity restriction.
- **Charitable/Business Asset Transfers, Conversion & Succession** (`../business_conversion_succession_exit_tax.md`) — the sibling procedure covering entity-TYPE conversion (proprietorship/firm→company) and charitable-trust exit tax, structurally analogous but legally distinct from company-to-company amalgamation/demerger.
- **Depreciation** (`../depreciation.md`) — unabsorbed depreciation is one of the two items Section 72A allows to carry forward; cross-referenced conceptually.
- **Slump Sale — Section 50B & Form 3CEA** (`../slump_sale_50b_form_3cea.md`) — a related but distinct business-transfer mechanism (a going-concern sale for lump-sum consideration), not itself an amalgamation/demerger.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any amalgamation/demerger — the statutory-condition compliance determination is genuinely complex and high-stakes (tax-neutral vs. fully taxable hinges on precise condition satisfaction).
- Fast-track (Companies Act Section 233) demerger schemes specifically, given the flagged dual-compliance trap.
- Section 72A loss/depreciation carry-forward computation, particularly the demerger-specific "directly relatable to the transferred undertaking" apportionment.
- Any transaction structuring decision where amalgamation/demerger is being considered specifically for its tax-neutral treatment.

## Sources

See `../../01_raw_sources/income_tax/amalgamation_demerger_reorganisation/SOURCES.md` (15 sources: 7 official/T1–T2, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The core definitions, tax-neutrality mechanism, and Section 72A loss-carry-forward framework are well-corroborated. **An internal inconsistency on the new-Act section number was flagged, not resolved.** No official incometaxindia.gov.in bare-Act page independently fetched. No formal conflict logged (the section-number inconsistency does not meet this project's bar for a formally logged conflict, per the reasoning in the banner above).

## Open Questions

1. **The confirmed Income-tax Act 2025 successor section number** for the amalgamation/loss-carry-forward provisions — "Clause 116" (Bill-stage) vs. "Section 65" not reconciled; the single highest-priority item in this file.
2. The complete, detailed statutory condition checklists for Section 2(1B)/2(19AA) qualification.
3. The specific substantive content of the Finance Act 2025 rationalisation of Sections 72A/72AA.
4. The precise current resolution of the fast-track-demerger-vs-tax-neutrality compliance gap.
5. Shareholder-level tax treatment of amalgamation-related share swaps, as distinct from the companies' own asset-transfer tax-neutrality.
