# Income Tax Penalties, Prosecution, Interest & Consequences (General Taxpayer-Side)

Built from `../../02_extracted_knowledge/income_tax/penalties_prosecution_interest_consequences.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-020 (**new**)
- **Procedure name:** Income Tax Penalties, Prosecution, Interest & Consequences (General Taxpayer-Side)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT; prosecution requires senior-authority sanction.

## WHAT / WHY

The consequence framework for under-reporting/misreporting income, specific statutory defaults (TDS non-payment, non-filing), and tax evasion — spanning civil penalties (270A), prosecution (276-series), and interest (234A/B/C, cross-referenced not re-derived).

## WHEN (Trigger)

Under-reporting/misreporting discovered on assessment; a specific statutory default; wilful tax evasion.

## WHAT INFORMATION IS REQUIRED

Not a taxpayer-initiated filing — this documents consequences flowing from the assessment procedure (`PROC-ITAX-018`).

## WHAT DOCUMENTS ARE REQUIRED

Not applicable in the standalone sense; any response to a penalty/prosecution notice would require case-specific documentation.

## HOW — Step-by-Step

Not a taxpayer-initiated sequence. Key facts:
1. **Under-reporting**: 50% of tax on the under-reported income (Section 270A, new Section 439).
2. **Misreporting/concealment**: 200% of tax due.
3. **TDS non-payment**: prosecution under Section 276B (new Section 476).
4. **Wilful non-filing**: prosecution under Section 276CC (new Section 479).
5. **Tax evasion**: up to 7 years' imprisonment plus fine under Section 276C, where evaded tax exceeds ₹25 lakh.
6. All prosecution requires prior sanction from a senior tax authority (Pr.CCIT/CCIT/Pr.CIT/CIT level or above).
7. Immunity (270AA) or discretionary relief (273A/273AA/273B) may apply in specific circumstances.

## WHERE

Income Tax Department assessment/penalty-order process; prosecution proceeds through the criminal court system upon sanctioned initiation.

## WHAT HAPPENS AFTER

A penalty order or prosecution sanction can itself be appealed/contested via `Appeals-Revision-Settlement-Dispute-Resolution.md` (`PROC-ITAX-019`), or, for penalties, immunity may be sought under Section 270AA by paying the assessed tax/interest and forgoing appeal.

## WHAT IF SOMETHING GOES WRONG

This procedure IS the "what if something goes wrong" documentation for the broader income-tax compliance framework.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any prosecution notice — immediate professional/legal representation required (explicitly named in `CLAUDE.md` §13).
- Any misreporting-penalty proceeding (200% rate) given the "misleading information" evidentiary threshold.
- Any compounding-of-offences application.
- Deciding between the 270AA immunity route and pursuing an appeal.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 270A penalty rate application | AUTOMATABLE | Given a confirmed under-reporting/misreporting classification (itself a judgment call). |
| Under-reporting vs. misreporting classification | REQUIRES PROFESSIONAL JUDGMENT | The "misleading information" threshold for misreporting is inherently evidentiary. |
| Prosecution-risk flagging | NOT AUTOMATABLE | Sanction requirement and case-specific facts make this a professional-judgment domain, not a rule engine output. |

## MyCA Applicability Connection

### Applicability level

**Consequence-layer, universal** — relevant to any taxpayer whose return is found deficient on assessment, or who defaults on a specific statutory duty (e.g., TDS deposit, covered elsewhere in the TDS-domain procedures).

### Genuine gaps discovered

1. **This is the first general (non-TDS-specific) taxpayer-side penalty/prosecution procedure in this project** — prior TDS-domain penalty content (`interest_penalties_defaults.md`) covers deductor-side defaults only, a materially different population from general return-filer under-reporting/evasion.
2. **The CBDT clarification that Section 234B is interest, not a penalty** is a genuinely useful data-model distinction MyCA should carry — interest generally lacks the "reasonable cause" defense and compounding avenues available to true penalties, affecting what remediation options MyCA can meaningfully suggest.
3. **The 271-series and 234A/B/C new-Act successor numbers remain unconfirmed** — a priority gap given how frequently these sections are cross-referenced from already-drafted procedures (e.g., `Tax-Audit.md`'s 271B default).
4. **Prosecution risk should never be presented as a simple automatable flag** — the sanction requirement and case-specific "wilful"/"deliberate" evidentiary standards make this an inherently professional-judgment domain, not a rules-engine output.

## Sources

`../../01_raw_sources/income_tax/penalties_prosecution_interest_consequences/SOURCES.md` (1 official Tier 1-2 [citation only, not fully fetched], 12 secondary T4-T5; 13 total).

## Verification Status

**PARTIALLY VERIFIED.** The 270A rates (50%/200%) and the 276B→476/276CC→479 mappings are well-corroborated. Several successor-section numbers remain unconfirmed. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** Finance Bill 2026 amendment to (new) Section 439 cited as current.
