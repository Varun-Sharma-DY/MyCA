# Income Tax TCS: Special Transactions, Rates & Thresholds

Built from `../../02_extracted_knowledge/tds_tcs/tcs_special_transactions.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ RESOLVED 2026-09-15 — jewellery/bullion (1%) and timber/forest produce (2.00%, down from 2.50%) rates confirmed

Both figures were previously flagged `REQUIRES VERIFICATION`; an official Income Tax Department source now confirms them.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-007 (**expanded 2026-09-15** to resolve its own former Open Questions #1 and #2)
- **Procedure name:** Income Tax TCS — Special Transactions, Rates & Thresholds
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

TCS obligations on specific high-value or specialized transaction categories — jewellery, bullion, timber/forest produce, parking/toll/mining/quarrying lease rights, and the 2025-introduced notified-luxury-goods category — filling the categories `Income Tax TCS (PROC-TDS-002)` explicitly identified as not yet catalogued, and adding the materially new luxury-goods scope expansion under Section 394(1).

## WHEN (Trigger)

Any of: a cash sale of bullion ≥₹2 lakh or jewellery ≥₹5 lakh; sale of timber/forest produce under a forest lease/licence; grant of a lease/licence/contract in a parking lot, toll plaza, mine, or quarry; sale of a notified luxury good priced above ₹10 lakh.

## WHAT INFORMATION IS REQUIRED

Transaction type and value; payment mode (cash vs. non-cash, for jewellery/bullion); item classification against the notified-luxury-goods list; lease/licence terms for parking/toll/mining/quarrying rights.

## WHAT DOCUMENTS ARE REQUIRED

Sale invoices; lease/licence agreements; TCS certificate (successor to Form 27D, form number not independently confirmed — cross-referenced to `../tcs_compliance.md`'s own open question).

## HOW — Step-by-Step

1. Identify the transaction as falling into one of these special categories (rather than the routine categories already documented in `TCS-Compliance.md`).
2. Check the category-specific threshold (₹2 lakh bullion / ₹5 lakh jewellery / ₹10 lakh luxury goods; no threshold identified for timber/forest produce or parking/toll/mining/quarrying beyond the transaction itself).
3. Collect TCS at the applicable rate: **2%** for parking/toll/mining/quarrying; **1%** for notified luxury goods; **1%** for jewellery/bullion (confirmed 2026-09-15); **2.00%** for timber/forest produce except tendu leaves (reduced from 2.50%, effective 1 April 2025, confirmed 2026-09-15).
4. Deposit and report via the standard TAN-based mechanism (Form 143, cross-referenced to `TDS-Returns-Certificates.md`).
5. Issue the TCS certificate to the buyer/licensee.

## WHERE

Standard TAN-based TCS filing mechanism, cross-referenced to `TCS-Compliance.md` and `TDS-Returns-Certificates.md`.

## WHAT HAPPENS AFTER

TCS collected is credited to the buyer/licensee's own tax account, usable against their final tax liability.

## WHAT IF SOMETHING GOES WRONG

- **Non-collection**: cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md` for the interest/penalty consequences (the general TCS-default framework applies identically to these special categories).
- **Misclassification of an item as/as not a "notified luxury good"**: risk of under-collection if wrongly excluded.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Borderline notified-luxury-goods classification.
- Complex lease/licence structuring for parking/toll/mining/quarrying rights.
- Timber/forest-produce transactions with multi-party lease/licence chains.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Threshold-crossing detection (jewellery/bullion/luxury goods) | AUTOMATABLE | Given transaction-level value and payment-mode data. |
| Notified-luxury-goods item classification | PROFESSIONAL JUDGMENT REQUIRED at the margins | Requires matching against an evolving notified list. |
| Parking/toll/mining/quarrying lease-right TCS trigger | AUTOMATABLE | Given lease/licence data. |
| TCS certificate issuance tracking | AUTOMATABLE | Standard deadline/status tracking. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, with an evolving/expandable category list** — unlike most procedures in this project, the set of "special TCS categories" is not fixed; the 2025 notified-luxury-goods addition demonstrates that Section 394(1)'s scope can be widened by CBDT notification without a statutory amendment, a structurally different risk (list can silently grow) from a fixed-threshold procedure.

### Genuine gaps discovered

1. **No structure tracks the current notified-luxury-goods list as a maintainable, updatable reference** — given this list can expand by CBDT notification, MyCA needs an update mechanism, not a hardcoded list.
2. **No structure tracks cash-vs-non-cash payment mode** for the jewellery/bullion threshold test.
3. **No structure tracks lease/licence agreements** as a data source for the parking/toll/mining/quarrying TCS trigger.
4. This procedure reinforces the pattern (already seen in the GST domain and in `TDS-Special-High-Value-Transactions.md`) that "special/high-value" tax categories often require external reference-data maintenance (notified lists, thresholds) beyond what a business's own transaction data can supply.

## Sources

`../../01_raw_sources/tds_tcs/tcs_special_transactions/SOURCES.md` (**20 sources after the 2026-09-15 expansion**: 7 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. Jewellery/bullion and timber/forest-produce rates are now confirmed via an official source (2026-09-15). See extracted-knowledge Open Questions (4 remaining items).

## Last Verified

- **Last verified date:** 2026-09-15 (expansion date; the original 2026-09-06 draft is superseded on the rate figures — not a full verification pass).
- **Source publication/update date:** Notified-luxury-goods provision dated 22 April 2025; timber/forest-produce rate reduction effective 1 April 2025; Section 394 consolidation effective 1 April 2026.
