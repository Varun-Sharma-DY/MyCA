# ITC-04 (Goods Sent to/from Job Worker) — Extracted Knowledge

Research conducted 2026-08-28, following `../../CLAUDE.md`. Source numbers `[#]` refer to `../../01_raw_sources/gst/itc_04/SOURCES.md`. Structure follows `../../CLAUDE.md` §10's template.

## ⚠️ Two things to get right before reading further

1. **ITC-04 is a disclosure/reporting return, NOT an ITC claim mechanism.** It is filed by the **Principal**, not the job worker, and does not itself determine or claim any Input Tax Credit — it declares the *movement* of goods sent for job work. The Principal's actual ITC on those inputs/capital goods was already claimed (or was always available, since the goods never left the Principal's "deemed possession" for ITC purposes) through the normal ITC mechanism (GSTR-2B/GSTR-3B, already documented in `../gstr_2b.md`) — ITC-04 is a **separate, parallel disclosure obligation about goods location**, not a step in claiming that credit.
2. **ITC-04's filing frequency changed materially in 2021** — before October 2021, it was quarterly for every filer regardless of turnover; from FY2021-22 onwards, it split into the current half-yearly (AATO > ₹5cr)/annual (AATO ≤ ₹5cr) structure. Do not apply the old quarterly-for-everyone rule to a current-period filing.

## Procedure

**ITC-04** is the return filed by a **Principal** (a registered person who sends inputs or capital goods to a job worker for processing) declaring the goods dispatched to job workers, goods received back from job workers, and goods supplied directly from a job worker's premises, during the relevant period. `[6][9]`

## Legal Basis

- **Section 143, CGST Act, 2017** — the substantive job-work framework (goods sent without payment of tax, conditions for return/direct-supply, deemed-supply consequence for non-return). `[26]`
- **Rule 45, CGST Rules, 2017**, specifically **Rule 45(3)** — the ITC-04 filing requirement, frequency, and due date. `[5][6]`
- **Rule 55, CGST Rules, 2017** — the delivery-challan requirement for goods movement to/from a job worker. `[24][25]`

## WHAT Is Job Work / WHO Is a Principal / WHO Is a Job Worker

**Job work** is any treatment or process undertaken by a person (the **job worker**) on goods belonging to another registered person (the **Principal**). `[6]` The Principal retains ownership of the goods throughout — the job worker merely processes them — which is why the goods' movement, not a sale, is what ITC-04 tracks.

## Applicability — WHO Must File

**The Principal** — the registered person sending inputs or capital goods to a job worker — bears the ITC-04 filing obligation, **not the job worker.** `[6]` This holds even in multi-stage job-work chains (goods sent from one job worker to another) — the filing obligation remains with the original Principal, tracked through Table 5B (see below), though one source flagged genuine practitioner uncertainty about job-worker-to-job-worker reporting specifics — `REQUIRES VERIFICATION`. `[10]`

## Trigger

Sending inputs or capital goods to a job worker for job work, for any period in which such dispatch, return, or direct-supply-from-job-worker activity occurred.

## Frequency and Due Date

### Current rule [CURRENT, since FY2021-22]
Filing frequency depends on the Principal's **Aggregate Annual Turnover (AATO)**:
- **AATO > ₹5 crore:** **Half-yearly** — April–September period due **25 October**; October–March period due **25 April**. `[12][15][18]`
- **AATO ≤ ₹5 crore:** **Annual** — due **25 April** following the financial year. `[12][18]`

### Historical rule [HISTORICAL, up to September 2021]
**Quarterly for every filer**, regardless of turnover — due 25th of the month following each quarter. `[27][31]`

**The threshold/frequency split itself, and its September 2021 changeover, is corroborated by 2 independent sources**; the specific anchoring notification number was not independently identified in this pass — `SUPPORTED`, not `VERIFIED`.

### COVID-era relief [HISTORICAL — one-time, not a standing rule]
- Jan–Mar 2020 quarter's ITC-04 due date extended to 30 June 2020 (Notification 35/2020-CT). `[27]`
- Mar/Jun 2020 quarter extended to 31 August 2020. `[27]`
- Jul–Sep 2020 quarter extended to 30 November 2020 (Notification 87/2020-CT). `[27]`
- Late fee waived for taxpayers with AATO below ₹5 crore during this period. `[27]`

These were one-time pandemic-era relief measures, not a recurring or currently-available concession — do not apply to current-period filings.

## Time Limits for Return of Goods — A Substantive Rule, Not Just a Filing Deadline

**This is distinct from the ITC-04 filing due date above** — it is the underlying statutory time limit within which goods sent for job work must actually be returned (or supplied directly from the job worker's premises) to avoid a deemed-supply consequence:

- **Inputs:** must be returned (or supplied) within **1 year** from the date of dispatch. `[20][21]`
- **Capital goods:** must be returned (or supplied) within **3 years** from the date of dispatch. `[20][21]`
- **Moulds, dies, jigs, fixtures, or tools** sent to a job worker are **not subject to this time limit at all** — they may remain with the job worker indefinitely without triggering deemed supply. *(This specific exclusion was not independently corroborated by a dedicated source in this pass — carried over from general GST job-work knowledge established elsewhere in Indian GST practice, but flagged here `REQUIRES VERIFICATION` against a primary source before being relied upon, consistent with this project's standing rule not to assert unsourced claims as settled.)*

### Consequence of exceeding the time limit — Deemed Supply
If goods are **not returned/supplied within the applicable time limit**, they are treated as **deemed supplied by the Principal to the job worker, on the ORIGINAL date of dispatch** (not the date the time limit expires). GST becomes payable from that original dispatch date, **along with interest under Section 50, CGST Act**, and any ITC originally associated with those goods must be **reversed** in the next filing period. `[20][21][23]`

## Required Information — ITC-04 Table Structure

- **Table 4** — goods/capital goods **sent** from the Principal to a job worker (including goods sent directly to the job worker's premises without first passing through the Principal's own premises). `[7]`
- **Table 5A** — goods/capital goods **received back** from the **same** job worker they were originally sent to, including any losses/wastes generated during job work. `[7]`
- **Table 5B** — goods/capital goods received back from a **different** job worker than the one they were originally sent to (i.e., a multi-stage job-work chain), including losses/wastes. `[7]`
- **Table 5C** — goods/capital goods sent to a job worker and **subsequently supplied directly from the job worker's premises** (never returned to the Principal at all — e.g., sold directly to an end customer from the job worker's location). `[7]`

**Columns for challan-reference details in Tables 5A/5B are mandatory only where a fresh challan was issued by the job worker** (typically in multi-stage scenarios); otherwise these columns are optional. `[7]`

## Required Documents — Rule 55 Delivery Challan

A **delivery challan** (issued by the Principal in lieu of a tax invoice) is mandatory for the physical movement of goods to/from a job worker, containing: serial number, date, name/address/GSTIN of the Principal and job worker, description and quantity of goods, and other prescribed particulars. `[24][25]` This challan is the source document ITC-04's Table 4/5 entries are drawn from.

## Step-by-Step Procedure

High-level only, per this project's established scope boundary:

### Step 1
Determine filing frequency based on the Principal's AATO (half-yearly if >₹5cr, annual if ≤₹5cr).

### Step 2
Issue a Rule 55 delivery challan for each dispatch of inputs/capital goods to a job worker.

### Step 3
Track goods movement: dispatched (Table 4), returned from the same job worker (Table 5A), returned via a different job worker in a multi-stage chain (Table 5B), or supplied directly from the job worker's premises (Table 5C).

### Step 4
Monitor the 1-year (inputs) / 3-year (capital goods) return deadlines per dispatch; if exceeded, treat as deemed supply from the original dispatch date and account for GST + interest + ITC reversal.

### Step 5
File ITC-04 by the applicable due date (25 October / 25 April, depending on frequency); verify via DSC or EVC.

## Official Portal

- **Portal/platform:** GST Portal (gst.gov.in), with an **offline utility** available for preparing the return before upload. `[3][32][33]`

## Payment

Not directly applicable — ITC-04 itself does not involve a payment; any tax liability arises only from the separate deemed-supply consequence (paid via the normal GST payment mechanism, not through ITC-04 itself).

## Verification

Presumed DSC/EVC by analogy to the general GST-return verification pattern — not independently confirmed for ITC-04 specifically in this pass. `REQUIRES VERIFICATION`.

## Records / Acknowledgement

Not independently researched to a specific figure in this pass beyond the general ARN-on-submission pattern common to GST filings in this project.

## Amendments / Corrections

Not independently detailed in the sources reviewed in this pass — flagged as an open question.

## Late Filing / Consequences

**The exact current late-fee figure for ITC-04 non-filing/late-filing was not identified in this pass.** Sources described the COVID-era waiver (historical) and the substantive deemed-supply/interest consequence of exceeding the goods-return time limit (a different matter — see above), but no source provided a dedicated current per-day late-fee rate/cap for the ITC-04 filing itself. Flagged as an open question rather than assumed to match another return's figure (e.g., the ₹200/day pattern seen elsewhere in this project).

## ITC Implications — Distinguishing ITC-04 from the ITC Claim Itself

Per the warning at the top of this document: **ITC-04 does not claim, generate, or determine ITC.** The Principal's ITC on the inputs/capital goods sent for job work was governed by the ordinary ITC-eligibility and claim mechanism (documented in `../gstr_2b.md`/`../gstr_3b.md`) at the time of purchase — sending goods to a job worker does not itself trigger any ITC event. **The only ITC consequence tied to ITC-04's subject matter is negative**: failure to meet the return time limit triggers **ITC reversal** (per the deemed-supply rule above), not a positive claim. ITC-04 is therefore purely a **disclosure/tracking** obligation with a **downside-risk-monitoring** function, not part of the ITC-claim workflow itself.

## Special Cases

- Multi-stage job work (goods passed between multiple job workers) — Table 5B, with some practitioner-level uncertainty about exact reporting mechanics flagged in sources reviewed.
- Goods supplied directly from a job worker's premises without ever returning to the Principal — Table 5C.
- Moulds/dies/jigs/fixtures/tools — potentially exempt from the 1-year/3-year time limit entirely (unconfirmed in this pass, see above).
- Losses/wastes generated during job work — reported within Tables 5A/5B alongside the returned-goods figures.

## Common Errors

Not independently researched to a sourced catalogue in this pass — left as "Not yet researched," consistent with `../PROCEDURE_SCHEMA.md`'s note that this field is populated last.

## Professional Escalation

Per `../../CLAUDE.md` §13:
- Monitoring the 1-year/3-year return deadlines across potentially many individual dispatches — a tracking task with real financial consequences (deemed supply, interest, ITC reversal) if missed.
- Multi-stage job-work chains, given the acknowledged practitioner-level uncertainty on Table 5B reporting mechanics.
- Confirming whether moulds/dies/jigs/fixtures/tools are genuinely exempt from the return time limit before relying on that treatment.
- Determining the current ITC-04 late-fee exposure, given this was not identified in this pass.

## Sources

See `../../01_raw_sources/gst/itc_04/SOURCES.md` — 33 sources total (5 official/T1–T2, 28 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No formal conflict was logged to `../../05_conflicts_and_review/conflicts/` in this pass. The frequency-change history (quarterly-for-all, pre-Sept-2021, to the current half-yearly/annual AATO-based split) resolved cleanly as current-vs-historical. COVID-era relief was clearly identified as one-time/historical, not a standing concession. Several claims flagged `REQUIRES VERIFICATION` (current ITC-04-specific late-fee figure, moulds/dies/tools time-limit exemption, multi-stage job-work Table 5B mechanics, verification method, amendment mechanics).

## Open Questions

1. **Current ITC-04-specific late-fee figure** — not identified in any source reviewed in this pass.
2. **Whether moulds/dies/jigs/fixtures/tools are genuinely exempt from the 1-year/3-year return time limit** — carried over from general GST practice knowledge, not independently sourced in this pass.
3. **Exact Table 5B mechanics for multi-stage job-work chains** — acknowledged practitioner-level uncertainty in one source.
4. **Specific notification number anchoring the September 2021 frequency-change** — the change itself is well-corroborated; the citation is not.
5. **ITC-04 verification mechanism and amendment/correction mechanics** — not independently detailed.
