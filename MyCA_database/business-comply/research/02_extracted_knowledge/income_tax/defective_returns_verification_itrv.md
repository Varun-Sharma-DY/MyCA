# Income Tax: Defective Returns, Verification, ITR-V & Filing Corrections — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/defective_returns_verification_itrv/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 139(9) (defective return).
- **Income-tax Act, 2025**: **Section 263(7)** — single-sourced, plausible successor (consistent with Section 263's established role as the consolidated Section 139/139D/194P successor), not independently cross-verified; `REQUIRES VERIFICATION`.

## Two Distinct Post-Filing Gates: Verification and Defect-Curing

A filed return passes through two separate, independent validity checks, both of which this file documents (neither is exhaustively covered elsewhere in this project):

1. **Verification** — a return is not legally "filed" until verified, via e-verification (Aadhaar OTP, net-banking, DSC, or bank/demat-account EVC) or, failing that, a physically signed **ITR-V** posted to CPC Bengaluru within the prescribed window. An unverified return is treated as not filed at all.
2. **Defect-curing (Section 139(9))** — even a verified, filed return can be flagged **defective** by CPC's automated checks, requiring the taxpayer to cure the defect within a fixed window or have the return treated as never filed.

## Section 139(9) — Defective Return Mechanics (Current, 1961 Act)

- **Trigger**: CPC's automated processing identifies a completeness/consistency failure in the filed return.
- **Response window**: **15 days** from the date of the notice, extendable by the Assessing Officer on a valid application; even after the 15-day window, the AO retains discretion (before finalizing assessment) to condone a delay and validate a belatedly-cured return.
- **Consequence of non-response**: the return is treated as **never filed** — this cascades into the full range of non-filing consequences: Section 234F late-filing fee (up to ₹5,000), loss of the right to carry forward losses (cross-referenced to `../losses_set_off_carry_forward.md`'s own Section 80/139(3) filing-condition gate — a defective, uncured return fails that gate too), denial of refund interest, and potential Section 144 best-judgment assessment.

## Common Defect Triggers (SME-Relevant Subset)

| Trigger | Notes |
|---|---|
| **Wrong ITR form used** | E.g., business/professional income reported on ITR-1 instead of ITR-3/4 — cross-referenced to `../itr_1_2_3_4.md`'s own form-selection engine. |
| **Tax-payable-vs-tax-paid mismatch** | The return's own self-computed tax liability doesn't match the taxes actually paid/credited. |
| **Missing Balance Sheet/P&L schedules** | Required for business/professional income but omitted. |
| **Missing or incomplete tax audit report** | Where Section 44AB applies (cross-referenced in full to `../tax_audit.md`) but Form 3CA/3CB/3CD wasn't properly attached/referenced. |
| **TDS credit claimed without the corresponding income being offered to tax** | A consistency check between the TDS schedule and the income schedules. |

`REQUIRES VERIFICATION`: the complete, exhaustive CBDT defect-code list was not independently researched — only the recurring, SME-relevant subset above.

## Verification Mechanics (Current, 1961 Act)

- **E-verification methods**: Aadhaar OTP, net-banking, DSC, bank-account EVC, demat-account EVC.
- **Physical fallback**: a signed **ITR-V** (the acknowledgment form) posted to CPC Bengaluru, where e-verification isn't used or available.
- `REQUIRES VERIFICATION`: the exact current verification time window (historically 30 days from filing in some years, shortened by CBDT notification in others) was not independently, freshly confirmed for AY 2026-27 in this pass.

## Distinguishing Defect-Curing from a Revised Return

Curing a Section 139(9) defect is a **mandatory response to a specific CPC notice**, within a specific window, addressing a specific flagged issue. A **revised return** (Section 139(5), cross-referenced to `../itr_1_2_3_4.md`) is a **voluntary** correction a taxpayer can file any time before the Section 139 deadline, for any reason. `REQUIRES VERIFICATION`: whether the two use an identical underlying filing mechanism/schema was not independently confirmed.

## Dependencies on Other Procedures

- **ITR-1/2/3/4, ITR-5, ITR-6, ITR-7** — the form-selection and general filing/revision mechanics this procedure layers on top of.
- **Tax Audit** (`../tax_audit.md`) — missing/incomplete Form 3CA/3CB/3CD is a common defect trigger.
- **Losses — Set-Off, Carry-Forward & Return-Filing Conditions** (`../losses_set_off_carry_forward.md`) — an uncured defective return fails the Section 80/139(3) filing-condition gate for loss carry-forward.
- **Assessments, Notices, Rectification & Reassessment** (`../assessments_notices_rectification_reassessment.md`) — Section 139(9) is listed there as a legal-basis line item but not detailed; this file supplies that detail.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 139(9) defect where the correct cure is ambiguous (e.g., a genuine form-selection dispute).
- Requesting AO condonation of a delayed cure beyond the 15-day window.
- Any scenario where an uncured defect has already triggered downstream consequences (loss forfeiture, Section 144 best-judgment assessment).

## Sources

See `../../01_raw_sources/income_tax/defective_returns_verification_itrv/SOURCES.md` (9 sources: 3 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 139(9) mechanics (15-day window, non-response consequences) and common defect triggers are well-corroborated across multiple independent sources. The Section 263(7) new-Act mapping is single-sourced. No conflict logged.

## Open Questions

1. **Section 263(7)'s status as the confirmed new-Act successor** — single-sourced, not independently cross-verified; the single highest-priority item in this file.
2. The exact current e-verification time window for AY 2026-27.
3. The complete, exhaustive CBDT defect-code list.
4. Whether defect-curing and revised-return filing share an identical underlying mechanism.
