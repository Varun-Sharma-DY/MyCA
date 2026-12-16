# GST Export / Zero-Rated Supply Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/export_zero_rated/SOURCES.md`.

## Legal Basis

IGST Act, 2017 — **Section 16** (zero-rated supply, as amended), **Section 2(5)** (export of goods), **Section 2(6)** (export of services, five cumulative conditions). **Finance Act, 2023** amendment to Section 16, effective **1 October 2023**. **CGST Rules, 2017 — Rule 89(2)** (refund-application documentation, cross-referenced to `../gst_refunds.md`). **FEMA, 1999 + RBI export-realization notifications** (external, non-GST regulatory framework that directly gates a GST provision).

## What Zero-Rated Supply Means (Section 16)

Only **two** categories qualify as zero-rated under Section 16: (a) **export of goods or services**, and (b) **supply to an SEZ developer/unit for authorized operations** (cross-referenced in full to `../sez_supply.md`, researched in this same task — not merged here). Zero-rated supply means GST is charged at **0%**, but — critically, unlike an exempt supply — **full ITC on inputs remains available**, and the supplier can seek a refund of unutilized/accumulated credit or of IGST paid.

## Export of Goods vs. Export of Services (Task-Required Distinction)

| | Export of goods (Section 2(5)) | Export of services (Section 2(6)) |
|---|---|---|
| Core test | Taking goods out of India to a place outside India | **Five cumulative conditions**, all must be met |
| Documentation anchor | Shipping bill / bill of export + export invoice | Statement of invoice numbers/dates + BRC/FIRC |
| Payment/realization | Governed by customs/FEMA export-proceeds-realization framework | Payment in convertible foreign exchange, **or INR where RBI specifically permits** |

**Section 2(6) five conditions (export of services)**: (1) supplier located in India; (2) recipient located outside India; (3) **place of supply** is outside India (cross-referenced in full to `../place_of_supply.md`'s Section 13 framework); (4) payment received in convertible foreign exchange, or INR where RBI permits; (5) supplier and recipient are not merely establishments of the same distinct legal person (i.e., a genuine cross-party transaction, not an intra-entity book transfer between a foreign head office and its own Indian branch).

## The Two Routes (Section 16(3))

| | LUT/Bond route | IGST-payment route |
|---|---|---|
| Mechanism | Export **without** paying IGST, under a Letter of Undertaking (or bond) taken for the FY before it begins/before first export | Export **with** IGST paid, then claim a **refund** of that IGST |
| What's refunded | Unutilized/accumulated ITC | The IGST actually paid on the export |
| Cross-reference | `../lut.md` (fully documented — LUT mechanics not duplicated here) | `../gst_refunds.md` (fully documented — refund-application mechanics not duplicated here) |

## The October 2023 Amendment — Current Law

**Effective 1 October 2023** (Finance Act 2023, per CBIC notification):
1. **Export-duty-payable curtailment**: where export duty is payable on the goods (a relatively narrow category in current Indian trade policy — the precise current scope not exhaustively confirmed in this pass), the IGST-refund route is **curtailed**, regardless of whether the goods were exported under LUT/bond or with IGST payment.
2. **Realization-linked deposit-back proviso**: a registered person making zero-rated **goods** supply must, if the sale proceeds are **not realized** within the FEMA-prescribed timeline, **deposit back the refund already received (plus applicable interest) within 30 days** of that FEMA timeline's expiry. This directly ties a GST compliance obligation to an **external, non-GST regulatory clock** — the RBI's export-realization window.

## The RBI Realization Window — An External Dependency

The FEMA-prescribed export-proceeds-realization period is set by the **RBI**, not by GST law itself, yet it directly determines when the Section 16(3) proviso's 30-day deposit-back obligation is triggered. One source cites this window as having been **extended to 15 months** (from a historically-cited 9-month standard) — `REQUIRES VERIFICATION` against a primary RBI notification, since this is exactly the kind of externally-set, periodically-revised parameter this project's practice requires flagging rather than asserting with confidence. **Practical implication for MyCA**: this procedure has a genuine dependency on a regulator (RBI) entirely outside the GST institutional framework — a structurally different kind of cross-reference from anything else researched in this project so far (which has all been intra-GST or, at most, IGST-Act cross-references).

## Zero-Rated vs. Exempt vs. Non-GST Supply (Task-Required Distinction)

| | Zero-rated | Exempt | Non-GST |
|---|---|---|---|
| GST applies? | Yes, at 0% | Yes, but the specific supply is exempted | No — outside GST's scope entirely (e.g., alcohol for human consumption, petroleum products currently outside GST) |
| ITC on inputs? | **Fully available**, refundable if unutilized | **Not available** — must be reversed if already claimed | Not applicable (outside GST) |
| Typical examples | Exports, SEZ supplies | Educational services, healthcare, specified agricultural products | Alcohol for human consumption, certain petroleum products |
| Refund eligibility | Yes (LUT-ITC-refund or IGST-refund route) | No | Not applicable |

This distinction is the most consequential single classification error risk in this entire procedure area: a supply mistakenly treated as "exempt" when it is genuinely "zero-rated" results in **unnecessary ITC reversal** and lost refund eligibility — a real, common, and costly practical mistake.

## Dependencies on Other GST Procedures

- **LUT** (`../lut.md`) — the bond/LUT-route mechanics, fully documented there.
- **GST Refunds** (`../gst_refunds.md`) — both the ITC-refund (LUT route) and IGST-refund (payment route) application mechanics, fully documented there.
- **GST Place of Supply** (`../place_of_supply.md`) — Section 2(6)'s "place of supply outside India" condition depends directly on that framework, including the very recent Section 13(8)(b) intermediary-services amendment already documented there.
- **GST SEZ Supply** (`../sez_supply.md`, researched in this same task) — the second Section 16 zero-rating category, kept distinct from export.
- **GST ITC** (`../itc.md`) — the ITC-availability contrast with exempt supplies.

## Professional Escalation

Per `CLAUDE.md` §13:
- Classifying a borderline transaction as export vs. exempt vs. an intra-entity (non-qualifying) transfer — a frequently disputed area given Section 2(6)'s "not merely establishments of the same distinct legal person" condition.
- Any export-duty-payable goods scenario, given the October 2023 refund curtailment.
- Monitoring and responding to the RBI realization-window/GST deposit-back interaction, given the cross-regulatory complexity.
- Choosing between the LUT and IGST-payment routes as a working-capital/cash-flow strategy decision.

## Sources

See `../../01_raw_sources/gst/export_zero_rated/SOURCES.md` (27 sources: 9 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 16 framework and the October 2023 amendment are well-corroborated. The RBI 15-month realization-window figure is single-sourced and flagged. No conflict logged.

## Open Questions

1. **The exact current RBI export-realization window** — cited as 15 months by one source, not independently primary-verified — the single highest-priority item for a future verification pass.
2. The precise current scope of "export duty payable" goods for the October 2023 refund-curtailment provision.
3. GST 2.0 (September 2025)'s specific interaction with export/zero-rated compliance beyond the general rate restructuring — not independently, separately researched.
4. Whether any further amendment has occurred between the most recent source reviewed and this research date (2026-09-03).
