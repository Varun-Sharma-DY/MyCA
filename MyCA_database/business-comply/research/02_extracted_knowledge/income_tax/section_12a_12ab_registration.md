# Section 12A/12AB Registration (1961 Act) → Section 332 RNPO Registration (2025 Act) — Extracted Knowledge

Sources: `../../01_raw_sources/income_tax/section_12a_12ab_registration/SOURCES.md` ([#]). Procedure `PROC-NONPROFIT-001`. Confidence: **PARTIALLY VERIFIED** (commentaries opened; statute and Rules not opened; form numbers conflicting).

## What it is
Income-tax registration that lets a charitable/religious trust, society or section 8 company claim exemption on income applied to charitable purposes. It is a **precondition** for the exemption regime, separate from entity formation (trust deed/society/section 8 licence) and from donor deduction approval (`PROC-NONPROFIT-002`).

## Current framework by period
| Period | Law | Registration | Forms | Source |
|---|---|---|---|---|
| Up to Tax Year/FY 2025-26 | Income-tax Act 1961 s.12A/12AB | Provisional (3 years) then regular (5 or 10 years) | Form 10A (provisional / certain conversions), Form 10AB (regular, renewal) | [1][5] |
| From 1 Apr 2026 (Tax Year 2026-27 onward) | Income-tax Act 2025 s.332 (ss.332–355) | RNPO registration; provisional (granted within one month) then regular | Form 105 (regular, s.332(3) Sl. Nos. 2–7); provisional form 104 (snippet) | [3][4] |

## 1961-Act rules
- **Provisional registration:** valid 3 years [1][5]. **Regular registration:** 5 years by default; **10 years** where the total income computed without giving effect to ss.11 and 12 did not exceed **₹5 crore in each of the two immediately preceding previous years** — Finance Act 2025 amendment, effective 1 Apr 2025, applicable to applications under s.12A(1)(ac)(i)–(v); provisional registrations under (vi)(A) stay at 3 years [1].
- **Renewal application:** six months before expiry (s.12A(1)(ac)(ii)); e.g., registrations expiring 31 Mar 2026 needed applications by 30 Sep 2025 [1].
- **Documents:** Form 10AB with audited financials for the qualifying years, income computations demonstrating the ₹5 crore test, covering letter invoking the proviso [1]; original Form 10A package (deed, 3 years' reports/financials, PAN/address proof, evidence of activities, governing-body list) [2].
- **Timelines (conflicting periods across sources):** orders within six months from the end of the quarter in which the application is received (framework effective 1 Oct 2024) [1] versus earlier 1/3/6-month periods for Form 10A cases [2] — the latter is historical (2020–22 transition).
- **Not combinable:** s.10(46) exemption is not available to a 12A-registered institution [2].

## 2025-Act rules (from 1 Apr 2026)
- All entities registered under ss.12A/12AA/12AB/10(23C) are called **Registered Non-Profit Organisations (RNPOs)** [3]. **Transition:** registrations valid on 1 Apr 2026 continue as RNPO registrations with original expiry dates; **no fresh application** until expiry; **lapsed** registrations need a fresh s.332 application [3][search extract].
- **Validity:** 5 tax years; **10 tax years** if total income (without ss.11/12 benefit) ≤₹5 crore in the two preceding years [3].
- **Exemption rules attached (same commentary):** 85% or more of regular income applied for charitable purposes (with permitted accumulation) → nil taxable regular income (ss.335–336); s.337 taxes "specified income" at 30% (e.g., anonymous donations above thresholds, impermissible investment modes, application to related persons, application outside India); s.352 accreted-income tax on cancellation/failed renewal/dissolution; s.354 approval for deductible donations is separate (80G) [3].
- Income-tax Rules 2026 timelines/forms "pending" per that author [3].

## Who applies / entities
Charitable/religious trusts, societies, section 8 companies (entity formation prerequisites in `PROC-ENTFORM-009/010/011`, `PROC-MCA-007`). FCRA registration (foreign contributions) is separate (`PROC-FCRA-001/002`, NOT STARTED).

## Filing/annual obligations (cross-reference)
Return in ITR-7 (`PROC-ITAX-004`); audit reports and application-of-income statements under the exemption provisions (1961: Forms 10B/10BB — not researched; 2025-Act numbers not researched).

## Consequences
No registration → no exemption; cancellation/lapse → accreted income tax exposure (2025 Act s.352 per [3]); specified-income taxation for violations.

## Professional boundary
Registration applications, exemption structuring, accumulation and investment-mode compliance, audits → CA/tax counsel.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type (trust/society/section 8); existing registration (section, date, validity, expiry); total income without ss.11/12 for two preceding years; date of commencement of activities; provisional registration status; law applicable (period); donations received and donor particulars.
**CONDITIONS:** IF no registration AND entity seeks exemption → apply (provisional first). IF provisional registration exists → convert to regular per timeline (six months before expiry or within stated window — verify). IF income (without ss.11/12) ≤₹5 crore in each of the two preceding years → 10-year regular validity (1961: s.12A(1)(ac)(i)–(v); 2025 Act: s.332) [1][3]. IF registration expiring → apply six months before expiry (1961) [1]. IF registered on 1 Apr 2026 → continues as RNPO to original expiry [3]. IF lapsed → fresh application [3]. IF entity registered under 12A → no s.10(46) [2].
**OUTPUTS:** registration required (Y/N); form (10A/10AB or 104/105 — conflict); renewal date; validity length; documents; escalation for cancellation/accreted-income exposure.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Non-profit status and legal form (trust/society/section 8) | Applicability | NONPROFIT-001/002, ENTFORM-009/010/011, MCA-007 | Yes | No | No | Yes |
| Registration details (section, date, expiry, provisional/regular) | Renewal calendar | NONPROFIT-001 | Yes | No | **Yes** | Yes |
| Total income (without ss.11/12) for two preceding years | 10-year validity | NONPROFIT-001 | Yes | **Yes** (₹5 crore) | No | Yes (annual) |
| Application of income and accumulation records | 85% rule | NONPROFIT-001, ITAX-004 | Yes | **Yes** (85%) | **Yes** | Later |
| Donations received with donor particulars | s.337 anonymous donations | NONPROFIT-001/002 | Yes | Partly | **Yes** | Later |

## Open questions (REQUIRES VERIFICATION)
Statute/Rules text (s.12A/12AB; s.332; Income-tax Rules 2026 forms 104/105); the current decision timelines; conversion of provisional to regular under the 2025 Act; audit forms; treatment of section 8 companies and societies; s.355(m) transition wording.
