# Income Tax Tax Collected at Source (TCS)

Built from `../../02_extracted_knowledge/tds_tcs/tcs_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

**Income Tax TCS (Section 394) is entirely separate from GST TCS (Section 52, already researched at `../../gst/GST-ECO-Compliance.md`)** — different statute, different collectors (not limited to e-commerce operators), different rates, different credit destination. **The 0.1% sale-of-goods TCS (old Section 206C(1H)) was REPEALED effective 1 April 2025** and must never be modeled as currently active.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-002 (existing "TCS Periodic Return Filing" placeholder, converted from NOT STARTED to DRAFTED and scope-expanded to include substantive collection rules per this task — not a new ID)
- **Procedure name:** Tax Collected at Source (TCS)
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The mechanism requiring specified sellers/collectors (motor-vehicle dealers, authorized dealers on foreign remittances, tour operators, sellers of specified commodities) to collect tax at the point of a covered transaction, remitting it to the government on the buyer's behalf. Exists to capture tax on specific high-value or capital-flight-sensitive transaction categories.

## WHEN (Trigger)

A covered transaction occurs: motor vehicle sale above ₹10 lakh, a foreign remittance under LRS (cumulative ₹10 lakh/year threshold), an overseas tour package sale, or a sale of a rate-rationalized commodity (alcohol/scrap/minerals/tendu leaves).

## WHAT INFORMATION IS REQUIRED

- Transaction category and value.
- For LRS: the remitting individual's **cumulative** remittance total across all purposes for the Tax Year.
- Purpose of the remittance (education-loan-funded = 0%; education/medical = 2%; tour package = 2% flat; other = 20% above ₹10 lakh).

## WHAT DOCUMENTS ARE REQUIRED

TAN (shared with TDS, `../TDS-Deductor-Compliance.md`); Form 143 (quarterly TCS return, successor to Form 27EQ, cross-referenced to `../TDS-Returns-Certificates.md`); TCS certificate — **⚠️ resolved 2026-09-16: Form 133, successor to Form 27D**, generated/downloaded exclusively via TRACES.

## HOW — Step-by-Step

1. Classify the transaction against the current Section 394 category list.
2. **Confirm the category is not the repealed sale-of-goods provision** (old 206C(1H)) — if it is, no TCS applies.
3. For LRS: track the individual's cumulative remittance total for the year; apply the purpose-specific rate once the ₹10 lakh cumulative threshold is crossed (0% education-loan, 2% education/medical, 2% flat tour package, 20% above threshold for other purposes).
4. For motor vehicles/commodities: apply the specific current rate (1% motor vehicles above ₹10 lakh; 2% for the rate-rationalized commodity categories).
5. Collect, deposit (**⚠️ resolved 2026-09-16: by the 7th of the following month via challan, same-day for book entry** — identical in structure to the general TDS deadline), and report via Form 143 (`../TDS-Returns-Certificates.md`).
6. Issue the TCS certificate to the buyer/remitter.

## WHERE

Income Tax Department e-Pay Tax portal (TAN-based); authorized-dealer banking channels for LRS remittances.

## WHAT HAPPENS AFTER

Collected TCS becomes a credit for the buyer/remitter, usable in their own self-assessment-tax computation (`../Self-Assessment-Tax.md`).

## WHAT IF SOMETHING GOES WRONG

- **Continuing to collect TCS under the repealed sale-of-goods provision**: an active compliance error — the amount should not be collected at all under current law.
- **LRS cumulative threshold miscalculated** (treating each remittance purpose separately rather than cumulatively): incorrect TCS application.
- **Wrong LRS purpose classification** (e.g., treating an education-loan-funded remittance as a general remittance): incorrect 0%-vs-2%-vs-20% rate applied.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Confirming a transaction is not subject to any now-repealed provision.
- Cumulative LRS-threshold tracking across multiple remittance types/purposes for the same individual within a year.
- Structuring remittances involving education loans vs. other purposes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Category classification and rate lookup (given a clear transaction type) | AUTOMATABLE | Deterministic given a current reference table. |
| LRS cumulative-threshold tracking | AUTOMATABLE, given complete remittance history | Requires aggregating across all purposes/transactions for the individual in the Tax Year — a genuine multi-transaction aggregation requirement. |
| Repealed-provision detection (flagging that sale-of-goods TCS no longer applies) | AUTOMATABLE | A simple, high-value negative check preventing an active compliance error. |
| Purpose classification for LRS remittances | PARTIALLY AUTOMATABLE | Mechanical for clear-cut cases (documented education loan); judgment-heavy for ambiguous purpose declarations. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level with a cumulative, multi-transaction aggregation requirement (LRS specifically)** — the income-tax-domain analogue of several cumulative-threshold patterns already identified in the GST domain (e.g., the employer-gift ₹50,000/FY threshold in GST Related/Distinct Persons research).

### Genuine gaps discovered

1. **No structure tracks an individual's cumulative LRS remittance total across purposes and transactions within a Tax Year** — directly analogous to, and confirming as a recurring pattern, the cumulative-threshold tracking gap first identified in the GST domain.
2. **No BP question captures whether a business is a TCS collector for motor vehicles, commodities, or as an authorized dealer/tour operator** — a business-model classification fact with no current representation.
3. **Confirms that "current vs. repealed" provisions require active, ongoing tracking** — a business or MyCA implementation relying on outdated training data could easily continue modeling the repealed sale-of-goods TCS as active, a concrete illustration of why the "separate current law from historical law" instruction matters operationally, not just academically.

## Sources

`../../01_raw_sources/tds_tcs/tcs_compliance/SOURCES.md` (25 sources: 8 official/T1–T2, 17 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: resolved the deposit-deadline and TCS-certificate-form-number open questions (see extracted-knowledge). One open question remains (any e-commerce-adjacent Income Tax TCS provision beyond GST TCS — not found, not confirmed absent).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; most specific and most recent anchors are the Finance Act 2026 LRS/commodity rate changes (effective 1 April 2026) and the Finance Act 2025 Section 206C(1H) repeal (effective 1 April 2025).
