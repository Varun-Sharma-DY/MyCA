# FCRA Annual Return (Form FC-4) — Extracted Knowledge

Sources: `../../01_raw_sources/other/fcra_annual_return/SOURCES.md` ([#]). Procedure `PROC-FCRA-002`. Confidence: **PARTIALLY VERIFIED** (MHA parliamentary reply + PIB 2026 FAQ opened; statute/Rules/portal not opened).

## What it is
The annual return every FCRA-registered association (and prior-permission holder until the foreign contribution is fully utilised) must file on the FCRA portal reporting receipts and utilisation of foreign contribution.

## Legal basis
FCRA 2010 s.18; FCRA Rules 2011 Rule 17 [1]; FCRA (Amendment) Rules 2026 (notified 22 Jun 2026) [2]; audit/inspection powers ss.20, 23 [1].

## Who files
"Every association who receives foreign contribution" [1] — registered associations and prior-permission holders [3]. A **nil return** is required even if no transaction occurs in the year (legacy FAQ; principle unchanged) [3].

## Form and content
- **Form FC-4** [1][2] (legacy annual return was FC-6 [3]).
- Contents: income and expenditure statement, receipt and payment account, balance sheet [1]; complete audited statement of receipts, donor identity and amount from each, detailed account of utilisation [2].
- **2026 additions (in force):** project-wise and activity-wise utilisation, organisation's website and social-media handles, and identification of the **ultimate foreign donor** even where funds came via intermediaries [2].
- Interest and other income earned on FC is **foreign contribution** and must be reported as a subsequent receipt in the year earned [3].
- Administrative expenses must not exceed **20%** of annual FC; unspent administrative allocations may be carried forward (2024–25 Rules) [2]; administrative expenses exclude items such as bank interest, bank charges and hospitality (Rule 5, legacy) [3].
- A separate register of investments is maintained and submitted for audit; speculative investment is barred (Rule 4) [3].

## Due date
**Within 9 months of the closure of the financial year** [1] — i.e., **31 December** for a FY ending 31 March (computation; the 31 December date itself is not stated in the opened source). FY-specific extensions (if any) not researched.

## Filing mode
Online on the FCRA portal; DSC/authentication details not researched [2].

## Related filing: Form FC-6F (2026)
Existing registered associations furnish the purposes and States/UTs they wish to retain through Form FC-6F within one year of the 2026 Rules (notified 22 Jun 2026) [2].

## Consequences of default
Penalty/consequences for non-filing or late filing not established from opened sources (search snippet only); non-compliance can lead to suspension/cancellation under s.14 (1,828 cancellations 2020–23) [1]. Penalty rationalisation (maximum imprisonment 5 → 1 year) is in the **pending Bill** — not law [2].

## Interactions
FCRA registration (`PROC-FCRA-001`), audit of accounts (CA), ITR-7 and exemption records (`PROC-NONPROFIT-001`, `PROC-ITAX-004`), Form 10BD for 80G donations (`PROC-NONPROFIT-002`) — FC receipts are tracked separately from domestic donations.

## Professional boundary
CA-audited financials and FCRA return preparation; project-wise disclosures need programme data.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** FCRA registration/prior-permission status; FY; FC receipts (by donor), interest earned, utilisation (project/activity-wise), administrative expenses, unspent balances, investments; audited statements; website/social media.
**CONDITIONS:** IF entity holds FCRA registration or unexhausted prior permission → file Form FC-4 for each FY within 9 months of FY end [1][2][3]. IF no receipts/transactions → file nil return [3]. IF administrative expenses >20% of annual FC → contravention [2]. IF interest accrued on FC → report as FC receipt [3]. IF registered before 22 Jun 2026 → also file FC-6F within one year [2]. Pending Bill terms not encoded.
**OUTPUTS:** FC-4 filing and deadline (31 Dec for March FY, verify); audited statements; disclosure fields; escalation for cancellation notices and ultimate-donor disclosure.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| FCRA status (registered/prior permission/none) | Applicability | FCRA-001/002 | Yes | No | No | Yes |
| FC receipts ledger with donor and country | Return content | FCRA-002 | Yes | No | **Yes** | Later |
| Project/activity-wise utilisation records | 2026 disclosure | FCRA-002 | Yes | No | **Yes** | Later |
| Administrative-expense ratio | 20% cap | FCRA-002 | Yes | **Yes** | **Yes** | Derived |
| Website/social-media handles | 2026 disclosure | FCRA-002 | Yes | No | No | Later |
| FY-end audit status | Audited statements | FCRA-002, NONPROFIT-001 | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
Rule 17 and s.18 text; late-fee/penalty; the exact due date (31 Dec) and any extension practice; whether prior-permission holders file FC-4; DSC/e-verification; interplay of FC-6F and FC-4 for FY 2025-26.
