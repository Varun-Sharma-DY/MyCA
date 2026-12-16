# ITC-04 (Goods Sent to/from Job Worker)

Built from `../../02_extracted_knowledge/gst/itc_04.md` using the structure defined in `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions beyond the base template: `Data Source Mapping` and `MyCA Applicability Connection` (established in prior procedures).

## ⚠️ Read this before anything else in this file

1. **ITC-04 is a disclosure/reporting return, NOT an ITC claim mechanism.** It is filed by the **Principal**, not the job worker, and does not itself claim or determine ITC — it declares the *movement* of goods sent for job work. The Principal's ITC on those goods was governed entirely by the normal ITC process at purchase time (`../gstr_2b.md`/`../gstr_3b.md`) — ITC-04 tracks goods location, not credit.
2. **ITC-04's frequency changed materially in 2021** — before October 2021, quarterly for every filer; from FY2021-22 onwards, half-yearly (AATO >₹5cr) or annual (AATO ≤₹5cr). Do not apply the old rule to a current filing.

## Procedure Metadata

- **Procedure ID:** PROC-GST-020 (new)
- **Procedure name:** ITC-04 — Goods Sent to/from Job Worker
- **Compliance category:** GST (per `../PROCEDURE_CATEGORIES.md`)
- **Authority:** GST Council framework, administered by CBIC (central); filed via the main GST Portal (gst.gov.in), with an offline utility available.

## Applicability

- **WHAT is ITC-04:** The return filed by a Principal declaring goods/capital goods dispatched to job workers, received back, or supplied directly from a job worker's premises, for the relevant period.
- **WHAT is job work / WHO is a Principal / WHO is a job worker:** Job work is any treatment/process undertaken by a job worker on goods belonging to another registered person (the Principal), who retains ownership throughout.
- **WHO it applies to:** Every Principal sending inputs/capital goods to a job worker — the filing obligation sits with the Principal, never the job worker, even in multi-stage chains.
- **WHEN it applies:** For any period in which dispatch, return, or direct-supply-from-job-worker activity occurred.
- **Applicable entity types:** Primarily manufacturing-oriented entities across the 12 types in `../../00_master/ENTITY_TYPES.md` — job work is inherently a goods/manufacturing-sector concept, not broadly applicable to services-only businesses.

## Legal Basis

Section 143, CGST Act, 2017 (job-work framework, deemed-supply consequence); Rule 45, CGST Rules, 2017, specifically Rule 45(3) (ITC-04 filing requirement); Rule 55, CGST Rules, 2017 (delivery-challan requirement). Full detail and per-claim confidence: `../../02_extracted_knowledge/gst/itc_04.md`.

## Frequency and Due Date

- **[CURRENT, since FY2021-22]** AATO > ₹5cr: **half-yearly** (Apr–Sep due 25 Oct; Oct–Mar due 25 Apr). AATO ≤ ₹5cr: **annual**, due 25 April.
- **[HISTORICAL, up to Sept 2021]** Quarterly for every filer regardless of turnover, due 25th of month following each quarter.
- **[HISTORICAL, one-time COVID relief — not a standing rule]** Several 2020-quarter due-date extensions (Notification 35/2020-CT and 87/2020-CT) and a late-fee waiver for AATO <₹5cr filers during that period.

## Time Limits for Return of Goods — A Substantive Rule, Distinct from the Filing Deadline

- **Inputs:** must be returned/supplied within **1 year** from dispatch.
- **Capital goods:** within **3 years** from dispatch.
- **Moulds/dies/jigs/fixtures/tools:** possibly exempt from any time limit — carried over from general GST practice knowledge, **not independently sourced in this pass** — `REQUIRES VERIFICATION` before relying on this.

### Deemed Supply Consequence
Exceeding the time limit means the goods are treated as **deemed supplied on the ORIGINAL dispatch date** — GST plus Section 50 interest becomes payable from that date, and the associated ITC must be **reversed** in the next filing period.

## Required Information — Table Structure

- **Table 4:** goods/capital goods sent to a job worker (including direct-to-job-worker dispatches).
- **Table 5A:** goods received back from the **same** job worker, including losses/wastes.
- **Table 5B:** goods received back via a **different** job worker (multi-stage chains) — some acknowledged practitioner-level uncertainty on exact mechanics.
- **Table 5C:** goods sent to a job worker and **supplied directly from the job worker's premises**, never returned to the Principal.
- Challan-reference columns in 5A/5B mandatory only where the job worker issued a fresh challan.

## Prerequisites

- **Prerequisites:** GST registration; goods dispatched to a job worker under a Rule 55 delivery challan.
- **Required registrations:** GST Registration (`../../02_procedures/gst/GST-Registration.md`).

## Required Documents

**Rule 55 delivery challan** (issued in lieu of a tax invoice for job-work movement) — serial number, date, Principal/job-worker name-address-GSTIN, goods description/quantity. This challan is ITC-04's source document.

## Step-by-Step Procedure

High-level only, per this project's scope boundary:

### Step 1
Determine filing frequency from AATO (half-yearly if >₹5cr, annual if ≤₹5cr).

### Step 2
Issue a Rule 55 delivery challan for each dispatch.

### Step 3
Track movement across Tables 4/5A/5B/5C as applicable.

### Step 4
Monitor the 1-year/3-year return deadlines per dispatch; account for deemed supply, interest, and ITC reversal if exceeded.

### Step 5
File ITC-04 by the applicable due date; verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in), with an offline utility for return preparation.

## Payment

Not directly applicable to ITC-04 itself — any liability arises only from the separate deemed-supply consequence, paid through the normal GST payment mechanism.

## Verification

Presumed DSC/EVC by analogy — not independently confirmed for ITC-04 specifically — `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched to a specific figure beyond the general ARN-on-submission pattern.

## Amendments / Corrections

Not independently detailed in this pass — flagged as an open question.

## Penalties / Consequences — Late Fee

**The exact current ITC-04-specific late-fee figure was not identified in this pass.** Do not assume it matches another return's figure (e.g., the ₹200/day pattern common elsewhere in this project) without confirmation — flagged as an open question.

## ITC Implications — Distinguishing ITC-04 from the ITC Claim Itself

ITC-04 does not claim, generate, or determine ITC. The only ITC consequence tied to its subject matter is **negative**: failing the return time limit triggers reversal via the deemed-supply rule. ITC-04 is a disclosure/tracking obligation with a downside-risk-monitoring function, not part of the ITC-claim workflow (`../gstr_2b.md`).

## Special Cases

Multi-stage job work (Table 5B, acknowledged uncertainty); direct supply from job worker's premises (Table 5C); moulds/dies/jigs/fixtures/tools (possible time-limit exemption, unconfirmed); losses/wastes reported alongside returned goods.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," per `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

**WHEN should professional assistance be obtained**, per `../../CLAUDE.md` §13:
- Monitoring 1-year/3-year return deadlines across many individual dispatches — real financial consequences if missed.
- Multi-stage job-work chains, given acknowledged practitioner-level uncertainty on Table 5B mechanics.
- Confirming whether moulds/dies/jigs/fixtures/tools are genuinely time-limit-exempt before relying on that treatment.
- Determining current ITC-04 late-fee exposure, given this was not identified in this pass.

## Data Source Mapping

No integration is claimed as existing; none was verified in this pass.

| Required information | Classification | Notes |
|---|---|---|
| Job-work activity itself (does the business send goods to job workers at all) | BUSINESS PROFILE (not currently captured — see gap below) | No BP question addresses job-work activity anywhere in this project. |
| Delivery challan data (Rule 55) per dispatch | DOCUMENT-DERIVABLE or AUTOMATABLE (from inventory/ERP systems that track challans) | A genuinely new data-source type for this project — prior procedures have generally assumed invoice-based data, not challan-based movement records. |
| Goods-return-deadline tracking (1yr inputs/3yr capital goods) | AUTOMATABLE, if challan-dispatch-date data is captured | A time-based monitoring/alerting function — well-suited to automation once the underlying dispatch data exists, since it is a pure date-arithmetic check. |
| Deemed-supply/ITC-reversal computation | REQUIRES PROFESSIONAL INPUT | The consequence calculation itself (GST + interest from original dispatch date) is a judgment-adjacent tax computation, not pure data lookup. |

**What MyCA would need to know to eventually support this procedure:** (1) whether the business engages in job work at all — a structural business-model fact with no current home in the business-profile design; (2) a challan-level dispatch register with dates, distinct from the invoice-level data this project's other procedures have generally assumed; (3) the AATO figure (already generally captured) to determine filing frequency. The 1-year/3-year deadline-monitoring function is notable as one of the more cleanly automatable sub-tasks found across this project's research to date, being pure date arithmetic once the underlying dispatch data is available.

## MyCA Applicability Connection

Per the task's explicit instruction: connects this procedure to `../../01_applicability/` **without modifying that architecture**; gaps are documented, not silently fixed.

### Job-work activity

**No business-profile question anywhere in `../../00_master/BUSINESS_PROFILE_QUESTIONNAIRE.md` addresses job-work activity.** `BP-006`/`BP-007` (nature of business, products/services) might partially infer a manufacturing orientation consistent with job-work use, but no question specifically asks whether the business sends goods to third parties for processing — a materially different fact from simply "is this a manufacturing business."

### Applicability level

**Business-model-level (does the business engage in job work at all) combined with transaction-level (each individual dispatch's own return-deadline tracking)** — a two-layer structure directly analogous to e-invoicing's business-level/transaction-level split already documented in `../../02_procedures/gst/E-Invoicing.md`, now recurring for a third distinct GST procedure (after e-invoicing and e-way bill) with this same two-gate applicability shape.

### Genuine gaps discovered (documented, not silently fixed)

1. **No BP question captures job-work activity** — a business-model fact this project's questionnaire has no mechanism to surface, despite it gating an entire procedure.
2. **No dedicated ITC-04 rule exists in `01_applicability/APPLICABILITY_RULES.md`.**
3. **The transaction-level dispatch-tracking need (per-challan return deadlines) has no home anywhere in the current design** — the same structural boundary already identified for e-way bill/e-invoicing's transaction-level data needs, now confirmed for a goods-movement-tracking context rather than an invoice-tax context.
4. **This is the first procedure in this project's research to surface a challan-based (rather than invoice-based) data requirement** — worth flagging as a distinct data-architecture consideration for whoever eventually designs MyCA's actual data-ingestion layer, since it implies a different document type needs support beyond invoices/returns.

None of these gaps were fixed in this task, per the explicit instruction to document rather than redesign.

## Sources

See `../../01_raw_sources/gst/itc_04/SOURCES.md` (33 sources: 5 official/T1–T2, 28 secondary T3–T5) and `../../02_extracted_knowledge/gst/itc_04.md` (same numbering, applied per claim).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict logged to `../../05_conflicts_and_review/conflicts/` this pass. The frequency-change history resolved cleanly as current-vs-historical; COVID-era relief clearly identified as one-time/historical. Several claims flagged `REQUIRES VERIFICATION` (current late-fee figure, moulds/dies/tools time-limit exemption, Table 5B multi-stage mechanics, verification method, amendment mechanics). See `../../02_extracted_knowledge/gst/itc_04.md`'s Open Questions for the authoritative full list.

## Last Verified

- **Last verified date:** 2026-08-28 (initial draft research date — not a verification pass)
- **Source publication/update date:** Varies; the frequency-change to the current half-yearly/annual structure is dated to FY2021-22 (post-September 2021), though the specific anchoring notification number was not independently identified.
