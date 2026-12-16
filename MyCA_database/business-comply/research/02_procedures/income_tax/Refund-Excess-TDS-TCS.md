# Refund of Excess TDS/TCS: Deductor-Side (Form 26B/139) & Deductee-Side Mechanisms

Built from `../../02_extracted_knowledge/tds_tcs/refund_excess_tds_tcs.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Two different refund populations — don't conflate them

Deductor-side (excess deposit, Form 26B/TRACES) vs. deductee-side (correctly-deducted TDS with no offsetting liability, claimed via the taxpayer's own ITR under Section 244A). Different filer, different mechanism, different interest rule.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-021 (new)
- **Procedure name:** Refund of Excess TDS/TCS — Deductor-Side & Deductee-Side Mechanisms
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT (TRACES).

## WHAT / WHY

The two distinct paths for recovering excess TDS/TCS: a deductor's own excess deposit (via TRACES Request for Refund / Form 26B, with an Assessing Officer approval layer for larger amounts) and a deductee's correctly-deducted-but-excess credit (via their own ITR, with Section 244A interest for delayed refunds).

## WHEN (Trigger)

Deductor-side: discovery of an excess/duplicate TDS deposit (e.g., a duplicate challan, a wrong-PAN double deduction). Deductee-side: annual, at return-filing time, whenever TDS/TCS credit exceeds actual tax liability.

## WHAT INFORMATION IS REQUIRED

Deductor-side: challan details, the specific excess amount, supporting documentation. Deductee-side: Form 26AS/AIS credit figures, computed tax liability.

## WHAT DOCUMENTS ARE REQUIRED

Deductor-side: TRACES Request for Refund, Form 26B acknowledgement, supporting documents submitted to the AO within 14 days. Deductee-side: the income-tax return itself.

## HOW — Step-by-Step

**Deductor-side:**
1. Submit a Request for Refund on TRACES.
2. Submit the resulting Form 26B acknowledgement to the AO within 14 days, with supporting documents.
3. Track status via TRACES's "Track Refund Request."
4. For amounts above ₹1 lakh/₹10 lakh, expect an Additional Commissioner/Commissioner approval step (exact mapping unconfirmed).
5. Interest accrues from the Form 26B filing date, not the original deposit date.

**Deductee-side:**
1. File the ITR reflecting the Form 26AS/AIS TDS/TCS credit.
2. If the refund is delayed beyond 3 months from the assessment year's end, Section 244A interest (6% p.a.) accrues from the payment date to the refund date.

## WHERE

Deductor-side: TRACES portal. Deductee-side: the standard income-tax e-filing portal, via the ITR.

## WHAT HAPPENS AFTER

The excess amount is refunded, with interest where applicable.

## WHAT IF SOMETHING GOES WRONG

- **Deductor-side claim filed late**: interest only starts from the claim-filing date, so delay in filing directly costs the deductor interest it would otherwise have earned.
- **Large deductor-side claim without proper documentation**: risk of delay pending Additional Commissioner/Commissioner approval.
- **Deductee-side refund delayed beyond 3 months post-AY-end**: Section 244A interest becomes payable to the taxpayer.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Large-value deductor-side refund claims.
- Refund claims where a TDS assessment/demand is already underway.
- Section 244A interest computation disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Excess-deposit detection (deductor-side) | AUTOMATABLE, given challan and deduction records | Comparing actual liability against amounts deposited. |
| Form 26B interest computation | AUTOMATABLE | Given the claim-filing date and refund-grant date. |
| Deductee-side Section 244A interest computation | AUTOMATABLE | Given the AY-end, payment date, and refund date. |
| Approval-authority routing (₹1 lakh/₹10 lakh) | REQUIRES VERIFICATION before automating | The exact threshold-to-authority mapping is unconfirmed. |

## MyCA Applicability Connection

### Applicability level

**Event-based, with two structurally distinct filer populations sharing the same underlying "excess TDS/TCS" fact pattern** — a clean example of why applicability modeling must ask "who is claiming, not just how much" before selecting a mechanism.

### Genuine gaps discovered

1. **No structure distinguishes deductor-side from deductee-side refund scenarios** — a foundational classification this entire procedure depends on.
2. **No structure tracks the Form 26B claim-filing date separately from the original excess-deposit date**, despite this distinction directly determining the interest computation.
3. **No structure computes Section 244A's 3-month grace period and 6% interest** for deductee-side delays.

## Sources

`../../01_raw_sources/tds_tcs/refund_excess_tds_tcs/SOURCES.md` (13 sources: 6 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the unconfirmed approval-threshold mapping and the single-sourced "Form 139" renumbering.

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for these mechanisms in this pass.
