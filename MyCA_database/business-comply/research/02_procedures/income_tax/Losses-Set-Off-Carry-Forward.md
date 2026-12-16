# Income Tax: Losses — Set-Off, Carry-Forward & Return-Filing Conditions

Built from `../../02_extracted_knowledge/income_tax/losses_set_off_carry_forward.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ The single most consequential rule in this file

**A loss (other than house-property loss) cannot be carried forward at all unless the return reporting it is filed within the ORIGINAL Section 139(1) due date** — a valid belated return still forfeits the carry-forward right. House-property loss is the one exception.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-034 (new)
- **Procedure name:** Losses — Set-Off, Carry-Forward & Return-Filing Conditions
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The general framework governing how a loss under one income source/head is set off against other income in the same year, and — where not fully absorbed — carried forward to future years subject to category-specific time limits, set-off restrictions, and (critically) a return-filing-deadline gate that determines whether carry-forward is even permitted.

## WHEN (Trigger)

Any year in which a taxpayer computes a net loss under any head of income — a computation step within every income-tax return, not a standalone filing event, but with its own independent, time-critical filing-deadline consequence (the Section 80/139(3) gate).

## WHAT INFORMATION IS REQUIRED

Loss amount and category (business/speculation/capital-short-term/capital-long-term/house-property/race-horse); the year the loss arose; whether the return for that year was filed by the original Section 139(1) due date; for capital losses, the short-term/long-term classification of both the loss and any offsetting gain; for closely-held companies, shareholding-continuity data (Section 79).

## WHAT DOCUMENTS ARE REQUIRED

Books of account (`../Books-of-Account.md`); prior-year ITRs showing the loss and its filing date; Schedule CFL (Carry Forward of Losses) from each relevant prior-year return; for Section 79 purposes, shareholding records.

## HOW — Step-by-Step

1. Compute intra-head set-off (Section 70/new Section 108): offset losses against other income within the same head, subject to the long-term-capital-loss-only-against-long-term-gain restriction.
2. Compute inter-head set-off (Section 71/new Section 109): offset the remaining net loss against income under other heads, subject to head-specific restrictions.
3. For any unabsorbed loss, determine the applicable carry-forward category and window: business loss (8 years), speculation loss (4 years, against speculation profit only), capital loss (8 years, LT-vs-ST rules), house-property loss (8 years).
4. **Verify the return for the loss year was filed by the ORIGINAL Section 139(1) due date** — if not, the loss (other than house-property loss) CANNOT be carried forward, regardless of how legitimate it is.
5. For closely-held companies, check Section 79's 51%-beneficial-shareholding-continuity test before allowing carry-forward of business losses (not applicable to unabsorbed depreciation, which is Section-79-immune).
6. In future years, apply the carried-forward loss against eligible income within the applicable window, tracking the original loss year (not the Act-transition date) for the window's expiry.

## WHERE

Not a standalone filing; reported via Schedule CFL within the applicable ITR form (ITR-2/3/4/5/6, cross-referenced `../ITR-1-2-3-4.md`, `../ITR-5.md`, `../ITR-6.md`).

## WHAT HAPPENS AFTER

The carried-forward loss balance rolls forward year over year until fully utilized or its window expires, whichever comes first.

## WHAT IF SOMETHING GOES WRONG

- **Loss-year return filed late (past the original Section 139(1) due date)**: the loss (other than house-property loss) is permanently forfeited for carry-forward purposes — not a timing delay, a total loss of the right.
- **Section 79 shareholding-continuity test failed**: business-loss carry-forward blocked from that point forward (unabsorbed depreciation unaffected).
- **Wrong loss category applied against ineligible income** (e.g., long-term capital loss against short-term gain): the set-off is invalid and subject to correction/scrutiny.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 79 shareholding-change/beneficial-ownership-continuity determination.
- Section 80-IAC startup-exception eligibility for Section 79 purposes.
- Any loss-carry-forward computation spanning the 2025-Act transition.
- Capital-loss short-term/long-term set-off classification disputes.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Intra-head/inter-head set-off computation | AUTOMATABLE | Formula-driven given categorized income/loss data. |
| Carry-forward window/expiry tracking, by category and original loss year | AUTOMATABLE | Deterministic given the loss year and category — but requires persistent, multi-year state. |
| Section 139(1)-due-date filing-condition check | AUTOMATABLE | A binary date comparison, but with severe, easy-to-miss consequences if the underlying filing-date data isn't tracked precisely. |
| Section 79 shareholding-continuity test | PROFESSIONAL JUDGMENT REQUIRED | Requires beneficial-ownership tracing, a fact-intensive, case-law-heavy determination. |

## MyCA Applicability Connection

### Applicability level

**Multi-year, stateful, category-differentiated** — losses require persistent tracking across years (unlike most single-year computation procedures in this project), with each loss category carrying its own window, set-off restriction, and (for most categories) an independent filing-deadline gate.

### Genuine gaps discovered

1. **No structure currently maintains a category-differentiated, multi-year loss ledger** (business/speculation/capital-ST/capital-LT/house-property, each with its own carry-forward window and original-loss-year anchor) — this is foundational infrastructure this procedure requires but nothing in this project currently models.
2. **⚠️ No structure tracks whether a loss-year return was filed by the ORIGINAL Section 139(1) due date** (as distinct from merely "was a return filed") — this is the single highest-value, easy-to-automate check in this entire file, given how severe and irreversible the consequence of missing it is, yet nothing currently captures this fact at the right granularity.
3. **The house-property-loss exception to the filing-condition gate is a genuine trap** for any simplified "file late = fine, just file eventually" user-facing messaging — MyCA must not generalize this exception across all loss categories.
4. **Section 79's shareholding-continuity test requires beneficial-ownership data** not currently modeled anywhere in this project (a structurally similar gap to Section 40A(2)'s related-party data gap, flagged in `../Expense-Deductions-Disallowances.md`).

## Sources

`../../01_raw_sources/income_tax/losses_set_off_carry_forward/SOURCES.md` (16 sources: 3 official/T1–T2, 13 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED, with one directly-fetched official source.** The Section 70-80/Chapter VII (Sections 108-115) framework is well-corroborated. The filing-condition gate and transition mechanics are confirmed via a directly-fetched official Income Tax Department portal page. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; current for AY 2026-27; the 2025-Act Chapter VII numbering applies from Tax Year 2026-27 onward, with pre-transition losses continuing under their original-year-anchored windows.
