# Income Tax: Co-operative Societies (Tax Rates, Deductions, MAT/AMT & Return Compliance) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/cooperative_societies/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## ⚠️ Pre-Existing Formally Logged Conflict — RESOLVED 2026-09-16

A conflict logged on 2026-08-21 (predating this procedure) at `../../05_conflicts_and_review/conflicts/cooperative_societies_governing_act.md` — which statute a co-operative society must be registered under for Section 80P eligibility — is now **RESOLVED**: **Section 2(19) of the Income-tax Act, 1961** itself defines "co-operative society" as one registered under the **Co-operative Societies Act, 1912, OR any other law in force in any State** for co-operative-society registration. The two previously-flagged sources were not actually in conflict — Section 2(19)'s own "or" makes both the 1912 Act and state Acts simultaneously valid, current registration routes. Confirmed via an IndianKanoon bare-Act mirror (Tier 3-4, since incometaxindia.gov.in itself returned HTTP 403) plus numerous independently-converging secondary sources reciting the identical definition.

## ⚠️ AMT Rate for Co-operative Societies — RESOLVED 2026-09-16 (formerly this file's Open Question #1)

Co-operative societies NOT opting into Section 115BAD/115BAE **are subject to AMT under Section 115JC** (not MAT, which is companies-only) — but at a **special reduced 15% rate**, not the general 18.5% AMT rate applicable to other non-corporate assessees. This rate reduction came via **Section 115JC(4), as amended by the Finance Act 2022**, effective **1 April 2023 / AY 2023-24 onward** (a consequential amendment was also made to Section 115JF(b)'s definition of "alternate minimum tax"). The stated rationale: parity with the companies' MAT rate, itself reduced to 15% by the Taxation Laws (Amendment) Act, 2019. The CA-certified computation report is **Form 29C** (Rule 40BA), filed on/before the Section 139(1) due date. **This finding also explains the 18.5%-vs-15% rate discrepancy flagged in `../mat_amt.md`'s own prior 2026-09-16 expansion** — it was not necessarily a source error conflating MAT and AMT rates, but plausibly this genuine, independently-confirmed co-operative-specific carve-out being described imprecisely by that flagged source.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 115BAD (concessional regime), Section 115BAE (new-manufacturing concessional regime), Section 80P (deductions).
- **Income-tax Act, 2025**: **Section 203** — single-sourced, unconfirmed successor to Section 115BAD; `REQUIRES VERIFICATION`. Section 115BAE's and Section 80P's own new-Act successor numbers were not found.

## Filing Mechanism (Cross-Referenced, Not Re-Derived)

Co-operative societies generally file **ITR-5**, the same form used by firms/LLPs/AOPs/BOIs — see `../itr_5.md` for the general filing mechanism (schedules, deadlines, Section 139 framework). This file documents only the entity-type-specific **computation** rules layered on top of that filing mechanism, per `CLAUDE.md` §16's modularity instruction.

## Section 115BAD — Concessional Rate (Current, 1961 Act)

**22% flat rate** (effective ~25.168% with surcharge and cess), **optional**, available to **any resident co-operative society**. **Irrevocable once opted.** Structurally similar to Section 115BAA for companies — opting in requires forgoing specified deductions/exemptions (the complete forgone-deduction list was not exhaustively catalogued in this pass).

## Section 115BAE — New Manufacturing Co-operative Societies (Current, 1961 Act)

**15% flat rate**, available to co-operative societies **set up and registered on/after 1 April 2023** that **commenced manufacturing/production on or before 31 March 2024**. **⚠️ Historical-vs-current flag: this deadline has now passed.** No co-operative society can newly qualify for Section 115BAE going forward — it remains relevant only to societies that already met the manufacturing-commencement condition before the cutoff. This mirrors the identical pattern found for Section 115BAB (companies) in `../itr_6.md`'s own 2026-09-16 expansion.

## Election Forms 10-IF / 10-IFA — RESOLVED 2026-09-16 (structural parallel to Form 10-IC/10-ID for companies)

Opting into Section 115BAD/115BAE is not automatic — it requires filing a dedicated election form, electronically, before the Section 139(1) due date:
- **Form 10-IF** (under **Rule 21AH**) — election for **Section 115BAD**.
- **Form 10-IFA** (under **Rule 21AHA**, inserted by CBDT's Income-tax (Twenty-Third Amendment) Rules, 2023) — election for **Section 115BAE**, applicable from AY 2024-25 onward. Filed under digital signature or EVC.

This is structurally identical to the Form 10-IC/10-ID pattern independently found for companies' Section 115BAA/115BAB elections (`../itr_6.md`) — filing the ITR alone does not constitute the election; a separate form is mandatory. Whether a CBDT condonation circular analogous to Circular 17/2024 (companies) exists for co-operative societies was not researched.

## Section 80P — Deductions (Current, 1961 Act)

A tiered deduction structure:

| Category | Deduction |
|---|---|
| Co-operative **credit/banking societies** | **Full** profits-and-gains-of-business-or-profession deduction |
| **Consumer** co-operative societies | Up to **₹1,00,000** |
| **Other** (residual) co-operative societies | Up to **₹50,000** |

`REQUIRES VERIFICATION`: the precise definition of "consumer co-operative society" for the ₹1,00,000 tier, and the complete scope of the "other" residual category, were not exhaustively catalogued in this pass.

## MAT/AMT Applicability (RESOLVED — see expansion banner above)

Co-operative societies not opting into Section 115BAD/115BAE fall under **AMT** (Section 115JC, cross-referenced to `../mat_amt.md`) at the special **15% rate**, not the general 18.5% AMT rate or MAT (which is companies-only). See the 2026-09-16 expansion banner above for full detail.

## Dependencies on Other Procedures

- **ITR-5** (`../itr_5.md`) — the general filing mechanism co-operative societies use.
- **MAT/AMT** (`../mat_amt.md`) — the AMT-applicability question flagged above as unresolved.
- **Companies/Corporate Tax Regimes** (`../itr_6.md`'s 2026-09-16 expansion) — Section 115BAD/115BAE are structurally analogous to Section 115BAA/115BAB for companies (concessional rate, irrevocable election, manufacturing-deadline pattern).

## Professional Escalation

Per `CLAUDE.md` §13:
- Section 115BAD/115BAE regime-election decisions — irrevocable once made.
- Section 80P deduction-category classification (credit/banking vs. consumer vs. other) disputes.
- Form 29C (AMT computation report) preparation — CA-certified.
- State Co-operative Societies Act compliance (a wholly separate, non-income-tax regime, not researched here).

## Sources

See `../../01_raw_sources/income_tax/cooperative_societies/SOURCES.md` (20 sources: 5 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, with two resolutions this pass.** This is a genuinely new procedure with materially thinner sourcing than most other procedures in this project's income-tax research arc for its RATE provisions — no dedicated bare-Act or official-portal page was independently fetched for Section 115BAD/115BAE/80P. The Section 115BAD→203 new-Act mapping remains single-sourced. **⚠️ Expanded 2026-09-16**: the AMT-rate question (15% for co-operatives, via Section 115JC(4)/Finance Act 2022) is now well-corroborated (4 independent sources); the pre-existing governing-Act conflict is RESOLVED via a bare-Act mirror of Section 2(19).

## Open Questions

1. ~~The MAT/AMT applicability treatment for co-operative societies~~ — **RESOLVED 2026-09-16**: AMT under Section 115JC at 15% (see expansion banner).
2. Section 115BAD's own Income-tax Act 2025 successor section number — single-sourced as Section 203, not independently cross-verified.
3. Section 115BAE's and Section 80P's own Income-tax Act 2025 successor section numbers — not found in this pass. Whether Section 115JC(4)'s co-operative-specific 15% AMT rate carries forward unchanged into the new Act's Section 206 was not independently verified.
4. The complete Section 115BAD forgone-deduction list.
5. The precise definition of "consumer co-operative society" (Section 80P ₹1,00,000 tier) and the complete scope of the "other" residual category.
6. State-level Co-operative Societies Act compliance overlap — a separate regulatory regime, not researched here.
7. ~~The pre-existing, formally-logged governing-Act conflict~~ — **RESOLVED 2026-09-16** (see expansion banner above).
8. **New (2026-09-16)**: whether a CBDT condonation circular for late Form 10-IF/10-IFA filing (analogous to companies' Circular 17/2024) exists — not researched.
