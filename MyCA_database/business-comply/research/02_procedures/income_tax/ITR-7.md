# Income Tax Return Filing — ITR-7 (Trusts/Institutions/Political & Special Cases)

Built from `../../02_extracted_knowledge/income_tax/itr_7.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ The most significant structural change in this five-procedure batch

**The Income-tax Act, 2025 consolidates the entire charitable/religious-exemption framework (Sections 10(23C)/11/12/12A/12AB) into a new "Registered Non-Profit Organisation" (RNPO) code — Part B of Chapter XVII, Sections 332-355 — with automatic RNPO status for existing valid registrations as of 1 April 2026, no fresh application needed.** Consistent with this batch's governing finding, **the return currently being filed (AY 2026-27) still uses the 1961-Act terminology** — RNPO governs Tax Year 2026-27 onward, filed from 2027.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-004 (existing placeholder, converted from NOT STARTED to DRAFTED — not a new ID)
- **Procedure name:** ITR Filing — Trusts/Institutions/Political & Special Cases (ITR-7)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The return for entities whose filing is premised on a claimed exemption — charitable/religious trusts (Section 11/12), specified institutions (Section 10(23C)), political parties, and similar special cases — as distinct from ordinary business/entity taxation.

## WHEN (Trigger)

Any trust/institution/political party claiming the relevant exemption, or otherwise required to file under a special-case provision.

## WHAT INFORMATION IS REQUIRED

Registration status (Section 12AB/10(23C) approval, current and unexpired); total income before exemption; donations received (corpus vs. non-corpus); accumulation of income; application of income; any specified-violation risk factors.

## WHAT DOCUMENTS ARE REQUIRED

Form 10B (total income before exemption >₹5 crore, foreign contribution received, or income applied outside India) or Form 10BB (all other cases) — both CA-certified with a UDIN.

## HOW — Step-by-Step

1. **Confirm valid, current registration** (Section 12AB or 10(23C) approval) — without it, exemption cannot be claimed and the entity must be taxed as ordinary (ITR-5/6 as appropriate, `../ITR-5.md`/`../ITR-6.md`). First-time registration uses **Form 10A**; renewal/permanent registration uses **Form 10AB**; the resulting certificate is **Form 10AC** (3/5/10-year validity per the trust's income level).
2. Determine whether total income before exemption exceeds the basic exemption limit — if so, a CA audit is required.
3. Classify: Form 10B (>₹5 crore, foreign contribution, or foreign application) vs. Form 10BB (all else).
4. File the audit report at least one month before the ITR-7 due date (typically 30 September).
5. Complete ITR-7's donation, accumulation, and application-of-income schedules.
6. File the return itself by the applicable deadline.
7. **Political parties** (Section 13A): maintain books, record every voluntary contribution >₹20,000 with donor name/address, obtain a CA audit, and report contributions >₹20,000 to the Election Commission — file the return even where fully exempt, if pre-exemption income exceeds the basic exemption limit.
8. **Electoral trusts** (Section 13B): distribute 95%+ of contributions (plus prior-year surplus) to registered political parties within the same year; cap administrative expenses at 5% of contributions (₹5,00,000/₹3,00,000 first-year/subsequent-year ceilings, Rule 289).

## WHERE

Income Tax Department e-filing portal.

## WHAT HAPPENS AFTER

Processing; any specified violation found may trigger exemption forfeiture and taxation at the maximum marginal rate (not independently deeply researched in this pass).

## WHAT IF SOMETHING GOES WRONG

- **Registration lapsed/not renewed**: exemption cannot be claimed for that year, regardless of actual charitable activity.
- **Wrong audit form filed** (10B vs. 10BB): a compliance defect requiring correction.
- **Specified violation identified**: risk of exemption forfeiture and maximum-marginal-rate taxation.
- **Political party fails the >₹20,000 donor-recording/EC-reporting requirement**: risk of losing Section 13A exemption for the relevant income.
- **Electoral trust distributes less than 95% of contributions in-year**: risk of losing Section 13B exemption.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 12AB registration-validity determination.
- Form 10B-vs-10BB classification.
- Specified-violation (Section 13-type) risk assessment.
- Accumulation/application-of-income computations.
- Political-party-specific obligations.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Form 10B-vs-10BB routing, given accurate income/foreign-contribution/foreign-application data | AUTOMATABLE | Deterministic once the three test facts are known. |
| Registration-validity check | AUTOMATABLE, given a registration-status data feed | No verified integration currently exists in this project. |
| Application-of-income percentage computation | AUTOMATABLE, given accurate income/application figures | Formula-driven. |
| Specified-violation risk assessment | PROFESSIONAL JUDGMENT REQUIRED | A substantive legal/factual determination. |
| Audit-report preparation itself | CA-CERTIFIED — outside MyCA's scope entirely | The audit report requires a Chartered Accountant's certification and UDIN. |

## MyCA Applicability Connection

### Applicability level

**Entity-level with a registration-status gate** — the most conditionally-structured applicability shape among the four ITR procedures: eligibility to even use this exemption-premised form depends entirely on an external, time-bound registration/approval status, not any inherent entity characteristic.

### Genuine gaps discovered

1. **No BP question tracks Section 12AB/10(23C) registration validity/expiry** — a genuinely critical, time-bound prerequisite fact with no current data-model home, structurally similar to the CTP/NRTP temporary-registration-state pattern already identified in the GST domain.
2. **No structure captures the RNPO transition status** — which entities automatically became RNPOs on 1 April 2026, relevant for any Tax-Year-2026-27-onward planning even though not yet operative for current filings.
3. **This procedure most clearly demonstrates that "current law" for ITR purposes requires tracking two parallel legal frameworks simultaneously** (1961 Act for AY 2026-27, 2025 Act/RNPO for Tax Year 2026-27 onward) — a temporal-versioning requirement unique to the ITR-filing procedures in this project so far.
4. **No structure tracks per-donor voluntary-contribution records** (name, address, amount, date) at the >₹20,000 threshold needed for Section 13A political-party compliance, nor Election Commission reporting status.
5. **No structure tracks an electoral trust's 95%-distribution test** (contributions received + prior-year surplus vs. amounts distributed to registered political parties within the year) or its Rule 289 administrative-expense cap.

## Sources

`../../01_raw_sources/income_tax/itr_7/SOURCES.md` (26 sources: 6 official/T1–T2, 20 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: Section 12AB registration mechanics (Forms 10A/10AB/10AC) and Section 13A/13B (political parties/electoral trusts) documented, resolving the prior political-party open question. See extracted-knowledge Open Questions (6 items, including new sub-items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; most specific and most recent anchor is the Income-tax Act 2025's RNPO consolidation (Sections 332-355), not yet practically operative for the current filing cycle.
