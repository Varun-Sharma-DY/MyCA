# TDS/TCS, Advance Tax & Return Reconciliation for Non-Residents — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/nr_tds_tcs_advance_tax_return_reconciliation/SOURCES.md`. **New cross-cutting synthesis procedure, `PROC-ITAX-029`** — follows the `PROC-LC-001`/`PROC-PAYROLL-002`/`PROC-LREG-001` consolidation pattern. ⚠️ Read `tds_non_resident_195.md`, `tds_nri_passive_income_196a_196d.md`, `international_tax_dtaa_transfer_pricing.md`, and `foreign_assets_schedule_fa_ftc.md` first — this file synthesizes their INTERACTION, not their individual mechanics.

## Legal Basis

Cross-cutting: Section 195 (general NR withholding, `PROC-TDS-006`), Sections 196A-D (specific NR passive-income withholding, `PROC-TDS-022`), Rule 37BB (Forms 15CA/15CB, now **Forms 145/146**), Section 195's TRACES/Form 26AS/16A general infrastructure (`PROC-TDS-001`), Form 13 (lower/nil deduction certificate), and the general ITR routing framework (`ITR-1-2-3-4.md`).

## The Non-Resident Compliance Chain — Four Layers

| Layer | Mechanism | Cross-reference |
|---|---|---|
| 1. Withholding at source | Section 195 (general) or 196A-D (specific categories) | `PROC-TDS-006`, `PROC-TDS-022` |
| 2. Remittance certification | **Form 15CA/145** (remitter's self-declaration) + **Form 15CB/146** (CA certificate, mandatory above ₹5 lakh aggregate taxable payment/FY) | New in this procedure |
| 3. Relief at source | DTAA treaty rate via TRC + **Form 41** (successor to Form 10F); or Form 13 lower/nil deduction certificate | `PROC-ITAX-016` |
| 4. Return filing & reconciliation | ITR-2 (capital gains/house property/other sources) or ITR-3 (business/professional income); Form 26AS-vs-Form 16A reconciliation; FTC via Form 67/44 if foreign tax also paid | `ITR-1-2-3-4.md`, `PROC-ITAX-028` |

## ⚠️ Central Finding: Form 15CA/15CB Renamed Form 145/146

**Form 15CA (remitter's self-declaration) → Form 145. Form 15CB (CA certificate) → Form 146**, effective **1 April 2026** under the Income-tax Rules 2026. **Form 15CB/146's CA-certification requirement is specifically triggered when the aggregate TAXABLE payment to a non-resident/foreign company exceeds ₹5 lakh in a financial year** — below this threshold, only the self-declaration (Form 15CA/145) applies, without the CA layer.

## ⚠️ Expansion 2026-09-16 — Form 15CC's Role RESOLVED & Exact Rule 37BB New Categories

**Form 15CC (current)**: a **quarterly statement filed by the AUTHORISED DEALER (the remitting bank)**, not the remitter itself — reporting the aggregate remittances it processed during the quarter, filed electronically within **15 days of quarter-end**. This is a distinct, bank-side AGGREGATE reporting layer, additional to (not a substitute for) the remitter's own per-transaction Form 145/146 filings. `REQUIRES VERIFICATION`: Form 15CC's own Income-tax Act 2025 successor form number (whether it follows the same 130s-series renumbering pattern as 145/146) was not independently researched.

**Rule 37BB's exact 5 newly-added exemption categories** (bringing the total from 28 to 33): (1) advance payments against imports; (2) payment towards import settlement of invoice; (3) imports by diplomatic missions; (4) intermediary trade; (5) imports below ₹5 lakh — a materially more precise finding than this file's own prior general description.

## ⚠️ Expansion 2026-09-16 — Form 15CA's Four Parts & Rule 37BB Exemption List

**Form 15CA/145 has four parts**: **Part A** (remittances ≤₹5 lakh/FY); **Part B** (remittances >₹5 lakh where an Assessing Officer order/certificate under Section 195(2)/195(3)/197 has been obtained); **Part C** (remittances >₹5 lakh where a Form 15CB/146 CA certificate has been obtained); **Part D** (remittances not chargeable to tax at all — no certification layer needed).

**Rule 37BB's exempted-payment list has been expanded from 28 to 33 categories** — payments falling within this list require NEITHER Form 145 nor Form 146 at all. Confirmed categories include: payments for imports, Liberalised Remittance Scheme (LRS) remittances for personal use, embassy payments, and payments from foreign currency accounts. The complete 33-category list was not exhaustively itemized in this pass.

## ⚠️ Expansion 2026-09-16 — Non-Resident Advance-Tax Question RESOLVED

**Resolves this procedure's own top-flagged open question.** Advance-tax liability under Sections 208-211 is computed **after netting off expected TDS/TCS** — every taxpayer category (individual/firm/LLP/company) whose liability, NET of TDS/TCS, exceeds ₹10,000 must pay advance tax. **There is no separate exemption category for non-residents as such.** Where TDS deducted during the year covers the ENTIRE India tax liability, the NET advance-tax computation produces a nil result — so a non-resident with fully-TDS-covered India income will typically owe no advance tax, but this is a consequence of the general TDS-netting arithmetic applying to everyone, not a status-based NR exemption. **The resident-senior-citizen advance-tax exemption (age 60+, no business/professional income) does NOT extend to non-residents** — confirmed as resident-only.

## Reconciliation Mechanics

The non-resident payee verifies TDS credit via their own **Form 26AS**, reconciling it against the **Form 16A** issued by the deductor — the SAME general mechanism used for resident deductees (no NR-specific reconciliation form exists beyond this general infrastructure, already documented in `PROC-TDS-001`).

## ITR Routing

Non-residents use the SAME ITR form set as residents, not a dedicated NR-only form: **ITR-2** for capital gains/house property/other-sources income; **ITR-3** where business/professional income exists — the identical routing logic already documented in `ITR-1-2-3-4.md`.

## Trigger

Any payment to a non-resident, non-resident's own income-reporting obligation, or a remittance abroad requiring certification.

## Frequency

Per payment/remittance (Forms 145/146, TDS); annual (ITR filing, reconciliation).

## Deadline

Not independently synthesized as a single unified deadline — each layer follows its own already-documented timeline (Section 195 general TDS deposit deadlines per `PROC-TDS-003`; ITR filing deadlines per `ITR-1-2-3-4.md`).

## Prerequisites

Non-resident payee's PAN status (or its absence, cross-reference `PROC-TDS-019`); TRC/Form 41 if DTAA relief is claimed; determination of whether the payment falls under Section 195 general or 196A-D specific categories.

## Required Information

Payment nature/category, non-resident payee status, taxability determination, DTAA applicability.

## Required Documents

Form 145 (remitter declaration); Form 146 (CA certificate, if payment exceeds ₹5 lakh aggregate/FY); TRC/Form 41 (if DTAA relief claimed); Form 13 (if lower/nil deduction sought).

## Calculations

Not independently synthesized beyond what's already documented in the individual withholding procedures (`PROC-TDS-006`/`PROC-TDS-022`).

## Step-by-Step Procedure

1. Determine the payment category (general Section 195 vs. specific 196A-D) and applicable withholding rate, adjusted for any DTAA treaty rate (with TRC/Form 41 support).
2. For the remittance itself: file Form 145 (self-declaration); if the aggregate taxable payment to that non-resident/foreign company exceeds ₹5 lakh in the FY, obtain and file Form 146 (CA certificate).
3. The non-resident payee tracks TDS credit via Form 26AS, reconciling against Form 16A received from the deductor.
4. The non-resident files their own ITR (ITR-2 or ITR-3, per income type), claiming TDS credit and any Foreign Tax Credit (Form 67/44) if foreign tax was also paid on the same income.
5. Determine advance-tax obligation status by netting expected TDS/TCS against estimated total liability — if the net exceeds ₹10,000, pay advance tax on the net figure (no NR-specific exemption category).

## Exceptions

Rule 37BB's 33-category exempted-payment list (imports, personal-use LRS, embassy payments, foreign-currency-account payments, among others — not exhaustively itemized in this pass) removes the Form 145/146 requirement entirely for qualifying remittances.

## Corrections

Not independently researched.

## Consequences

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## Reconciliation

Form 26AS-vs-Form 16A (see above) is the central reconciliation mechanism; no NR-specific reconciliation process beyond this was found.

## Professional Escalation

Per `CLAUDE.md` §13, explicitly naming "complicated international taxation":
- Any Form 146/CA-certification requirement, by statutory design.
- Any DTAA treaty-rate claim within this chain.
- Any advance-tax estimation exercise for a non-resident with mixed TDS-covered and non-TDS-covered income streams.
- Any discrepancy surfaced during Form 26AS/16A reconciliation.

## Sources

`../../01_raw_sources/income_tax/nr_tds_tcs_advance_tax_return_reconciliation/SOURCES.md` (0 official Tier 1-2, 25 secondary T4-T5; 25 total).

## Verification Status

**PARTIALLY VERIFIED.** The Form 15CA/CB→145/146 renumbering, the ₹5 lakh CA-certification threshold, the four-part Form 145 structure, and the Rule 37BB 33-category exemption list are well-corroborated (SUPPORTED). The Form 26AS/16A reconciliation mechanism and ITR routing are corroborated as identical to the general (resident) framework. **⚠️ Expanded 2026-09-16**: the non-resident advance-tax question is resolved (general TDS-netting mechanism, no NR-specific exemption category). **⚠️ Further expanded 2026-09-16**: Form 15CC's role (authorised-dealer quarterly aggregate statement) and the exact 5 newly-added Rule 37BB categories are now resolved. No conflict logged.

## Open Questions

1. ~~Form 15CC's exact role~~ — **RESOLVED 2026-09-16** (see expansion above).
2. ~~The complete 33-category Rule 37BB exemption list~~ — the structural change (28→33, plus the exact 5 new categories) is now confirmed; the remaining ~28 original categories were still not exhaustively re-catalogued in this pass.
5. **New (2026-09-16)**: Form 15CC's own Income-tax Act 2025 successor form number.
3. The precise interaction between Form 145/146 and the Section 195 Form 27Q quarterly TDS return.
4. How a DTAA treaty rate concretely flows through into the Form 26AS/16A reconciliation.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Form 145/146 renumbering effective 1 April 2026 (Income-tax Rules 2026).
