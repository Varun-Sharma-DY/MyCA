# GST Time of Supply — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/time_of_supply/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 12** (time of supply of goods), **Section 13** (time of supply of services), **Section 14** (time of supply on change in rate of tax). **Notification No. 66/2017-CT** (15 Nov 2017) — exempts registered persons (other than composition taxpayers) from paying tax on advances received for **supply of goods**.

## Why Time of Supply Matters

Time of supply fixes **when GST liability arises** — which tax period it falls in, which return it must be reported in, and (via Section 14) which tax rate applies if a rate changes mid-transaction. It is distinct from, but works alongside, place of supply (the "where") and valuation (the "how much").

## Time of Supply of Goods — Section 12 (Forward Charge)

**General rule — earliest of:**
1. Date of issue of invoice (or the last date the invoice was *required* to be issued under Section 31, if issued late), or
2. Date the supplier **receives payment** with respect to the supply.

**Practical override — Notification 66/2017-CT**: because tax on **advances for goods** is exempted from being taxed at receipt (for all registered persons except composition taxpayers), the payment-date leg of the test is effectively **neutralized for goods** in ordinary practice — time of supply for goods, for non-composition taxpayers, is in practice almost always the **invoice date** (or the Section 31-required invoice date, if later than actual issuance). Composition taxpayers do **not** get this exemption and must still apply the literal earliest-of-invoice-or-payment test.

**Where invoice precedes actual removal/delivery** (Section 12(3)): time of supply is deemed to be the date of **removal/delivery** of goods, if earlier than the invoice date test above — i.e., an early invoice does not itself accelerate liability beyond the point goods actually move/are delivered, in this specific configuration. `REQUIRES VERIFICATION` — the precise interaction between 12(1)/12(2)'s general rule and 12(3)'s deeming provision was not independently confirmed against primary text.

## Time of Supply of Services — Section 13 (Forward Charge)

**General rule:**
- If the invoice is issued **within the Section 31 time limit** (30 days from provision of service, generally): earliest of (a) invoice date, or (b) payment-received date.
- If the invoice is **not** issued within that time limit: earliest of (a) date of provision of service, or (b) payment-received date.

Unlike goods, **there is no Notification 66/2017-type exemption for services** — advances received for services **remain fully taxable at the time of receipt**, a materially different practical outcome from goods.

**Continuous supply of services** (recurring/periodic supply under a contract exceeding 3 months, or as otherwise defined): the Section 31 invoice-issuance deadline itself shifts — invoice due on/before the contractually-ascertainable payment due date, or (if not ascertainable from contract) before/at the time payment is actually received. This shifted invoice deadline then feeds back into the general Section 13 earliest-of test above.

## RCM Time of Supply (Sections 12(3)/13(3) — RCM sub-rule)

Cross-referenced in full to `../rcm.md` (researched in this same task) — not re-derived here. Summary: earliest of payment-date-in-recipient's-books, payment-date-per-bank, or 60 days from invoice/self-invoice date.

## Vouchers — Sections 12(4)/13(4)

- If the supply the voucher represents is **identifiable at the time of issue** (e.g., a voucher redeemable for one specific product/service): time of supply = **date of issue** of the voucher.
- If **not identifiable** at issue (e.g., a general-value gift voucher redeemable against any product in a catalogue): time of supply = **date of redemption**.

## Residual Provisions — Sections 12(5)/13(5)

Where time of supply cannot be determined under the above rules (a genuine gap-filler): if a periodical return must be filed, time of supply = the due date for filing that return; in any other case, the date on which tax is actually paid.

## Change in Rate of Tax — Section 14

Applies when a supply is made **around** the effective date of a GST rate change, using a **"two-out-of-three"** test across three events — (i) date of actual supply, (ii) date of invoice issuance, (iii) date of payment receipt:

| Supply completed | Invoice issued | Payment received | Rate applied |
|---|---|---|---|
| Before rate change | After rate change | After rate change | Earlier of invoice/payment date determines rate — **new rate** typically applies if both invoice and payment fall after the change |
| After rate change | Before rate change | Before rate change | **Old rate** applies (invoice and payment both precede the change, even though supply itself is after) |
| (General principle) | — | — | **Whichever two of the three events fall on the same side of the rate-change date "wins"** — the rate applicable to that majority-side determines the tax rate for the whole transaction |

This section exists purely to remove ambiguity in transactions that straddle a rate-change effective date — it does not apply in the absence of any rate change.

## Interest Implications

Once time of supply is fixed, that date determines the **tax period** in which the liability must be reported and paid. Reporting/paying in a **later** period than the correct time-of-supply period constitutes late payment, attracting Section 50 interest (cross-referenced to `../payment_and_ledgers.md` — not re-derived here) computed from the **correct** (not the actual-filing) due date.

## Dependencies on Other GST Procedures

- **GST Invoicing** (`../invoicing.md`) — Section 31's invoice-issuance deadlines are directly incorporated into the Section 12/13 tests.
- **GST Payment & Ledgers** (`../payment_and_ledgers.md`) — Section 50 interest consequence of a late time-of-supply determination.
- **RCM** (`../rcm.md`) — the RCM-specific sub-rule under Sections 12(3)/13(3).
- **GST Composition Scheme** (`../composition_scheme.md`) — composition taxpayers do not benefit from the Notification 66/2017 advance-on-goods exemption.
- **Place of Supply** (`../place_of_supply.md`, researched in this same task) — a parallel, independent determinant; together the two answer "when and where," which combined with Valuation ("how much") complete the tax computation.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any transaction straddling a GST rate-change effective date (Section 14's two-of-three-events test).
- Continuous-supply-of-services contracts where the payment due date is not clearly ascertainable.
- Voucher classification (identifiable vs. non-identifiable supply at issue) in complex loyalty/gift-card programs.

## Sources

See `../../01_raw_sources/gst/time_of_supply/SOURCES.md` (21 sources: 5 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 12/13 earliest-of tests and Notification 66/2017's goods-only advance exemption are well-corroborated. No conflict logged.

## Open Questions

1. Precise interaction between Section 12(1)/12(2)'s general rule and Section 12(3)'s removal/delivery deeming provision — `REQUIRES VERIFICATION`.
2. Continuous-supply-of-goods time-of-supply mechanics (as distinct from the well-covered continuous-supply-of-services rule) — not separately researched — `REQUIRES VERIFICATION`.
3. Associated-enterprises/related-party time-of-supply nuance for import of services (a Section 13(3) proviso referenced in passing) — not independently deep-researched — `REQUIRES VERIFICATION`.
4. Whether Notification 66/2017-CT has been amended or superseded since its 2017 issuance — no superseding notification found in this pass, but not exhaustively confirmed current — `REQUIRES VERIFICATION`.
