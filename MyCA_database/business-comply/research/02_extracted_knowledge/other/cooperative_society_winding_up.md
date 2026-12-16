# Cooperative Society Winding-up (Multi-State) — Extracted Knowledge

Sources: `../../01_raw_sources/other/cooperative_society_winding_up/SOURCES.md` ([#]). Procedure `PROC-CLOSURE-005`. Confidence: **SUPPORTED** for s.86 (full text opened); ss.87–95, 114 `REQUIRES VERIFICATION` (heading only).

## What it is
Winding-up of a multi-state cooperative society under Chapter IX (ss.86–95) of the MSCS Act 2002. Unlike a society under the Societies Registration Act 1860 (where members alone can resolve and execute dissolution — `PROC-CLOSURE-004`), a multi-state cooperative society's winding-up is always formally **ordered by the Central Registrar**, even when triggered by a member vote.

## Grounds and process (s.86) [2]
The Central Registrar may order winding-up in three circumstances:
1. **Regulatory-finding route:** after an audit (s.70), special audit (s.77), inquiry (s.78) or inspection (s.79) leads the Central Registrar to conclude the society ought to be wound up — only after giving the society a reasonable opportunity to make representations.
2. **Own-motion route**, after a hearing opportunity, where either:
   - (a) the society's registration condition required a minimum of **50 members** and membership has fallen below that; or
   - (b) the society **has not commenced working within 6 months** of registration (or an extended period the Central Registrar allows), or has **ceased to function** in accordance with cooperative principles.
3. **Member-resolution route (s.86(6)):** if a **2/3rds majority** of members present and voting at a general meeting resolves for winding-up, the Central Registrar **must** (mandatory "shall") order the winding-up.

**Other rules:**
- The Central Registrar may **cancel** a winding-up order at any time if, in his opinion, the society should continue to exist.
- Any winding-up order must be communicated by registered post to the society and to any financial institutions of which it is a member.
- **Cooperative banks** cannot be wound up under this section except with the **prior written sanction of the Reserve Bank of India**.

## Liquidation mechanics (ss.87–95, 114) — headings only
Section 87 (bank winding-up at RBI direction), s.88 (reimbursement to Deposit Insurance Corporation), s.89 (liquidator appointment), s.90 (liquidator's powers), s.92 (priority of contributions assessed by liquidator), s.95 (execution of liquidator's orders), and s.114 (liquidator deemed a public servant) exist in the Act's structure, confirmed by table-of-contents headings; their operative text was **not independently re-extracted** this pass — `REQUIRES VERIFICATION` before relying on the detailed liquidation mechanics.

## Process (as far as verified)
1. Winding-up is triggered by one of: a regulatory finding (audit/inquiry/inspection), the Central Registrar's own motion on membership-floor or non-commencement/cessation grounds, or a 2/3rds member-resolution.
2. Central Registrar gives the society a hearing opportunity (except where the member-resolution route itself already supplies the necessary mandate).
3. Central Registrar issues the winding-up order, communicated by registered post to the society and any member financial institutions.
4. A liquidator is appointed (s.89) and exercises statutory powers (s.90) — mechanics not independently verified.
5. For a cooperative bank, RBI's prior written sanction is a precondition to winding-up.

## Interactions
`PROC-ENTFORM-012` (registration — same Act, same 50-member/multi-state-purpose conditions feed the winding-up grounds); RBI sanction requirement links to `PROC-RBIFEMA-*` only in the narrow case of a cooperative bank (not otherwise related to the FEMA-domain procedures in this repository).

## Consequences
Winding-up terminates the society's operations under Central Registrar supervision; liquidation-stage consequences for members/creditors are not independently verified this pass.

## Professional boundary
Any winding-up process — whether Registrar-initiated or member-resolution-driven — should involve a cooperative-law consultant or CA, particularly for liquidator engagement and creditor/member settlement (mechanics not verified here).

## RULE-EXTRACTION CANDIDATES
**INPUTS:** current membership count vs. the 50-member registration condition; months since registration and whether working has commenced; general-meeting vote tally for a winding-up resolution; entity type (cooperative bank vs. other multi-state cooperative society).
**CONDITIONS:** IF membership <50 (where 50 was a registration condition) → own-motion winding-up ground available [2]. IF society has not commenced working within 6 months of registration (or extended period) OR has ceased functioning per cooperative principles → own-motion winding-up ground available [2]. IF 2/3rds of members present and voting resolve for winding-up → Central Registrar **must** order winding-up [2]. IF entity is a cooperative bank → RBI prior written sanction required before any winding-up [2].
**OUTPUTS:** winding-up-ground flag; mandatory-order trigger (member-resolution route); RBI-sanction gate for cooperative banks; escalation flag for liquidator engagement.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Current membership count | 50-member floor trigger | CLOSURE-005 | Yes | **Yes** (50) | No | At closure |
| Months since registration / working-commencement status | 6-month non-commencement ground | CLOSURE-005 | Yes | **Yes** (6 months) | No | At closure |
| Cooperative-bank flag | RBI sanction gate | CLOSURE-005 | Yes | No | No | At closure |

## Open questions (REQUIRES VERIFICATION)
Full text of ss.87 (bank-specific), 88–95 (liquidator appointment/powers/priority/execution) and s.114; the practical timeline for the Central Registrar to act on a s.86(6) member-resolution; treatment of residual assets on winding-up (no s.14-Societies-Act-style rule confirmed for cooperatives here — needs separate section, likely within ss.91–95).
