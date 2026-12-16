# GSTR-11 (Return for UIN Holders Claiming Refund) — Extracted Knowledge

Research conducted 2026-08-27, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_11/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **The "UIN" in GSTR-11 is a GST-specific Unique Identification Number under Section 25(9), CGST Act — NOT the same concept as the RBI "UIN" already referenced elsewhere in this project's `BUSINESS_PROFILE_QUESTIONNAIRE.md` (`BP-191`, the RBI-issued Unique Identification Number for a foreign branch/liaison/project office).** These are two entirely unrelated identifiers that happen to share an abbreviation — a foreign company's RBI-approved Indian branch office (`ENTITY_TYPES.md` §12) is a completely different thing from a foreign embassy/UN body's GST UIN. Flagged explicitly here to prevent conflation, given this project's own questionnaire already uses "UIN" for a different purpose.
2. **GSTR-11 is not a periodic return in the usual sense** — it has no fixed monthly/quarterly cadence. It is filed **only when, and because, inward supplies were received** in a given month, making its "frequency" event-driven rather than calendar-driven.

## Procedure

**GSTR-11** is the return filed by a **UIN holder** — a person/entity issued a Unique Identification Number under Section 25(9), CGST Act — reporting the **inward supplies** (purchases) they received in India, for the purpose of claiming a **refund of the GST paid** on those purchases. `[3][7]`

## Legal Basis

- **Section 25(9), CGST Act, 2017** — establishes the UIN as a statutory classification distinct from ordinary GST registration. `[8]`
- **Section 54, CGST Act, 2017** — the general refund framework, within which UIN-holder refunds sit. `[3]`
- **Rule 82, CGST Rules, 2017** — GSTR-11's form and manner of filing. `[3]`
- **Circular No. 36/10/2018-Central Tax** — addresses processing of UIN-entity refund applications; not independently fetched in this pass, and its current-vs-superseded status (an 8-year-old circular relative to this research's 2026 date) was not confirmed. `[1]` — flagged `REQUIRES VERIFICATION`.

## WHO Is a UIN Holder

- **Specialized agencies of the United Nations Organisation.**
- **Multilateral financial institutions and organisations** notified under the **United Nations (Privileges and Immunities) Act, 1947.**
- **Consulates and embassies of foreign countries.**
- **Any other person or class of persons** notified by the **Commissioner.** `[3][8]`

**UIN registration process:** application via **Form GST REG-13**; if satisfied, the officer assigns a UIN and issues a certificate in **Form GST REG-06** within **3 working days** of application. `[29]`

## Applicability — WHO Must File GSTR-11

Every UIN holder, for each month in which they **actually received inward supplies** in India on which GST was charged and for which they intend to claim a refund. There is no obligation to file for a month with no such receipts (contrast the mandatory-NIL-filing pattern seen in several other GST returns researched in this project — GSTR-4, GSTR-5A, GSTR-7 — GSTR-11 appears structurally different in this respect, being tied to actual purchase activity rather than a fixed periodic obligation). `[3][3paisa-corroborated general framing]`

## Trigger

Receipt of an inward supply (purchase) by a UIN holder, for the month in which that supply is received.

## Frequency

**Event-driven, not fixed-calendar** — filed for months in which inward supplies were actually received; not a mandatory monthly/quarterly cadence independent of purchasing activity. `[deskera general framing]`

## Deadline — Due Date

**28th of the month following the month in which the inward supply was received.** `[3][11][12][16]`

## Prerequisites

- Valid UIN (Section 25(9) registration, via REG-13/REG-06).

## Required Information

- **UIN** — the holder's own Unique Identification Number.
- **Name of the person/organisation holding the UIN** — auto-populated once the UIN is entered. `[deskera]`
- **Details of inward supplies received** — supplier's GSTIN, invoice details, taxable value, tax amounts (CGST/SGST/IGST/cess) paid on the purchase.

*(A complete field-by-field enumeration matching this project's deepest prior GSTR research was not fully reproduced in this pass — general structure is corroborated across 2+ sources, but GSTR-11 is described consistently as a comparatively short/simple form relative to most other GST returns researched in this project.)*

## Required Documents

- Underlying purchase invoices supporting the reported inward supplies.

## The Refund Relationship — HOW GSTR-11 Connects to Actually Getting Money Back

**GSTR-11 must be filed FIRST; it does not itself constitute or trigger a refund.** The refund is separately claimed via **Form GST RFD-10**, and:

1. **RFD-10 cannot be filed/processed without a corresponding GSTR-11 for that period already being filed** — GSTR-11 is a hard prerequisite. `[deskera/pice general framing]`
2. **RFD-10 auto-populates from the filed GSTR-11 data.**
3. Tax authorities **cross-verify** the RFD-10/GSTR-11 data against the **suppliers' own GSTR-1 filings** — i.e., what the UIN holder reports as inward supplies is checked against what their suppliers reported as outward supplies, a reconciliation logic structurally similar to the buyer/seller cross-checks already documented elsewhere in this project's GST research (e.g., GSTR-2A/2B mechanics).
4. If the application is in order and the claim is admissible, the **refund is sanctioned and disbursed electronically** to the bank account specified in RFD-10. `[general framing across multiple sources]`

**GSTR-11 itself is a reporting/disclosure step; RFD-10 is the actual refund application/claim mechanism.** Do not conflate the two — this project's task brief specifically warned against confusing GSTR-11 with "GST refund application procedures" generally, and RFD-10 is precisely that separate procedure.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Confirm UIN registration is valid.

### Step 2
For each month inward supplies were received, compile supplier GSTIN, invoice, and tax-amount details.

### Step 3
File GSTR-11 by the 28th of the following month.

### Step 4
File Form GST RFD-10, which auto-populates from the filed GSTR-11.

### Step 5
Tax authorities cross-verify RFD-10/GSTR-11 data against suppliers' GSTR-1; refund is sanctioned and disbursed if in order.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in).

## Payment

Not applicable in the conventional sense — GSTR-11 does not itself involve the filer paying tax; it is the reporting step preceding a refund claim.

## Verification

Not independently detailed to the same depth as other returns in this pass — presumed DSC/EVC by analogy to the general GST-return verification pattern, not independently confirmed for GSTR-11 specifically, and plausibly different in practice given UIN holders (embassies, UN bodies) may have different authorized-signatory arrangements than ordinary taxpayers. `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched in this pass beyond the general ARN-on-submission pattern common to GST returns generally in this project.

## Amendments / Corrections

**Not found in any source reviewed in this pass.** Flagged as an open question rather than assumed to mirror another return's amendment mechanism (e.g., GSTR-1's Table 9A/9C-style amendments) — GSTR-11's simpler, refund-triggering structure may or may not support a comparable correction pathway.

## Late Filing / Consequences — ⚠️ GENUINE CONFLICT, SEE LOGGED ENTRY

**A genuine, unresolved conflict exists on whether any late fee/interest applies to GSTR-11 at all** — logged formally at `../../05_conflicts_and_review/conflicts/gstr_11_late_fee_applicability.md`. In brief:

- **Position A** (2 independent sources): **no late fee, no interest** — GSTR-11 does not involve a tax payment by the filer, so the conventional late-fee/interest framework (built around unpaid tax) does not sensibly attach. The only real consequence of delay is a **delayed refund** for the UIN holder, and potentially increased administrative scrutiny on repeated late filing. `[32][34]`
- **Position B** (1–2 sources): a conventional **₹200/day (₹100 CGST + ₹100 SGST) late fee, plus 11% annual interest** applies. `[13]`

**This document does not assert either position as settled.** Position A's reasoning is more structurally coherent with GSTR-11's actual mechanics (a refund-claiming, not tax-paying, return), but this is this research's own inference, not an independently confirmed fact.

## Consequences

Regardless of which late-fee position is correct, **the consistent, higher-confidence consequence across all sources reviewed is that late/non-filing of GSTR-11 delays or prevents the UIN holder's refund** — since RFD-10 cannot proceed without it. `[general framing across multiple sources]`

## Special Cases

- A UIN holder with no purchases in a given month simply has no GSTR-11 obligation for that month (event-driven frequency, see above).
- Diplomatic/UN entities may have distinct authorized-signatory/verification arrangements not fully detailed in this pass.

## Common Errors

Not independently researched to a sourced catalogue beyond general "guide" framing in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any UIN holder facing a delayed or rejected refund, given the RFD-10/GSTR-11/supplier-GSTR-1 cross-verification chain has multiple points where a mismatch could arise.
- Confirming whether a late-filing penalty genuinely applies before assuming either position in the logged conflict.
- Initial UIN registration (REG-13/REG-06) for a newly-arriving diplomatic mission or notified entity.

## Sources

See `../../01_raw_sources/gst/gstr_11/SOURCES.md` — 35 sources total (2 official/T1, 33 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** **One formal conflict was logged** to `../../05_conflicts_and_review/conflicts/gstr_11_late_fee_applicability.md` (late-fee/interest applicability) rather than silently resolved in either direction. GSTR-11 was explicitly and repeatedly distinguished from GSTR-1, GSTR-3B, general GST refund-application procedures (RFD-10 specifically), and GSTR-10, per the task's explicit instruction. The RBI-UIN/GST-UIN terminology collision with this project's own `BP-191` was identified and flagged. Several further claims flagged `REQUIRES VERIFICATION` (Circular 36/10/2018's current status, verification mechanism, amendment mechanics).

## Open Questions

1. **The late-fee/interest conflict** — see the logged entry.
2. **Circular 36/10/2018-GST's current-vs-superseded status**, given its age relative to this research's 2026 date.
3. **GSTR-11's verification mechanism (DSC/EVC specifics)** for UIN-holder entities specifically.
4. **Amendment/correction mechanics**, if any — not found in any source reviewed.
5. **Common-error catalogue** — not independently researched.
