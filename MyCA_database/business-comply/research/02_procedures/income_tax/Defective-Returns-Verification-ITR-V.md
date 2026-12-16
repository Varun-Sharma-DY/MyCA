# Income Tax: Defective Returns, Verification, ITR-V & Filing Corrections

Built from `../../02_extracted_knowledge/income_tax/defective_returns_verification_itrv.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-035 (new)
- **Procedure name:** Defective Returns, Verification, ITR-V & Filing Corrections
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT (CPC Bengaluru).

## WHAT / WHY

The two independent post-filing validity gates every ITR must pass: **verification** (e-verification or physical ITR-V, without which a return is treated as never filed) and **Section 139(9) defect-curing** (CPC's automated completeness/consistency checks, which can invalidate even a verified return if not cured within 15 days).

## WHEN (Trigger)

Verification: immediately after every return submission. Defect-curing: upon receipt of a CPC-issued Section 139(9) notice, which can arrive any time during processing.

## WHAT INFORMATION IS REQUIRED

For verification: Aadhaar-linked mobile/net-banking access, or a printable/signable ITR-V. For defect-curing: the specific defect code(s) cited in the notice, and the underlying data needed to correct them (e.g., the correct ITR form, missing schedules, audit report).

## WHAT DOCUMENTS ARE REQUIRED

ITR-V (if using physical verification); Balance Sheet/P&L, tax audit report (Forms 3CA/3CB/3CD, `../Tax-Audit.md`), or other schedule-specific documents depending on the defect cited.

## HOW — Step-by-Step

1. Immediately after filing, verify the return via e-verification (Aadhaar OTP/net-banking/DSC/bank-or-demat EVC) — the fastest, default route.
2. If e-verification isn't used, print, sign, and post the ITR-V to CPC Bengaluru within the prescribed window.
3. Monitor for a Section 139(9) defective-return notice during processing.
4. If received, identify the specific defect(s) cited and prepare the correction (correct ITR form, missing schedules, audit report, TDS-vs-income consistency).
5. Submit the cure within **15 days** of the notice — request an extension from the AO if more time is genuinely needed.
6. If the 15-day window is missed, the return is treated as never filed — assess whether an AO condonation request or a fresh filing (if still within the overall Section 139 deadline) is the appropriate remedy (professional judgment).

## WHERE

Income Tax Department e-filing portal (verification and defect-cure submission); CPC Bengaluru (physical ITR-V post, if used).

## WHAT HAPPENS AFTER

A successfully verified and (if applicable) cured return proceeds to normal processing (Section 143(1) intimation, cross-referenced `../Assessments-Notices-Rectification-Reassessment.md`).

## WHAT IF SOMETHING GOES WRONG

- **Return not verified within the window**: treated as never filed — all non-filing consequences apply.
- **Section 139(9) defect not cured within 15 days (and no condonation granted)**: the return is treated as never filed — Section 234F fee, loss of carry-forward rights (`../Losses-Set-Off-Carry-Forward.md`), denial of refund interest, and potential Section 144 best-judgment assessment.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 139(9) defect where the correct cure is genuinely ambiguous.
- Requesting AO condonation of a delayed cure.
- Assessing downstream consequences once a defect has gone uncured past the window.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Verification-status tracking (verified vs. pending, method used) | AUTOMATABLE | A binary status check, given portal-integration access (none currently verified in this project). |
| Section 139(9) defect-code interpretation, given the notice text | PARTIALLY AUTOMATABLE | Common defect categories are pattern-matchable; ambiguous cases require professional judgment. |
| 15-day response-deadline tracking | AUTOMATABLE | Pure date computation from the notice date. |

## MyCA Applicability Connection

### Applicability level

**Per-filing, with a hard external deadline gate** — every single ITR filed passes through this checkpoint, structurally similar to the Form 10-IC/10-ID election-deadline pattern already identified in `../ITR-6.md`/`../Cooperative-Societies.md`, but universal rather than regime-specific.

### Genuine gaps discovered

1. **No structure tracks a return's verification status separately from its "filed" status** — a return can be "filed" in the sense of data submission but not yet verified, a distinction with real legal consequences.
2. **No structure tracks Section 139(9) notice receipt and the 15-day response clock** — a high-value, easy-to-automate deadline reminder given how severe the consequence of missing it is (equivalent to never having filed at all).
3. **This procedure is a universal cross-cutting layer** applicable to every ITR form in this project (ITR-1 through ITR-7) rather than being specific to one — architecturally analogous to how `../Books-of-Account.md` was flagged as foundational infrastructure for computation procedures, but here for the filing-validity layer specifically.

## Sources

`../../01_raw_sources/income_tax/defective_returns_verification_itrv/SOURCES.md` (9 sources: 3 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 139(9) mechanics and common defect triggers are well-corroborated. The Section 263(7) new-Act mapping is single-sourced. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27.
