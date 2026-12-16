# GSTR-2A (Dynamic Auto-Drafted Supplies Statement) — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/gstr_2a/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template, adapted since GSTR-2A is not a filed return (same adaptation already applied to `../gstr_2b.md`).

## ⚠️ GSTR-2A IS NOT A RETURN THE TAXPAYER FILES

Stated up front, per the task's explicit instruction. GSTR-2A, like GSTR-2B (`../gstr_2b.md`), is a system-generated, read-only statement. Nobody files it. Unlike GSTR-2B, however, GSTR-2A today has a **narrower, supplementary** role rather than being central to any workflow — this document's central conclusion (see "Current Relevance" below) is that GSTR-2A should be modeled in MyCA as a **secondary, supplier-compliance-tracking data source**, not a primary reconciliation artifact.

## What GSTR-2A Is

**GSTR-2A** is a **dynamic**, auto-generated, read-only statement on the GST portal, displaying purchase-side invoice details as reported by a taxpayer's suppliers, updating **in real time** as those suppliers file or amend their own returns. `[4][5]`

## Legal Basis

**Rule 60(1), CGST Rules, 2017.** `[1][2]`

## WHO Receives It

Every registered taxpayer — generated automatically, no application needed (same automatic-generation principle as GSTR-2B).

## Generation Mechanism — Dynamic, No Cut-Off

**GSTR-2A has no fixed cut-off date and continuously updates** whenever a supplier uploads, files, or amends their outward-supply data. `[11][13][14]` This is the fundamental, defining contrast with GSTR-2B's fixed 14th-to-13th generation window (already documented in `../gstr_2b.md`) — **there is no single "GSTR-2A for March 2026" snapshot that stays fixed the way GSTR-2B does**; whatever a taxpayer views today may differ from what they would have seen yesterday or will see tomorrow.

## Data Sources Feeding GSTR-2A

Corroborated core sources: **GSTR-1/IFF** (regular suppliers), **GSTR-5** (Non-Resident Taxable Persons, `../gstr_5.md`), **GSTR-6** (Input Service Distributors, `../gstr_6.md`) — the same three source-return types already documented for GSTR-2B. `[4]`

**One source additionally described GSTR-7 and GSTR-8 (TDS/TCS deductor/collector returns, `../gstr_7.md`/`../gstr_8.md`) as also feeding GSTR-2A** — a broader source set than what this project's own GSTR-2B research established. This was not independently cross-verified by a second dedicated source in this pass. `REQUIRES VERIFICATION` — flagged rather than asserted, though it is plausible on its face that the older, broader GSTR-2A statement incorporates more filing types than the newer, more curated GSTR-2B.

## GSTR-2A vs. GSTR-2B — the Defining Distinction

| | GSTR-2A | GSTR-2B |
|---|---|---|
| Nature | **Dynamic** — continuously updates | **Static** — fixed once generated (subject to deliberate IMS-driven regeneration, per `../gstr_2b.md`) |
| Cut-off | None | Fixed 14th-to-13th window |
| Current role for ITC claims | **Reference/tracking only** | **The sole authoritative basis** — Rule 36(4) |

`[11][13][14][15][16][17][19][20][22]` — extremely well-corroborated across 8+ independent sources.

## Historical Evolution

### [HISTORICAL, before August 2020]
GSTR-2A was the **only** auto-drafted purchase-side statement available. Taxpayers relied on it directly for ITC reconciliation and claims, despite its continuously-shifting nature creating **genuine reconciliation instability** — a taxpayer's ITC position computed against GSTR-2A on one date could differ from the same computation run days later, purely because suppliers kept filing/amending in the interim, with no natural "closing" point. `[6][18][21]`

### [CURRENT, since August 2020]
**GSTR-2B was introduced specifically to solve this instability** (Press Information Bureau release, `[3]`), providing a **static** monthly snapshot suitable for actual ITC claims. Since GSTR-2B's introduction, and reinforced by **Rule 36(4)** and, more recently, the **October 2025 Section 38 substitution** (already documented in `../gstr_2b.md`, legally tying ITC to accepted IMS records), **GSTR-2A is no longer the basis for any ITC claim.** `[13]`

## Current Relevance as of 2026 — The Central Architectural Conclusion

**GSTR-2A should NOT be modeled by MyCA as a primary reconciliation workflow.** Its current, legitimate use is narrower and specifically different from GSTR-2B's:

- **Early-warning / supplier-compliance tracking**: because GSTR-2A updates in real time, a taxpayer can check it **at any point during the month** to see which suppliers have already filed and which have not — enabling proactive follow-up with slow-filing suppliers **before** the GSTR-2B cut-off (14th) locks in that month's ITC-eligible set. `[15]` Used this way, GSTR-2A functions as a **leading indicator**, not a claim basis.
- **General historical/audit reference**: for looking back at what a supplier had reported at some point in time, distinct from the finalized GSTR-2B snapshot.

**Using GSTR-2A as the basis for an actual ITC claim carries genuine compliance risk** (notices, ITC reversal) precisely because it can show ITC as "available" that GSTR-2B (the legally-operative statement) may not — or vice versa, at different points in the month. `[13]`

## Relationship with GSTR-1

Directly and immediately — the moment a supplier files or amends a GSTR-1 entry, it is reflected in the recipient's GSTR-2A in real time, with no batching or cut-off delay (contrast GSTR-2B's fixed-window batching, `../gstr_2b.md`). `[4]`

## Relationship with GSTR-3B

GSTR-2A is **not** the basis for GSTR-3B's ITC figures (GSTR-2B is — `../gstr_3b.md`/`../gstr_2b.md`) — GSTR-2A's role relative to GSTR-3B preparation is purely as an **early-tracking aid** during the month, before the authoritative GSTR-2B is generated and GSTR-3B is actually prepared.

## Relationship with GSTR-2B

Already covered above under "GSTR-2A vs. GSTR-2B" — this is the single most important relationship to understand for both statements. GSTR-2A **feeds into the same underlying pool of supplier-reported data** that GSTR-2B later snapshots at its own cut-off, but the two are not simply "old version / new version" of the same thing — they serve genuinely different, complementary purposes today (tracking vs. claiming).

## Relationship with Purchase Registers

Same general reconciliation principle already documented for GSTR-2B (`../gstr_2b.md`) applies in kind — comparing GSTR-2A against a purchase register — but with the important caveat that, because GSTR-2A is a moving target, any such reconciliation is itself a **snapshot-in-time exercise**, not a final one, and should not be treated as conclusive the way a GSTR-2B-based reconciliation can be.

## Reconciliation Use Cases

- **Mid-month supplier chase-up**: identifying which expected suppliers have not yet filed, to prompt follow-up before the GSTR-2B cut-off.
- **Historical lookback**: checking what data existed for a given supplier/period at a point in time, for audit or dispute-resolution purposes.
- **NOT**: final-period ITC determination (that role belongs to GSTR-2B).

## Common Mismatches

Not independently researched to a dedicated GSTR-2A-specific catalogue in this pass, beyond the general timing-related causes already documented for GSTR-2B (`../gstr_2b.md`) — since GSTR-2A draws from the same underlying supplier data, the same root causes (supplier non-filing, wrong GSTIN/invoice details, late filing) apply, just observed through GSTR-2A's real-time lens rather than GSTR-2B's fixed-window lens.

## Automation Possibilities and Manual Verification Requirements

Given GSTR-2A's now-secondary role, its main MyCA-relevant function is **automatable supplier-filing-status monitoring** — a system could periodically poll/check GSTR-2A (subject to the same integration-capability gap already noted for GSTR-2B in `../gstr_2b.md`'s Data Source Mapping) and flag suppliers who have not yet filed, well before the GSTR-2B cut-off, as an early-warning automation. This is arguably a **more automatable, lower-stakes** function than GSTR-2B's own ITC-decision workflow, precisely because GSTR-2A is not itself the basis for any binding compliance decision — a false positive/negative in GSTR-2A tracking has no direct ITC consequence, only a follow-up-timing consequence.

## Record Keeping

Not independently researched to a specific retention-period figure in this pass — same general treatment as GSTR-2B (no "filing" occurs, so what is retained is the taxpayer's own tracking records, not a submission).

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Any scenario where a taxpayer or their existing software has been claiming ITC based on GSTR-2A rather than GSTR-2B — this should be corrected promptly given the compliance risk documented above.
- Persistent supplier non-filing identified via GSTR-2A tracking that doesn't resolve by the GSTR-2B cut-off — the same supplier-coordination escalation path already documented in `../gstr_2b.md`.

## Sources

See `../../01_raw_sources/gst/gstr_2a/SOURCES.md` — 23 sources total (3 official/T1–T2, 20 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass — one apparent cut-off-window discrepancy (a single source describing "12th to 11th" instead of the well-corroborated "14th to 13th" already established for GSTR-2B) was identified and treated as an isolated error in that single source, not a genuine conflict, consistent with this project's established pattern for handling single-outlier-vs.-strong-consensus situations. GSTR-2A's static-vs-dynamic distinction from GSTR-2B, its historical role pre-August-2020, and its current secondary/tracking-only relevance were all strongly corroborated. One claim (GSTR-7/GSTR-8 as additional GSTR-2A data sources) flagged `REQUIRES VERIFICATION` rather than asserted as confirmed.

## Open Questions

1. **Whether GSTR-2A genuinely draws from GSTR-7/GSTR-8 in addition to GSTR-1/GSTR-5/GSTR-6** — single-sourced, not cross-verified.
2. **GSTR-2A-specific common-mismatch catalogue** — not independently researched beyond general principles shared with GSTR-2B.
3. **GSTR-2A record-retention treatment** — not independently researched, same open question as GSTR-2B.
