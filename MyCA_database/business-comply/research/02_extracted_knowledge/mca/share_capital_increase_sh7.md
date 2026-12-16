# MCA Increase/Alteration of Share Capital (Form SH-7) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/share_capital_increase_sh7/SOURCES.md`. Fills a gap explicitly flagged by `../registered_office_event_changes.md`'s own Open Question #1.

## ⚠️ Scope: capital-structure change, not share allotment

This file covers raising the authorized-capital ceiling / altering existing share capital (SH-7). It does **not** cover the act of actually issuing/allotting shares against that capital, or the PAS-3 return-of-allotment filing — see `../share_allotment_private_placement_pas.md` (researched in this same task) for that distinct procedure.

## Legal Basis

**Companies Act, 2013 — Section 61(1)(a)** (increase of authorized share capital), read with **Section 13** (the MOA capital clause) and **Section 64** (notice to the Registrar of any alteration).

## Core Rule (Current)

A company may increase its authorized share capital by **ordinary resolution**, provided its Articles authorize this. This is filed with the ROC via **Form SH-7 within 30 days** of the resolution (or of the alteration itself).

## Fee Structure (Current)

For authorized capital increases above ₹1 crore: **₹75 per ₹10,000 of increase (or part thereof)**, **capped at ₹2.5 crore total fee**. The lower-slab fee structure for capital below ₹1 crore was not exhaustively catalogued in this pass — flagged as an open question.

## Consequence of Late Filing — Section 64(2) (Current)

**₹500/day of default**, capped at **₹5 lakh for the company** and **₹1 lakh per officer in default**.

## Other SH-7-Covered Alteration Types (Named, Not Deeply Researched)

Beyond a straightforward capital increase, SH-7 is also understood to cover sub-division, consolidation, conversion of shares into stock, and cancellation of unissued shares — these were **not independently, deeply researched** to their own specific procedural nuances in this pass; this file's substantively documented content is the increase-in-authorized-capital scenario.

## The SH-7-to-PAS-3 Workflow Relationship (Conceptual, Not Deeply Researched)

A company frequently increases its authorized capital (SH-7) as a precondition to actually issuing new shares (PAS-3, `../share_allotment_private_placement_pas.md`) — the authorized-capital ceiling must exceed the paid-up capital after any new allotment. This two-step relationship was identified conceptually but not independently, deeply researched as a linked workflow in this pass.

## Dependencies on Other Procedures

- **Share Allotment, Private Placement & PAS Filings** (`../share_allotment_private_placement_pas.md`, researched in this same task) — the operational allotment step that frequently follows a capital increase.
- **MOA/AOA Alteration** (`../moa_aoa_alteration.md`, researched in this same task) — the capital clause is one of the four distinct MOA clauses that framework's scope note distinguishes.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether an ordinary or special resolution is required in a specific company's case (AOA-dependent).
- Structuring an SH-7 capital increase alongside a planned PAS-3 allotment.

## Sources

See `../../01_raw_sources/mca/share_capital_increase_sh7/SOURCES.md` (8 sources: 4 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 30-day filing window, the above-₹1-crore fee slab, and the Section 64(2) penalty are well-corroborated. No conflict logged.

## Open Questions

1. The complete SH-7 fee slab table for authorized capital below ₹1 crore.
2. Whether an ordinary or special resolution is always sufficient, or can be AOA-dependent.
3. The specific procedural nuances of sub-division/consolidation/conversion-to-stock/cancellation-of-unissued-shares alterations under SH-7.
4. The precise SH-7-to-PAS-3 linked-workflow mechanics.

## Expansion 2026-09-20 — Authorised capital vs issued/subscribed/paid-up; s.61 alteration types; sequencing with allotment; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (CAIRR reproductions, opened): s.61 and search extracts for s.64/SH-7 (form located; not opened). Answers open question 2 partly and 4 (sequencing) at the statute level; fee slabs and stamp duty remain open.

### Findings
- **Concepts kept distinct:** *authorised (nominal) capital* is the maximum share capital stated in the MOA capital clause; *issued/subscribed/paid-up* capital are what has actually been offered, taken and paid — an allotment (see `Share-Allotment-Private-Placement-PAS.md`) cannot exceed the authorised capital, so an increase must be registered **before** the allotment that needs it.
- **s.61(1) powers** (subject to the articles and a general-meeting resolution — an **ordinary resolution** unless the articles require more): (a) **increase authorised capital**; (b) consolidate and divide into larger shares, or (c) convert fully paid shares into stock and back, (d) sub-divide shares (same proportion of paid/unpaid), (e) **cancel unissued shares** (not taken or agreed to be taken). Consolidation/division that changes voting percentages needs **NCLT approval** (per the reproduction, with NCLT Rule 71 documents: capital structure, three years' audited balance sheets, shareholder resolutions).
- **s.61(2):** cancellation of unissued shares is **not a reduction of share capital**. Genuine reduction (s.66, Tribunal) is not covered here → `REQUIRES VERIFICATION`/unresearched.
- **Articles requirement:** the power exists only where the articles authorise it; if they do not, the articles must first be altered by special resolution (s.14, see `MOA-AOA-Alteration.md`).
- **Notice to Registrar (s.64):** alteration under s.61(1) is notified in **Form SH-7 within 30 days** of the alteration (search extract; form at CAIRR not opened), accompanied by the altered MOA (capital clause); MGT-14 if a special resolution was needed.
- **Approvals:** board approves the proposal and calls the meeting; members approve by ordinary resolution (articles permitting); no Central Government approval for a plain increase.
- **Fees/stamp duty:** ROC fee slabs by authorised capital and state stamp duty are **not confirmed** (existing open question 1).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026; not law) widens "small company" limits (paid-up capital ₹20 crore from ₹10 crore) — indirect effect on fee tiers only if enacted.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** current authorised, issued, subscribed, paid-up capital; share classes; articles' capital clause and authorisation; proposed authorised capital; type of alteration (increase/consolidation/sub-division/stock/cancellation); voting impact of consolidation; resolution date; company type; State; planned allotments and their amounts.
**CONDITIONS:** IF proposed issue/allotment > headroom (authorised − issued) → capital increase must precede allotment. IF articles authorise increase → ordinary resolution suffices; ELSE alter articles first (special resolution). IF consolidation/division changes voting percentages → NCLT approval. IF cancellation of unissued shares → not a reduction (s.61(2)). IF alteration effected → SH-7 within 30 days (s.64).
**OUTPUTS:** resolution type; SH-7 and deadline (30 days); MGT-14 (if special resolution); altered MOA; fee (unverified) and stamp duty (state); sequencing warning before PAS-3; escalation for NCLT and reductions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Authorised/issued/subscribed/paid-up capital and share classes | Headroom test | MCA-012, MCA-013, MCA-002 | Yes | **Yes** | No | Yes (cap-table) |
| Articles' capital clause and authorisation | Resolution type | MCA-012, MCA-011 | Yes | No | No | Later |
| Planned allotments (amount, date, route) | Sequencing | MCA-012, MCA-013 | Yes | **Yes** | **Yes** | Event log |
| Date of capital alterations | 30-day clock | MCA-012 | Yes | No | **Yes** | Event log |
| State of registered office (stamp duty) | Cost | MCA-012 | Yes | No | No | Yes |
