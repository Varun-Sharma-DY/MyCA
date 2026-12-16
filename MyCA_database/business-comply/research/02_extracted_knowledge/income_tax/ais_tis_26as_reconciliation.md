# Income Tax: Withholding Reconciliation — AIS, TIS, Form 26AS & TDS/TCS Mismatch — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/ais_tis_26as_reconciliation/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Scope Note — Taxpayer-Side Mirror of the Deductor-Side Research

This file documents the **taxpayer's own pre-filing reconciliation workflow** for AIS/TIS/Form 26AS — the deductee/taxpayer-side counterpart to `../../tds_tcs/tds_returns_certificates.md`, which covers the same three documents only from the **deductor's** angle (how a deductor's filing accuracy determines what appears in a deductee's records). This file is genuinely new: how a taxpayer actually reads, disputes, and reconciles these statements before filing their own return.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 143(1)(a) — CPC's automated pre-processing check, which compares a filed return's declared income against AIS.

## The Three Documents and Their Relationship (Current)

| Document | Scope | Role |
|---|---|---|
| **Form 26AS** | Consolidated tax-CREDIT statement only — TDS deducted, TCS collected, advance tax, self-assessment tax, refunds | Built directly from deductors' own quarterly TDS/TCS returns (cross-referenced to `../../tds_tcs/tds_returns_certificates.md`) |
| **AIS (Annual Information Statement)** | A **broader** financial-transaction statement — salary, interest, dividends, mutual-fund/share transactions, property transactions, LRS remittances, credit-card payments, and other Specified Financial Transactions (SFT) | The superset; not limited to TDS/TCS credit |
| **TIS (Taxpayer Information Summary)** | An **AIS-derived** summary, showing a processed "derived value" per category | Feeds the ITR pre-fill directly |

## The AIS Feedback Mechanism (Current)

An online mechanism on the e-filing portal to dispute, correct, or confirm AIS entries, offering **six feedback types**: correct, not fully correct, not correct, duplicate, relates to another person, denied. If feedback is accepted, **TIS updates automatically** with the corrected derived value, which then flows into the ITR pre-fill. The **reporting source entity gets 30 days** to respond to a feedback dispute.

## Recommended Reconciliation Sequence (Current, Practical)

1. **Submit AIS feedback first** for any discrepancy against the taxpayer's own records.
2. **Wait for source-entity confirmation** (up to 30 days).
3. **TIS Accepted Value updates** once resolved.
4. **File the ITR** using the updated TIS values.

**Critically, a taxpayer is NOT required to wait for AIS correction before filing.** If feedback is rejected or still pending when the filing deadline approaches, the taxpayer should file with their own correct, documented figures and **retain the AIS feedback acknowledgment plus supporting documents** for any later query — filing an ITR with figures differing from AIS without having submitted feedback first creates an unexplained mismatch that CPC's Section 143(1)(a) comparison can flag.

## Why This Matters — The Cost Asymmetry

Correcting AIS errors **before** filing is materially cheaper and simpler than responding to a Section 143(1) discrepancy notice **after** filing (cross-referenced to `../assessments_notices_rectification_reassessment.md`) — CPC's automated comparison of declared income against AIS is the mechanism that surfaces unresolved mismatches downstream.

## Dependencies on Other Procedures

- **TDS Returns, Certificates & Corrections** (`../../tds_tcs/tds_returns_certificates.md`) — the deductor-side mechanics determining what appears in a deductee's Form 26AS/AIS in the first place; not re-derived here.
- **ITR-1/2/3/4, ITR-5, ITR-6, ITR-7** — the AIS/TIS-reconciled figures feed directly into the pre-filled return.
- **Assessments, Notices, Rectification & Reassessment** (`../assessments_notices_rectification_reassessment.md`) — an unresolved AIS mismatch can surface as a Section 143(1)(a) discrepancy notice post-filing.
- **Defective Returns, Verification, ITR-V & Filing Corrections** (`../defective_returns_verification_itrv.md`) — a TDS-credit-claimed-without-corresponding-income mismatch is a documented common defective-return trigger, directly related to AIS/26AS reconciliation quality.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any AIS entry the taxpayer disputes but the source entity does not correct within the response window.
- Material, unresolved AIS-vs-books discrepancies where the correct figure is genuinely ambiguous.
- Any Section 143(1)(a) discrepancy notice arising from an unreconciled AIS mismatch.

## Sources

See `../../01_raw_sources/income_tax/ais_tis_26as_reconciliation/SOURCES.md` (12 sources: 2 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The three-document relationship, the AIS feedback mechanism, and the recommended reconciliation sequence are well-corroborated across multiple independent sources. No dedicated official portal page was independently WebFetched. No conflict logged.

## Open Questions

1. **The exact current recommended AIS-reconciliation soft deadline before filing** — cited as "typically 15 September" by one source for AY 2026-27, not independently verified against a primary CBDT circular, and likely to shift year to year.
2. TIS's own current official form number — a pre-existing, single-sourced `REQUIRES VERIFICATION` item carried forward from `../../tds_tcs/tds_returns_certificates.md`, not independently re-resolved here.
3. The exact mechanics of what happens if a source entity actively disputes (rather than simply not responding to) a taxpayer's AIS feedback.
