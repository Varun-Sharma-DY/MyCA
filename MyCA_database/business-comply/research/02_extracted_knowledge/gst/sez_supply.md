# GST SEZ Supply Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/sez_supply/SOURCES.md`.

## Legal Basis

IGST Act, 2017 — **Section 16(1)(b)** (SEZ supply as one of two zero-rated categories), **Section 7(5)(b)** (SEZ-to-DTA treated as inter-state supply). CGST Rules, 2017 — **Rule 89** (refund mechanics, SEZ-specific sub-rules, as amended). **Special Economic Zones Act, 2005 + SEZ Rules, 2006** — a **separate statutory/regulatory framework**, administered by the Ministry of Commerce/Development Commissioner, that GST law interacts with rather than absorbs. **Notification Nos. 12/2024-CT, 20/2024-CT** (SEZ-relevant Rule 89 amendments, precise content `REQUIRES VERIFICATION`) and **21/2024-CT** (effective 1 Nov 2024, omitted Rules 89(4A)/(4B)).

## ⚠️ Not Every SEZ Supply Is Automatically Zero-Rated — the "Authorized Operations" Gate

Per the task's explicit instruction, this is the central caution of the entire procedure: zero-rating under Section 16(1)(b) applies **only** to supplies to an SEZ developer/unit **for authorized operations**. "Authorized operations" is **not a fixed national list** — it is specific to **each individual SEZ unit's own Letter of Approval**, issued by that unit's Development Commissioner. A supply to a physically-SEZ-located entity that falls **outside** that specific unit's authorized-operations scope does **not** automatically qualify for zero-rating, regardless of the buyer's SEZ status. This is the single most common source of SEZ-supply compliance error identified across the secondary literature reviewed.

## Supply TO SEZ vs. Supply BY SEZ (Task-Required Distinction)

| | Supply TO SEZ (DTA → SEZ) | Supply BY SEZ (SEZ → DTA) |
|---|---|---|
| GST treatment | **Zero-rated** (Section 16(1)(b)), subject to the authorized-operations condition | Treated **as an import** into the DTA — **not** zero-rated from the SEZ side; the DTA recipient pays **IGST + applicable customs duty** at the time of clearance, via a Bill of Entry |
| Legal basis | Section 16(1)(b), IGST Act | Section 7(5)(b), IGST Act (inter-state supply) read with customs/SEZ-clearance procedures |
| Who bears the tax | The DTA supplier zero-rates; no tax embedded in the SEZ buyer's price | The **DTA recipient** bears IGST + customs duty on receipt |
| ITC | SEZ unit gets ITC on its own **inward** supplies used for authorized operations | Not directly relevant — this is the SEZ unit's outward supply, taxed at the DTA-recipient end |

This is a fundamentally asymmetric relationship — "SEZ supply" is not one uniform GST treatment but **two opposite treatments** depending on the direction of the flow, a distinction easily and commonly conflated in casual usage.

## Zero-Rating Routes for Supplies TO SEZ (Mirrors Export Structure)

Cross-referenced in full to `../export_zero_rated.md` (same Section 16 framework, researched in this same task) — the same two routes apply:
- **LUT/bond route**: supply without paying IGST. LUT eligibility requires the supplier not having been prosecuted for tax evasion of ₹2.5 crore or more under CGST/IGST/existing law (cross-referenced to `../lut.md`); where LUT conditions aren't met, a **bond** (with bank guarantee, indemnity bond in Form **GST RFD-11**) substitutes.
- **IGST-payment route**: pay IGST on the invoice, then claim refund.

## The SEZ-Specific Refund Condition — Specified-Officer Endorsement

This is what makes SEZ-supply refunds **procedurally distinct** from an ordinary export refund, even though both flow through the same general Section 54/Rule 89 refund architecture (cross-referenced to `../gst_refunds.md`):

- **For goods**: the refund application can only be filed **after** the goods have been **admitted in full** into the SEZ **for authorized operations**, as **endorsed by the "specified officer" of the Zone**.
- **For services**: evidence of receipt of the services **for authorized operations**, similarly endorsed by the specified officer.
- **"Specified officer"** is defined under **Rule 2 of the SEZ Rules, 2006** — a definition sourced from the **separate SEZ regulatory framework**, not the CGST Rules — meaning the supplier's refund eligibility depends on a determination made by an authority operating under different legislation entirely.
- **A self-declaration from the SEZ unit alone is explicitly insufficient** — the independent specified-officer endorsement is a mandatory, non-substitutable condition.

## Recent Amendments (2024) — Flagged, Not Fully Resolved

Notification Nos. 12/2024-CT (10 July 2024) and 20/2024-CT (8 October 2024) both amended Rule 89 in ways relevant to SEZ supplies, but their **precise substantive content was not independently confirmed** in this research pass — flagged `REQUIRES VERIFICATION` rather than described with false confidence. Separately, **Rules 89(4A) and 89(4B) were omitted effective 1 November 2024** (Notification 21/2024-CT, corroborated by a PwC alert) — these sub-rules had restricted the refund-computation formula for certain deemed-export-adjacent categories; their precise relevance specifically to SEZ supplies (as opposed to the broader deemed-exports/EOU/Advance-Authorization scheme these sub-rules also touched) is likewise `REQUIRES VERIFICATION`.

## Dependencies on Other GST Procedures

- **GST Export / Zero-Rated Supply** (`../export_zero_rated.md`, researched in this same task) — shares the same Section 16 zero-rating legal basis and the LUT/IGST two-route structure; this file adds the SEZ-specific endorsement condition on top.
- **LUT** (`../lut.md`) — the LUT-route mechanics and eligibility conditions.
- **GST Refunds** (`../gst_refunds.md`) — the general Section 54/Rule 89 refund-application workflow.
- **E-Way Bill** (`../e_way_bill.md`) — SEZ movements generally require e-way bills like any other inter-state goods movement.
- **GSTR-1** — SEZ supplies (and SEZ-to-DTA sales specifically) have their own reporting nuances, identified in the source material but not independently deep-researched here — cross-referenced conceptually to `../gstr_1.md`.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether a specific supply falls within a given SEZ unit's **authorized operations** — inherently case-specific, requiring reference to that unit's own Letter of Approval, not resolvable from GST law alone.
- Obtaining and managing the specified-officer endorsement process — a cross-framework procedural requirement outside ordinary GST portal workflows.
- Any SEZ-to-DTA transaction's customs/Bill-of-Entry mechanics, which sit substantially outside GST-specific expertise.
- Co-developer-specific SEZ arrangements (identified but not deeply researched — flagged as requiring dedicated professional input given the acknowledged research gap).

## Sources

See `../../01_raw_sources/gst/sez_supply/SOURCES.md` (27 sources: 8 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 16(1)(b)/Section 7(5)(b) framework and the specified-officer endorsement requirement are well-corroborated. The 2024 Rule 89 amendment specifics are explicitly flagged as unresolved. No conflict logged.

## Open Questions

1. **The precise content of Notification Nos. 12/2024-CT and 20/2024-CT as applied to SEZ supplies** — the single highest-priority item for a future verification pass.
2. Whether the Rules 89(4A)/(4B) omission (effective 1 Nov 2024) materially changes SEZ-supply refund computation specifically, or primarily affects the separate deemed-exports/EOU/Advance-Authorization category.
3. SEZ co-developer-specific compliance nuances — not independently, deeply researched.
4. The precise current SEZ-supply reporting fields/nuances in GSTR-1 — not independently deep-researched, cross-referenced only conceptually.
