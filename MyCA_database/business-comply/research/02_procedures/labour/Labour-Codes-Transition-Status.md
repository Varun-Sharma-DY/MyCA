# Labour Codes Transition: Current Applicability, Implementation Status & Cross-Code Compliance

Built from `../../02_extracted_knowledge/labour/labour_codes_transition_status.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`. **This is a cross-cutting meta-procedure** — read it before applying any of the other 9 procedures researched in this same batch (Gratuity, Maternity Benefit, Minimum Wages, Payment of Wages, Bonus, Equal Remuneration, ESI Benefits, Employee's Compensation, Apprenticeship).

## ⚠️ Read This First

The four Labour Codes are nominally "in force" since 21 November 2025, but **most of MyCA's SME users (state-sphere private establishments) are still substantively governed by the OLD Acts' rules** via the Repeal-and-Savings mechanism, because most states — including Maharashtra, Tamil Nadu, Kerala, Punjab, Rajasthan, Telangana, Andhra Pradesh, and West Bengal — have not yet notified their own state rules under the new Codes (only 11 states have, as of this research date).

## Procedure Metadata

- **Procedure ID:** PROC-LC-001 (**new** — no existing placeholder)
- **Procedure name:** Labour Codes Transition — Current Applicability, Implementation Status & Cross-Code Compliance
- **Compliance category:** Labour
- **Authority:** Ministry of Labour and Employment (central); respective State Labour Departments (state sphere).

## WHAT / WHY

A jurisdiction/rule-vintage determination layer: which rulebook — the new Labour Code (where a state has notified its own rules) or the old Act under Repeal-and-Savings (where it has not) — actually governs a given establishment's day-to-day labour-law compliance right now.

## WHEN (Trigger)

Not itself event-triggered — this determination gates every other labour-compliance procedure for a given establishment and should be re-checked periodically as more states notify their rules.

## WHAT INFORMATION IS REQUIRED

Establishment's sector (central-sphere vs. state-sphere); state(s) of operation; that state's current Code-Rules-notification status.

## HOW — Step-by-Step

1. Classify central-sphere vs. state-sphere (most SMEs are state-sphere).
2. If state-sphere, identify the state.
3. Check current notification status for that state (11 states notified as of this research date; major industrial states still in draft).
4. Apply the new Code Rules if notified; otherwise apply the old Act's rules under Repeal-and-Savings, while noting the new Code's substantive provisions may already independently apply (unresolved).

## WHERE

Ministry of Labour and Employment (central rules); respective State Labour Department (state rules).

## WHAT HAPPENS AFTER

The determined rulebook feeds every other labour-compliance procedure's specific rate/threshold/form/deadline determination for that establishment.

## WHAT IF SOMETHING GOES WRONG

Relying on a stale notification-status snapshot risks applying the wrong rulebook (old Act vs. new Code) for a given state — always re-verify current status before a specific compliance determination.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Central-vs-state-sphere classification for ambiguous or mixed-sector employers.
- Multi-state employers straddling notified and non-notified states.
- The unresolved substantive-vs-procedural applicability boundary.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Central-vs-state-sphere classification | AUTOMATABLE, with PROFESSIONAL JUDGMENT for edge cases | Given a sector/industry field. |
| State Code-Rules-notification status | NOT CURRENTLY MODELABLE AS A STATIC TABLE | This is a fast-changing status requiring periodic external refresh, not a one-time hardcoded fact — the single most important architectural implication of this procedure. |

## MyCA Applicability Connection

### Applicability level

**Jurisdiction-and-time-dependent** — a genuinely new applicability shape for this project: the correct rulebook for the SAME establishment can change over time purely because its state notifies new rules, with no change in the business itself.

### Genuine gaps discovered

1. **MyCA needs a maintained, periodically-refreshed state Code-Rules-notification tracker** — this cannot be a static hardcoded table like most other applicability facts in this project; it is the first procedure requiring an explicitly time-decaying reference data source.
2. **The substantive-vs-procedural applicability boundary is unresolved** and should be surfaced as a caveat to users, not silently resolved either way, until confirmed.
3. This procedure's output (which rulebook applies) is a **prerequisite input** to every other procedure in this batch — it should be modeled as a shared upstream determination, not re-derived independently within each substantive procedure.

## Sources

`../../01_raw_sources/labour/labour_codes_transition_status/SOURCES.md` (4 official/T1–T2, 5 secondary T3–T5; 9 total).

## Verification Status

**PARTIALLY VERIFIED.** Core four-Code structure and 21 November 2025 central operative date SUPPORTED; the specific state-list snapshot is time-sensitive and should be treated as provisional. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-13.
- **Source publication/update date:** Central Rules notified 8–9 May 2026; Codes operationalized 21 November 2025.
