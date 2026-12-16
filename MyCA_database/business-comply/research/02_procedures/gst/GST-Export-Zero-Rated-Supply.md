# GST Export / Zero-Rated Supply Compliance

Built from `../../02_extracted_knowledge/gst/export_zero_rated.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-046 (new)
- **Procedure name:** GST Export / Zero-Rated Supply Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal; RBI/FEMA (external, non-GST dependency for realization timelines).

## WHAT / WHY

The framework under which exports (and SEZ supplies, covered separately in `../GST-SEZ-Supply.md`) are taxed at 0% while still preserving full ITC — via either the LUT/bond route (no IGST paid, ITC refunded) or the IGST-payment route (IGST paid, then refunded). Exists to keep Indian exports internationally competitive by not embedding domestic tax into export prices.

## WHEN (Trigger)

Every export-of-goods or export-of-services transaction meeting the Section 2(5)/2(6) definitions.

## WHAT INFORMATION IS REQUIRED

- For goods: shipping bill/bill of export, export invoice.
- For services: the five Section 2(6) conditions (supplier location, recipient location, place of supply outside India, foreign-exchange/RBI-permitted-INR payment, non-same-legal-person test).
- Realization evidence: BRC/FIRC (services); export-proceeds realization tracked against the FEMA/RBI timeline (goods).
- Route chosen: LUT/bond vs. IGST-payment.

## WHAT DOCUMENTS ARE REQUIRED

LUT (`../LUT.md`, if that route chosen); export invoice; shipping bill/bill of export (goods) or BRC/FIRC (services); refund application documentation (`../GST-Refunds.md`).

## HOW — Step-by-Step

1. **Classify the supply**: export of goods, export of services (check all five Section 2(6) conditions), or SEZ supply (`../GST-SEZ-Supply.md`) — do not conflate with exempt or non-GST supplies.
2. **Choose the route**: LUT/bond (no IGST paid) or IGST-payment-then-refund.
3. **LUT route**: file LUT (`../LUT.md`) before the FY begins or before first export; export without IGST; claim refund of unutilized ITC (`../GST-Refunds.md`).
4. **IGST route**: pay IGST on the export invoice; claim refund of that IGST (`../GST-Refunds.md`).
5. **Track realization**: for goods, monitor the FEMA/RBI export-proceeds realization window; if proceeds are not realized in time, **deposit back any refund already received, plus interest, within 30 days** of that window's expiry.
6. Maintain BRC/FIRC (services) or shipping-bill/export-invoice records (goods) as the documentary backbone for any refund claim.

## WHERE

GST Portal (gst.gov.in) for LUT filing and refund applications; ICEGATE/customs systems for shipping bills (outside GST-specific infrastructure); banking channels for FIRC/BRC.

## WHAT HAPPENS AFTER

Approved refunds credit to the bank account on file; ITC remains available and usable in the interim on the LUT route.

## WHAT IF SOMETHING GOES WRONG

- **Export proceeds not realized within the RBI/FEMA window**: refund already received must be deposited back, with interest, within 30 days of the window's expiry.
- **Export-duty-payable goods**: IGST refund route is curtailed regardless of which route was chosen (current law since 1 October 2023).
- **Misclassifying a zero-rated supply as exempt**: results in unnecessary ITC reversal and lost refund eligibility — a common, costly practical error.
- **Section 2(6) condition failure** (e.g., recipient turns out to be the same legal person's own foreign branch): the transaction loses export-of-services status entirely, becoming an ordinary domestic taxable supply.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying borderline export-vs-exempt-vs-intra-entity transactions.
- Any export-duty-payable goods scenario.
- Monitoring the RBI realization-window/GST deposit-back interaction.
- LUT-vs-IGST-payment route selection as a cash-flow strategy.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Zero-rated vs. exempt vs. non-GST classification (given clear facts) | AUTOMATABLE | Deterministic given supply-category data; judgment-heavy at genuine boundary cases. |
| Section 2(6) five-condition check | PARTIALLY AUTOMATABLE | Mechanical for four of five conditions; the "not merely same legal person" test can require judgment. |
| Realization-window deadline tracking | AUTOMATABLE, given an accurate current RBI window figure | A high-value alert given the deposit-back-with-interest consequence — but depends on MyCA maintaining an up-to-date RBI parameter, an external dependency. |
| Refund-route selection | PROFESSIONAL JUDGMENT REQUIRED | A working-capital strategy decision. |
| BRC/FIRC and shipping-bill document collection | AUTOMATABLE for tracking/reminders; USER CONFIRMATION REQUIRED for the underlying banking/customs actions | MyCA can track what's needed and missing, not generate the documents itself. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level**, with a genuine **external regulatory dependency** (RBI/FEMA) layered on top — a structurally distinct case from every other transaction-level procedure researched so far, none of which depended on a non-GST regulator's own, independently-changing parameter.

### Genuine gaps discovered

1. **No BP question captures whether a business exports goods or services at all** — a fundamental, currently-missing business-model classification.
2. **No structure exists for tracking an externally-set regulatory parameter (the RBI export-realization window) that directly gates a GST deadline** — this is a new architectural category distinct even from the "shared reference-data gap" (GST rate-change dates) flagged under Time of Supply in an earlier task: that gap was for GST-internal reference data; this one requires ingesting and staying current with a **different regulator's** rules entirely.
3. **No BP question captures which refund route (LUT vs. IGST-payment) a business has chosen** — relevant to correctly modeling its ongoing compliance obligations and cash-flow profile.
4. **This procedure most clearly demonstrates that "current law" research itself has a shelf life tied to external, non-GST-Council decision-makers** — worth flagging as a distinct category of staleness risk for the later architecture phase, beyond the GST-notification-tracking already implied elsewhere in this project.

## Sources

`../../01_raw_sources/gst/export_zero_rated/SOURCES.md` (27 sources: 9 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The RBI realization-window figure is single-sourced and flagged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchor is the Finance Act 2023 amendment to Section 16, IGST Act, effective 1 October 2023.
