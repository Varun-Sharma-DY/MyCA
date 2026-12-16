# GSTR-2A (Dynamic Auto-Drafted Supplies Statement)

Built from `../../02_extracted_knowledge/gst/gstr_2a.md`. This file **deliberately departs from `../PROCEDURE_RESEARCH_TEMPLATE.md`'s filing-return structure**, following the same adaptation already established for `../../02_procedures/gst/GSTR-2B.md` — GSTR-2A is not filed by the taxpayer.

## ⚠️ Read this before anything else in this file

**GSTR-2A is not a return the taxpayer files, and — this document's central architectural conclusion — it should NOT be MyCA's primary reconciliation workflow.** That role belongs to GSTR-2B (`../../02_procedures/gst/GSTR-2B.md`), which is static and legally tied to ITC eligibility. GSTR-2A's current, legitimate role is narrower: a **real-time, supplementary supplier-compliance-tracking tool**, used to chase slow-filing suppliers *before* the month's GSTR-2B locks in — not to determine or claim ITC.

## Procedure Metadata

- **Procedure ID:** PROC-GST-024 (new)
- **Procedure name:** GSTR-2A - Dynamic Auto-Drafted Supplies Statement
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, generated automatically by GSTN; accessed via the main GST Portal (gst.gov.in).

## WHAT

A **dynamic**, auto-generated, read-only statement showing purchase-side invoice details as reported by a taxpayer's suppliers, updating **in real time** with no fixed cut-off — as soon as a supplier files or amends a return, it appears in the recipient's GSTR-2A.

## WHO (Receives It — There Is No "Who Files It")

Every registered taxpayer, automatically.

## WHEN

Continuously — there is no "generation date" the way GSTR-2B has a fixed 14th-of-month date. GSTR-2A simply reflects the live state of supplier filings at whatever moment it is viewed.

## WHY — Purpose, Then and Now

**[HISTORICAL, before August 2020]** GSTR-2A was the *only* auto-drafted purchase-side statement, and taxpayers used it directly for ITC reconciliation — despite its continuously-shifting nature creating genuine reconciliation instability (a computed ITC position could differ from day to day purely because suppliers kept filing/amending).

**[CURRENT, since August 2020]** GSTR-2B was introduced specifically to solve this instability with a static monthly snapshot. **GSTR-2A no longer has any role in determining or claiming ITC** — Rule 36(4) and, from October 2025, the Section 38 substitution (`../../02_procedures/gst/GSTR-2B.md`) make GSTR-2B the sole legal basis. GSTR-2A's current purpose is **early-warning supplier tracking**: checking mid-month which suppliers have and haven't filed, to prompt follow-up before the GSTR-2B cut-off.

## Applicability

Automatic for every registered taxpayer — same registration-level, no-independent-rule-needed characterization already established for GSTR-2B in `../../02_procedures/gst/GSTR-2B.md`.

## Data Sources

Corroborated core sources: GSTR-1/IFF, GSTR-5 (`../gstr_5.md`), GSTR-6 (`../gstr_6.md`) — the same three types documented for GSTR-2B. **One source additionally claimed GSTR-7/GSTR-8 also feed GSTR-2A** (a broader set than GSTR-2B's own documented sourcing) — not independently cross-verified, `REQUIRES VERIFICATION`.

## GSTR-2A vs. GSTR-2B

| | GSTR-2A | GSTR-2B |
|---|---|---|
| Nature | Dynamic — continuously updates | Static — fixed once generated (subject to deliberate IMS regeneration) |
| Cut-off | None | Fixed 14th-to-13th window |
| Current role for ITC claims | Reference/tracking only | The sole authoritative basis |

**Using GSTR-2A as the basis for an actual ITC claim carries genuine compliance risk** — it can show ITC as "available" that the legally-operative GSTR-2B may not (or vice versa), purely due to timing.

## Relationship with GSTR-1

Immediate and direct — no batching delay, unlike GSTR-2B's fixed-window batching.

## Relationship with GSTR-3B

None directly for ITC-determination purposes (GSTR-2B holds that role, `../gstr_3b.md`/`../../02_procedures/gst/GSTR-2B.md`) — GSTR-2A's relevance to GSTR-3B preparation is purely as a pre-GSTR-2B tracking aid during the month.

## Relationship with GSTR-2B

The defining relationship — see the comparison table above. Both draw on the same underlying supplier-reported data pool; GSTR-2B later snapshots it at a fixed cut-off. They are not simply old-version/new-version of one statement — they serve genuinely different current purposes.

## Relationship with Purchase Registers

Same general reconciliation principle as GSTR-2B, but any GSTR-2A-based reconciliation is itself a snapshot-in-time exercise, not a final one — it should not be treated as conclusive the way a GSTR-2B-based reconciliation can be.

## Reconciliation Use Cases

- **Mid-month supplier chase-up** — identifying non-filers before the GSTR-2B cut-off.
- **Historical lookback** — checking what data existed for a given supplier/period at a point in time, for audit or dispute purposes.
- **NOT** final-period ITC determination.

## Common Mismatches

Not independently researched to a GSTR-2A-specific catalogue in this pass — the same root causes documented for GSTR-2B (supplier non-filing, wrong GSTIN/invoice details, late filing) apply, observed through GSTR-2A's real-time lens.

## Record Keeping

Not independently researched to a specific figure — same open question as GSTR-2B, since nothing is "filed."

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any scenario where a taxpayer or their existing software has been claiming ITC based on GSTR-2A rather than GSTR-2B — should be corrected promptly given the compliance risk.
- Persistent supplier non-filing identified via GSTR-2A that doesn't resolve by the GSTR-2B cut-off — same escalation path already documented in `../../02_procedures/gst/GSTR-2B.md`.

## Data Source Mapping and Automation Possibilities

| Function | Classification | Notes |
|---|---|---|
| Polling/checking GSTR-2A for supplier-filing status | AUTOMATABLE, if a verified portal-API integration existed | Same integration-capability gap already noted for GSTR-2B — no verified MyCA-side GST-portal integration exists in this project to date. |
| Flagging non-filing suppliers before the GSTR-2B cut-off | AUTOMATABLE, given portal access | A genuinely **lower-stakes** automation than GSTR-2B's own ITC-decision workflow — a false positive/negative here has only a follow-up-timing consequence, not a direct ITC/compliance consequence. |
| Any ITC eligibility or claim decision | **NOT APPLICABLE to GSTR-2A at all** — this function belongs entirely to GSTR-2B (`../../02_procedures/gst/GSTR-2B.md`) | Stated explicitly to prevent GSTR-2A from being mistakenly wired into any ITC-decision automation. |

**Overall conclusion:** GSTR-2A's automation potential is real but narrow and low-stakes — a supplier-compliance early-warning system, not a compliance-determining one. MyCA should not build any ITC-claim logic against GSTR-2A data.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Applicability level

**Registration-level, automatic** — identical characterization to GSTR-2B (`BP-009`/`BP-202` fully determine applicability; no missing question or rule).

### Architectural conclusion — this is the key deliverable this task asked for

**GSTR-2A should not be built as a major MyCA workflow.** Its correct architectural placement is as a **secondary data feed supporting GSTR-2B's own reconciliation workflow** (`../../02_procedures/gst/GSTR-2B.md`) — specifically, an optional "supplier compliance tracker" surfaced during the month, not a parallel or competing reconciliation path. Building a full GSTR-2A-based reconciliation UI/workflow alongside GSTR-2B's would risk exactly the confusion this document warns against (users treating GSTR-2A data as ITC-claim-relevant).

### Genuine gaps discovered (documented, not silently fixed)

1. **No new applicability gap distinct from GSTR-2B's own findings** — GSTR-2A shares GSTR-2B's fully-resolved `BP-009`/`BP-202` applicability basis entirely. Noted explicitly as a non-gap, consistent with how this project has flagged non-findings elsewhere (e.g., CMP-08's applicability research relative to GSTR-4).
2. **The genuine open item is the same integration-capability gap already documented for GSTR-2B** — no verified MyCA-side GST-portal data-retrieval integration exists — not a new, GSTR-2A-specific gap.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_2a/SOURCES.md` (23 sources: 3 official/T1–T2, 20 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_2a.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. One apparent cut-off-window discrepancy (a single source vs. this project's well-corroborated GSTR-2B finding) was identified and treated as an isolated error, not a genuine conflict. GSTR-2A's historical role, its August-2020 supersession by GSTR-2B, and its current tracking-only relevance were all strongly corroborated. See `../../02_extracted_knowledge/gst/gstr_2a.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** The most specific dated anchor is GSTR-2B's own August 2020 introduction (PIB press release), which is the event that redefined GSTR-2A's current role.
