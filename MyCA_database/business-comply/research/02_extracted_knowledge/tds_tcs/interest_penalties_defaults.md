# Income Tax Interest, Penalties, Defaults & Notices for TDS/TCS — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/interest_penalties_defaults/SOURCES.md`. Governing-law context cross-referenced from `../tds_deductor_compliance.md` and `../tds_returns_certificates.md`, both of which only cross-referenced these consequences conceptually. This file provides the deep treatment.

## Legal Basis and Confirmed Section Mappings — the Central Contribution of This File

| 1961-Act provision | What it covers | 2025-Act successor (CONFIRMED) |
|---|---|---|
| Section 201(1) | Assessee-in-default determination for non-deduction/non-deposit | **Section 398** |
| Section 201(1) proviso | Relief where deductee has filed return, included income, paid tax | **Section 398(2)** |
| Section 201(3) (time limit) | Time limit for an assessee-in-default order | **Section 398(5)** |
| Section 201(1A) | Interest: 1%/month non-deduction, 1.5%/month late deposit | Within Section 398 — exact sub-clause `REQUIRES VERIFICATION` |
| Section 234E | Late-filing fee, ₹200/day, capped at TDS/TCS amount | **Section 427** |
| Section 271H | Penalty for non-filing/incorrect statement, ₹10,000–₹1,00,000 | **Section 461** |
| Section 271C | Penalty for failure to deduct, equal to tax not deducted | **Section 448** |
| Section 276B | Prosecution for failure to pay deducted TDS, 3 months–7 years + fine | **Section 476** |
| Section 206AA (no-PAN, TDS) | 20%-or-higher floor for missing PAN | **Section 397(2)** (merged with 206CC) |
| Section 206CC (no-PAN, TCS) | TCS-equivalent of 206AA | **Section 397(2)** (merged with 206AA) |
| **Section 206AB (non-filer higher TDS)** | **REPEALED 1 April 2025** | N/A — no successor, provision abolished |
| **Section 206CCA (non-filer higher TCS)** | **REPEALED 1 April 2025** | N/A — no successor, provision abolished |
| Section 273B (reasonable-cause defense) | General penalty-defense provision | Section 470 (single-sourced, `REQUIRES VERIFICATION`) |

This is the **most comprehensively cross-confirmed set of section mappings in this project's entire income-tax/TDS-TCS research arc** — 6 of the 8 core mappings (398, 427, 461, 448, 476, 397(2)) are each independently, directly confirmed by name in at least one dedicated source, several by multiple sources.

## ⚠️ Section 206AB/206CCA: A Repealed Provision Still Widely Cited — Distinguish from 206AA/206CC

**Section 206AB and Section 206CCA** (higher TDS/TCS rate for taxpayers who had not filed ITRs for the preceding 2 years, with aggregate TDS/TCS ≥₹50,000 in each of those years) were **omitted effective 1 April 2025**, via the Income-tax (Eighth Amendment) Rules, 2025 — a deliberate compliance-burden-reduction measure, **before** the Income-tax Act 2025 itself took effect. **This is now entirely historical: TDS/TCS is deducted/collected at normal rates regardless of the payee's ITR-filing history.** Critically, **this is a DIFFERENT provision from Section 206AA/206CC** (the no-PAN higher-rate rule), which **remains fully in force** and is now consolidated into Section 397(2). MyCA must never conflate these two mechanisms: filing-history-based escalation (206AB/206CCA) is dead law; PAN-absence-based escalation (206AA/206CC/397(2)) is very much alive.

## Interest — Section 201(1A) / Section 398 (Current)

| Type of delay | Rate | Period |
|---|---|---|
| Late/non-**deduction** | **1% per month** (or part-month) | From the date the amount became deductible to the date of actual deduction |
| Late **deposit** (after deduction) | **1.5% per month** (or part-month) | From the date of deduction to the date of actual deposit |

Interest paid under this provision is **not deductible** as a business expense for the deductor. This dual-rate structure (lower for late deduction, higher for late deposit) reflects the more serious view the law takes of retaining money already withheld from the payee versus simply being late to withhold it in the first place — a distinction that also appears in the much harsher Section 276B/476 prosecution provision (which targets non-payment of already-deducted TDS specifically, not mere non-deduction).

## Late-Filing Fee — Section 234E / Section 427 (Current)

**₹200 per day** of delay in filing the TDS/TCS quarterly statement, **capped at the total TDS/TCS amount reported in that statement** — a self-limiting fee structure (unlike the assessee-in-default interest, which has no such cap).

## Penalty for Non-Filing/Incorrect Filing — Section 271H / Section 461 (Current)

₹10,000–₹1,00,000, at the Assessing Officer's discretion. **A significant current relief carve-out, effective from AY 2025-26**: the AO must **NOT** impose this penalty if all three conditions are met — (a) TDS has been paid to the government, (b) the applicable late fee and interest have been paid, and (c) the statement is filed **within one month** of the prescribed due date. **Whether this carve-out continues identically under Section 461** was not independently confirmed — flagged `REQUIRES VERIFICATION`.

## Penalty for Failure to Deduct — Section 271C / Section 448 (Current)

Penalty **equal to the tax not deducted**. The Supreme Court has clarified this applies **specifically to failure to deduct** — a delay in *remitting* already-deducted TDS is a **different** offense (Section 276B/476 territory), not 271C/448. A contractor who has independently paid tax on the receipt and filed a return may relieve the deductor of assessee-in-default status for the underlying tax (via the Section 398(2) mechanism), but this does not automatically extinguish 271C/448 penalty exposure — flagged as a nuance requiring professional judgment.

## ⚠️ Expansion 2026-09-16 — Section 221 vs. Section 271C RESOLVED (Mutual Exclusivity)

A distinct but related provision, previously flagged as unresearched: **Section 221** applies only where there is a default in **PAYMENT** (deposit) of already-deducted tax — imposed at the **AO's discretion**, capped at the amount of **tax in arrears**. This is materially different from **Section 271C** (above), which applies to a failure to **DEDUCT** TDS in the first place, is imposed **automatically** (not discretionary) once the default is established, by the **Joint Commissioner** rather than the AO, and equals the **full undeducted amount**.

**Critical finding**: because Sections 221 and 271C "belong to the same genus," **both penalties CANNOT be imposed for the SAME default** — only one is imposable for a given instance of short-deduction, per the general principle against double punishment for the same lapse. A deductor facing both a deduction failure AND a payment-timing issue on the SAME transaction should expect one penalty, not both stacked.

## ⚠️ Expansion 2026-09-16 — TRACES Justification Report Workflow RESOLVED

The practical mechanism by which a deductor learns of and rectifies a computed default:
1. Log into **TRACES**.
2. Navigate to **"Defaults"** (available per quarter and financial year).
3. Submit a request to download the **TDS Conso File** and **Justification Report**.
4. The request is authenticated via KYC or the deductor's registered DSC.
5. Once accepted, download both files under **"Request Downloads."**

The Justification Report identifies defaults at the **statement-transaction level** (row-by-row within the filed TDS return), categorized as: **short deduction** (below the required rate), **late deduction** (deducted after the payment/credit date), **late payment** (deposited after the due date), **short payment**, and **non-deduction** (1%/month interest from the date deductible to the date of actual deduction). This report is the deductor's primary tool for pinpointing and correcting defaults before/instead of escalation to formal notice/penalty proceedings.

## Prosecution — Section 276B / Section 476 (Current)

**Rigorous imprisonment of 3 months to 7 years, plus fine**, for failure to pay **already-deducted** TDS to the Central Government — treated far more seriously than mere non-deduction because it involves retention of money withheld from a third party (the payee). **Relief exists** where the TDS is paid by the due date for filing the relevant TDS statement — i.e., a deductor who deducts correctly but is briefly late in depositing, and corrects this before the statement's due date, avoids criminal exposure even though interest under Section 201(1A)/398 may still apply.

## The Interest-vs-Penalty-vs-Prosecution Escalation Ladder (Task-Required Synthesis)

| Default | Consequence | Severity |
|---|---|---|
| Late deduction | Interest 1%/month (Section 398) | Financial only |
| Late deposit (after correct deduction) | Interest 1.5%/month (Section 398) | Financial only |
| Late filing of quarterly statement | Fee ₹200/day, capped (Section 427) | Financial only |
| Non-filing/incorrect filing (beyond the AY-2025-26 relief window) | Penalty ₹10,000–₹1,00,000 (Section 461) | Discretionary penalty |
| Failure to deduct at all | Penalty = tax not deducted (Section 448) | Penalty, equal to principal |
| Non-payment of already-deducted TDS | Prosecution, 3 months–7 years + fine (Section 476) | Criminal |
| Missing PAN on deductee | Escalated 20%-or-higher rate (Section 397(2)) | Rate escalation, not itself a penalty |
| ITR-non-filing history of deductee | **No consequence — Section 206AB/206CCA repealed** | N/A |

## Time Limits on Assessee-in-Default Orders — Section 398(5) (Current)

An order deeming a deductor an assessee-in-default cannot be made after the **later of**: (a) **6 years** from the end of the Tax Year in which the tax was deductible/collectible, or (b) **2 years** from the end of the Tax Year in which the relevant correction statement was delivered. This directly parallels — and should be read alongside — `../tds_returns_certificates.md`'s already-documented **2-year correction-statement time limit** (effective 1 April 2026), since a correction filed late enough could itself extend the assessee-in-default exposure window under limb (b).

## Dependencies on Other Procedures

- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) and **TDS on Salary** (`../tds_salary_form16.md`) and **TDS — Special/High-Value** (`../special_high_value_transactions.md`) and **TDS on Non-Resident Payments** (`../tds_non_resident_195.md`) — all feed into this file's consequence framework as the substantive obligations whose breach triggers these interest/penalty/prosecution provisions.
- **TDS Returns, Certificates & Corrections** (`../tds_returns_certificates.md`) — the 2-year correction-statement time limit interacts directly with Section 398(5)'s own time-limit mechanics.
- **Income Tax TCS** (`../tcs_compliance.md`) and **TCS Special Transactions** (`../tcs_special_transactions.md`) — the parallel TCS-side consequence framework, largely mirroring the TDS-side provisions documented here.
- **Expense Deductions & Disallowances** (`../../income_tax/expense_deductions.md`) — Section 40(a)(ia)'s 30% expenditure disallowance operates alongside (not instead of) the interest/penalty consequences documented here.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any assessee-in-default determination or Section 398(2) deductee-relief certificate application.
- Any Section 448/271C penalty-for-failure-to-deduct exposure.
- Any Section 476/276B prosecution risk (non-payment of deducted TDS).
- Reasonable-cause defense arguments (Section 470/273B-successor).
- Distinguishing 206AA/206CC/397(2) (still active) from 206AB/206CCA (repealed) in any user-facing explanation — a genuine risk of confusing users given how similarly these provisions are named.
- Any Section 221/271C determination where it's unclear which (mutually exclusive) provision applies to a specific default.

## Sources

See `../../01_raw_sources/tds_tcs/interest_penalties_defaults/SOURCES.md` (42 sources: 18 official/T1–T2, 24 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Six of eight core section mappings (398, 427, 461, 448, 476, 397(2)) are each independently confirmed by name in dedicated sources — the strongest source-corroboration achieved for any single file in this project's TDS/TCS research arc. Section 201(1A)'s exact sub-clause and Section 470's mapping are less certain. **⚠️ Expanded 2026-09-16**: the TRACES Justification Report workflow and the Section 221-vs-271C mutual-exclusivity finding are now well-corroborated, including two official TRACES FAQ pages. No conflict logged (no source disputed any of the confirmed mappings).

## Open Questions

1. Section 201(1A)'s precise 2025-Act sub-clause number (within Section 398).
2. Section 470's confirmation as the 273B-successor (single-sourced).
3. Whether the AY-2025-26 Section 271H one-month relief carve-out continues identically under Section 461.
4. ~~The exact current TRACES "Justification Report"/default-notice procedural workflow~~ — **RESOLVED 2026-09-16**: Defaults tab → request TDS Conso File + Justification Report → KYC/DSC authentication → Request Downloads.
5. ~~Section 221's exact current mechanics~~ — **RESOLVED 2026-09-16**: payment-default-only, AO-discretionary, capped at tax-in-arrears; mutually exclusive with Section 271C for the same default.
