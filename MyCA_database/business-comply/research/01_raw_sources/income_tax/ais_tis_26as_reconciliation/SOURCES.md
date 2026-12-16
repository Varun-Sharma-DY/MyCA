# Sources — Income Tax: Withholding Reconciliation — AIS, TIS, Form 26AS & TDS/TCS Mismatch

Research date: 2026-09-16. Procedure ID: `PROC-ITAX-037` (new).

Governing-law context (AY 2026-27 = 1961 Act) cross-referenced in full from `../itr_1_2_3_4/SOURCES.md`. This file documents the **taxpayer's own pre-filing reconciliation workflow** — distinct from `../../tds_tcs/tds_returns_certificates/SOURCES.md`, which covers Form 26AS/AIS/TIS only from the **deductor's** angle (how their filing accuracy affects the deductee's Form 26AS). This file is the deductee/taxpayer-side mirror: how a taxpayer actually reads, disputes, and reconciles these statements before filing their own return.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | Income Tax Department — AIS (Annual Information Statement) feedback mechanism | Income Tax Department | Cross-referenced via secondary aggregation (Oquilia, "Reading Your AIS and Submitting Feedback on Transactions") | AIS is a comprehensive financial-transaction statement — salary, interest, dividends, mutual-fund/share transactions, property transactions, LRS remittances, credit-card payments, and other Specified Financial Transactions (SFT) — broader in scope than Form 26AS (TDS/TCS/advance-tax/self-assessment-tax/refunds only). |
| 2 | Income-tax Act, 1961 — Section 143(1)(a) (CPC's automated pre-processing checks) | Central Govt (mirrored) | Cross-referenced from `../assessments_notices_rectification_reassessment/SOURCES.md` | CPC compares a filed return's declared income against AIS during the 143(1) summary-intimation process — a declared-income-vs-AIS mismatch not pre-emptively addressed via AIS feedback can surface as a 143(1) discrepancy notice after filing. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 3 | Patron Accounting — AIS Mismatch: How to Fix Errors Before Filing ITR 2026 | https://www.patronaccounting.com/blog/ais-mismatch-correct-errors-before-itr | General workflow cross-check. |
| 4 | The Salary Investor — AIS Income Tax 2026: How to Read It and Fix Errors Before ITR | https://thesalaryinvestor.com/annual-information-statement-ais-2026/ | Cross-check. |
| 5 | VittSphere ONE — AIS, TIS, Form 26AS reconciliation before filing ITR AY 2026-27: complete pre-filing workflow | https://one.vittsphere.com/blog/itr/ais-tis-form-26as-reconciliation-itr-filing-ay-2026-27/ | Confirms the three-document relationship and recommended reconciliation SEQUENCE. |
| 6 | Ushma & Associates — AIS & TIS Mismatch: How to Correct Before Filing ITR (FY 2025-26) | https://ushmaassociates.com/ais-tis-mismatch-how-to-correct-before-filing-itr-fy-2025-26/ | Cross-check. |
| 7 | DraftLegalAI — AIS vs Form 26AS vs TIS: The Complete ITR Mismatch Guide (AY 2026-27) | https://www.lawreplyai.com/blog/ais-vs-form-26as-vs-tis-difference-mismatch-guide | Confirms the conceptual distinction: Form 26AS = tax-credit-only record built from deductor filings; AIS = the broader financial-transaction superset; TIS = an AIS-DERIVED summary showing a "processed/derived value" per category. |
| 8 | Tax Garden — Annual Information Statement (AIS) for AY 2026-27: How to Check, Fix Discrepancies, and File ITR | https://taxgarden.in/blog/annual-information-statement-ais-ay-2026-27-guide | Cross-check. |
| 9 | Oquilia — Reading Your Annual Information Statement (AIS) and Submitting Feedback on Transactions | https://www.oquilia.com/news/annual-information-statement-ais-submit-feedback | **Central mechanics source**: confirms the **AIS Feedback** online mechanism (incometax.gov.in) offers six feedback types — "correct," "not fully correct," "not correct," "duplicate," "relates to other person," "denied." If feedback is accepted, **TIS updates automatically** with the corrected "derived value," which then feeds the ITR pre-fill. The reporting **source entity gets 30 days** to respond to a feedback dispute. |
| 10 | MyFinancial — AIS Mismatch Correction: A Step-by-Step Process for AY 2026-27 | https://myfinancial.in/blog/ais-mismatch-correction-process | Cross-check on the recommended sequence: submit AIS feedback FIRST → wait for source-entity confirmation → TIS Accepted Value updates → THEN file the ITR using updated TIS values. |
| 11 | MyFinancial — Form 26AS, AIS and TIS Mismatch: Fix It Before Your ITR Is Rejected (AY 2026-27) | https://myfinancial.in/blog/form-26as-ais-mismatch-fix-itr-ay-2026-27 | Confirms: a taxpayer is **NOT required to wait** for AIS correction before filing — if feedback is rejected or still pending, file the ITR with the taxpayer's own correct, documented figures and retain the AIS feedback acknowledgment plus supporting documents for any later query. |
| 12 | Business Standard — Check out steps to fix errors in Annual Information Statement to file ITR | https://www.business-standard.com/amp/finance/personal-finance/check-out-steps-to-fix-errors-in-annual-information-statement-to-file-itr-124070400779_1.html | Cross-check. |

## Search queries run

1. "AIS Annual Information Statement feedback mechanism correction TIS mismatch ITR before filing 2026" (2026-09-16)

## Known limitations

- **No dedicated official Income Tax Department portal page was independently WebFetched** for the AIS-feedback mechanism specifically in this pass — the official mechanism's existence and six-category feedback taxonomy rest on convergent secondary-source aggregation (multiple independent sources describing the identical workflow), not a directly-fetched primary-source confirmation.
- **The exact current recommended AIS-reconciliation deadline before filing** (one source cites "typically by 15 September 2026" for AY 2026-27) was not independently, freshly verified against a primary CBDT circular — this is a filing-season-specific soft target, not a hard statutory deadline, and should be treated as `REQUIRES VERIFICATION` for currency in future years.
- **TIS's own current form number** — cross-referenced from this project's existing `tds_returns_certificates.md` finding (a single-sourced claim that TIS is "cited as Form 168" by one source) — was not independently re-verified in this pass; carried forward as `REQUIRES VERIFICATION`, not re-derived.
- **The exact mechanics of the source entity's 30-day response window** (what happens if the source entity disputes the taxpayer's feedback, versus simply not responding) were not exhaustively researched.
- **This file does not re-derive the deductor-side mechanics** (how a deductor's own TDS-return accuracy determines what appears in a deductee's Form 26AS/AIS in the first place) — fully cross-referenced to `../../tds_tcs/tds_returns_certificates/SOURCES.md`, not duplicated.
