# Public Limited Company Incorporation — Extracted Knowledge

Sources: `../../01_raw_sources/mca/public_company_incorporation/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-006`. Confidence: **PARTIALLY VERIFIED** (definitional sections opened; s.3A and s.149(1)(a) exact wording not independently fetched).

## What it is
Incorporation of a **public company** under the Companies Act 2013 — legally, a company that is *not* a private company [1]. It uses the same SPICe+ (INC-32) MCA-V3 filing pipeline as a private company (`PROC-MCA-018`), but is subject to different eligibility floors and disclosure obligations from the moment of incorporation.

## Decision — Public vs private, at the subscriber stage
| Test | Public company | Private company (for contrast) |
|---|---|---|
| Minimum subscribers/members | **7** [2] | 2 (1 for OPC) |
| Minimum directors | **3** [4][5] | 2 (1 for OPC) |
| Maximum members | No limit [4] | 200 (excl. employee-members) |
| Minimum paid-up capital | None (post-2015 amendment; abolished) [SOURCES known-limitation] | None |
| Share transferability | Freely transferable [4] | Restricted by articles |
| Deemed-public rule | A **private company that is a subsidiary of a public company** is deemed a public company under this Act, even while its own articles remain private-company articles [1] | — |

## Incorporation mechanics (shared with private companies — see PROC-MCA-018 for full steps)
SPICe+ Part A (name reservation) → Part B (incorporation, with linked eForms: AGILE-PRO-S, eMOA/eAOA or attached MOA/AOA, INC-9 declaration) → Certificate of Incorporation with PAN/TAN → commencement of business (INC-20A) within 180 days for companies with share capital → statutory registers, first board meeting, auditor appointment. The delta for a public company is entered at the **subscriber/director count stage of drafting SPICe+ Part B and the MOA**: the form and MOA must reflect at least 7 subscribers and the Board must be constituted with at least 3 directors before/at incorporation.

## Consequence of falling below the floor post-incorporation
If a public company's membership falls below 7 (or a private company's below 2) and it carries on business for more than 6 months while knowing this, every member who is cognisant of the fact and remains a member during that time is **severally liable** for the company's debts contracted during that period, and may be sued individually [3] — exact wording not independently verified this pass, `REQUIRES VERIFICATION`.

## Interactions
`PROC-MCA-018` (SPICe+ core process, PAN/TAN, INC-20A); `PROC-MCA-015` (AGM — first AGM 9 months from FY close, applies to public and private alike); director appointment/DIN (`PROC-MCA-*` director-change procedures); a public company intending to list additionally engages SEBI ICDR (prospectus route, ss.23/26 — out of scope here).

## Consequences of non-compliance
Not independently verified this pass beyond s.3A above; general incorporation-stage defects (false particulars, name/MOA mismatch) are handled by the shared SPICe+ rejection/refiling process documented in `PROC-MCA-018`.

## Professional boundary
Choosing public vs. private form, drafting the MOA object clause, and structuring the initial board (particularly independent-director and other public-company-specific board composition rules that attach later, e.g., on listing or crossing paid-up-capital/turnover thresholds under s.149) should go to a CS/CA; the SPICe+ filing mechanics themselves are user-executable once the structure is decided.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** chosen company type (private/public/OPC/Section 8); number of proposed subscribers; number of proposed first directors; whether any subscriber is itself a private company that is a subsidiary of a public company.
**CONDITIONS:** IF company type = public → require ≥7 subscribers AND ≥3 proposed directors at SPICe+ Part B [2][4][5]. IF company type = private AND its holding company is not itself private → deem public for all Companies-Act purposes [1]. IF public company member count falls <7 (or private <2) AND business continues >6 months with member's knowledge → several liability trigger for continuing members [3] (verify exact wording before rule-engine use).
**OUTPUTS:** company-type eligibility gate at SPICe+ drafting stage; board-composition floor; deemed-public flag for structuring/downstream governance rules (CSR, independent directors, etc. — thresholds researched elsewhere).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Proposed company type (private/public/OPC/Sec 8) | Gates subscriber/director minimums | ENTFORM-005/006/007, MCA-018 | Yes | No | No | Yes |
| Number of proposed subscribers/directors at incorporation | Eligibility check | ENTFORM-006 | Yes | **Yes** (7/3) | No | Yes |
| Whether any promoter entity is a private company that is itself a subsidiary of a public company | Deemed-public rule | ENTFORM-006 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Exact bare-Act wording of s.3A and s.149(1)(a); text of the Companies (Amendment) Act 2015 provisions removing the minimum-paid-up-capital floor; any Income-tax Act 2025 or Companies Act amendment since 2022 affecting these thresholds; prospectus-route incorporation-adjacent obligations (ss.23/26) if the public company intends an IPO at/near incorporation.
