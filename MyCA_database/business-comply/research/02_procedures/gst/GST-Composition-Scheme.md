# GST Composition Scheme — Complete Compliance

Built from `../../02_extracted_knowledge/gst/composition_scheme.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-030 (new)
- **Procedure name:** GST Composition Scheme
- **Compliance category:** GST
- **Authority:** CBIC / GST Council framework, GST Portal (gst.gov.in).

## WHAT

An optional, simplified GST regime letting small businesses (turnover ≤ ₹1.5 crore for goods, ≤ ₹50 lakh for services) pay a flat, low percentage of turnover as GST instead of item-by-item GST at standard rates — trading away ITC and invoice-level tax collection for radically simpler compliance.

## WHY

Section 10, CGST Act, 2017 exists specifically to reduce compliance burden for small taxpayers who would otherwise struggle with rate-wise invoicing, monthly returns, and ITC bookkeeping.

## WHEN

- **Opting in:** before the financial year begins (CMP-02, effective from next FY) or at initial GST registration.
- **Recurring compliance:** CMP-08 quarterly (18th of month after quarter-end); GSTR-4 annually (30 June).
- **Exit:** within 7 days of the withdrawal event (CMP-04); automatic the moment turnover breaches the threshold.

## WHAT INFORMATION IS REQUIRED

- Aggregate PAN-wide turnover for the preceding FY.
- Nature of supplies (goods/services/restaurant-type mix) — determines which of the two rate tracks and which rate applies.
- Whether any inter-state outward supply is made (disqualifying if yes, except limited notified service exceptions).
- Whether goods are notified-excluded (ice cream/pan masala/tobacco, etc.).
- Whether e-commerce sales occur, and whether goods-only/intra-state (permitted since Oct 2023) or otherwise (barred).

## WHAT DOCUMENTS ARE REQUIRED

CMP-02 (opt-in intimation); stock/ITC declarations (ITC-01 on exit); Bill of Supply (not Tax Invoice) for every outward supply while under the scheme.

## HOW — Step-by-Step

### Opting In
1. Confirm eligibility (turnover, supply-type, no inter-state/e-commerce-service breach).
2. File **CMP-02** on the GST Portal before the FY starts (new registrants select composition directly during `GST-Registration.md`).
3. Composition status becomes effective from the start of the following FY (or from registration date, for new registrants).

### Ongoing Compliance
4. Issue **Bill of Supply** for every outward supply — never a Tax Invoice; never collect GST separately from the customer.
5. Pay RCM tax at normal (non-composition) rates wherever RCM applies to an inward supply — composition status does not exempt RCM liability.
6. File **CMP-08** quarterly (self-assessed tax payment) by the 18th of the month after quarter-end (`../CMP-08.md`).
7. File **GSTR-4** annually by 30 June following FY-end (`../GSTR-4.md`).

### Exiting
8. If turnover breaches the threshold mid-year, the option **lapses automatically** that day — no waiting for a filing to take effect.
9. File **CMP-04** within 7 days of any withdrawal (voluntary or forced by breach).
10. File **ITC-01** within 30 days of exit, declaring input/semi-finished/finished-goods stock, to claim ITC now available under the regular scheme.
11. Switch immediately to Tax Invoices and the regular monthly/quarterly return cycle (GSTR-1/GSTR-3B).

## WHERE

GST Portal (gst.gov.in) — all forms filed online.

## WHAT HAPPENS AFTER

Composition status is visible on the GST Portal and to counterparties (composition dealers cannot pass ITC, which affects buyer purchasing decisions). Quarterly CMP-08 payments and the annual GSTR-4 constitute the entire ongoing filing burden — no monthly GSTR-1/GSTR-3B.

## WHAT IF SOMETHING GOES WRONG

- **Missed CMP-08/GSTR-4 deadline:** late fee and interest apply (see `../CMP-08.md`/`../GSTR-4.md` for exact figures — not duplicated here).
- **Turnover breach not self-reported:** the option lapses automatically regardless of whether CMP-04 was filed; continuing to operate as if still under composition after breach risks a Section 10(5) wrongful-availment finding.
- **Officer disputes eligibility:** CMP-05 (show-cause, 15-day reply window) → CMP-06 (taxpayer reply) → CMP-07 (officer's order, 30 days).
- **Wrongful availment confirmed:** liable for regular-scheme tax for the relevant period, plus penalty (10% of tax or ₹10,000, whichever higher, for non-fraud; larger for fraud) and Section 50 interest.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Mixed-supply eligibility edge cases (e.g., incidental service income approaching the service-tolerance carve-out for an otherwise-goods composition taxpayer — exact figure `REQUIRES VERIFICATION`).
- PAN-wide turnover aggregation across multiple GSTINs.
- Any Section 10(5) wrongful-availment proceeding.
- Deciding whether to opt in/out is a business-economics judgment (ITC forgone vs. compliance simplification) MyCA can inform but not decide.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Turnover-threshold eligibility check | AUTOMATABLE | Deterministic comparison against known thresholds, given accurate turnover data. |
| Rate-track determination (goods vs. service vs. restaurant) | PARTIALLY AUTOMATABLE | Mechanical for clean single-category businesses; judgment-heavy for mixed suppliers near the service tolerance. |
| CMP-02/CMP-04 form preparation | AUTOMATABLE for data population; USER CONFIRMATION REQUIRED for submission | Consistent with this project's standing principle that MyCA prepares but the taxpayer authorizes portal submission. |
| ITC-01 stock declaration on exit | PARTIALLY AUTOMATABLE | Stock valuation itself typically requires accounting-system data plus professional judgment on eligible ITC amounts. |
| Wrongful-availment risk detection (breach not yet self-reported) | AUTOMATABLE (detection) / PROFESSIONAL JUDGMENT REQUIRED (resolution) | MyCA can flag a turnover breach from transaction data; resolving/defending the position requires professional input. |

## MyCA Applicability Connection

### Applicability level

Business-level, conditional — depends on entity's turnover, supply-type mix, and prior-year figures. A genuinely selective (not universal) procedure, unlike the three payment/ITC/invoicing procedures researched previously.

### Genuine gaps discovered

1. **No BP question captures the goods-vs-service-vs-restaurant supply-type mix needed to select the correct composition rate track** — turnover alone (already likely captured, e.g. `BP-0xx`) is insufficient; the applicability layer needs a supply-type classification this project has not previously required at this granularity.
2. **No BP question captures inter-state-outward-supply status** — a binary fact that is fully disqualifying for composition eligibility, yet distinct from GST-registration state data already held.
3. **No BP question captures whether a business's goods fall into the Section 10(2)(e) notified-exclusion list** (ice cream/pan masala/tobacco/etc.) — an HSN-level fact not derivable from any existing business-profile field.
4. **PAN-wide (not GSTIN-wide) turnover aggregation** for composition eligibility is a computation the applicability layer has not previously needed to perform across GSTINs — flagged as a structural gap for any business with multiple GST registrations under one PAN.

None of these gaps were fixed in this task — documented only.

## Sources

`../../01_raw_sources/gst/composition_scheme/SOURCES.md` (25 sources: 7 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See `../../02_extracted_knowledge/gst/composition_scheme.md`'s Open Questions for the full unresolved list (6 items, mostly around exact exclusion lists and thresholds).

## Last Verified

- **Last verified date:** 2026-08-30 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchors are Notification 14/2019-CT (1 April 2019) and Notification 2/2019-CT(Rate) (1 April 2019).
