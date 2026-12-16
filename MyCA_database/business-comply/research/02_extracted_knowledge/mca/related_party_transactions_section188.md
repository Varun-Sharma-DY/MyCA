# MCA Related Party Transactions — Section 188 & AOC-2 — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/related_party_transactions_section188/SOURCES.md`. Distinguished from `../director_interest_related_party.md`'s Section 184 regime, researched alongside this file.

## ⚠️ The Governing Definition Was Not Researched — the Central Gap of This File

Section 188's entire scope turns on the **Section 2(76) "related party" definition** — directors/KMP and their relatives; firms/private companies where a director/manager/relative is a partner/member/director; public companies where a director/manager holds >2% or is manager/CEO; body corporates whose board acts on the company's directors'/managers' advice; holding/subsidiary/associate/fellow-subsidiary relationships; and investing-company/venturer relationships. **This definition was not exhaustively catalogued in this pass.** This file establishes the *approval/disclosure framework* — what happens once a transaction is identified as an RPT — not the identification test itself. Any automation attempt must resolve this gap first.

## Legal Basis

**Companies Act, 2013 — Section 188** (related party transactions), read with **Rule 15**, Companies (Meetings of Board and its Powers) Rules, 2014 (value thresholds, not exhaustively re-derived here).

## The Exemption — Both Conditions Required (Current)

Section 188's approval regime is disapplied **only** where a transaction is **both**:
1. In the **ordinary course of business**, AND
2. On an **arm's-length basis** (as if between unrelated parties).

**Either alone is insufficient.** A transaction at market price but outside the company's ordinary business, or within the ordinary course but priced favourably to the related party, still requires Section 188 approval.

## Approval Tiers (Current)

| Approval | When required |
|---|---|
| **Board resolution, with full disclosure** | **Always**, for every covered transaction — including one that qualifies for the ordinary-course/arm's-length exemption from shareholder approval |
| **Shareholder ordinary resolution** | Once value thresholds are crossed (commonly cited: 10% of turnover, 10% of net worth, or a monthly-remuneration figure depending on transaction type) — exact Rule 15 figures **not precisely re-derived** in this pass |

**The exemption removes the shareholder-approval layer, not the board-approval layer.** A board resolution with disclosure is required regardless of whether the transaction is otherwise exempt.

## Form AOC-2 — Disclosure (Current)

Companies disclose RPT particulars, including the justification for entering into the transaction, in **Form AOC-2**, part of the Board's Report filed alongside **AOC-4** (`../aoc4_financial_statements.md`). **Transactions both ordinary-course and arm's-length — the same ones exempt from Section 188 approval — need not be reported in AOC-2 either.** The disclosure exemption tracks the approval exemption.

## Related-Party Voting Exclusion — Identified, Not Deeply Researched

A related-party shareholder is generally understood to be barred from voting on the resolution approving the transaction with themselves. Its precise current mechanics, and **whether this exclusion extends to private companies**, were **not independently confirmed** in this pass.

## Section 177 Audit Committee Layer — Not Researched, a Significant Gap

For listed companies and certain prescribed classes, RPTs additionally require **Audit Committee approval** — a step layered on top of (or before) the Board approval documented here. **Not researched in this pass** — flagged as significant for any listed-company or prescribed-class user, since this file's approval-tier table is incomplete for that population.

## Dependencies on Other Procedures

- **Director Interest / Section 184** (`../director_interest_related_party.md`, researched in this same task) — a related but distinct personal-interest test that can overlap with, but is not identical to, Section 188's RPT identification.
- **AOC-4** (`../aoc4_financial_statements.md`) — AOC-2 is filed as part of the same Board's Report package.
- **Board/General Meetings** (`../board_general_meetings.md`) — the board and shareholder approval mechanics this file's thresholds trigger.

## Professional Escalation

Per `CLAUDE.md` §13:
- **Any "related party" identification determination** — mandatory by default, given the uncatalogued Section 2(76) definition.
- Ordinary-course/arm's-length qualification assessments.
- Audit Committee approval requirements for listed/prescribed-class companies.
- Related-party voting-exclusion mechanics for a specific resolution.

## Sources

See `../../01_raw_sources/mca/related_party_transactions_section188/SOURCES.md` (10 sources: 6 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The two-tier approval structure, the both-conditions exemption test, and the AOC-2 disclosure-exemption mirroring are well-corroborated. The Section 2(76) related-party definition, exact Rule 15 thresholds, and the Section 177 Audit Committee layer are **not** established. No conflict logged.

## Open Questions

1. **The complete Section 2(76) "related party" definition** — the highest-priority gap; it decides which transactions this entire procedure applies to.
2. The exact current Rule 15 value thresholds by transaction sub-category.
3. The Section 177 Audit Committee approval layer for listed/prescribed-class companies.
4. The related-party voting-exclusion mechanics, and whether it applies to private companies.
5. Any private-company-specific exemptions from Section 188 beyond the general ordinary-course/arm's-length test.

## Expansion 2026-09-20 — Related-party definition and thresholds; consolidation of PROC-RPT-001; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Consolidation:** `PROC-RPT-001` ("Related-Party Transaction Disclosure (Companies Act)", NOT STARTED, "form number not yet verified") duplicated this procedure. It is marked **CONSOLIDATED into PROC-MCA-022** (same treatment as TAN-001). AOC-2 (Board's report annexure) is already recorded above; no separate disclosure procedure is needed.

Sources this pass (CAIRR reproductions, opened): s.2(76), s.188, Rule 15 of the Companies (Meetings of Board and its Powers) Rules 2014. Section 177 and SEBI LODR Reg 23 (listed companies) not opened. Closes open questions 1 and 2 at Tier-3 level.

### Findings
- **s.2(76) related party:** director or relative; KMP or relative; firm in which a director/manager or relative is a partner; private company in which a director/manager or relative is a member or director; public company in which a director/manager holds with relatives >2% of paid-up capital; body corporate whose board/MD/manager acts on advice or instructions of a director/manager (except professional advice); person on whose advice a director/manager is accustomed to act (except professional capacity); holding, subsidiary and associate companies; a subsidiary of a mutual holding company (per opened summary). Rule 3, Companies (Specification of Definitions Details) Rules 2014: a director/KMP of the holding company or relative is deemed related party. A clause exempting private companies from one limb for s.188 purposes (subject to filing compliance) is mentioned but its exact scope is `REQUIRES VERIFICATION`; specified IFSC public companies have exemption (GSR 08(E)).
- **s.188(1):** contracts with a related party need Board consent (with the prescribed procedure); above **Rule 15 thresholds** they need a **special resolution** and interested members cannot vote.
- **Rule 15 thresholds (all measured on the preceding year's audited financial statements; individually or taken together with previous transactions in the FY):** sale/purchase/supply of goods or materials >10% of turnover; sale/purchase of property >10% of net worth; leasing of property >10% of net worth or >10% of turnover (as reported); availing/rendering of services >10% of turnover; appointment to an office or place of profit with monthly remuneration >₹2.5 lakh; remuneration for underwriting subscription >1% of net worth.
- **Exemptions:** transactions in the ordinary course of business **and** on arm's length terms are outside s.188(1); holding company–wholly owned subsidiary transactions (accounts consolidated and placed before shareholders) need no special resolution (WOS-holding exemption in the first proviso).
- **Consequences:** penalty ₹25,000–₹5 lakh for companies; listed companies also up to 1 year imprisonment (per CAIRR summary); contract voidable at the Board's option; directors indemnify the company (s.188(5) as reported).
- **Not researched:** s.177 audit committee approval; RPT rules for listed companies (SEBI LODR); voting-exclusion mechanics for private companies; s.188(2)–(3) mechanics.
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026): decriminalisation/civil penalties broadly; no RPT-specific change identified in the opened summaries. Not law.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** related-party master (relationship type per s.2(76) limb); transaction type (goods, property sale/purchase, lease, services, office of profit, underwriting); transaction value and cumulative FY value; turnover and net worth of the preceding FY (audited); ordinary-course flag; arm's-length flag; holding–WOS relationship; company type (private/public/listed); interested member shareholding; monthly remuneration for office of profit.
**CONDITIONS:** IF counterparty is a s.2(76) related party → s.188 test applies. IF ordinary course AND arm's length → outside s.188(1) approval requirements. IF value (with previous transactions in the FY) exceeds the Rule 15 limit for its category → special resolution with interested members not voting. IF holding–WOS with consolidated accounts placed before shareholders → no special resolution. IF listed → SEBI LODR overlay (not researched). Thresholds use preceding-FY audited figures.
**OUTPUTS:** Board consent required; special resolution required (Y/N); MGT-14 (special resolution — see MCA-015); AOC-2 disclosure in Board's report; penalty exposure; escalation for arm's-length judgments and definitions.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Related-party list (directors, KMP, relatives, entities) | s.2(76) | MCA-022, MCA-021, GST-051 | Yes | Partly (2% holding) | No | Yes |
| Turnover and net worth of preceding FY (audited) | Rule 15 bases | MCA-022, MCA-025 | Yes | **Yes** | No | Yes (annual) |
| Transaction register with related parties (type, value, date) | Cumulative test | MCA-022 | Yes | **Yes** | **Yes** | Event log |
| Ordinary-course/arm's-length assessment | Exemption | MCA-022 | Yes | No | **Yes** | Transaction-level (judgment) |
| Whether listed | SEBI overlay | MCA-022 | Yes | No | No | Already collected |
