# GST Job Work Compliance

Built from `../../02_extracted_knowledge/gst/job_work.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-GST-045 (new)
- **Procedure name:** GST Job Work Compliance
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The framework governing goods sent by a registered principal to a job worker for processing, without immediate GST liability — covering challans, return time limits, and the deemed-supply consequence of not tracking goods properly. Exists to let manufacturing supply chains move goods for outside processing without a tax event at every step, while still protecting revenue if goods are never actually returned/accounted for.

## WHEN (Trigger)

A registered principal sends inputs/semi-finished goods/capital goods to a job worker for treatment or processing.

## WHAT INFORMATION IS REQUIRED

- Item-level quantities and dates of goods sent to each job worker.
- Receipt dates (or further-supply dates) for returned goods, per item, to track against the 1-year (inputs) / 3-year (capital goods) limits.
- Whether the job worker is registered (determines who accounts for waste/scrap).
- Whether goods are dispatched directly from the original supplier to the job worker (bypassing the principal).

## WHAT DOCUMENTS ARE REQUIRED

Delivery challan (Rule 45, for every movement); ITC-04 (quarterly/annual, cross-referenced to `../ITC-04.md`); job worker's tax invoice for the service itself.

## HOW — Step-by-Step

1. Confirm the principal is registered — job work's concessional treatment requires this.
2. Issue a **challan** for every movement of goods to the job worker (or direct-dispatch from the original supplier).
3. **Track the return deadline**: 1 year for inputs, 3 years for capital goods (except moulds/dies/jigs/fixtures/tools, which are exempt from any time limit).
4. Job worker performs the service, issues a **tax invoice** for it (job work is not itself GST-exempt).
5. **Waste/scrap**: if the job worker is registered, they sell it directly and account for GST themselves; if unregistered, goods return to the principal, who accounts for any subsequent sale.
6. Goods returned (or further supplied from the job worker's premises) within the time limit — no further consequence.
7. **If not returned within the time limit**: deemed supply from the principal to the job worker, backdated to the original dispatch date — GST + interest becomes due from that original date.
8. Report all challan movements in **ITC-04** each quarter/year (mechanics in `../ITC-04.md`).

## WHERE

GST Portal (gst.gov.in) — ITC-04 filing; challans are physical/system-generated documents accompanying goods movement, not separately portal-filed in real time.

## WHAT HAPPENS AFTER

Properly tracked and returned goods create no further GST consequence beyond the job worker's own service invoice. Untracked goods create a backdated tax-plus-interest liability for the principal.

## WHAT IF SOMETHING GOES WRONG

- **Goods not returned within the time limit**: deemed supply, backdated to the original dispatch date — a materially worse outcome than simply paying tax going forward, since interest accrues from the original date.
- **Job worker unregistered and sells scrap without returning it to the principal first**: a compliance gap — the principal, not the job worker, is meant to account for that scrap's disposition.
- **Poor multi-job-worker reconciliation**: goods effectively "lost" in a multi-step job-work chain risk the same backdated deemed-supply consequence.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Reconciling goods sent/received/outstanding across multiple job workers — an ongoing operational discipline, not a one-time check.
- Determining whether specific tooling qualifies for the moulds/dies/jigs/fixtures/tools time-limit exception.
- Structuring multi-job-worker (job-worker-to-job-worker) supply chains for clean documentation.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 1-year/3-year deadline tracking per item sent | AUTOMATABLE | Pure calendar computation, given accurate dispatch-date data — a high-value alert given the backdated-liability consequence. |
| Challan generation | AUTOMATABLE for data population; USER CONFIRMATION REQUIRED for issuance | Consistent with MyCA's standing role in document preparation. |
| ITC-04 reporting | AUTOMATABLE, given accurate challan data | Cross-referenced to `../ITC-04.md`'s own automation classification. |
| Moulds/dies/jigs/fixtures/tools exception classification | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically resolvable from a simple item description alone in all cases. |
| Multi-job-worker chain reconciliation | PARTIALLY AUTOMATABLE | Mechanical tracking is automatable; resolving genuine discrepancies needs investigation. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level** (each goods movement to a job worker is its own tracked event) **with a business-level gate** (only businesses that actually engage in job-work arrangements are affected at all) — structurally similar to the RCM/Place-of-Supply/Time-of-Supply/Valuation transaction-level category from earlier research, but with a distinctive **long-running, stateful deadline** (1-3 years) rather than a point-in-time determination.

### Genuine gaps discovered

1. **No BP question captures whether a business sends goods for job work at all** — a fundamental, currently-missing business-model classification with significant downstream compliance-tracking implications once true.
2. **No structure exists for tracking a long-running, per-item, per-job-worker deadline state** (1 year for inputs, 3 years for capital goods) — a genuinely different data-model shape from every other deadline tracked so far in this project, which are almost all short-cycle (days to months), not multi-year, per-item states requiring inventory-level granularity.
3. **No BP question captures whether a business's job workers are registered or unregistered** — directly determines the waste/scrap accounting pathway.
4. **This procedure most clearly exposes a genuine future need for inventory/item-level data integration** (not just aggregate financial figures) — the deemed-supply consequence operates per physical item/batch sent, not at a summary level, making this one of the more data-intensive procedures for any real automation.

## Sources

`../../01_raw_sources/gst/job_work/SOURCES.md` (30 sources: 9 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; core Section 143/Rule 45 framework unchanged in basic structure since Circular 38/12/2018 (26 March 2018), no major recent amendment identified in this pass.
