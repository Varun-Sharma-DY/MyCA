# Section 50C/43CA/50CA: Deemed Consideration & Valuation — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/deemed_consideration_50c_43ca_50ca/SOURCES.md`. **New procedure, `PROC-ITAX-023`** — deepens the gap `capital_gains_transfer_reporting.md` (`PROC-ITAX-014`) explicitly flagged. ⚠️ Read `capital_gains_transfer_reporting.md` first.

## Legal Basis

Income-tax Act, 1961 — Section 50C (capital assets: land/building), Section 43CA (stock-in-trade: land/building held by dealers/builders/developers), Section 50CA (unquoted company shares). Income-tax Act, 2025 — old Section 50C is cited by one source as corresponding to **Bill Clause 78**, and old Section 43CA to **Bill Clause 53** — **both are Bill-stage citations from the Income Tax Bill, 2025 (as introduced), NOT independently confirmed against the final ENACTED Act (Act No. 30 of 2025)**, since Bill clause numbers can shift during passage. Treated as `REQUIRES VERIFICATION`, per this project's established Bill-vs-Act caution. Section 50CA's new-Act number was not found at all.

## The Three Provisions — A Single Mechanism, Three Contexts

| Section | Asset held as | Deeming benchmark | Income head |
|---|---|---|---|
| **50C** | Capital asset (investment) — land/building | Stamp duty value (SDV) | Capital gains |
| **43CA** | Stock-in-trade — land/building (builders/developers/dealers) | Stamp duty value (SDV) | Business income |
| **50CA** | Unquoted company shares (any holder, resident or non-resident) | Fair Market Value (FMV) per Rule 11UA | Capital gains |

All three share the same underlying logic: where actual consideration is below a benchmark value, the benchmark value is substituted as the deemed "full value of consideration" for computing gains/profits — a mechanism to prevent underreporting sale consideration for tax purposes.

## Section 50C/43CA — Stamp Duty Value Deeming, With Safe Harbor

Where the declared consideration for transferring land/building is less than the **stamp duty value** assessed by the state Stamp Valuation Authority, the stamp duty value is deemed the full value of consideration. **110% safe-harbor rule**: if the stamp duty value does NOT exceed 110% of the declared consideration, the declared consideration is accepted as-is — no deeming adjustment applies. The taxpayer may dispute the stamp duty value via a reference to a Valuation Officer (Section 50C(2) — mechanics not independently detailed in this pass beyond its general existence).

## Section 50CA — Fair Market Value Deeming for Unquoted Shares

Where consideration for transferring shares of a company **other than a quoted share** is less than the share's **Fair Market Value (FMV)**, the FMV is deemed the full consideration for computing capital gains under Section 48. **FMV is determined under Rule 11UA** (sub-clause (b) or (c) of Rule 11UA(1)(c)), using methods including net asset value, comparable company analysis, and discounted cash flow. The valuation date is the date of transfer. **Applies to both residents and non-residents.** Compliance requires a **valuation report from a registered valuer or merchant banker.**

## A Live, Evolving Interaction With Section 56

One source flags a proposed legislative amendment affecting how Sections 50C/43CA interact with Section 56 (the buyer-side gift/other-sources taxation on receiving property below stamp duty value) — the exact current status of this proposal was **not independently confirmed** in this pass; not assumed enacted or rejected.

## Trigger

Transfer of land/building (50C/43CA) or unquoted company shares (50CA) for a consideration below the applicable benchmark value.

## Frequency

Per transaction.

## Deadline

Same as the taxpayer's general ITR filing deadline for reporting the resulting gain/income.

## Prerequisites

Determination of the applicable benchmark: stamp duty value (50C/43CA) via the state Stamp Valuation Authority's assessment, or FMV (50CA) via Rule 11UA computation.

## Required Information

Actual transaction consideration; stamp duty value or FMV as applicable; asset classification (capital asset vs. stock-in-trade, for choosing between 50C and 43CA).

## Required Documents

Sale deed/agreement; stamp duty valuation documentation (50C/43CA); a registered-valuer or merchant-banker valuation report (50CA).

## Calculations

- **50C/43CA**: if SDV > 110% of declared consideration, deemed consideration = SDV; otherwise, declared consideration stands.
- **50CA**: deemed consideration = FMV per Rule 11UA, regardless of any safe-harbor margin (no 110%-type safe harbor was found for 50CA in this pass — flagged as an open question, not assumed to exist).

## Step-by-Step Procedure

1. Classify the asset: land/building held as a capital asset (50C) vs. stock-in-trade (43CA) vs. unquoted shares (50CA).
2. For 50C/43CA: obtain the stamp duty value; compare to declared consideration; apply the 110% safe harbor.
3. For 50CA: obtain a Rule 11UA-compliant FMV valuation from a registered valuer/merchant banker.
4. Use the higher of (declared consideration) or (deemed consideration per the applicable rule) for computing gains/profits.
5. Report via the applicable ITR schedule (capital gains for 50C/50CA; business income for 43CA).

## Exceptions

The 110% safe harbor (50C/43CA) is the only confirmed exception mechanism; no equivalent safe harbor was found for 50CA in this pass.

## Corrections

Section 50C(2) permits a Valuation Officer reference to dispute the stamp duty value — mechanics not independently detailed.

## Consequences

Not independently researched — cross-reference the general Penalties/Interest procedure (`PROC-ITAX-020`).

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 50C(2) Valuation Officer reference/dispute.
- Any Section 50CA valuation — inherently requires a registered valuer/merchant banker by statutory design.
- Distinguishing whether a land/building asset is a capital asset (50C) or stock-in-trade (43CA) at the margins, given the different income-head consequences.
- The evolving 50C/43CA-vs-Section-56 interaction, given its unconfirmed current legislative status.

## Sources

`../../01_raw_sources/income_tax/deemed_consideration_50c_43ca_50ca/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 12 secondary T4-T5; 13 total).

## Verification Status

**PARTIALLY VERIFIED.** The core 50C/43CA stamp-duty-deeming mechanism, the 110% safe harbor, and the 50CA FMV-deeming mechanism (Rule 11UA) are all corroborated (SUPPORTED). The Income-tax Act 2025 successor section numbers rest on unconfirmed Bill-stage citations (50C/43CA) or are entirely unfound (50CA) — REQUIRES VERIFICATION. No conflict logged.

## Open Questions

1. The final ENACTED Income-tax Act 2025 section numbers for 50C, 43CA, and 50CA — the 50C/43CA figures found (Bill Clauses 78/53) are unconfirmed against the enacted Act; 50CA's number was not found at all.
2. Whether a safe-harbor margin exists for Section 50CA (analogous to 50C/43CA's 110% rule) — not found, not assumed to exist.
3. The exact current status of the proposed 50C/43CA-vs-Section-56 interaction amendment.
4. Section 50C(2) Valuation Officer reference mechanics in detail.
5. Rule 11UAD's exact relationship to Rule 11UA for Section 50CA purposes.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Varies; discussed in the context of the Income-tax Act 2025's 1 April 2026 effective date.
