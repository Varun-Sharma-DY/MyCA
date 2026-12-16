# GST Input Service Distributor (ISD) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/isd_compliance/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 2(61)** (definition of ISD, as amended), **Section 20** (manner of ITC distribution, as amended). **CGST Rules, 2017 — Rule 39** (distribution procedure, as amended). **Finance Act, 2024** (the mandate itself) + **Notification No. 16/2024-CT** (6 Aug 2024, notifying the effective date) — **effective 1 April 2025** (well-corroborated across 7+ sources; a single-source "1 April 2026" reference is treated as likely describing a distinct, later, narrower extension — see Open Questions). **Finance Bill, 2025** — further extension of the mandate's scope to services notified under **IGST Act** RCM notifications specifically.

## ⚠️ The Central, Very Recent Development — ISD Is Now Mandatory, Not Elective

Before the Finance Act 2024 amendment, a multi-GSTIN business receiving a common input service invoice at one office (e.g., head office) had a **choice**: distribute the related ITC to its branch offices via the **ISD mechanism** (Section 20) **or** via **cross-charge** (raising a Section 31 tax invoice from the receiving office to each branch, per Circular No. 199/11/2023-GST, 17 July 2023). **Effective 1 April 2025, this choice is gone for third-party common input services**: any office of a registered person that receives a tax invoice for input services attributable (wholly or partly) to distinct persons **must** register as an ISD and distribute that credit through the ISD mechanism — cross-charge is **no longer a valid alternative** for this specific category. This is a **structural, current-law change**, not a proposal, as of this research date.

## What Remains Cross-Chargeable (Not Superseded by the ISD Mandate)

The ISD mandate applies specifically to **third-party input services** received centrally. It does **not** displace cross-charge for:
- **Internally-generated goods or services** between distinct persons (e.g., a head office performing management/support functions for its own branches) — these remain valued and cross-charged under Schedule I, Entry 2 (supply between distinct persons, even without consideration) read with `../valuation.md`'s Rule 28 mechanics.
- General support-cost allocations that are not themselves a third-party input-service invoice received by one office on behalf of others.

**Practical result**: most multi-GSTIN businesses now run **both** mechanisms in parallel — ISD for third-party common services, cross-charge for internal goods/services — rather than either/or as before.

## Section 2(61) — Who Must Register as ISD

An **office of a registered person** that receives tax invoices for input services (including, since the amendment, services subject to **RCM** — previously RCM-liable services could not be routed through ISD at all, a further structural change) issued towards **distinct persons** of the registered person, and is responsible for distributing the resulting ITC — this office **must** obtain a **separate ISD registration**, distinct from its ordinary GST registration.

## Section 20 — Distribution Mechanics (as Amended)

- **Cross-tax-head flexibility**: the ISD may now distribute CGST credit as **either** CGST **or** IGST, and IGST credit as **either** IGST **or** CGST, **at its own option** — a materially more flexible regime than the pre-amendment position (which tied the distributed tax head more rigidly to the original credit's tax head).
- **RCM-paid credit now distributable**: previously excluded, RCM-paid input-service credit can now be distributed via ISD.

## Rule 39 — Distribution Procedure

- **Same-month distribution**: ITC available for distribution in a month **must** be distributed in that **same month**, reported in **GSTR-6**.
- **Distribution cap**: the amount distributed cannot exceed the amount of credit actually available for distribution.
- **Single-recipient attribution**: credit on input services attributable to **only one** recipient must be distributed **entirely** to that recipient.
- **Multi-recipient attribution**: credit on input services attributable to **more than one** recipient is distributed **pro rata by turnover** among those recipients.
- **Eligible and ineligible credit both distributable**: the ISD invoice/GSTR-6 (Tables 5 and 8) separately track eligible vs. ineligible ITC distribution — an ISD does not simply withhold ineligible credit; it distributes it too, clearly marked as ineligible, so the recipient's own books correctly reflect the non-availment.
- **Judicial clarification (Madras HC, cited in secondary reporting)**: possession of a tax invoice by the ISD does not **automatically** create ITC eligibility for distribution — the ISD must distribute only once the underlying credit has genuinely become **legally available** (i.e., the ordinary Section 16 eligibility conditions, cross-referenced to `../itc.md`, still gate what the ISD may validly pass on).

## GSTR-6 (Cross-Referenced, Not Duplicated)

Full filing mechanics (deadline, form structure, late fee) are documented in `../gstr_6.md`. This file covers only the ISD-specific registration/distribution framework surrounding that return. Notably: GSTR-6 must be filed (as a nil return if no distribution occurred that month) for as long as the ISD registration remains active — mirroring the general GST principle that an active registration carries a filing obligation regardless of activity level.

## Dependencies on Other GST Procedures

- **GSTR-6** (`../gstr_6.md`) — the ISD's own return, fully documented there.
- **GST ITC** (`../itc.md`) — Section 16 eligibility conditions still gate what an ISD may validly distribute; the Madras HC clarification above reinforces this is not automatic.
- **GST Valuation** (`../valuation.md`) — Rule 28's distinct-persons valuation mechanics underlie the cross-charge alternative that continues for internally-generated goods/services.
- **RCM** (`../rcm.md`) — RCM-paid input-service credit is now distributable via ISD, a direct interaction point.
- **GST Registration** (`../gst_registration.md`) — ISD registration is a distinct registration type from an ordinary GST registration, held by the same legal entity.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a given input-service invoice is genuinely "common" (attributable to distinct persons) vs. attributable solely to the receiving office itself is a frequently fact-specific classification.
- Transitioning an existing cross-charge-based common-ITC-distribution system to mandatory ISD is a significant systems/process change warranting professional implementation support.
- Pro-rata-by-turnover apportionment computations across multiple recipients.
- Any dispute over whether specific RCM-paid credit was validly distributed via ISD given the ordinary Section 16 eligibility gate.

## Sources

See `../../01_raw_sources/gst/isd_compliance/SOURCES.md` (33 sources: 12 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The core mandatory-ISD framework and its 1 April 2025 effective date are well-corroborated across 7+ independent sources including two Big-4-adjacent professional-firm alerts. No conflict logged — the single "April 2026" outlier reference is flagged, not silently resolved or escalated.

## Open Questions

1. **Whether the "1 April 2026" reference in one source describes a genuine, distinct further ISD-mandate extension (the IGST-Act RCM-scope broadening) or is simply an error/confusion with the core 1 April 2025 date** — the single highest-priority item for a future verification pass on this procedure.
2. The complete, precise pro-rata-by-turnover distribution formula under Rule 39 — confirmed only at a summary level.
3. Whether "ITC-04A" is a genuine current form (referenced only in a search query, not confirmed in results) — likely not a real form; not included as a confirmed fact.
4. The complete current list of which RCM notifications (CGST vs. IGST Act) are covered by the mandatory ISD scope as of this research date.
