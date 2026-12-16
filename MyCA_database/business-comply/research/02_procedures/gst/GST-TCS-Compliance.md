# GST TCS Compliance

Built from `../../02_extracted_knowledge/gst/tcs_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

**GST TCS (Section 52) is entirely separate from Income Tax TCS (Section 206C, Income-tax Act)** — different statutes, different collector populations (only ECOs vs. sellers of specified goods/high-value general sales), different credit destinations (GST cash ledger vs. income tax account). Section 52's core mechanics (rate, matching, credit flow) are fully documented in `../GST-ECO-Compliance.md`; this file adds the incremental angles: the certificate-form difference from TDS, refund conditions, and late-fee/interest specifics.

## Procedure Metadata

- **Procedure ID:** PROC-GST-049 (new)
- **Procedure name:** GST TCS Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The compliance framework surrounding GST TCS collection by e-commerce operators — covering what happens after TCS is collected and deposited: the (absent) certificate mechanism, supplier-side credit acceptance, discrepancy handling, and refund of unutilized TCS-sourced balance.

## WHEN (Trigger)

Every taxable supply made through an ECO's platform by a third-party supplier (excluding Section 9(5)-notified supplies, cross-referenced to `../GST-ECO-Compliance.md`).

## WHAT INFORMATION IS REQUIRED (about the ECO-vs-supplier relationship)

- ECO's role classification per supply (Section 9(5) vs. Section 52 — `../GST-ECO-Compliance.md`).
- Supplier's GSTR-1/GSTR-3B filing status (gates refund eligibility).
- Supplier's overall compliance standing (outstanding non-compliance blocks refund).

## WHAT DOCUMENTS ARE REQUIRED

GSTR-8 (ECO's return, `../GSTR-8.md`); **no separate TCS certificate exists** — unlike TDS's GSTR-7A.

## HOW — Step-by-Step

1. ECO collects 0.5% TCS (mechanics in `../GST-ECO-Compliance.md`), deposits it, files GSTR-8.
2. Supplier's GSTR-1 is matched against the ECO's GSTR-8; **Section 52(9)** governs communication of any discrepancy to both parties.
3. Supplier accepts the TCS credit via the "TDS/TCS Credit Received" facility — the **same** mechanism used for GST TDS credit (`../GST-TDS-Compliance.md`).
4. Accepted TCS becomes usable Electronic Cash Ledger balance.
5. **Refund of unutilized balance**: available under Section 54 (`../GST-Refunds.md`), conditional on the supplier having filed both GSTR-1 and GSTR-3B and having no outstanding non-compliance.

## WHERE

GST Portal (gst.gov.in) — GSTR-8 filing, TDS/TCS Credit Received acceptance, refund application.

## WHAT HAPPENS AFTER

Accepted, unutilized TCS either offsets future output liability or is refunded.

## WHAT IF SOMETHING GOES WRONG

- **TCS collected but deposited late**: Section 50 interest (18%).
- **GSTR-8 filed late**: ₹200/day late fee, capped at **₹10,000** (higher than GSTR-7's ₹5,000 cap).
- **Non-collection or under-collection**: a serious compliance failure, potentially escalating to non-filer notices and the general offences/penalties framework (`../GST-Offences-Penalties-Prosecution.md`).
- **Refund sought while supplier has outstanding non-compliance**: refund blocked until the underlying issue is resolved.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Single-transaction/multiple-ECO TCS allocation.
- Refund applications where the supplier's compliance standing is unclear.
- Distinguishing GST TCS from Income Tax TCS exposure for businesses subject to both.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| TCS credit-acceptance tracking | AUTOMATABLE | A reminder opportunity, shared with the TDS credit-acceptance workflow. |
| Refund-eligibility check (filing status + compliance standing) | AUTOMATABLE, given accurate filing/compliance data | Deterministic once both facts are known. |
| Discrepancy diagnosis (Section 52(9)) | PARTIALLY AUTOMATABLE | Mechanical detection; resolving the cause may need investigation. |
| GST-vs-Income-Tax-TCS classification for a given business | PROFESSIONAL JUDGMENT REQUIRED at the margins | Generally clear-cut, but businesses with both exposures need careful separation. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level for suppliers, business-level (no-threshold) for ECOs** — mirrors the hybrid shape already established in `../GST-ECO-Compliance.md`; this file's incremental content (certificate absence, refund conditions) is itself business-state-dependent (filing/compliance status).

### Genuine gaps discovered

1. **Confirms, from the supplier side, the same credit-acceptance-reminder opportunity already flagged for TDS** — a single shared automation surface (the "TDS/TCS Credit Received" facility) serves both mechanisms, suggesting a unified MyCA reminder feature rather than two separate ones.
2. **No BP question captures a supplier's ongoing compliance standing** (outstanding filings/non-compliance) as a gating fact for TCS refund eligibility specifically — though general compliance-status tracking may already be implied elsewhere in the applicability architecture.
3. **The confirmed absence of a TCS certificate form** is itself a useful negative finding for MyCA's document-checklist logic — it should not generate a "missing TCS certificate" flag the way a missing GSTR-7A might reasonably be flagged for TDS.

## Sources

`../../01_raw_sources/gst/tcs_compliance/SOURCES.md` (22 sources: 6 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchor is Notification 15/2024-CT (10 July 2024), cross-referenced from `../GST-ECO-Compliance.md`.
