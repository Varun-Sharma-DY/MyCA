# GST Assessment & Scrutiny

Built from `../../02_extracted_knowledge/gst/assessment_scrutiny.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-038 (new)
- **Procedure name:** GST Assessment & Scrutiny
- **Compliance category:** GST
- **Authority:** Jurisdictional GST proper officer / GST Portal.

## WHAT / WHY

The five statutory mechanisms (self, provisional, scrutiny, non-filer best-judgment, summary) by which GST liability is determined — from the taxpayer's own routine self-assessment through to the department's urgent revenue-protection powers. Exists as the layer between routine return-filing and full-blown demand/recovery proceedings.

## WHEN (Trigger)

Self-assessment: every return filing. Provisional: taxpayer-initiated, on genuine valuation/rate uncertainty. Scrutiny: officer selects a filed return for verification. Non-filer (Section 62): registered person fails to file despite a Section 46 notice. Unregistered (Section 63): liable-but-unregistered or cancelled-but-still-active person. Summary (Section 64): urgent revenue-protection need with prior Additional/Joint Commissioner approval.

## WHAT INFORMATION IS REQUIRED

- For provisional assessment: the specific valuation/rate uncertainty and supporting rationale.
- For scrutiny response: the underlying transaction records explaining the flagged discrepancy.
- For non-filer/unregistered assessment: return-filing history, and (for Section 63) evidence of registration liability.

## WHAT DOCUMENTS ARE REQUIRED

ASMT-01 through ASMT-09 (provisional); ASMT-10 through ASMT-12 (scrutiny); ASMT-13 (non-filer order, mirrored via DRC-07); ASMT-14/15 (unregistered); ASMT-16/17/18 (summary).

## HOW — Step-by-Step (by type)

### Provisional Assessment (Section 60)
1. File **ASMT-01** requesting provisional treatment.
2. Respond to any **ASMT-02** query via **ASMT-03**.
3. Receive **ASMT-04** order; execute bond (**ASMT-05**) with bank guarantee (≤25% of bond amount).
4. Respond to records request (**ASMT-06**); receive **final order (ASMT-07)** within 6 months (+6 months extendable) of the provisional order.
5. Apply for security release (**ASMT-08**); receive release order (**ASMT-09**) within 7 working days.

### Scrutiny (Section 61)
6. Receive **ASMT-10** (discrepancy notice, not a demand).
7. Respond within 30 days via **ASMT-11** (explain or pay).
8. Receive **ASMT-12** (closure) if satisfied — otherwise, expect escalation to audit or Section 73/74/74A demand (`../GST-Demand-Adjudication-Recovery.md`).

### Non-Filer / Unregistered / Summary
9. Section 62: after a Section 46 notice is ignored, expect **ASMT-13** best-judgment order (mirrored as DRC-07) — file the actual return within 30 days to auto-withdraw the order (interest/late fee still apply).
10. Section 63: expect **ASMT-14** notice → **ASMT-15** order.
11. Section 64: expect **ASMT-16** order (urgent cases only); apply for withdrawal via **ASMT-17** if erroneous; receive **ASMT-18** decision.

## WHERE

GST Portal (gst.gov.in) for all ASMT form filing and notice receipt.

## WHAT HAPPENS AFTER

A closure order (ASMT-12) ends the matter. A confirmed assessment order (ASMT-04/07/13/15/16) becomes appealable under Section 107 (`../GST-Appeals-Rectification-Review.md`) or, if unpaid, proceeds to recovery (`../GST-Demand-Adjudication-Recovery.md`).

## WHAT IF SOMETHING GOES WRONG

- **No response to ASMT-10 within the window**: officer may proceed to audit or formal demand proceedings.
- **ASMT-13 non-filer order not addressed**: recovery proceeds directly via the mirrored DRC-07; filing the actual return within 30 days is the only self-withdrawal route, and even then interest/late fee survive.
- **Section 64 summary order believed erroneous**: apply via ASMT-17 — a genuine but narrow correction route, not equivalent to a full appeal.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Drafting any ASMT-01, ASMT-03, or ASMT-11 substantive response.
- Any Section 62/63/64 best-judgment assessment — the taxpayer is in a reactive, disadvantaged position from the outset.
- Judging whether a scrutiny discrepancy is likely to escalate into formal demand proceedings.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| ASMT-10/11 deadline tracking (30-day window) | AUTOMATABLE | Pure calendar computation. |
| ASMT-13 30-day self-withdrawal window tracking | AUTOMATABLE | Pure calendar computation, high-value alert given the automatic-withdrawal relief is time-critical. |
| Discrepancy explanation (ASMT-11 substantive content) | PROFESSIONAL JUDGMENT REQUIRED / PARTIALLY AUTOMATABLE | Mechanical where the discrepancy is a simple reconciliation item MyCA's own data can explain; judgment-heavy otherwise. |
| Provisional-assessment application rationale | PROFESSIONAL JUDGMENT REQUIRED | A substantive request requiring genuine valuation/rate uncertainty to be articulated. |
| Bond/security amount computation (≤25% of bond) | AUTOMATABLE, given the bond amount | Pure arithmetic once the underlying bond figure is set by the officer. |

## MyCA Applicability Connection

### Applicability level

**Event-level**, consistent with `../GST-Demand-Adjudication-Recovery.md` and `../GST-Appeals-Rectification-Review.md` — triggered by department selection/action (scrutiny selection, non-filing notice, urgent revenue concern) or by taxpayer-initiated request (provisional assessment), not by any standing business-profile condition.

### Genuine gaps discovered

1. **Confirms the event-level applicability category** identified in the prior task (Demand/Adjudication/Recovery, Appeals/Rectification/Review) as a stable, recurring pattern across GST's entire dispute/enforcement lifecycle.
2. **No BP question or structure captures whether a business has ever requested provisional assessment** — relevant context (e.g., an ongoing valuation dispute) with no current data-model home.
3. **The ASMT-13 30-day self-withdrawal window is a genuinely high-value, purely deadline-driven alert opportunity** — a clean example of a narrow but valuable automatable sub-component within an otherwise judgment-heavy procedure category, worth flagging distinctly for the later architecture phase.

## Sources

`../../01_raw_sources/gst/assessment_scrutiny/SOURCES.md` (26 sources: 12 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; core Sections 59–64 unchanged in structure since 2017, no specific recent amendment identified in this pass.
