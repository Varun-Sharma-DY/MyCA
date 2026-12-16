# Partnership Firm Registration — Extracted Knowledge

Sources: `../../01_raw_sources/other/partnership_firm_registration/SOURCES.md`. Procedure `PROC-ENTFORM-002`. Confidence: **PARTIALLY VERIFIED (Tier 4; Act not opened)**.

## What it is
Optional registration of a partnership firm with the State Registrar of Firms under the Indian Partnership Act, 1932. **Registration is not mandatory** for the firm to exist; a partnership can be formed by oral/written agreement.

## Legal basis
Indian Partnership Act 1932: **s.58** (application), **s.59** (registration), **ss.60–63** (recording changes), **s.69** (effect of non-registration), **s.70** (false particulars).

## Who is covered
Partnership firms (2 or more partners; Act limits on partner count sit in Companies Act s.464/Rules — not researched). LLPs and companies are excluded (own statutes).

## Application (s.58)
File with the Registrar of the State where any place of business is situated. Contents: firm name; principal place of business; other places; date each partner joined; partners' full names/permanent addresses; duration if any. Signed and verified by all partners (or agents). Firm name must not suggest government patronage. Typically accompanied by certified partnership deed and fee (form number, fee, stamp duty and online filing vary by state).

## Timing
May be done at formation or any later time (no statutory deadline).

## Consequences of non-registration (s.69)
- Partners cannot sue each other or the firm to enforce contract-based rights; firm cannot sue third parties on contract claims; contractual set-off restricted.
- Preserved: third parties may sue the firm; dissolution suits, accounts of dissolved firm, recovery of property, and rights not arising from contract.
- Firm may still be taxed and register for PAN/GST; no bar on doing business.

## Changes after registration
Notify Registrar: change of firm name/principal place (s.60), branches (s.61), partner name/address (s.62), constitution change/retirement/death/dissolution (s.63). Fees/time limits not sourced → `REQUIRES VERIFICATION`.

## Penalty
s.70: false statements — imprisonment up to 3 months and/or fine.

## Interactions
- **Income tax:** partnership deed is required for s.40(b) remuneration/interest deduction (`../income_tax/itr_5.md`); firm files ITR-5; PAN of firm (`../income_tax/pan_tan_aadhaar_identification.md`); TDS on partner payments s.194T (`../income_tax/tds_partner_payments_194t.md`).
- **GST/Udyam/Shops:** registrations use firm PAN.
- Closure: dissolution (PROC-CLOSURE-002, not started).

## Professional boundary
Drafting partnership deed (legal), stamp duty computation, dispute over s.69 bar.

## RULE-EXTRACTION CANDIDATES
- IF entity=partnership_firm → registration OPTIONAL (recommendation flag, not obligation).
- IF firm plans to enforce contract claims in court AND unregistered → flag s.69 risk.
- IF firm details change (name/place/partners/branches) AND registered → notify Registrar (timing unverified).
- Inputs: state of principal place of business; registration status; deed date.
- State-specific overlay required for form/fee.

## Open questions (REQUIRES VERIFICATION)
State-wise forms/fees/online portals; partner-count limit; time limits for change notices; s.69 monetary carve-out (₹100).
