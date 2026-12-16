# GST Reverse Charge Mechanism (RCM)

Built from `../../02_extracted_knowledge/gst/rcm.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-031 (new)
- **Procedure name:** GST Reverse Charge Mechanism (RCM)
- **Compliance category:** GST
- **Authority:** CBIC / GST Council (Section 9(3)/9(4)/9(5) notifications), GST Portal.

## WHAT / WHY

RCM flips who pays GST to the government — the **recipient**, not the supplier — for specifically notified goods/services, certain unregistered-supplier purchases by real-estate promoters, all import of services, and (via the related Section 9(5) mechanism) certain e-commerce-platform-routed services. It exists to capture tax where the supplier is unregistered, hard to track, or outside India, or where the government has chosen to place compliance burden on a larger/more traceable recipient.

## WHEN (Trigger)

Whenever a registered recipient receives a good/service falling in a notified RCM category, or imports a service from outside India, or (for real-estate promoters) buys cement/falls below the 80% registered-procurement threshold from unregistered suppliers.

## WHAT INFORMATION IS REQUIRED (transaction-level)

- Nature of the goods/service received (to match against the notified lists).
- Supplier's registration status (registered vs. unregistered) — determines self-invoice-vs-supplier-invoice path.
- Supplier's location (in India vs. outside — import-of-service RCM).
- Recipient's entity type/category (many RCM entries are conditional on the recipient being a "business entity," body corporate, etc.).
- Date of receipt of goods/services, date of payment, date of any supplier invoice — for time-of-supply determination.
- For real-estate promoters: cumulative registered vs. unregistered procurement ratio for the FY.

## WHAT DOCUMENTS ARE REQUIRED

Self-invoice (Section 31(3)(f), unregistered-supplier scenarios, within 30 days per Rule 47A); payment voucher (Section 31(3)(g)); the supplier's own invoice where the supplier is registered and RCM-notified.

## HOW — Step-by-Step

1. **Classify the inward supply**: is it RCM-notified (goods per Notification 4/2017, services per Notification 13/2017), an import of service, or a real-estate-promoter unregistered purchase?
2. **Determine time of supply**: earliest of payment-date-in-books, payment-date-per-bank, or 60 days from invoice/self-invoice date (Sections 12(3)/13(3)).
3. **Issue required documentation**: self-invoice within 30 days of receipt (unregistered supplier) or rely on the registered supplier's RCM-marked invoice; issue payment voucher at time of payment.
4. **Pay the RCM tax entirely in cash** via the Electronic Cash Ledger — ITC cannot offset RCM liability (`../GST-Payment-and-Ledgers.md`).
5. **Report in GSTR-3B Table 3.1(d)** (liability) in the period it arises.
6. **Claim ITC** (if otherwise eligible under Section 16) in **Table 4A(2)** (import of services) or **4A(3)** (other RCM), once payment is made.
7. **Reconcile** via the GST Portal's RCM Liability/ITC Statement.

## WHERE

GST Portal (gst.gov.in) — self-invoice generation, GSTR-3B filing, payment.

## WHAT HAPPENS AFTER

The RCM tax paid becomes available as ITC (subject to eligibility) in the Electronic Credit Ledger, usable against future output liability per the normal Rule 88A ordering.

## WHAT IF SOMETHING GOES WRONG

- **Missed self-invoicing within 30 days**: risks ITC denial and a Section 16(4)-style time-bar issue, since the ITC clock runs from the self-invoice's own date.
- **RCM liability not paid on time**: Section 50 interest applies (no RCM-specific rate).
- **Category misclassification (e.g., 4A(2) vs. 4A(3))**: a procedural, not substantive, error — does not itself deny ITC if tax was actually paid and the credit is otherwise eligible.
- **Real-estate promoter falling below the 80% threshold**: RCM on the shortfall becomes due, generally at 18% (cement always at 28% regardless of the ratio).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Whether a specific arrangement falls within a notified category (e.g., "sponsorship," "renting of immovable property," "business entity" recipient status) — frequently fact-specific and disputed.
- Real-estate promoter annual 80% threshold computation.
- Cross-border import-of-service characterization combined with place-of-supply analysis.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| RCM-category matching (given goods/service description and supplier type) | PARTIALLY AUTOMATABLE | Mechanical for clearly-listed categories (GTA, director fees, legal services from advocates); judgment-heavy at the margins (sponsorship vs. ordinary marketing spend, etc.). |
| Time-of-supply computation | AUTOMATABLE | Deterministic earliest-of test, given accurate payment/invoice dates. |
| Self-invoice/payment-voucher generation | AUTOMATABLE for data population; USER CONFIRMATION REQUIRED for issuance | Consistent with MyCA's standing role — prepares documents, taxpayer confirms/issues. |
| RCM cash payment | USER CONFIRMATION REQUIRED | MyCA does not autonomously move funds (consistent with `../GST-Payment-and-Ledgers.md`). |
| GSTR-3B 3.1(d)/4A(2)/4A(3) reporting | AUTOMATABLE, once liability/ITC amounts are known | Direct population from computed figures. |
| Real-estate promoter 80% threshold tracking | PARTIALLY AUTOMATABLE | Mechanical running-total computation, but the underlying registered-vs-unregistered classification of each purchase may need judgment. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, not business-level** — unlike composition scheme (a business-wide election), RCM applicability must be evaluated **per inward transaction**, making it one of the most granular procedures researched in this project.

### Genuine gaps discovered

1. **No transaction-level data model currently exists in `01_applicability/` for per-purchase classification** (supplier registration status, goods/service category match against RCM-notified lists, recipient entity-type-for-RCM-purposes) — this is a structurally different data requirement from every business-profile-level question researched so far, and represents the clearest case yet in this project of a procedure that cannot be answered from `BUSINESS_PROFILE_QUESTIONNAIRE.md` alone.
2. **No BP question captures whether a business is a real-estate promoter** specifically for Section 9(4) purposes — a narrow but consequential entity-role fact.
3. **No existing structure tracks a running annual registered-vs-unregistered procurement ratio** — a stateful, period-based computation with no home in either the business-profile or a one-off applicability rule.
4. This is the first of the five procedures in this task to expose a **need for transaction-level (not just business-profile-level) input capture** as a distinct architectural layer — flagged for the later architecture phase, not designed here.

## Sources

`../../01_raw_sources/gst/rcm/SOURCES.md` (24 sources: 8 official/T1–T2, 16 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See `../../02_extracted_knowledge/gst/rcm.md`'s Open Questions (5 items, mostly around complete/current notified-list exhaustiveness).

## Last Verified

- **Last verified date:** 2026-08-30 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchors are Notification 06/2024-CT(Rate) (10 Oct 2024, metal scrap) and Rule 47A (1 Nov 2024).
