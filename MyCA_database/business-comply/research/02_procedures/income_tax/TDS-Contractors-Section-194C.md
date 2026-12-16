# TDS on Payments to Contractors & Sub-Contractors — Section 194C

Built from `../../02_extracted_knowledge/tds_tcs/tds_contractors_194c.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-015 (new)
- **Procedure name:** TDS on Payments to Contractors & Sub-Contractors — Section 194C
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

TDS at 1% (individual/HUF) or 2% (others) on payments for "work" as broadly defined (advertising, broadcasting, catering, contract manufacturing with customer-supplied material, non-rail transport), including a two-tier main-contractor-to-sub-contractor deduction chain.

## WHEN (Trigger)

Any payment for "work" exceeding ₹30,000 per contract or ₹1,00,000 aggregate/year to the same payee.

## WHAT INFORMATION IS REQUIRED

Contract classification against the "work" definition; for manufacturing/supply contracts, who supplied the material; payee type (individual/HUF vs. other) and PAN; payer's turnover (for the individual/HUF payer exemption test).

## WHAT DOCUMENTS ARE REQUIRED

Contract/work order; invoices; payee PAN; for transporters claiming exemption, PAN declaration and vehicle-count confirmation.

## HOW — Step-by-Step

1. Confirm the payment is for "work" as defined; for manufacturing/supply, apply the customer-material test.
2. If the payer is an individual/HUF, check the ₹1 crore/₹50 lakh absolute-figure exemption threshold (preceding FY) and the personal-purpose carve-out.
3. Determine the rate (1% individual/HUF payee with PAN, 2% others) and check thresholds.
4. Deduct, deposit, and report via the standard Section 393 mechanism (`TDS-Deductor-Compliance.md`).
5. Where the payee is itself a main contractor engaging sub-contractors, apply Section 194C independently to those onward payments.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the payee's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md` for interest/penalty/default consequences; `Expense-Deductions-Disallowances.md` for the Section 40(a)(ia) 30% disallowance.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Customer-material-test classification for manufacturing/supply contracts.
- Main-contractor/sub-contractor chain compliance.
- Transporter-exemption eligibility.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| "Work" classification (customer-material test) | PROFESSIONAL JUDGMENT REQUIRED at the margins | Gates applicability entirely, not just the rate. |
| Individual/HUF payer exemption threshold check | AUTOMATABLE | Given the payer's preceding-FY turnover — an absolute figure independent of Section 44AB. |
| Threshold-crossing detection (₹30,000/₹1,00,000) | AUTOMATABLE | Given transaction-level data. |
| Sub-contractor chain identification | PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM CONTRACT DATA | Requires knowing the contractual relationship structure. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, gated by a contract-classification test that determines applicability itself, not merely the rate** — the customer-material test is the clearest example in the TDS/TCS domain of a threshold question that is binary (applies/doesn't) rather than a rate lookup.

### Genuine gaps discovered

1. **No structure classifies "work" contracts against the customer-material test.**
2. **No structure tracks the individual/HUF payer's turnover as an independent, absolute figure** distinct from Section 44AA/44AB thresholds it happens to resemble.
3. **No structure models the main-contractor/sub-contractor two-tier deduction chain.**

## Sources

`../../01_raw_sources/tds_tcs/tds_contractors_194c/SOURCES.md` (16 sources: 5 official/T1–T2, 11 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** Individual/HUF absolute-figure exemption effective from Finance Act 2020.
