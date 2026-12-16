# Income Tax Interest, Penalties, Defaults & Notices for TDS/TCS

Built from `../../02_extracted_knowledge/tds_tcs/interest_penalties_defaults.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Do not confuse 206AA/206CC (active) with 206AB/206CCA (repealed)

Section 206AA/206CC (no-PAN escalation, now Section 397(2)) **remains fully in force**. Section 206AB/206CCA (non-filer escalation) was **repealed effective 1 April 2025** and has **no successor** — it is dead law that must not be modeled as active.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-008 (new)
- **Procedure name:** Interest, Penalties, Defaults & Notices for TDS/TCS
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The orchestration layer over every TDS/TCS default consequence — interest for late deduction/deposit (Section 398, successor to 201(1A)), late-filing fee (Section 427, successor to 234E), penalty for non-filing/incorrect filing (Section 461, successor to 271H), penalty for failure to deduct (Section 448, successor to 271C), and prosecution for non-payment of deducted TDS (Section 476, successor to 276B) — synthesizing consequences that the substantive TDS/TCS procedures in this domain each cross-reference rather than independently derive.

## WHEN (Trigger)

Any deviation from the substantive TDS/TCS obligations documented in `TDS-Deductor-Compliance.md`, `TDS-Salary-Form16-Employer-Compliance.md`, `TDS-Special-High-Value-Transactions.md`, `TDS-Non-Resident-Section-195.md`, `Income Tax TCS`, and `TCS-Special-Transactions.md` — late deduction, late deposit, late/incorrect filing, non-deduction, or non-payment of deducted amounts.

## WHAT INFORMATION IS REQUIRED

The specific default type; dates (due date, actual deduction/deposit/filing date); TDS/TCS amount involved; deductee's own filing/tax-payment status (for Section 398(2) relief); PAN-furnished status (for Section 397(2)).

## WHAT DOCUMENTS ARE REQUIRED

TRACES default notice/Justification Report; correction statement (if applicable); Section 398(2) relief certificate (if claiming deductee-side relief); reasonable-cause supporting documentation (Section 470-successor defense).

## HOW — Step-by-Step

1. **Download the TRACES Justification Report**: log in → "Defaults" (per quarter/FY) → request the TDS Conso File and Justification Report → authenticate via KYC/DSC → download under "Request Downloads." This identifies defaults at the statement-transaction level: short deduction, late deduction, late payment, short payment, or non-deduction.
2. Classify the default type against the escalation ladder (late deduction → late deposit → late filing → non-filing/incorrect filing → non-deduction → non-payment-after-deduction).
3. Compute interest under Section 398 (1%/month non-deduction; 1.5%/month late deposit) where applicable.
4. Compute the Section 427 late-filing fee (₹200/day, capped at the TDS/TCS amount) where applicable.
5. Assess Section 461 penalty exposure, checking the AY-2025-26-established relief carve-out (paid TDS + fee/interest + filed within one month) before assuming penalty applies.
6. Assess Section 448 penalty exposure for outright non-deduction (equal to tax not deducted).
7. **If only a payment-timing default exists (tax was deducted correctly but deposited late), assess Section 221 instead of Section 271C/448** — the two are mutually exclusive for the same default; do not stack both.
8. Assess Section 476 prosecution exposure specifically for non-payment of already-deducted TDS (the most serious tier).
9. Check the Section 398(5) time limit before assuming an assessee-in-default order remains open.
10. Route to professional review for any Section 398(2) relief claim, Section 221/271C determination, penalty dispute, or prosecution-risk scenario.

## WHERE

TRACES (default notices, Justification Reports) and the standard e-filing portal (correction statements, relief certificates).

## WHAT HAPPENS AFTER

A correctly resolved default clears the assessee-in-default status (or reduces exposure to interest-only); an unresolved default escalates up the ladder toward penalty and, in the most serious non-payment cases, prosecution.

## WHAT IF SOMETHING GOES WRONG

- **Interest/fee ignored**: compounds daily/monthly, with the late-filing fee capped but interest uncapped.
- **Penalty exposure misjudged**: risk of missing the AY-2025-26 Section 461 relief window, or wrongly assuming Section 448 applies to a late-deposit-only scenario (it does not — that is interest/276B/476 territory, not 271C/448).
- **Prosecution risk unrecognized**: failure to distinguish "never deducted" (448) from "deducted but not paid" (476, criminal) could lead to significant under-appreciation of exposure.
- **Section 221 and Section 271C both assessed for the same default**: incorrect — only one is imposable per instance; double-counting overstates exposure.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any assessee-in-default determination or Section 398(2) relief claim.
- Section 448/271C or Section 476/276B exposure assessment.
- Any Section 221-vs-271C determination where it's unclear which (mutually exclusive) provision applies.
- Reasonable-cause defense arguments.
- Distinguishing active (397(2)) from repealed (206AB/206CCA) PAN/filing-history provisions in any user communication.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Interest computation (Section 398/201(1A)) | AUTOMATABLE | Given accurate due/actual dates and amounts. |
| Late-filing fee computation (Section 427/234E) | AUTOMATABLE | Given filing-date data, with the cap applied. |
| Section 461 relief-carve-out eligibility check | AUTOMATABLE | Given payment/interest/filing-date data — a pure rule check. |
| Section 448/476 exposure classification | PROFESSIONAL JUDGMENT REQUIRED | Distinguishing non-deduction from non-payment-after-deduction requires careful fact classification. |
| Section 398(2) deductee-relief eligibility | MUST COME FROM OFFICIAL RECORDS | Requires the deductee's own return-filing/tax-payment status, not derivable from the deductor's own data. |
| TRACES Justification Report retrieval | AUTOMATABLE (preparation) / USER-EXECUTED (KYC/DSC authentication, download) | MyCA can prompt for retrieval and parse the downloaded report; the TRACES authentication step itself remains user-executed. |
| Section 221-vs-271C routing, given deduction-vs-payment default classification | AUTOMATABLE | A deterministic rule once the specific default type (never-deducted vs. deducted-but-late-paid) is known. |

## MyCA Applicability Connection

### Applicability level

**Event-driven/orchestration-layer, cross-cutting every other TDS/TCS procedure** — the clearest example yet in the TDS/TCS domain (directly analogous to the GST domain's `GST-Payment-Defaults.md` "orchestration layer" archetype already identified in this project) of a procedure that synthesizes consequences rather than defining a standalone primary obligation.

### Genuine gaps discovered

1. **No structure currently tracks which tier of the escalation ladder a given TDS/TCS default currently occupies** as first-class state — directly mirroring the identical gap already flagged for the GST domain's `GST-Payment-Defaults.md`.
2. **No structure distinguishes the still-active Section 397(2) (no-PAN) from the repealed Section 206AB/206CCA (non-filer)** as a first-class rule-engine fact — a genuine risk of a stale/incorrect rule implementation if this project's eventual rule layer is built from generic "higher TDS rate" training material without this distinction.
3. **No structure tracks the Section 398(5) 6-year/2-year time-limit window** against which an assessee-in-default order's validity must be checked.
4. **No mechanism exists for the Section 398(2) deductee-side relief certificate** — a genuine cross-party data dependency (the deductor's relief depends on the deductee's own compliance) not currently modeled anywhere in this project's TDS/TCS domain.
5. **⚠️ Resolved 2026-09-16**: MyCA can now walk a deductor through the actual TRACES retrieval steps for a Justification Report, and correctly route a payment-only default to Section 221 rather than double-counting it against Section 271C — a genuinely actionable, exposure-avoiding correction to a prior over-broad reading of penalty risk.

## Sources

`../../01_raw_sources/tds_tcs/interest_penalties_defaults/SOURCES.md` (42 sources: 18 official/T1–T2, 24 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Six of eight core section mappings independently confirmed by name — the strongest corroboration in this project's TDS/TCS arc. **⚠️ Expanded 2026-09-16**: the TRACES Justification Report workflow and the Section 221-vs-271C mutual-exclusivity rule are now documented, including two official TRACES FAQ pages. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-06).
- **Source publication/update date:** Section 206AB/206CCA repeal dated 1 April 2025; Section 271H relief carve-out effective AY 2025-26; Section 398/427/448/461/476/397(2) consolidation effective 1 April 2026.
