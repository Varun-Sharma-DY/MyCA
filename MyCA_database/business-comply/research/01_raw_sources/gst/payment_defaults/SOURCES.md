# Sources — GST Interest, Late Fee, Penalty & Payment Defaults

Research date: 2026-09-03. Procedure ID: `PROC-GST-053`.

## Tier 1–2 (Official / Primary)

| # | Source | Org | URL | Notes |
|---|---|---|---|---|
| 1 | CGST Act, 2017 — Section 47 (levy of late fee) | Central Govt (mirrored) | https://cleartax.in/s/gst-return-late-fees | Direct India Code/CBIC fetch not attempted (established failure history); cross-checked across mirrors. **No general, dedicated Section 47 treatment previously existed in this project** — each return's late fee (GSTR-3B, GSTR-1, GSTR-9, GSTR-8, GSTR-7, etc.) had been documented individually within its own procedure file; this file provides the first unified Section 47 framework, cross-referencing per-return specifics rather than duplicating them. |
| 2 | CGST Act, 2017 — Section 50 + Rule 88B (interest) | Central Govt (mirrored) | (cross-referenced in full from `../rule_88b_interest/SOURCES.md` and `../payment_and_ledgers/SOURCES.md`, both already researched) | Not re-derived here — this file's role is to show how interest fits into the overall default-response lifecycle, not to re-document its mechanics. |
| 3 | CGST Act, 2017 — Section 73/74/74A (formal demand escalation) | Central Govt (mirrored) | (cross-referenced in full from `../demand_adjudication_recovery/SOURCES.md`, already researched) | Not re-derived here — this file documents the boundary at which a routine default escalates into this already-researched formal process. |
| 4 | CGST Rules, 2017 — Rule 61/Rule 142 (late-fee/DRC mechanics context) | Central Govt (mirrored) | (per search-result aggregation) | General procedural cross-check. |

## Tier 3–5 (Secondary — supplementary)

| # | Source | URL | Used for |
|---|---|---|---|
| 5 | ClearTax — Late Fees and Interest on GST Return | https://cleartax.in/s/gst-return-late-fees | General Section 47 framework cross-check. |
| 6 | Taxilla — Managing GST Return Late Fees: A Strategic Risk Guide | https://www.taxilla.com/gst-return-late-fees-guide | Cross-check. |
| 7 | IncorpX — GST Late Fees and Penalties: Rate Chart 2026 | https://www.incorpx.io/blog/gst-late-fees-penalties-rate-chart-2026 | Recency cross-check on the current per-day rate and turnover-tiered caps. |
| 8 | Legal Suvidha — GST Penalties & Late Fees FY 2026-27 | https://legalsuvidha.com/blog/gst-penalties-late-fees-guide | Cross-check. |
| 9 | CalcGuru — GST Late Fee Calculator 2026-27 - Interest & Caps | https://calcguru.in/gst-late-fee-interest-calculator/ | Cross-check. |
| 10 | TaxAJ — GST Late Fee Calculator 2026 | https://www.taxaj.com/gst-late-fees-calculator | Cross-check, confirms Section 47 + 18% interest as the two distinct consequence tracks. |
| 11 | Accountune — GST Penalty for Late Filing 2026: Late Fee & Interest | https://accountune.com/gst-penalty-late-filing | Cross-check. |
| 12 | FOXTAX — GST Late Fees 2026: Penalties, Interest & Rules Explained | https://foxtax.in/blog/gst-late-fees-explained-a-complete-2026-guide-to-penalties-interest/ | Cross-check. |
| 13 | The GST Calculator India — GST Late Fee Calculator | https://thegstcalculator.in/tools/gst-late-fee-calculator | Cross-check. |
| 14 | Tax Garden — GST Late Fees, Interest, and Penalties: What You Owe | https://taxgarden.in/blog/gst-late-fee-interest-penalty-gstr-3b-gstr-1-gstr-9-guide | Cross-check. |

## Search queries run

1. "GST Section 47 late fee CGST Act general framework GSTR-3B GSTR-1 amount per day maximum cap 2026"

(This procedure's substantive scope beyond Section 47's general framework — interest mechanics, DRC-03 voluntary correction, and formal demand escalation — draws on `../rule_88b_interest/SOURCES.md`, `../payment_and_ledgers/SOURCES.md`, and `../demand_adjudication_recovery/SOURCES.md`, all already independently researched in this and prior tasks; no additional search queries were run for those cross-referenced sections, per the task's explicit instruction not to duplicate existing research.)

## Known limitations

- Direct WebFetch of India Code/CBIC bare-act text was not attempted for Section 47, per this project's established failure history; cross-checked via multiple independent mirrors.
- **This file is deliberately a synthesis/orchestration document**, not a from-scratch re-research of interest, DRC-03, or demand mechanics — each of which is already fully documented elsewhere in this project and cross-referenced here rather than duplicated. Its genuinely new content is limited to: (a) the general Section 47 late-fee framework (not previously given dedicated treatment), and (b) the three-tier routing/classification logic (automatic/computational → voluntary correction → departmental demand) connecting the pieces.
- The precise, complete per-return late-fee rate/cap table (which figures apply to which specific return beyond GSTR-3B/GSTR-1) was not exhaustively re-confirmed here — each return's own procedure file (GSTR-9, GSTR-8, GSTR-7, etc.) already documents its own specific late-fee figure, cross-referenced rather than re-tabulated.
- Whether Section 47's ₹50/day (₹25+₹25) standard rate and the turnover-tiered caps (₹2,000/₹5,000/₹10,000) apply uniformly to every return type, or whether some returns have materially different figures (already independently confirmed for at least GSTR-8's higher ₹10,000 cap, per `../tcs_compliance/SOURCES.md`), was not exhaustively reconciled across every return in this pass — flagged as an open question requiring per-return cross-checking rather than assumed uniformity.
