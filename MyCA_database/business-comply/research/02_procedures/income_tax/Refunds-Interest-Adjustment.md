# Income Tax: Refunds, Interest on Refunds & Refund Adjustment

Built from `../../02_extracted_knowledge/income_tax/refunds_interest_adjustment.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-036 (new)
- **Procedure name:** Refunds, Interest on Refunds & Refund Adjustment
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The general framework for claiming a refund of excess tax paid (Section 237/new 433), the interest the Department owes on delayed refunds (Section 244A/new 437, 0.5%/month), and the Department's power to set off a refund against an outstanding demand from an earlier year (Section 245/new 438) instead of paying it out — distinct from the deductor/deductee-specific TDS refund mechanism already documented in `../TDS-Refund-Excess-TDS-TCS.md`.

## WHEN (Trigger)

Any year in which total tax paid (advance tax + self-assessment tax + TDS/TCS credit) exceeds the final computed liability — the refund claim is embedded in the ITR itself, not a separate filing.

## WHAT INFORMATION IS REQUIRED

Total tax paid across all payment channels; final computed liability; bank account details (pre-validated on the e-filing portal); any outstanding demand from a prior year that could be subject to Section 245 set-off.

## WHAT DOCUMENTS ARE REQUIRED

The ITR itself (the refund claim vehicle); bank account pre-validation record; for a Section 245 dispute, supporting documents (old challans, assessment orders, proof of earlier payment).

## HOW — Step-by-Step

1. Compute the refund as part of the ITR (total tax paid minus final liability) — no separate application needed for the standard case.
2. Ensure the bank account for refund credit is pre-validated on the e-filing portal ("My Bank Account").
3. If a Section 245 intimation is received (proposing to adjust the refund against an outstanding demand), respond within the applicable window (30 days generally; possibly 15 days for AY 2026-27, `REQUIRES VERIFICATION`) — either accept ("demand is correct") or dispute with supporting documents.
4. If no response is given, the demand is adjusted against the refund by default.
5. Track interest accrual: 0.5%/month from 1 April of the assessment year (if filed on time) or from the filing date (if filed late), subject to the 10%-of-tax-payable/₹100 de minimis exclusion.
6. Report refund interest received as taxable income ("Income from Other Sources") in the year received.
7. If a refund fails to credit, diagnose the bank-account issue, correct/re-validate it, then separately submit a **Refund Reissue Request** — fixing the account alone does not auto-retrigger the refund.

## WHERE

Income Tax Department e-filing portal (refund claim embedded in the ITR; Section 245 response; Refund Reissue Request; bank-account pre-validation).

## WHAT HAPPENS AFTER

The refund (net of any Section 245 adjustment) is credited to the pre-validated bank account, with accrued interest.

## WHAT IF SOMETHING GOES WRONG

- **Section 245 notice not responded to in time**: the outstanding demand is adjusted against the refund by default, with interest on the demand factored in.
- **Refund fails to credit**: usually a bank-account issue (wrong account number, outdated IFSC, closed account, PAN-name mismatch, or missing pre-validation) — requires a separate Refund Reissue Request after fixing the underlying cause.
- **Refund interest omitted from the following year's return**: a commonly-missed taxable-income item.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Disputing a Section 245 demand as incorrect, especially where old documentation must be located.
- Section 238 representative-assessee refund scenarios.
- Any refund dispute escalating to a formal grievance or appeal.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Refund computation (tax paid minus liability) | AUTOMATABLE | Formula-driven, embedded in the ITR computation itself. |
| Section 244A interest computation, given filing date and refund amount | AUTOMATABLE | Formula-driven, including the de minimis exclusion check. |
| Section 245 response-deadline tracking | AUTOMATABLE | Date computation from the intimation date — high-value given the default-adjustment consequence of non-response. |
| Bank-account pre-validation status check | AUTOMATABLE, given portal-integration access | No verified integration currently exists in this project. |
| Section 245 demand-dispute preparation | PROFESSIONAL JUDGMENT REQUIRED | Requires locating and presenting historical documentation. |

## MyCA Applicability Connection

### Applicability level

**Per-filing, with a conditional cross-year dependency** (Section 245 set-off requires visibility into any OTHER year's outstanding demand) — structurally different from most single-year computation procedures in this project.

### Genuine gaps discovered

1. **No structure tracks a taxpayer's outstanding-demand history across years**, which is precisely the dataset needed to anticipate/explain a Section 245 set-off before it happens — a genuine, high-value predictive opportunity if MyCA has visibility into prior-year assessment outcomes.
2. **No structure tracks bank-account pre-validation status** separately from "bank account on file" — a refund can fail silently if pre-validation lapses (e.g., account closed) even when the account details on the ITR look correct.
3. **No structure flags refund interest as taxable income for the following year** — an easy-to-miss item since it arrives as a "refund," not obviously income.
4. **This procedure is architecturally the mirror image of `../Losses-Set-Off-Carry-Forward.md` and `../Self-Assessment-Tax.md`** — where those track amounts OWED, this tracks amounts the Department owes back, with its own independent deadline-and-consequence structure (Section 245's response window).

## Sources

`../../01_raw_sources/income_tax/refunds_interest_adjustment/SOURCES.md` (15 sources: 5 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The refund/interest/set-off mechanics and Chapter XX new-Act consolidation are well-corroborated. No official primary-source page independently fetched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27.
