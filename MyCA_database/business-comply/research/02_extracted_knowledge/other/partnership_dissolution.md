# Partnership Firm Dissolution — Extracted Knowledge

Sources: `../../01_raw_sources/other/partnership_dissolution/SOURCES.md` ([#]). Procedure `PROC-CLOSURE-002`. Confidence: **PARTIALLY VERIFIED** (Government summary of the Act opened; statute text not opened).

## What it is
Ending the partnership between **all** partners of a firm under the Indian Partnership Act 1932 (ss.39–47), followed by winding-up, notices and the tax/registration exits. Different from a change in partners (reconstitution) and from LLP closure (`PROC-LLP-003`).

## Modes of dissolution [1]
| Mode | Provision (per sources) | Notes |
|---|---|---|
| **Agreement** of all partners | s.40 | Most common; dissolution deed |
| **Compulsory** | s.41 | Insolvency of all or all but one partners; illegality of business |
| **On contingencies** | s.42 | Expiry of fixed term, completion of undertaking, death of a partner, insolvency of a partner — subject to contract to the contrary |
| **By notice** | s.43 | Partnership at will: any partner gives written notice to all others |
| **By court** | s.44 | Unsound mind, permanent incapacity, misconduct, continuing losses, etc. |

## After dissolution
- **Public notice (s.72):** for a registered firm, notice in the **Official Gazette** and at least one **vernacular newspaper** of the district [1].
- **Liability (s.45):** partners remain liable to third parties for acts that would have bound the firm until **public notice** of dissolution is given [2].
- **Notice to the Registrar of Firms (s.63):** a person who was a partner immediately before dissolution, or an authorised agent, may give notice to the Registrar, who records it in the firm's entry [1]; form, fee and time limit are State-specific and not confirmed (one extract calls it "Form C" [2]).
- **Winding-up and accounts (ss.46–48):** continuing authority of partners for winding-up; settlement of accounts in the statutory order (losses, capital, etc.) [2] — details not verified.

## Registrations and filings to exit (cross-references)
- **GST:** pending returns → REG-16 → REG-19 → GSTR-10 (`PROC-GST-003`, `PROC-GST-017`); one extract says apply within 30 days of closure [2] (unverified).
- **Income tax:** the firm's final return (ITR-5, `PROC-ITAX-002`) and assessment on discontinuance; partners' taxation on assets/capital received; TDS/TAN closure — **not researched** (`PROC-ITAX-039` partly covers conversion/exit tax).
- **Other registrations:** PAN/TAN, bank, S&E/trade licence, FSSAI, IEC, Udyam, EPFO/ESIC — per their procedures; employee dues.
- **Stamp duty** on dissolution deed: State-specific, not researched.

## Special situations
Unregistered vs registered firm differences beyond s.63 (Registrar note) and s.69 suit bar (see `PROC-ENTFORM-002`); dissolution by court; continuing the business by a remaining partner or conversion to LLP/company (see `PROC-ENTFORM-003/005`, `PROC-ITAX-038/039`).

## Consequences
No public notice → continuing liability of retiring partners for the firm's acts (s.45); missed GST steps → continuing return obligations; unrecorded dissolution with the Registrar → outdated public record.

## Professional boundary
Advocate/CA for dissolution deed, settlement of accounts, tax on dissolution, disputes and court dissolution.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** firm registered (Y/N); partners and profit shares; deed terms (fixed term/at will); event triggering dissolution (agreement, notice, contingency, court); dissolution date; registrations held; pending returns; State.
**CONDITIONS:** IF all partners agree → dissolution by agreement (s.40). IF at will AND a partner gives notice → dissolution per s.43. IF registered firm dissolves → s.63 notice to Registrar (may) [1]; public notice in Gazette and vernacular paper (s.72) [1]. IF no public notice → partners remain liable to third parties (s.45) [2]. IF GST registered → cancellation + GSTR-10 (existing). Each registration exit is an independent conditional.
**OUTPUTS:** dissolution mode; notices (Registrar, public); tax/GST filings; escalation for accounts settlement and disputes.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Partnership deed, partner list, registration status/number, Registrar of Firms State | Mode and notice | CLOSURE-002, ENTFORM-002 | Yes | No | No | Yes |
| Dissolution event and date | Clocks and liability | CLOSURE-002 | Yes | No | **Yes** | Event log |
| Registrations/licences held by the firm | Exit checklist | CLOSURE-002 | Yes | No | No | Yes |
| Assets/liabilities and partner accounts | Settlement, tax | CLOSURE-002, ITAX-039 | Yes | **Yes** | **Yes** | Later |
| State of firm (stamp duty, Registrar forms) | State-specific forms | CLOSURE-002 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Statute text; Registrar notice form/fee/time limit by State; s.45–48 details; tax on dissolution (2025-Act counterparts); GST timing; stamp duty; unregistered-firm treatment.
