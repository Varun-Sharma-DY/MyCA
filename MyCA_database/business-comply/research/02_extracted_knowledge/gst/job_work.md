# GST Job Work Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/job_work/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 143** (job work procedure), **Section 19** (principal's ITC entitlement on goods sent for job work), **Section 22** (job worker's own registration, general threshold — no job-work-specific threshold). CGST Rules, 2017 — **Rule 45** (conditions/restrictions on inputs/capital goods sent to a job worker). **CBIC Circular No. 38/12/2018-GST** (26 March 2018) — key interpretive clarifications.

## What Job Work Is (and Requires)

"Job work" is a defined, concessional-treatment category: undertaking a treatment or process on **another registered person's** goods. **Circular 38/12/2018 clarification**: the arrangement only qualifies as "job work" (with its associated GST reliefs) if the **principal is registered** — if the principal is unregistered, the same activity is still a taxable supply of service by the processor, but does **not** benefit from job-work's concessional treatment and reporting regime; it is simply an ordinary service supply.

## Principal vs. Job Worker Responsibilities (Task-Required Distinction)

| | Principal | Job Worker |
|---|---|---|
| ITC | Retains ITC on inputs/capital goods sent for job work (Section 19) — **including** where goods are sent **directly** from the original supplier to the job worker without ever transiting the principal's own premises | No ITC entitlement on the principal's goods (not the job worker's own supply); may claim ordinary ITC on their own business inputs used to perform the service |
| Records | Must maintain proper accounts of all inputs/capital goods sent, quantity-wise, and reconcile receipts within the statutory time limits (Section 143, read with general record-keeping obligations) | Must account for goods received from the principal and their disposition |
| Challan | Issues the challan (Rule 45) — even where goods are sent directly to the job worker, or from one job worker to another (in the latter case, either the principal or the sending job worker may issue it) | Uses the principal's challan as the movement document; may issue a further challan if sending goods on to another job worker |
| Deemed-supply liability | **Liable** for GST + interest if goods are not returned/further-supplied within the time limit (see below) — the liability falls on the principal, not the job worker, even though the job worker physically holds the goods | Not liable for the deemed-supply consequence |
| Registration | Registers under ordinary GST rules (job work does not create a separate registration category for the principal) | Registers under the **general** Section 22 threshold (₹20 lakh for services) as an ordinary service supplier — no job-work-specific threshold; voluntary registration also available |
| GST on the job-work service itself | Pays the job worker for the service (job worker's output supply) | **Issues a tax invoice and pays GST** on the job-work service itself, at the applicable rate for that service category — job work is not itself GST-exempt, only the goods-movement is given concessional treatment |

## Rule 45 — Challan and Time Limits

- **Challan required** for every movement of inputs/semi-finished goods/capital goods to a job worker, including direct-to-job-worker dispatches and inter-job-worker movements.
- **Return time limits**:
  - **Inputs**: must be returned to any of the principal's business locations, or further supplied from the job worker's premises (with proper documentation), within **1 year** of being sent out.
  - **Capital goods**: within **3 years** — **except** moulds, dies, jigs, fixtures, and tools, which are **exempt from this time limit entirely** (no deemed-supply consequence for these specific categories, reflecting their nature as long-lived, reusable tooling rather than goods genuinely "sent out" for processing and return).
- **ITC-04 reporting**: challan details (dispatched, received back, or moved job-worker-to-job-worker) reported quarterly or annually depending on the principal's turnover — full filing mechanics cross-referenced to `../itc_04.md`, not duplicated here. As of the sources reviewed: businesses with aggregate annual turnover up to ₹5 crore file **annually** (due 25 April), others file **quarterly** (due 25th of the month following the quarter).

## Deemed Supply — The Core Consequence

If inputs are **not** returned/further-supplied within 1 year (or capital goods within 3 years, where applicable), the goods are **deemed to have been supplied by the principal to the job worker on the original date they were sent out** — triggering GST liability **plus interest**, computed from that original dispatch date, not from the date the time limit expires. This retrospective-dating feature is the single most consequential mechanical trap in job-work compliance: a business that simply "loses track" of goods at a job worker's premises accrues a backdated tax-plus-interest liability, not merely a going-forward one.

## Direct Dispatch

A principal may have the **original supplier** ship goods **directly to the job worker's premises**, bypassing the principal's own location entirely — the principal still retains full ITC eligibility on such goods, provided the transaction is properly documented (invoice to the principal, challan for the job-worker-bound movement). This is a common, GST-recognized real-world manufacturing pattern, not an edge case.

## Waste and Scrap — Circular 38/12/2018 Clarification

- Waste/scrap generated during job work may be supplied **directly from the job worker's own premises**, **if the job worker is registered** — the job worker issues a tax invoice and pays GST on that scrap sale themselves.
- **If the job worker is unregistered**, the scrap must instead be **sent back to the principal**, who accounts for it and pays GST if/when it is sold.
- The job worker may also use **their own goods** (in addition to the principal's supplied materials) in performing the job-work service — a further Circular 38/12/2018 clarification relevant to correctly separating "principal's goods" from "job worker's own inputs" for accounting purposes.

## Dependencies on Other GST Procedures

- **ITC-04** (`../itc_04.md`) — the quarterly/annual challan-reporting return; full filing mechanics documented there, cross-referenced not duplicated.
- **GST ITC** (`../itc.md`) — the principal's underlying ITC eligibility on goods sent for job work draws on the general Section 16 framework.
- **GST Registration** (`../gst_registration.md`) — the job worker's own registration follows the general Section 22 threshold rules already documented there.
- **GST Invoicing** (`../invoicing.md`) — the job worker's tax invoice for the job-work service itself, and any scrap-sale invoice, follow the general invoicing rules.
- **GST Valuation** (`../valuation.md`) — waste/scrap valuation, where relevant.

## Professional Escalation

Per `CLAUDE.md` §13:
- Reconciling inputs/capital goods sent, received, and outstanding across multiple job workers is a genuine operational-accounting discipline that, if neglected, produces a **backdated** tax exposure — businesses with significant job-work volumes should treat this as a standing professional/systems concern, not an occasional check.
- Determining whether a specific tooling item qualifies for the moulds/dies/jigs/fixtures/tools exception can require judgment.
- Structuring multi-job-worker supply chains (goods moving job-worker to job-worker) to maintain clean documentation and time-limit tracking.

## Sources

See `../../01_raw_sources/gst/job_work/SOURCES.md` (30 sources: 9 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 143/Rule 45 framework, time limits, and Circular 38/12/2018 clarifications are well-corroborated, including two professional-institute-published handbooks. No conflict logged.

## Open Questions

1. The exact current GST rate applicable to job-work services themselves — not exhaustively confirmed — `REQUIRES VERIFICATION`.
2. The complete current scope of the moulds/dies/jigs/fixtures/tools exception — `REQUIRES VERIFICATION`.
3. Whether sending goods to an out-of-state job worker creates any registration obligation for the principal in that state — not independently researched — flagged as an open question.
4. ITC-04's precise current filing-frequency threshold (whether the ₹5 crore figure remains current as of this research date) — cross-referenced to `../itc_04.md`, not independently reconfirmed here.
