# TDS/TCS, Advance Tax & Return Reconciliation for Non-Residents

Built from `../../02_extracted_knowledge/income_tax/nr_tds_tcs_advance_tax_return_reconciliation.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-029 (**new**, cross-cutting synthesis procedure)
- **Procedure name:** TDS/TCS, Advance Tax & Return Reconciliation for Non-Residents
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Synthesizes the four-layer compliance chain a non-resident's India-sourced income runs through: withholding at source, remittance certification (Forms 145/146), DTAA/lower-rate relief, and return filing/reconciliation — pulling together threads already documented individually elsewhere in this project.

## WHEN (Trigger)

Any payment to a non-resident, or a non-resident's own India-income reporting obligation.

## WHAT INFORMATION IS REQUIRED

Payment nature/category, payee residency/PAN status, DTAA applicability, aggregate taxable-payment value for the financial year.

## WHAT DOCUMENTS ARE REQUIRED

**Form 145** (remitter's self-declaration, successor to 15CA); **Form 146** (CA certificate, successor to 15CB, mandatory when aggregate taxable payment exceeds **₹5 lakh/FY**); TRC + Form 41 (if DTAA relief claimed); Form 13 (if lower/nil deduction sought).

## HOW — Step-by-Step

1. Determine the withholding category (Section 195 general vs. 196A-D specific) and applicable rate, adjusted for any DTAA treaty rate.
2. File Form 145 for the remittance; if aggregate taxable payment to that payee exceeds ₹5 lakh/FY, obtain Form 146 (CA certificate).
3. The non-resident payee tracks credit via Form 26AS, reconciling against Form 16A.
4. File ITR-2 or ITR-3 (per income type), claiming TDS credit and Foreign Tax Credit if applicable.
5. **⚠️ Resolved 2026-09-16**: determine advance-tax obligation by netting expected TDS/TCS against estimated liability — if the NET exceeds ₹10,000, pay advance tax on the net; there is no separate NR exemption category, but full TDS coverage typically produces a nil net figure.

## WHERE

Income Tax Department e-filing portal (Forms 145/146, ITR); TRACES (Form 26AS/16A).

## WHAT HAPPENS AFTER

The non-resident's Indian tax liability is settled via the combination of withheld tax, any DTAA relief, and the final ITR reconciliation.

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Form 146/CA-certification requirement, by statutory design.
- Any DTAA treaty-rate claim within this chain.
- Any advance-tax ESTIMATION for a non-resident with mixed TDS-covered and non-TDS-covered income streams.
- Any Form 26AS/16A reconciliation discrepancy.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Form 145/146 threshold check (₹5 lakh) | AUTOMATABLE | Given aggregate payment tracking per payee per FY. |
| Rule 37BB exemption-list check | PARTIALLY AUTOMATABLE | Given a maintained 33-category reference list — the 5 newest categories (import-related, diplomatic, intermediary trade) now confirmed alongside the original 28. |
| Form 15CC quarterly aggregate reporting | NOT MyCA's obligation (bank-side) | Relevant only as context — the authorised dealer, not the remitter, files this; MyCA's remitter-side users are not directly responsible for it. |
| Form 26AS-vs-16A reconciliation | AUTOMATABLE | A data-matching exercise given both records. |
| Advance-tax net-liability computation | AUTOMATABLE | Given estimated total liability and expected TDS/TCS, a net-off calculation against the ₹10,000 threshold. |
| ITR routing (ITR-2 vs ITR-3) | AUTOMATABLE | Same logic as the general resident routing already modeled. |

## MyCA Applicability Connection

### Applicability level

**Cross-border-payment-specific, synthesis layer** — sits above the individual withholding/DTAA/FTC procedures, relevant to any MyCA user making payments to non-residents or advising non-resident clients.

### Genuine gaps discovered

1. **This is the first procedure in this project to explicitly model the FULL non-resident compliance chain end-to-end** (withholding → certification → relief → reconciliation) rather than each layer in isolation — a valuable synthesis for MyCA's own data-model design, mirroring the value this project's earlier Labour-domain cross-cutting procedures (`PROC-LC-001`, `PROC-PAYROLL-002`) provided there.
2. **The Form 15CA/CB → 145/146 renumbering was entirely unresearched anywhere else in this project** — a significant, previously-missing current-law fact for any MyCA user handling foreign remittances.
3. **⚠️ Resolved 2026-09-16**: the common, practically important question ("does my NR client need to pay advance tax if everything is already withheld?") now has a confirmed answer — general TDS-netting applies to non-residents exactly as it does to residents, with no separate NR exemption category. MyCA can now answer this with confidence rather than flagging it as unresolved.
4. **The ₹5 lakh Form 146/CA-certification threshold and the Rule 37BB 33-category exemption list are concrete, checkable data points** MyCA could implement as automated payment-classification triggers once transaction data is available.
5. **⚠️ Resolved 2026-09-16 (second expansion)**: Form 15CC's role (bank-side quarterly aggregate reporting, not the remitter's obligation) is now clarified — MyCA can confidently tell a remitter-side user that Form 15CC is not something they themselves file, avoiding a plausible source of user confusion.

## Sources

`../../01_raw_sources/income_tax/nr_tds_tcs_advance_tax_return_reconciliation/SOURCES.md` (0 official Tier 1-2, 25 secondary T4-T5; 25 total).

## Verification Status

**PARTIALLY VERIFIED.** Form 145/146 renumbering, the ₹5 lakh threshold, the four-part Form 145 structure, and the Rule 37BB exemption list are well-corroborated. **⚠️ Expanded 2026-09-16**: the advance-tax question is resolved. **⚠️ Further expanded 2026-09-16**: Form 15CC's role and the exact 5 new Rule 37BB categories are resolved. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Form 145/146 renumbering effective 1 April 2026.
