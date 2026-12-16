# TDS on Rent — Section 194-I

Built from `../../02_extracted_knowledge/tds_tcs/tds_rent_194i.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ 194-I and 194-IB thresholds converged at ₹50,000/month effective 1 April 2025

Routing between the two provisions now depends purely on the payer's Section 44AB audit-liability status, not on a threshold difference.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-017 (new)
- **Procedure name:** TDS on Rent — Section 194-I
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

TDS on rent paid by businesses/companies and by individuals/HUFs who were subject to tax audit in the preceding year — 2% for plant/machinery/equipment, 10% for land/building/furniture — at a threshold now aligned with Section 194-IB's ₹50,000/month.

## WHEN (Trigger)

Rent payment exceeding ₹6,00,000/year (₹50,000/month) by a business/company, or by an audited individual/HUF.

## WHAT INFORMATION IS REQUIRED

Asset category (plant/machinery/equipment vs. land/building/furniture); payer's Section 44AB audit-liability status (routes to 194-I vs. 194-IB).

## WHAT DOCUMENTS ARE REQUIRED

Lease/rent agreement; invoices; payee PAN.

## HOW — Step-by-Step

1. Determine payer category: business/company, or audited individual/HUF → Section 194-I; non-audited individual/HUF → Section 194-IB instead (`TDS-Special-High-Value-Transactions.md`).
2. Classify the leased asset: plant/machinery/equipment (2%) vs. land/building/furniture (10%).
3. Check the ₹50,000/month (₹6 lakh/year) threshold.
4. Deduct, deposit, and report via the standard Section 393 mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the payee's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Payer audit-liability determination.
- Composite lease classification across asset categories.
- Section 194-IC (JDA payments) applicability.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Payer audit-status routing (194-I vs. 194-IB) | AUTOMATABLE, given Tax-Audit-procedure data | Cross-referenced to `../../income_tax/tax_audit.md`. |
| Asset-category classification | AUTOMATABLE for clear cases / PROFESSIONAL JUDGMENT for composite leases | |
| Threshold-crossing detection | AUTOMATABLE | Given the current ₹50,000/month figure. |

## MyCA Applicability Connection

### Applicability level

**Payment-level, routed by a cross-procedure payer-status fact** — the first clean example in this domain of two sibling provisions (194-I/194-IB) converging on identical thresholds, leaving payer classification as the sole routing variable.

### Genuine gaps discovered

1. **No structure routes rent payments between 194-I and 194-IB based on the payer's own audit status** — a direct dependency on `../../income_tax/tax_audit.md`'s Section 44AB determination.
2. **No structure classifies composite leases** spanning both the plant/machinery and land/building rate categories.

## Sources

`../../01_raw_sources/tds_tcs/tds_rent_194i/SOURCES.md` (10 sources: 4 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** Threshold increase effective 1 April 2025 (Finance Act 2025).
