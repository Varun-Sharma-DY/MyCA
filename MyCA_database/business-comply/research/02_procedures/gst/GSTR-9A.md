# GSTR-9A (Composition Taxpayer Annual Return)

Built from `../../02_extracted_knowledge/gst/gstr_9a.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`, adapted to explicitly reflect this item's HISTORICAL status.

## ⚠️ THIS ITEM IS HISTORICAL — NOT A CURRENT FILING OBLIGATION

**GSTR-9A has been discontinued/waived for FY2019-20 onwards and has no current applicability for any financial year from FY2019-20 through the present (FY2025-26, as of this research date, 2026-08-28).** A MyCA system must **never** route a current or recent-period composition taxpayer to GSTR-9A. **The current composition-taxpayer annual-return procedure is GSTR-4** (`../gstr_4.md`/`../../02_procedures/gst/GSTR-4.md`) — this file exists to document GSTR-9A's historical status and explicitly redirect to GSTR-4, per the task's own explicit instruction not to manufacture a current procedure where none exists.

## Procedure Metadata

- **Procedure ID:** PROC-GST-022 (new)
- **Procedure name:** GSTR-9A — Composition Taxpayer Annual Return (HISTORICAL)
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, formerly administered by CBIC (central) and state GST departments — discontinued.
- **Current status:** **HISTORICAL / DISCONTINUED.** Not applicable to any period from FY2019-20 onwards.

## What GSTR-9A Was

The annual return Composition Scheme taxpayers were required to file, consolidating the year's outward supplies, inward supplies, and tax paid — the composition-taxpayer counterpart to the regular-taxpayer GSTR-9 (`../gstr_9.md`).

## Historical Timeline [ALL HISTORICAL]

- **FY2017-18 and FY2018-19:** Filing was made **optional** for composition taxpayers with aggregate turnover **not exceeding ₹2 crore** in the relevant year (per Circular 124/43/2019-GST context; exact anchoring notification not independently confirmed to a specific number).
- **Up to and including FY2018-19:** Otherwise **mandatory** for composition taxpayers.
- **From FY2019-20 onwards: WAIVED ENTIRELY** — no composition taxpayer files GSTR-9A for FY2019-20 or any later year, at any turnover level.

## What Replaced It — GSTR-4 (with a Structural Nuance)

**GSTR-4** (`../gstr_4.md`) is the current composition-taxpayer annual-return mechanism, but the replacement is not a simple renaming. **GSTR-4 itself changed form at the same FY2019-20 boundary**: before FY2019-20, GSTR-4 was a **quarterly** return running in parallel to GSTR-9A's separate annual role; from FY2019-20 onwards, GSTR-4 was **converted into an annual return** (with CMP-08, `../cmp_08.md`, newly created to carry the quarterly-payment function GSTR-4 previously served). It is this **new, annual-form GSTR-4** that functionally succeeded GSTR-9A.

**One lower-quality source encountered in this research described GSTR-4 as "now a quarterly return"** — this directly contradicts this project's own well-established prior GSTR-4 research and is **not used** here; this document defers to `../gstr_4.md`'s own, more thoroughly-sourced conclusion (GSTR-4 has been annual since FY2019-20).

## Any Remaining Current Relevance

**Only for historical, pending, or disputed compliance obligations relating to FY2017-18 or FY2018-19** — e.g., a composition taxpayer who never filed GSTR-9A for one of those years and is now, in 2026, attempting to close out that non-compliance, or is subject to a notice/audit/assessment relating to that period. This is a narrow, backward-looking scenario, not an ongoing filing cadence.

## Consequences for Historical (Unfiled) Periods

**Not independently confirmed in this pass.** Whether the original late-fee/penalty framework still applies unchanged to a GSTR-9A filed today for FY2017-18/2018-19, or whether some other mechanism (amnesty or otherwise) now governs such a delinquent historical filing, was not determined — flagged as an open question and a professional-escalation scenario (see below) rather than assumed either way.

## Relationship with CMP-08

**None directly.** CMP-08 (`../cmp_08.md`) did not exist during GSTR-9A's mandatory era — it was created alongside GSTR-4's FY2019-20 conversion to an annual return, the same point at which GSTR-9A was discontinued. A composition taxpayer's FY2017-18/2018-19 quarterly payments went through the **old, quarterly GSTR-4**, not CMP-08.

## Relationship with GSTR-4

Direct successor relationship, with the structural nuance above (GSTR-4's own quarterly-to-annual conversion coincided with GSTR-9A's discontinuation). Full current detail lives in `../gstr_4.md`, not duplicated here.

## Relationship with GSTR-9

**Structural counterpart, not a successor relationship** — GSTR-9A was to composition taxpayers what GSTR-9 (`../gstr_9.md`) is to regular taxpayers. GSTR-9A's discontinuation did not affect GSTR-9's own continued, current applicability to regular taxpayers.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Any composition taxpayer with an unfiled GSTR-9A obligation for FY2017-18 or FY2018-19 discovered today — a narrow, legally-nuanced scenario given the return's discontinuation and the uncertain current treatment of a now-delinquent historical filing.
- Any notice, audit, or assessment referencing a pre-FY2019-20 composition-taxpayer period.

## Data Source Mapping

Not applicable — GSTR-9A is not a current data-collection target for MyCA. If a future MyCA feature needs to support closing out a historical FY2017-18/2018-19 obligation, the relevant data (that period's outward/inward supplies and tax paid) would be historical accounting records, not live transactional data — a fundamentally different, backward-looking data-retrieval problem from every other procedure researched in this project.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this item to `../../01_applicability/` **without modifying that architecture**; findings documented, not silently fixed.

### The correct architectural conclusion

**GSTR-9A should have NO representation in `01_applicability/` as a current-period rule or business-profile routing target.** Any future applicability logic for composition-taxpayer annual returns should route to GSTR-4 (via the already-existing `BP-202` "Composition Scheme" hook, documented in `../gstr_4.md`'s own Applicability Connection section) for all current and recent periods. GSTR-9A's only conceivable applicability-layer relevance would be a narrow, historical-compliance-cleanup pathway — not something this project's current business-profile-questionnaire design (oriented toward ongoing, current-period compliance) appears built to handle at all.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question or applicability rule addresses historical/pending compliance obligations from a discontinued form** — a structurally different kind of gap from every other procedure researched in this project, since it concerns **closing out the past**, not determining **current** applicability. This is conceptually adjacent to, but distinct from, the "business closure" gap already identified for GSTR-10 (`../gstr_10.md`) — that gap concerns a *current* business-lifecycle event (deregistration); this one concerns a *historical* filing obligation under a *no-longer-existing* form. Flagged as a new, distinct category of applicability gap, not a restatement of GSTR-10's finding.
2. **This confirms (rather than newly discovers) that `BP-202` already correctly routes current composition-taxpayer annual-return applicability to GSTR-4** — a non-gap, explicitly noted rather than padded with a restated finding.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/gstr_9a/SOURCES.md` (17 sources: 2 official/T1–T2, 15 secondary T3–T5) and `../../02_extracted_knowledge/gst/gstr_9a.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED. STATUS: HISTORICAL/DISCONTINUED, NOT CURRENT.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. GSTR-9A's discontinuation from FY2019-20 onwards and its FY2017-18/2018-19 optional-filing threshold were both well-corroborated. One source's contradictory "GSTR-4 is quarterly" claim was identified as an isolated error and not used, deferring instead to this project's own prior, better-established GSTR-4 research. The exact notification anchoring the optional-filing threshold, and the current treatment of a historically-delinquent filing, remain flagged `REQUIRES VERIFICATION`. See `../../02_extracted_knowledge/gst/gstr_9a.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** The discontinuation is dated to the FY2019-20 boundary (i.e., effective for returns from FY2019-20 onwards); the exact underlying notification number was not independently confirmed in this pass.
