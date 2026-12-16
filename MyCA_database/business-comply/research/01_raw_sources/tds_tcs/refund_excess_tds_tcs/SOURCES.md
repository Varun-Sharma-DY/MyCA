# Sources — Refund of Excess TDS/TCS: Deductor-Side (Form 26B/139) & Deductee-Side Mechanisms

Research date: 2026-09-15. Procedure ID: `PROC-TDS-021` (new — `../tds_returns_certificates.md` documents Form 26AS as the deductee's tax-credit record, but no procedure anywhere in this project researches the actual REFUND mechanism for excess TDS/TCS. `../interest_penalties_defaults.md` documents default/penalty consequences in depth but not this file's opposite scenario — an over-deduction/over-deposit requiring a refund).

## Scope Note — Two Genuinely Different Refund Populations

This file covers **two distinct refund scenarios**, each with its own mechanism:
1. **Deductor-side**: a company deposits TDS in excess of what was actually deductible (e.g., a duplicate challan payment, a wrong PAN causing a double deduction) and seeks a refund of its own excess deposit, via **TRACES/Form 26B**.
2. **Deductee-side**: a taxpayer whose TDS/TCS was correctly deducted/collected but who has no resulting tax liability (or a lower one), and claims the excess back through their **own income-tax return**, with Section 244A interest.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | TRACES — TDS Reconciliation Analysis and Correction Enabling System, Refund FAQ | Income Tax Department (TRACES) | https://traces61contents.tdscpc.gov.in/en/faq-dedu-refund.html | **Official TRACES reference** on the deductor-side refund-request process. |
| 2 | Deductor-side refund process — Form 26B (CURRENT) | Central Govt (via secondary aggregation) | https://www.taxcorner.co.in/2020/08/refund-of-tds-to-deductor-to-claim-by-form-26b-from-traces.html | A deductor submits a **"Request for Refund"** on TRACES; **Form 26B** is the **acknowledgement receipt** of that request, to be submitted **within 14 days** to the Assessing Officer along with supporting documents. |
| 3 | Deductor-side refund status tracking (CURRENT) | Central Govt (via secondary aggregation) | https://prakashaandco.com/tds-refund-process-guide/ | The deductor tracks status via **"Track Refund Request"** under the **"Statements/Payments"** tab on TRACES. |
| 4 | Interest on the deductor's own excess-deposit refund (CURRENT) | Central Govt (via secondary aggregation) | https://prakashaandco.com/tds-refund-process-guide/ | Interest runs **from the date of filing the Form 26B refund claim** — **not** from the original date of excess deposit — **until the date the refund is granted**. |
| 5 | Deductee-side refund and Section 244A interest (CURRENT) | Central Govt (mirrored) | https://taxgarden.in/blog/how-to-claim-tds-refund-process-online-india-ay-2026-27 | **Section 244A**: interest at **6% per annum**, from the date of payment to the date of refund, where the refund is **delayed beyond 3 months from the end of the relevant assessment year**. Claimed by the deductee through their **own income-tax return**, based on the TDS/TCS credit reflected in their Form 26AS/AIS. |
| 6 | Approval-authority thresholds for large deductor-side refunds (CURRENT, figures require reconciliation) | Central Govt (via secondary aggregation) | https://prakashaandco.com/tds-refund-process-guide/ | Refund amounts **exceeding ₹1 lakh or ₹10 lakh** require **prior approval from the Additional Commissioner or Commissioner** respectively — the source cites both figures together without clearly separating which threshold triggers which specific approving authority; **not independently, precisely reconciled** in this pass. |
| 7 | Form 26B renumbering (CURRENT — single-sourced) | Central Govt (via secondary aggregation) | https://legaldev.in/latest/form-139-excess-tds-tcs-refund | States **Form 26B is renumbered to "Form 139"** under the new Act. **This figure is single-sourced in this pass and was not independently corroborated.** It is also worth noting, purely as a naming coincidence flagged for clarity and not as a substantive conflict, that "Form 139" is a name that could be confused with the *income-tax-return* forms family (ITR-1 through ITR-7 are filed under Section 139) under the 1961-Act numbering convention — MyCA must not conflate a "Form 139" refund-acknowledgement form with an income-tax return. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 8 | Learn by Quicko — TRACES: Request for TDS Refund Form 26QB | https://learn.quicko.com/traces-request-tds-refund-form-26qb | Cross-check (Note: this source's title references Form 26QB, the property-TDS challan-cum-statement form, in a refund context — possibly describing a property-TDS-specific refund variant rather than the general Form 26B process; not independently reconciled). |
| 9 | Jurishour — Form 26B Can't Be Forced After TDS Assessment: Delhi High Court Orders Rs. 53 Crore Refund | https://www.jurishour.in/direct-tax/form-26b-cant-be-forced-after-tds-assessment/ | Case-law cross-check illustrating a real, large-value deductor-side refund dispute. |
| 10 | Prakasha & Co — TDS Refund Process (8 Steps) | https://prakashaandco.com/tds-refund-process-guide/ | Primary secondary source for the step-by-step process, approval thresholds, and interest-timing findings. |
| 11 | CAclubindia — How to Claim Refund of Excess TDS Challan Deposited by Mistake | https://www.caclubindia.com/forum/refund-of-excess-tds-amount-deposited-by-mistake-613023.asp | Cross-check, practitioner-forum discussion of the mistaken-challan scenario specifically. |
| 12 | Tax Garden — Claim TDS Refund Process 2026 | https://taxgarden.in/blog/how-to-claim-tds-refund-process-online-india-ay-2026-27 | Deductee-side process cross-check. |
| 13 | LegalDev — Form 26B (Now Form 139): Claim Your Excess TDS Refund | https://legaldev.in/latest/form-139-excess-tds-tcs-refund | Source of the Form 139 renumbering claim. |

## Search queries run

1. "refund of excess TDS deducted deductor Form 26B Section 237 239 244A interest deductee refund claim ITR TRACES online refund request 2026"

## Known limitations

- Direct WebFetch of the official TRACES refund-FAQ page was not attempted in this pass; found via search-result aggregation.
- **The exact approval-authority threshold split (₹1 lakh vs. ₹10 lakh, Additional Commissioner vs. Commissioner) was not precisely reconciled** — the single source citing both figures did not clearly map which figure triggers which specific authority level; flagged `REQUIRES VERIFICATION`.
- **Form 26B's renumbering to "Form 139" is single-sourced and not independently corroborated** — flagged prominently given the naming-collision risk with the unrelated Section 139 ITR-filing forms family under the 1961-Act numbering.
- **Sections 237/239** (the general income-tax refund provisions underlying the deductee-side ITR-based refund claim) were named in the search query but **not independently, substantively researched** in this pass beyond the general "claimed via the ITR" framing — this file does not establish their detailed current mechanics.
- **Whether a deductor-side Form 26B refund claim can be filed once a TDS assessment/demand proceeding is already underway** was touched on by one case-law source (suggesting a court found it could not be "forced" post-assessment in that specific case) but **not independently, generally researched** as a settled rule.
- **The current processing-timeline expectations** for deductor-side refunds were described only generally ("several weeks or months depending on approval, verification, and refund amount"), not pinned to a specific service-level commitment.
- **Form 26QB's own refund mechanism** (property-TDS-specific, per source #8's title) was not independently distinguished from the general Form 26B process — flagged as a possible distinct sub-mechanism not fully researched here.
