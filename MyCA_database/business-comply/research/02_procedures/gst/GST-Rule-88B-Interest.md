# GST Rule 88B Interest Computation

Built from `../../02_extracted_knowledge/gst/rule_88b_interest.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

Rule 88B has **three distinct sub-rules**, not one formula. **88B(1)'s net-liability relief applies only to a late-filed-but-pre-SCN GSTR-3B** — every other delay scenario defaults to **88B(2)'s gross-liability basis**, which can be materially higher for the same number of delay-days. Getting the sub-rule classification right is a precondition for a correct calculation, not an afterthought.

## Procedure Metadata

- **Procedure ID:** PROC-GST-052 (new)
- **Procedure name:** GST Rule 88B Interest Computation
- **Compliance category:** GST
- **Authority:** CBIC / GST Portal.

## WHAT / WHY

The precise computational engine behind Section 50's interest rates — determining which of three sub-rules applies to a given delay, and computing the correct base and period. Exists as the operational rulebook that turns the general 18%/24% rates already documented in `../GST-Payment-and-Ledgers.md` into an actual number.

## WHEN (Trigger)

Any GST payment delay (88B(1)/(2)) or any period during which wrongly-availed ITC was utilized before reversal/payment (88B(3)).

## WHAT INFORMATION IS REQUIRED

- Due date vs. actual payment date.
- Whether an SCN had already issued before the GSTR-3B was filed (routes 88B(1) vs. 88B(2)).
- Net vs. gross liability figures.
- For 88B(3): date of ITC utilization and date of reversal/payment.
- Electronic Cash Ledger balance held during the delay window.

## WHAT DOCUMENTS ARE REQUIRED

No dedicated form — reflected in the interest auto-computed/displayed on the GST Portal at payment time, or computed manually for verification.

## HOW — Decision Logic

1. **Was GSTR-3B filed late, and was it filed before any SCN issued?** If yes → **Rule 88B(1)**: interest on **net** cash liability only.
2. **Any other delay scenario** (on-time filing but late payment, post-SCN delay, any other cause)? → **Rule 88B(2)**: interest on **gross** liability.
3. **Wrongly availed and utilized ITC?** → **Rule 88B(3)**: interest from the date of **utilization** to the date of **reversal/payment**, at 24%.
4. Compute: (Applicable Base) × (Days Delayed ÷ 365) × (Applicable Rate).
5. **Since January 2026 (portal-side)**: for 88B(1) cases, the portal automatically nets out the Electronic Cash Ledger balance held during the delay window.

## WHERE

GST Portal (gst.gov.in) — interest is generally auto-computed and reflected at payment/return-filing time.

## WHAT HAPPENS AFTER

Interest is paid via the Electronic Cash Ledger (cash only, cross-referenced to `../GST-Payment-and-Ledgers.md`).

## WHAT IF SOMETHING GOES WRONG

- **Misclassifying a delay as 88B(1) when it's actually 88B(2)**: understated interest liability, a genuine audit-risk error.
- **Portal-computed figure disputed**: manual recomputation per the sub-rule mechanics above, with professional verification for any significant amount.
- **Rule 88B(2)'s validity challenged**: an active, unresolved legal question — not a basis for unilaterally applying 88B(1)'s relief to an 88B(2) scenario without professional advice.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any 88B(1)-vs-88B(2) routing dispute.
- Challenging Rule 88B(2)'s gross-liability basis on legal-validity grounds.
- Rule 88B(3) date-of-utilization determination in complex, multi-period scenarios.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 88B(1)-vs-88B(2) routing (given filing date and SCN-issuance date) | AUTOMATABLE | Deterministic once both dates are known. |
| Interest arithmetic (given the correct base, rate, and days) | AUTOMATABLE | Pure formula computation. |
| Net-vs-gross liability figure derivation | AUTOMATABLE, given accurate ITC and cash-ledger data | Cross-referenced to `../GST-Payment-and-Ledgers.md`'s own automation classification. |
| 88B(3) date-of-utilization tracking | PARTIALLY AUTOMATABLE | Requires transaction-level ITC-usage tracking, not just claim data — a genuine data-depth requirement. |
| Legal-validity disputes over Rule 88B(2) | PROFESSIONAL JUDGMENT REQUIRED | Outside MyCA's computational scope entirely. |

## MyCA Applicability Connection

### Applicability level

**Transaction/event-level, computational** — a pure rules-engine determination triggered by a specific delay event, distinguishing this from the broader business-level or transaction-classification procedures researched elsewhere. This procedure is unusual in being almost entirely automatable in its core function (once correctly routed), with professional judgment needed only at the routing boundary and in legal-validity disputes.

### Genuine gaps discovered

1. **No structure currently tracks SCN-issuance timing relative to a specific return's filing date** — the exact fact needed to route between 88B(1) and 88B(2), and a data point that sits at the intersection of `../GST-Demand-Adjudication-Recovery.md` (event-level) and this procedure (computational).
2. **No structure tracks ITC utilization dates at a transaction level** (as opposed to claim/availment dates) — needed for accurate 88B(3) computation, a materially more granular data requirement than most ITC-related tracking already identified in this project.
3. **This procedure demonstrates that a seemingly "pure calculation" task actually depends on upstream event-classification** — a useful architectural lesson: MyCA's interest calculator cannot be built as a standalone formula plug-in; it requires the routing logic as a genuine prerequisite component.

## Sources

`../../01_raw_sources/gst/rule_88b_interest/SOURCES.md` (12 sources: 5 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the unresolved Rule 88B(2) legal-validity question.

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific anchors are Notification 14/2022-CT (5 July 2022) and the January 2026 portal-automation update.
