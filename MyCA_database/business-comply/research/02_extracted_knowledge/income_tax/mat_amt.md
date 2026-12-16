# Income Tax Minimum Alternate Tax (MAT) & Alternate Minimum Tax (AMT) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/mat_amt/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`. **This file resolves/updates the open MAT/AMT-successor-number questions left in `../self_assessment_tax.md` and `../itr_6.md`.**

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 115JB (MAT, companies), Section 115JC (AMT, non-companies).
- **Income-tax Act, 2025**: **Section 206** (Part D, Chapter X) — **confirmed consolidation of both MAT and AMT** into a single section, internally distinguished by sub-clause. This is the strongest-confirmed finding in this file, corroborated across at least 4 independent sources including a dedicated bare-act mirror (eztax.in).

## Resolving the Prior Open Questions

- `../self_assessment_tax.md` previously cited only "Clause 206(13)-(16) as introduced" at Bill stage, flagged `REQUIRES VERIFICATION` for the final Act numbering. **This research confirms Section 206 is indeed the enacted numbering** (the Bill-stage clause number carried through to the Act), resolving that half of the question. However, the **exact internal sub-clause boundary between the main computation and the credit-carry-forward mechanism is still not fully reconciled** (see Open Questions below) — so the section number itself is now confirmed, but its internal structure is not.
- `../itr_6.md` previously flagged the Section 115JB successor number as unconfirmed. **This research confirms it is Section 206** (specifically Section 206(1)(b)(ii) for the general-company 15% rate, per one source), resolving that open question.

## MAT — Companies (Current, 1961 Act: Section 115JB)

Every company pays the **higher of**:
1. Normal tax liability computed under the ordinary provisions, or
2. **15% of book profit** (book profit computed per the Act's specific adjustments to profit-as-per-accounts — the detailed adjustment list was not independently, deeply re-researched here, cross-referenced conceptually to `../itr_6.md`'s existing Schedule MAT mention).

## AMT — Non-Companies (Current, 1961 Act: Section 115JC)

Non-corporate assessees — **LLPs, and certain individuals/HUFs/AOPs/BOIs claiming specified deductions** (the exact deduction list not exhaustively catalogued in this pass) — pay the higher of:
1. Normal tax liability, or
2. **18.5% of adjusted total income** (adjusted total income = total income before specified deductions, added back per the Act's own adjustment rules).

## Section 206 — The 2025-Act Consolidation (Current for Tax Year 2026-27 Onward)

Both MAT and AMT are now governed by the **single Section 206**, Part D of Chapter X of the Income-tax Act, 2025:
- **Section 206(1)(b)(ii)** specifically confirmed to state the **15%** rate for general companies (MAT side).
- The AMT side (18.5% for non-companies) is understood to occupy a different sub-clause of the same Section 206, not independently pinned to an exact sub-clause number in this pass.
- **Internal sub-clause structure not fully reconciled**: one source ties Form 66/book-profit computation to "Section 206(1)" specifically; a Bill-stage comparison source references "Clause 206(2)-(5)" for the MAT-vs-AMT comparison; the prior task's `self_assessment_tax.md` cited "Clause 206(13)-(16)" for credit carry-forward specifically. The most plausible (unconfirmed) reconciling structure: Section 206(1) = main charging/computation, later sub-clauses (approaching 13-16) = credit carry-forward mechanics — `REQUIRES VERIFICATION` against primary text.

## ⚠️ Expansion 2026-09-16

- **Section 206's Part D/Chapter X placement independently re-confirmed** (second corroborating source).
- **Section 206(1)(c)'s book-profit addition/deduction list is confirmed exhaustive, not illustrative** — every item is anchored to a specific books-of-account entry rather than a general catch-all. Sub-clauses (2)-(5) govern the base-determination mechanism (book profit for MAT vs. adjusted total income for AMT). This narrows Open Question #1 but does not fully close it — the credit-carry-forward sub-clause boundary (previously cited as "13-16") is still not independently reconciled.
- **⚠️ Rate discrepancy flagged, not resolved**: one secondary source states companies pay MAT at **18.5%**, contradicting this file's own multiply-corroborated **15%** figure for companies (18.5% being the AMT rate for non-companies). Given a 5-source-vs-1-source corroboration imbalance, this is very likely a source-side conflation of the MAT and AMT rates — **the existing 15%-companies/18.5%-non-companies finding is retained, not changed**, but the contradiction is recorded per `CLAUDE.md` §8 rather than silently discarded. Treat any single-sourced "18.5% for companies" claim encountered elsewhere with caution. **⚠️ Adjacent finding (2026-09-16, `PROC-ITAX-033` research), NOT a resolution of this specific discrepancy**: a genuine, well-corroborated, DIFFERENT 15%-vs-18.5% distinction exists within AMT itself — **co-operative societies pay AMT at a special 15% rate** (Section 115JC(4), amended by Finance Act 2022, effective AY 2023-24 onward) instead of the general 18.5% AMT rate other non-corporate assessees pay. This does not explain the original flagged source's "companies pay MAT at 18.5%" claim (which is about companies/MAT, not co-operatives/AMT), but is recorded here as directly relevant adjacent context — see `../cooperative_societies.md` for full detail.
- **Open Question #4 RESOLVED**: `PROC-ITAX-037` (Companies/Corporate Tax Regimes, researched in this same batch) confirms that companies opting into **Section 115BAA (22% concessional rate) or Section 115BAB (15% new-manufacturing rate)** explicitly **forgo MAT applicability**. See `../../02_extracted_knowledge/income_tax/companies_corporate_tax.md` for full detail; not re-derived here.

## Form 29B → Form 66 (Audit Certificate)

The **MAT/book-profit-computation audit certificate**, historically **Form 29B** under the 1961 Act, is succeeded by **Form 66** under the 2025 Act — CA-certified, filed electronically with the ITR. This directly parallels the Form 3CD/tax-audit-report attachment pattern already documented in `../tax_audit.md` and `../itr_6.md`.

## MAT/AMT Credit Carry-Forward (Cross-Referenced, Not Re-Derived)

Fully documented in `../self_assessment_tax.md`: MAT/AMT paid in excess of normal tax generates a **credit**, usable in future years when normal tax exceeds the MAT/AMT floor, for a **15-year carry-forward window**, subject to a set-off limitation (cannot reduce liability below the MAT/AMT floor in the utilization year either). Not re-derived here — this file adds only the **current-year MAT/AMT computation** (which generates the credit) and the confirmed Section 206 consolidation.

## Entity/Taxpayer Coverage

| Category | MAT or AMT? | Basis |
|---|---|---|
| Companies (domestic and foreign, with India-source book profit) | MAT | Section 115JB (current) / Section 206 (2025 Act) |
| LLPs | AMT | Section 115JC (current) / Section 206 (2025 Act) |
| Individuals/HUFs/AOPs/BOIs claiming specified deductions | AMT | Section 115JC (current) / Section 206 (2025 Act) |
| Firms (non-LLP partnerships) | AMT (treated analogously to LLPs for this purpose, per general secondary knowledge — not independently deeply re-verified here) | Section 115JC (current) / Section 206 (2025 Act) |
| **Co-operative societies (not opting into Section 115BAD/115BAE)** | **AMT, but at a special reduced 15% rate** (not the general 18.5% AMT rate) | Section 115JC(4), as amended by Finance Act 2022, effective AY 2023-24 onward — cross-referenced in full to `../cooperative_societies.md` (added 2026-09-16) |
| Individuals/HUFs/AOPs/BOIs with no specified deductions | Neither — outside AMT scope | N/A |

## Dependencies on Other Procedures

- **Self-Assessment Tax** (`../self_assessment_tax.md`) — MAT/AMT credit utilization directly reduces the self-assessment tax otherwise payable.
- **Advance Tax** (`../advance_tax.md`) — MAT/AMT liability must be factored into advance-tax installment computations for companies/LLPs subject to these provisions.
- **ITR-6** (`../itr_6.md`) — Schedule MAT is the company-return computation vehicle; this file's Section 206 confirmation directly resolves that file's open question.
- **ITR-5** (partnership/LLP returns, not independently re-researched in this pass) — the AMT equivalent computation schedule.
- **Tax Audit** (`../tax_audit.md`) — Form 66 (successor to Form 29B) parallels the Form 3CD attachment pattern.

## Professional Escalation

Per `CLAUDE.md` §13:
- Book-profit computation disputes (the specific addback/deduction adjustments to accounting profit).
- Adjusted-total-income computation disputes for AMT.
- Any MAT/AMT credit carry-forward computation spanning multiple years.
- Any computation spanning the 2025-Act transition given the not-fully-reconciled internal Section 206 sub-clause structure.

## Sources

See `../../01_raw_sources/income_tax/mat_amt/SOURCES.md` (20 sources: 6 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 206 consolidation itself is well-corroborated (4+ independent sources). The internal sub-clause structure is not fully reconciled — flagged, not resolved by assumption. **⚠️ Expanded 2026-09-16**: Section 206(1)(c)'s book-profit-list exhaustiveness confirmed; a companies-MAT-rate discrepancy (18.5% vs. 15%) was found and flagged `REQUIRES VERIFICATION`, not silently resolved; Open Question #4 (MAT exclusions) resolved via cross-reference to the Section 115BAA/115BAB findings. No formal conflict logged (this remains an incomplete-detail/discrepancy gap, not a direct multi-source contradiction on the level of the Depreciation section-number conflict).

## Open Questions

1. **The exact internal Section 206 sub-clause structure** distinguishing MAT computation, AMT computation, and credit carry-forward — narrowed (book-profit list confirmed at Section 206(1)(c)) but still the single highest-priority item in this file.
2. The complete book-profit adjustment list (additions/deductions to accounting profit) for MAT computation — confirmed exhaustive in structure, individual line items not exhaustively catalogued.
3. The complete "specified deductions" list triggering AMT applicability for non-corporate assessees.
4. ~~MAT applicability exclusions/exemptions~~ — **RESOLVED 2026-09-16**: Section 115BAA/115BAB companies forgo MAT applicability (see expansion section above).
5. Whether non-LLP partnership firms are treated identically to LLPs for AMT purposes — assumed analogous but not independently, deeply verified.
6. **The 18.5%-vs-15% companies-MAT-rate discrepancy** (flagged 2026-09-16) — likely a source-side error, but not independently confirmed against primary text.
