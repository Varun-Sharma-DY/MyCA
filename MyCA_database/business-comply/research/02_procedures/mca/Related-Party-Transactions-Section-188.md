# MCA Related Party Transactions — Section 188 & AOC-2

Built from `../../02_extracted_knowledge/mca/related_party_transactions_section188.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ This procedure does not establish who counts as a "related party"

The governing Section 2(76) definition was not researched in this pass. Treat related-party identification as professional-judgment territory; this file covers the approval/disclosure framework that applies once a transaction is identified as an RPT.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-022 (new)
- **Procedure name:** Related Party Transactions — Section 188 & AOC-2
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA).

## WHAT / WHY

The approval and disclosure regime for transactions between a company and its related parties — mandatory board approval for every covered transaction, shareholder approval above value thresholds unless the transaction is both ordinary-course and arm's-length, and disclosure via Form AOC-2 in the Board's Report.

## WHEN (Trigger)

Any proposed contract/arrangement between the company and a related party (sale/purchase of goods or property, leasing, agency appointment, remuneration for services, etc.).

## WHAT INFORMATION IS REQUIRED

Related-party identity and relationship (requires the Section 2(76) test, professional judgment); transaction value against applicable thresholds; whether the transaction is ordinary-course and at arm's length.

## WHAT DOCUMENTS ARE REQUIRED

Board resolution with disclosure; shareholder ordinary resolution (where thresholds are crossed and the exemption doesn't apply); Form AOC-2 (Board's Report).

## HOW — Step-by-Step

1. Identify whether a counterparty is a "related party" (professional judgment — the definitional test is not automated here).
2. Determine whether the transaction is **both** ordinary-course **and** arm's-length; if not both, Section 188 approval applies regardless of value.
3. Obtain **board approval with disclosure** — required for every covered transaction, exempt or not.
4. If value thresholds are crossed and the transaction isn't exempt, obtain **shareholder ordinary-resolution approval**, excluding the related party's vote.
5. For listed/prescribed-class companies, obtain **Audit Committee approval** (mechanics not researched here).
6. Disclose in **AOC-2** unless the transaction is both ordinary-course and arm's-length.

## WHERE

Internal board/shareholder process; AOC-2 filed with AOC-4 on MCA V3.

## WHAT HAPPENS AFTER

An approved RPT proceeds; its particulars (unless exempt) appear in the public Board's Report via AOC-2.

## WHAT IF SOMETHING GOES WRONG

- Contravention risk and Section 188's own consequence provisions were not exhaustively researched in this pass.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Related-party identification (mandatory by default).
- Ordinary-course/arm's-length qualification.
- Audit Committee requirements for listed/prescribed-class companies.
- Threshold computation under Rule 15.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Related-party identification | PROFESSIONAL JUDGMENT REQUIRED | The Section 2(76) definition is uncatalogued; do not automate. |
| Ordinary-course/arm's-length test | PROFESSIONAL JUDGMENT REQUIRED | Inherently fact-specific. |
| Value-threshold computation once a transaction is confirmed as an RPT | AUTOMATABLE, given confirmed related-party status and Rule 15 figures | Mechanical once the judgment calls above are resolved. |
| AOC-2 disclosure-exemption mirroring | AUTOMATABLE | Tracks the Section 188 approval-exemption outcome. |

## MyCA Applicability Connection

### Applicability level

**Transaction-level, gated by an unautomated identification test** — this procedure cannot determine its own applicability without the Section 2(76) related-party definition, which is out of scope for this pass; MyCA's realistic near-term role is tracking approvals and disclosure for *already-identified* RPTs, not detecting them.

### Genuine gaps discovered

1. **No structure captures related-party relationships** (directors' relatives, entities where a director holds an interest, group-company relationships) as first-class data — the foundational gap this entire procedure depends on.
2. **No structure distinguishes the Section 184 personal-interest test from the Section 188 RPT test** — two related-but-different checks that could otherwise be conflated.
3. **No structure models the Section 177 Audit Committee approval layer** for listed/prescribed-class companies.

## Sources

`../../01_raw_sources/mca/related_party_transactions_section188/SOURCES.md` (10 sources: 6 official/T1–T2, 4 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the uncatalogued related-party definition.

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** General current-law context; no specific recent amendment identified for this provision in this pass.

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
