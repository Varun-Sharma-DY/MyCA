# GST Input Service Distributor (ISD) — Registration, Distribution & Compliance

Built from `../../02_extracted_knowledge/gst/isd_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent change

**Effective 1 April 2025, ISD registration and distribution became mandatory** (not elective) for any office receiving common third-party input-service invoices attributable to distinct persons — cross-charge is no longer a valid alternative for this specific category, though it continues for internally-generated goods/services. RCM-paid input-service credit is now also distributable via ISD, previously excluded.

## Procedure Metadata

- **Procedure ID:** PROC-GST-044 (new)
- **Procedure name:** GST Input Service Distributor (ISD)
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The mechanism by which a business office that centrally receives third-party input-service invoices (e.g., a head office contracting a common auditor, software vendor, or consultant on behalf of multiple branch GSTINs) distributes the resulting ITC to those branches. Exists to correctly allocate credit to the units that actually benefit from the service, since ITC otherwise sits with whichever GSTIN happened to receive the invoice.

## WHEN (Trigger)

Any office of a registered person receives a tax invoice for an input service attributable (wholly or partly) to one or more distinct persons (other GSTINs under the same PAN) — this now **mandatorily** triggers ISD registration and distribution, not a discretionary choice.

## WHAT INFORMATION IS REQUIRED

- Which input-service invoices are attributable to which recipient GSTIN(s).
- Turnover figures for each recipient GSTIN (for pro-rata multi-recipient distribution).
- Eligible vs. ineligible ITC classification per Section 16/17 (`../GST-ITC.md`).

## WHAT DOCUMENTS ARE REQUIRED

ISD invoice (issued by the ISD to each recipient); GSTR-6 (cross-referenced to `../GSTR-6.md`).

## HOW — Step-by-Step

1. Identify any office receiving third-party input-service invoices attributable to distinct persons.
2. Register that office as an **ISD** (separate from its ordinary GST registration).
3. For each input service: determine if it's attributable to a **single** recipient (distribute entirely to that recipient) or **multiple** recipients (distribute pro rata by turnover).
4. Verify Section 16 eligibility before distributing — an ISD invoice's existence alone does not create ITC eligibility.
5. Distribute **both eligible and ineligible** credit, clearly marked, via the ISD invoice.
6. Choose the tax-head conversion where applicable (CGST↔IGST, IGST↔CGST) at the ISD's option.
7. Distribute **within the same month** the credit becomes available.
8. Report via **GSTR-6** (mechanics in `../GSTR-6.md`), filing nil returns in months with no distribution activity, for as long as the ISD registration remains active.

## WHERE

GST Portal (gst.gov.in) — ISD registration and GSTR-6 filing.

## WHAT HAPPENS AFTER

Recipient GSTINs receive their share of ITC (eligible portion) via the ISD invoice, usable in their own ITC computation (`../GST-ITC.md`).

## WHAT IF SOMETHING GOES WRONG

- **Continuing to use cross-charge for third-party common services post-1-April-2025**: no longer compliant — a systems/process gap requiring remediation.
- **Distribution exceeds available credit, or is not made in the same month**: a Rule 39 violation.
- **ISD invoice issued but underlying Section 16 eligibility not actually met**: per judicial clarification, the invoice's existence doesn't itself validate the distribution — the recipient's claim remains exposed.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying whether an invoice is genuinely "common"/attributable to distinct persons vs. solely the receiving office's own expense.
- Transitioning an existing cross-charge system to mandatory ISD — a significant process change.
- Pro-rata-by-turnover computations across multiple recipients.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Single-recipient distribution | AUTOMATABLE | Deterministic, given accurate invoice-to-recipient attribution. |
| Pro-rata multi-recipient distribution (turnover-based) | AUTOMATABLE, given accurate turnover data | Formula-driven arithmetic. |
| Invoice-attribution classification (which office genuinely benefits) | PROFESSIONAL JUDGMENT REQUIRED / PARTIALLY AUTOMATABLE | Mechanical for clearly single-branch expenses; judgment-heavy for genuinely shared services. |
| Section 16 eligibility verification before distribution | AUTOMATABLE, given the underlying eligibility determination | Cross-referenced to `../GST-ITC.md`'s own automation classification. |
| Cross-charge-vs-ISD routing decision for a given expense | PROFESSIONAL JUDGMENT REQUIRED | Now largely settled by the mandate for third-party services, but boundary cases (is this "internally generated" or a "third-party service"?) still need judgment. |

## MyCA Applicability Connection

### Applicability level

**Business-structure-level** — applies only to businesses with **multiple GSTINs under one PAN** that centrally receive common input services; a materially narrower population than most GST procedures researched, but a **mandatory**, not optional, obligation once that structural fact is true.

### Genuine gaps discovered

1. **No BP question captures whether a business holds multiple GSTINs under one PAN with centrally-procured common services** — a structural fact that, since 1 April 2025, converts directly into a mandatory registration/compliance obligation, not merely a planning option as before.
2. **No BP question or structure distinguishes "third-party input service" from "internally-generated good/service"** for a given common expense — the exact boundary line between the now-mandatory-ISD category and the still-optional-cross-charge category.
3. **The turnover-based pro-rata apportionment formula requires per-recipient-GSTIN turnover data as a recurring input** — a genuinely different data shape (multi-entity, period-based) from most single-GSTIN procedures researched so far.

## Sources

`../../01_raw_sources/gst/isd_compliance/SOURCES.md` (33 sources: 12 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged; one flagged effective-date discrepancy (see extracted-knowledge Open Questions, 4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and well-corroborated anchor is 1 April 2025 (Notification 16/2024-CT, Finance Act 2024).
