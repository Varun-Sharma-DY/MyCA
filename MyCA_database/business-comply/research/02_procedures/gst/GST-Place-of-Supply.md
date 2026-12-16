# GST Place of Supply

Built from `../../02_extracted_knowledge/gst/place_of_supply.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Highlighted recent change

**Section 13(8)(b) (intermediary services) was omitted by the Finance Act, 2026, effective 30 March 2026** — intermediary services' place of supply moved from the supplier's location to the Section 13(2) default (recipient's location), letting Indian intermediaries with genuine overseas clients now qualify as exporters. See the dedicated section below.

## Procedure Metadata

- **Procedure ID:** PROC-GST-032 (new)
- **Procedure name:** GST Place of Supply
- **Compliance category:** GST
- **Authority:** CBIC / GST Council, under the IGST Act, 2017.

## WHAT / WHY

The rule set that answers **where a supply is deemed to take place**, which in turn determines **whether IGST (inter-state) or CGST+SGST/UTGST (intra-state) applies**. Not a filing or a form — a determination that feeds every invoice, every return, and every tax computation.

## WHEN (Trigger)

Every single taxable supply requires a place-of-supply determination before the correct tax type can be charged — this is not a periodic or threshold-triggered procedure but a per-transaction determination.

## WHAT INFORMATION IS REQUIRED (transaction-level)

- Supplier's location (registered place of business).
- Recipient's location/registration status (registered vs. unregistered, address on record).
- Nature of supply: goods vs. services, and if services, which Section 12/13 specific category (if any) it falls under.
- For goods: whether movement is involved, and where movement terminates.
- For cross-border: whether recipient or supplier is located outside India.
- For intermediary services: whether the arrangement is genuinely an intermediary (facilitating a supply between two others) vs. a principal supply.

## WHAT DOCUMENTS ARE REQUIRED

No dedicated form — place of supply is a **mandatory field on every tax invoice** (Rule 46, cross-referenced to `../GST-Invoicing-Credit-Debit-Notes.md`), not a separately filed document.

## HOW — Decision Logic

1. **Goods or services?**
2. **Domestic (both parties in India) or cross-border (either party outside India)?** → routes to Section 10/12 (domestic) or Section 11/13 (cross-border).
3. **Does a specific-category override apply** (immovable property, events, restaurant, transport, telecom, banking, intermediary, etc.)? If yes, apply that category's rule. If no, apply the **default rule**: recipient-location for cross-border services (13(2)); registered-recipient-location or unregistered-address-on-record (else supplier location) for domestic services (12(2)); movement-termination location for domestic goods (10).
4. **Compare place of supply to supplier's location**: same state/UT → CGST+SGST/UTGST; different → IGST. SEZ transactions are always IGST regardless of physical state match.
5. **Populate the invoice** with the resulting place of supply and correct tax type.

## WHERE

Not portal-executed — a determination made during invoicing/billing, then reflected in GSTR-1/GSTR-3B and the invoice itself.

## WHAT HAPPENS AFTER

The determined tax type (IGST vs. CGST+SGST) flows into GSTR-1 outward-supply reporting, GSTR-3B liability computation, and the recipient's ITC eligibility (a CGST+SGST-charged invoice cannot be used to claim IGST credit and vice versa, in ordinary circumstances).

## WHAT IF SOMETHING GOES WRONG

- **Wrong tax type charged** (e.g., CGST+SGST charged when IGST was correct, or vice versa): Section 77, CGST Act / Section 19, IGST Act provide a mechanism to adjust — the correct tax must be paid, and the wrongly-paid tax can be claimed as a refund without the normal limitation period applying to that specific refund (cross-referenced to `../GST-Refunds.md`, not duplicated here).
- **Intermediary-services misclassification** (post-30 March 2026): could result in either an unwarranted export/zero-rating claim or, conversely, foregoing a legitimate export benefit — high financial stakes given the recency of the change.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any transaction where the applicable Section 12/13 category is genuinely ambiguous.
- Intermediary-service characterization, especially post-amendment given the new financial stakes.
- OIDAR recipient-location determination.
- Multi-state event/transportation/advertisement apportionment computations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Domestic vs. cross-border routing (Section 10/12 vs. 11/13) | AUTOMATABLE | Deterministic, given supplier/recipient country data. |
| Default-vs-specific-category matching | PARTIALLY AUTOMATABLE | Mechanical for clearly-categorized supplies (restaurant, passenger transport); judgment-heavy for services that could arguably fall into more than one category or into "intermediary" classification. |
| IGST vs. CGST+SGST determination (given place of supply) | AUTOMATABLE | Pure comparison logic once place of supply is established. |
| Intermediary-service characterization | PROFESSIONAL JUDGMENT REQUIRED | Frequently litigated distinction between "intermediary" and "principal supply on own account" — not mechanically resolvable. |
| SEZ transaction identification | AUTOMATABLE, given accurate SEZ-status data | Deterministic once counterparty SEZ status is known. |

## MyCA Applicability Connection

### Applicability level

**Universal at the transaction level** — every taxable supply needs this determination, but (unlike RCM) the specific rule that applies varies enormously by transaction type, making this a **rules-engine** requirement rather than a business-profile-level applicability question.

### Genuine gaps discovered

1. **No transaction-level data model exists for place-of-supply determination** — needs, at minimum: supplier state, recipient state/country, recipient registration status, supply category (goods/services + specific sub-category), movement-of-goods facts, and (for cross-border) the specific Section 13 override category. This is the same structural gap flagged under RCM (transaction-level, not business-profile-level input), now confirmed a second time by an independent procedure — reinforcing that this is a genuine, recurring architecture requirement rather than a one-off.
2. **No BP question or applicability structure captures whether a business provides intermediary services** — newly consequential given the Section 13(8)(b) amendment, and (like the Section 34(2) credit-note finding in the prior task) a distinction that could not have existed as a meaningful applicability dimension before this very recent law change.
3. **No structure captures HSN/SAC-to-place-of-supply-category mapping** — the specific-category overrides in Section 12/13 are keyed to service *type* (immovable property, events, transport, etc.), which is a classification layer not currently represented anywhere in the applicability architecture.

## Sources

`../../01_raw_sources/gst/place_of_supply/SOURCES.md` (21 sources: 6 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. The Section 13(8)(b) omission is well-corroborated (6+ sources) but not primary-text-verified. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-08-30 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is the Finance Act 2026 Section 13(8)(b) omission (Presidential assent 30 March 2026).
