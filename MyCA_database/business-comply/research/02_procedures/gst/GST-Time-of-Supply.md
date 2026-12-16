# GST Time of Supply

Built from `../../02_extracted_knowledge/gst/time_of_supply.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-034 (new)
- **Procedure name:** GST Time of Supply
- **Compliance category:** GST
- **Authority:** CBIC / GST Council, under the CGST Act, 2017.

## WHAT / WHY

The rule set that answers **when GST liability arises** — fixing which tax period a supply must be reported and paid in. Exists to prevent both premature and delayed tax recognition, and to give a clean, mechanical answer even for advance payments, vouchers, and mid-transaction rate changes.

## WHEN (Trigger)

Every taxable supply requires a time-of-supply determination — not periodic, a per-transaction rule.

## WHAT INFORMATION IS REQUIRED (transaction-level)

- Invoice date (actual and Section-31-required).
- Payment-receipt date.
- Date of actual delivery/removal (goods) or provision (services).
- Whether the supply is goods or services (different rule sets, notably the Notification 66/2017 goods-only advance exemption).
- Whether the taxpayer is under composition (loses the Notification 66/2017 exemption).
- For continuous supply of services: contract payment-due-date terms.
- For vouchers: whether the underlying supply is identifiable at issuance.
- For rate-change-straddling transactions: dates of supply, invoice, and payment relative to the rate-change effective date.

## WHAT DOCUMENTS ARE REQUIRED

No dedicated form — reflected through the invoice date and the return period in which the supply is reported (GSTR-1/GSTR-3B).

## HOW — Decision Logic

1. **Goods or services?**
2. **Goods**: is the taxpayer a composition dealer? If not, apply the invoice-date rule (Notification 66/2017 neutralizes the advance-payment leg); if composition, apply the literal earliest-of-invoice-or-payment test.
3. **Services**: was the invoice issued within the Section 31 deadline (30 days, or the continuous-supply-adjusted deadline)? If yes, earliest of invoice/payment date; if no, earliest of service-provision/payment date.
4. **RCM?** Apply the RCM-specific sub-rule (`../GST-RCM.md`) instead of the forward-charge rule above.
5. **Voucher?** Identifiable supply at issue → issue date; otherwise → redemption date.
6. **Rate change straddling the transaction?** Apply Section 14's two-of-three-events test.
7. **None of the above resolves it?** Apply the residual rule (periodical-return due date, or actual tax-payment date).

## WHERE

Not portal-executed — a determination embedded in invoicing and return-filing, reflected in GSTR-1/GSTR-3B period selection.

## WHAT HAPPENS AFTER

The determined date fixes the GSTR-1/GSTR-3B period the supply must be reported in; a mismatch between actual reporting period and correct time-of-supply period is itself a compliance defect.

## WHAT IF SOMETHING GOES WRONG

- **Reported in the wrong period**: Section 50 interest applies from the correct (not actual) due date (`../GST-Payment-and-Ledgers.md`).
- **Rate-change-straddling transaction misapplied**: risk of charging the wrong rate, requiring correction via credit/debit note (`../GST-Invoicing-Credit-Debit-Notes.md`).
- **Advance-for-services not taxed at receipt**: a straightforward compliance gap, since no exemption exists for services (unlike goods).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any transaction straddling a GST rate-change effective date.
- Continuous-supply-of-services contracts with ambiguous payment-due-date terms.
- Voucher classification in complex loyalty/gift-card programs.
- Associated-enterprise/related-party time-of-supply nuances for cross-border services.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Forward-charge goods time-of-supply (invoice-date rule, non-composition) | AUTOMATABLE | Deterministic, given invoice date and Section-31-required-date. |
| Forward-charge services time-of-supply | AUTOMATABLE | Deterministic earliest-of test, given accurate invoice/payment/provision dates. |
| Continuous-supply invoice-deadline determination | PARTIALLY AUTOMATABLE | Mechanical if the contract clearly states a payment due date; judgment-heavy otherwise. |
| Rate-change two-of-three-events test | AUTOMATABLE | Deterministic given the three dates and the rate-change effective date — but detecting *that* a rate change occurred requires an up-to-date rate database. |
| Voucher identifiable-vs-non-identifiable classification | PROFESSIONAL JUDGMENT REQUIRED at the margins | Clear-cut for single-product vouchers; ambiguous for flexible/multi-category vouchers. |

## MyCA Applicability Connection

### Applicability level

**Universal at the transaction level**, alongside Place of Supply — a rules-engine requirement rather than a business-profile-level applicability question.

### Genuine gaps discovered

1. **No transaction-level data model exists for time-of-supply determination** — needs invoice date, payment date, delivery/provision date, and (for the rate-change case) a rate-change effective-date reference table. This is the **third** procedure in this task (after RCM and Place of Supply) to independently confirm the same structural gap — transaction-level input capture is now a repeatedly-validated architectural requirement, not a one-off observation.
2. **No BP question distinguishes composition-taxpayer status for time-of-supply purposes specifically** — composition status is presumably already captured for other reasons (cross-referenced to `../GST-Composition-Scheme.md`'s applicability findings), but this procedure surfaces a *new use* for that same fact (loss of the Notification 66/2017 exemption), reinforcing that a single BP fact can have multiple, procedure-specific downstream consequences the applicability layer must eventually wire up.
3. **No structure exists for tracking GST rate-change effective dates** as a reference-data requirement for Section 14 determinations — distinct from any per-business or per-transaction input; this is a **shared reference-data gap**, not a business-profile gap.

## Sources

`../../01_raw_sources/gst/time_of_supply/SOURCES.md` (21 sources: 5 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-08-30 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchor is Notification 66/2017-CT (15 Nov 2017), current status not exhaustively reconfirmed.
