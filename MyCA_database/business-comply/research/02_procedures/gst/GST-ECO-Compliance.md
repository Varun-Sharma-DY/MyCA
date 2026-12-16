# GST Electronic Commerce Operators (ECO) Compliance

Built from `../../02_extracted_knowledge/gst/eco_compliance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

An ECO can hold **two legally distinct roles simultaneously**: Section 9(5) deemed supplier (for specifically notified services) and Section 52 TCS collector (for everything else). These are mutually exclusive **per supply**, not per platform — a single ECO may owe full GST as deemed supplier on some transactions and merely collect TCS on others. This file also keeps **ECO obligations distinct from ordinary supplier obligations** when selling through an ECO.

## Procedure Metadata

- **Procedure ID:** PROC-GST-043 (new)
- **Procedure name:** GST Electronic Commerce Operators (ECO) Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The compliance framework governing platforms that facilitate supply of goods/services by other persons — covering the platform's own compulsory registration, its dual potential roles (deemed supplier vs. TCS collector), and its return-filing obligations, as distinct from the obligations of the ordinary sellers using the platform.

## WHEN (Trigger)

Registration: the moment an entity qualifies as an ECO (Section 2(45)) — immediate, no threshold. TCS: every taxable supply made through the platform by a third-party supplier (excluding Section 9(5)-notified supplies). Section 9(5) liability: every notified-category supply made through the platform.

## WHAT INFORMATION IS REQUIRED

- Classification of each supply: ordinary (Section 52 TCS) vs. Section 9(5)-notified (ECO as deemed supplier).
- Each seller's registration status (full GSTIN vs. Notification 34/2023-CT enrollment ID vs. composition).
- Net taxable-supply value per seller per period (for TCS computation).

## WHAT DOCUMENTS ARE REQUIRED

GSTR-8 (ECO's own return, cross-referenced to `../GSTR-8.md`); seller PAN/enrollment declarations (Notification 34/2023-CT scenarios).

## HOW — Step-by-Step

1. **Classify each supply**: does it fall within a Section 9(5)-notified category? If yes, the ECO itself pays full GST as deemed supplier — no TCS collected on that supply. If no, proceed to Section 52.
2. **Compute TCS** at 0.5% (0.25%+0.25% intra-state / 0.5% IGST inter-state) on the net taxable-supply value for each seller.
3. **Collect and deposit TCS**; file **GSTR-8** (mechanics in `../GSTR-8.md`).
4. **Do not collect TCS** on supplies by exempt persons (but still report them in GSTR-8).
5. Seller reconciles: GSTR-8 values matched against the seller's own GSTR-1; on match, seller accepts credit via the "TDS/TCS Credit Received" statement, crediting their Electronic Cash Ledger.
6. **Mismatch**: unresolved discrepancies add the difference to the seller's own output tax liability, with interest.

### Seller-Side Registration Check
7. Goods-only seller, single-state, no inter-state supply, PAN declared with address/state: may use the **Notification 34/2023-CT enrollment ID** instead of full GSTIN registration.
8. Composition dealers may sell goods (not services) via ECO — TCS still applies.

## WHERE

GST Portal (gst.gov.in) — ECO registration, GSTR-8 filing, and the seller's TDS/TCS Credit Received statement.

## WHAT HAPPENS AFTER

Matched TCS becomes usable cash-ledger balance for the seller. Section 9(5) supplies are fully closed out by the ECO's own GST payment — the underlying (often unregistered) actual supplier has no further GST obligation on that specific supply.

## WHAT IF SOMETHING GOES WRONG

- **GSTR-8 vs. GSTR-1 mismatch unresolved**: added to the seller's output tax liability plus interest — a real downstream risk for sellers even though the ECO does the actual collecting.
- **Seller wrongly believes Notification 34/2023-CT enrollment covers inter-state or service supplies**: it does not — goods-only, single-state-only; any breach reinstates normal registration requirements.
- **ECO fails to register despite Section 24(x)'s no-threshold mandate**: a compulsory-registration violation from day one of operating as an ECO.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Classifying novel/mixed service categories against the Section 9(5) notified list.
- Resolving an escalated GSTR-8/GSTR-1 mismatch notice.
- Multi-state ECO registration and compliance coordination strategy.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 9(5)-vs-Section 52 classification (given a clear service category) | AUTOMATABLE | Deterministic lookup against the notified list for clear-cut categories. |
| TCS computation (0.5% of net taxable value) | AUTOMATABLE | Pure arithmetic once the net value and classification are known. |
| Novel/borderline service-category classification | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically resolvable from a fixed list alone. |
| Notification 34/2023-CT eligibility check (single-state, goods-only, no inter-state) | AUTOMATABLE, given accurate seller data | A deterministic four-condition check. |
| GSTR-8/GSTR-1 mismatch reconciliation | PARTIALLY AUTOMATABLE | Mechanical detection of the mismatch; resolving its cause may need investigation. |

## MyCA Applicability Connection

### Applicability level

**Business-model-level for ECO-registration purposes** (any entity meeting the ECO definition must register, no threshold) but **transaction-level for the Section 9(5)-vs-52 classification and TCS computation** — a genuine hybrid, distinct from every other procedure researched so far which has cleanly fit one applicability category.

### Genuine gaps discovered

1. **This is the first procedure in this project's set to require BOTH a business-level applicability rule (is this entity an ECO at all?) AND a per-supply transaction-level classification (which of the two ECO roles applies to this specific supply?)** — a hybrid applicability shape worth flagging distinctly for the later architecture phase.
2. **No BP question captures whether a business operates as an e-commerce platform at all** (as opposed to merely selling through one) — a fundamental, currently-missing classification.
3. **No BP question captures whether a business (as a seller) uses the Notification 34/2023-CT enrollment-ID route** rather than full GST registration — relevant to correctly modeling that business's overall compliance obligations, which would otherwise be assumed to follow the standard registration pathway.
4. **The seller-side TCS-credit-acceptance workflow (TDS/TCS Credit Received statement) is a distinct action item** many sellers may not proactively perform — a genuine automation/reminder opportunity for MyCA on the seller side, not just the ECO side.

## Sources

`../../01_raw_sources/gst/eco_compliance/SOURCES.md` (32 sources: 10 official/T1–T2, 22 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchors are Notification 34/2023-CT (1 Oct 2023) and Notification 15/2024-CT (10 July 2024).
