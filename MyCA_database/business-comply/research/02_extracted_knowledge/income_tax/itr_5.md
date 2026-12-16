# Income Tax Return Filing — ITR-5 (Firm/LLP/AOP/BOI) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/itr_5/SOURCES.md`. Governing-law context (AY 2026-27 = 1961 Act/Section 139; Tax Year 2026-27/Section 263 not yet operative) cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

Income-tax Act, 1961 (current for AY 2026-27) — general ITR-5 applicability provisions; **Section 40(b)** (partner remuneration/interest deduction conditions).

## Applicability — Who Files ITR-5

**Firms** (partnership firms), **LLPs**, **AOPs** (Association of Persons), **BOIs** (Body of Individuals), and other entities **not eligible for ITR-1/2/3/4** and **not required to use ITR-6 or ITR-7** (task-required distinction, below).

## ITR-5 vs. ITR-6 vs. ITR-7 (Task-Required Distinction)

| | ITR-5 | ITR-6 (`../itr_6.md`) | ITR-7 (`../itr_7.md`) |
|---|---|---|---|
| Entity types | Firms, LLPs, AOPs, BOIs, and other non-individual/HUF/company entities | Companies (except Section 11-exempt) | Charitable/religious trusts, political parties, and other specified persons claiming exemption |
| Key distinguishing test | Not a company, not claiming trust/charitable exemption | Registered as a company under the Companies Act | Claims exemption under the trust/RNPO framework (cross-referenced to `../itr_7.md`'s consolidated Section 332-355 findings) |

## Partner Remuneration and Interest — Section 40(b)

- Deduction for remuneration/interest paid to partners is allowed **only if**: (a) the **partnership deed authorizes** the payment, **and** (b) the amount is within the **Finance-Act-prescribed ceiling**.
- **Interest to partners**: generally deductible up to **12% simple interest per annum**.
- **⚠️ Critical firm-vs-LLP distinction**: **Section 40(b)'s remuneration ceiling applies to firms but explicitly NOT to LLPs** — an LLP's partner-remuneration deduction is governed by different (LLP Act-adjacent) principles, not the Section 40(b) ceiling. This is a genuinely common source of confusion given ITR-5 serves both entity types under one form.
- **Practical compliance risk**: overclaiming the Section 40(b) deduction (firms specifically) is described as "one of the most reliably-caught disallowances in firm scrutiny cases" — both conditions (deed authorization AND ceiling compliance) must be satisfied simultaneously, not just one.

## ⚠️ Expansion 2026-09-16 — Finance Act 2024 Revised Limits & Section 194T TDS

**Section 40(b) exact current limits (Finance Act 2024, effective AY 2025-26 onward — already operative for AY 2026-27)**, replacing this file's prior generic "Finance-Act-prescribed ceiling" language:
- On the **first ₹6,00,000 of book profit**: maximum deductible remuneration = **greater of ₹3,00,000 or 90% of book profit**.
- On the **balance of book profit**: **60%**.
- **Worked example**: ₹10,00,000 book profit → ₹5,40,000 + ₹2,40,000 = **₹7,80,000 maximum deductible remuneration**.

**Interest to partners**: 12% p.a. simple-interest cap (already documented above) is reconfirmed, unchanged by the Finance Act 2024 revision (which affected only the remuneration limits).

**New cross-domain finding — Section 194T TDS**: effective **1 April 2025**, **10% TDS** applies to remuneration/interest/commission/bonus paid to a partner where the **aggregate to that partner exceeds ₹20,000/year**. **⚠️ RESOLVED 2026-09-16**: this gap is now closed by a dedicated new procedure, `../tds_tcs/tds_partner_payments_194t.md` (`PROC-TDS-023`) — full rate/threshold/timing/compliance mechanics documented there, not re-derived here.

## Key Schedules (Business-Relevant Subset, Task-Scoped)

- **Schedule BP**: business or profession income computation.
- **Schedule Partners**: per-partner detail — PAN, name, capital balance, remuneration paid, interest paid, profit share.
- **Schedule 40(b)**: computation of allowable remuneration/interest under the Section 40(b) ceiling.

(Per the task's instruction not to exhaustively reproduce every schedule, only the categories most relevant to MyCA's SME/firm/LLP audience are detailed here — the complete schedule list was not exhaustively catalogued.)

## Cross-Filing Consistency — MCA Form 11 (LLPs)

For LLPs specifically, **MCA Form 11** (the LLP annual return, filed with the Registrar of Companies) and **ITR-5** must tell a **consistent story** — partner names, PAN, profit-sharing ratios, and turnover figures appearing in both filings need to align. A discrepancy between the two is a genuine cross-filing risk flag. This project's own LLP-domain research (`01_raw_sources/llp/`) remains largely unresearched scaffolding, so this dependency is noted but not independently cross-verified against dedicated LLP-domain findings.

## Audit Linkage

Cross-referenced in full to `../tax_audit.md` (researched in this same task) — a firm/LLP filing ITR-5 requires a tax audit under the same general turnover/receipts thresholds (Section 44AB successor) applicable to any business/professional taxpayer; ITR-5's own filing deadline extends to 31 October in audit cases, consistent with the general pattern documented in `../itr_1_2_3_4.md`.

## Filing/Revised/Updated/Belated Returns

Follows the same Section 139 framework (current for AY 2026-27) already documented in full in `../itr_1_2_3_4.md` — original, belated (31 December 2026), revised, and updated (ITR-U, within 4 years) — not independently re-derived here, since the mechanism is form-agnostic.

## Dependencies on Other Procedures

- **ITR-1/2/3/4** (`../itr_1_2_3_4.md`) — shares the same Section 139 filing/revision/belated/updated-return mechanism.
- **Tax Audit** (`../tax_audit.md`, researched in this same task) — the audit-linkage trigger.
- **TDS/TCS procedures** (`../../tds_tcs/`) — TDS/TCS credit reconciliation.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 40(b) remuneration/interest computation, given the "reliably-caught disallowance" risk noted above.
- Firm-vs-LLP distinction for remuneration-deduction purposes.
- AOP/BOI-specific taxation nuances (e.g., maximum-marginal-rate scenarios), not independently deeply researched in this pass.
- Cross-filing consistency between ITR-5 and MCA Form 11 for LLPs.

## Sources

See `../../01_raw_sources/income_tax/itr_5/SOURCES.md` (12 sources: 3 official/T1–T2, 9 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The Section 40(b) framework and firm-vs-LLP distinction are well-corroborated. **⚠️ Expanded 2026-09-16**: exact Finance Act 2024 remuneration-limit figures and a worked example confirmed; Section 194T TDS cross-domain dependency identified. No conflict logged.

## Open Questions

1. AOP/BOI-specific taxation nuances (maximum marginal rate scenarios) — not independently, freshly source-verified.
2. The complete ITR-5 schedule list beyond the business-relevant subset catalogued here.
3. Tax-regime (old vs. new) implications specific to firms/LLPs/AOPs/BOIs — not independently, deeply researched.
4. Whether any Income-tax Act 2025-era change to Section 40(b)'s successor provision has been identified (not found in this pass, but not exhaustively confirmed as unchanged either).
5. ~~Section 194T's interaction with this project's TDS-domain procedures~~ — **RESOLVED 2026-09-16**: see `../tds_tcs/tds_partner_payments_194t.md` (`PROC-TDS-023`).
