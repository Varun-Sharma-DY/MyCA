# Search, Seizure, Survey, Summons & Taxpayer Response Procedures

Built from `../../02_extracted_knowledge/income_tax/search_seizure_survey_summons.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-032 (**new**)
- **Procedure name:** Search, Seizure, Survey, Summons & Taxpayer Response Procedures
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department (PCIT/CIT-level authorization for search).

## WHAT / WHY

The Income Tax Department's three escalating enforcement powers — summons (information-gathering), survey (on-site verification, no seizure), and search (full seizure powers) — and the taxpayer's response rights during each.

## WHEN (Trigger)

Credible information of undisclosed income/assets (search); routine compliance verification (survey); an information-gathering need, even absent pending proceedings (summons).

## WHAT INFORMATION IS REQUIRED

Not a taxpayer-initiated filing — this documents department powers and taxpayer response rights.

## WHAT DOCUMENTS ARE REQUIRED

Books of account, documents, digital records as demanded during the action.

## HOW — Step-by-Step (Taxpayer Response)

1. Identify the power being exercised: summons (least intrusive) / survey (moderate, no seizure) / search (most intrusive, full seizure, PCIT/CIT-level authorization).
2. Engage an authorized representative where permitted — attend PERSONALLY for Section 131 appearances and Section 132(4)/new-247(4) statement recording.
3. During search, exercise the right to copies/extracts of seized documents.
4. Watch for a survey-to-search conversion (Conversion Doctrine) escalating the department's powers mid-action.
5. Any resulting assessment proceeds via `Assessments-Notices-Rectification-Reassessment.md`.

## WHERE

Taxpayer's premises (search/survey); Income Tax Department office or electronic notice (summons).

## WHAT HAPPENS AFTER

Findings feed into the assessment framework, particularly the search-assessment mechanism already flagged in `PROC-ITAX-018` as merging into the new Act's own "Section 147."

## WHAT IF SOMETHING GOES WRONG

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- ANY search action — immediate professional/legal representation essential.
- ANY survey at risk of conversion into a search.
- ANY Section 131 summons, particularly absent a pending proceeding.
- Digital-record-access scope questions under new Section 247.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Power-type identification (summons/survey/search) | AUTOMATABLE, given the notice/action type | A classification lookup. |
| Representative-eligibility check | AUTOMATABLE | Given the confirmed exceptions (Section 131 personal appearance, Section 132(4) statement). |
| Conversion-risk assessment | NOT AUTOMATABLE | Legal judgment call, triggering conditions unconfirmed. |

## MyCA Applicability Connection

### Applicability level

**Universal, low-frequency, high-stakes** — every taxpayer is theoretically subject to these powers, though actual incidence is low; when triggered, the stakes are severe enough that MyCA's role is almost entirely referral-and-rights-education, not self-service guidance.

### Genuine gaps discovered

1. **This was a genuine, previously entirely-uncovered domain** — distinct from the assessment/notice/rectification framework already documented, this covers the department's INVESTIGATIVE powers specifically.
2. **The taxpayer-rights framework (representative rights, personal-attendance exceptions, copy rights) is a high-value, concrete piece of information MyCA can surface immediately and confidently to any user facing such an action** — these are settled, well-corroborated procedural rights, not areas of legal uncertainty.
3. **The Conversion Doctrine is a critical, under-detailed risk**: a taxpayer may believe they are only facing a survey (limited rights implications) when the action could escalate into a search mid-visit — MyCA should flag this possibility prominently even without the exact legal trigger conditions confirmed, given the severity of being caught unprepared.
4. **Section 131's missing new-Act number is a notable, specific gap** amid an otherwise well-mapped enforcement chapter — worth a dedicated follow-up given summons are likely the most FREQUENTLY encountered of the three powers for ordinary MyCA users (routine information requests), unlike the rarer search/survey actions.

## Sources

`../../01_raw_sources/income_tax/search_seizure_survey_summons/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 18 secondary T4-T5; 19 total).

## Verification Status

**PARTIALLY VERIFIED.** Power taxonomy, section mappings (132→247, 133A→253), and taxpayer-rights framework are well-corroborated. Section 131's new number, the Conversion Doctrine's exact triggers, and "Section 239A" remain unresearched. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Section 247 government clarification dated 2026-02-20.
