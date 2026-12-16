# Startup Tax Holiday — Section 80-IAC / Section 140 — Extracted Knowledge

Sources: `../../01_raw_sources/income_tax/section_80iac_startup_tax_holiday/SOURCES.md` ([#]). Procedure `PROC-ITAX-040` (NEW). Confidence: **PARTIALLY VERIFIED** (official Startup India pages opened; statute not opened; turnover limit conflicting).

## Not the same as DPIIT recognition
| Step | Body | Nature |
|---|---|---|
| 1. **DPIIT recognition** | DPIIT (`../other/dpiit_startup_recognition.md`) | Status as startup; 200/300-crore ceilings (G.S.R. 108(E), 4 Feb 2026) |
| 2. **80-IAC/s.140 certificate** | Inter-Ministerial Board (IMB) via Startup India portal | Certificate of eligibility for the tax holiday [1][3] |
| 3. **Claim in return** | Assessee (ITR-6 for companies, ITR-5 for LLPs per commentary [3]) | Deduction claimed in the chosen years |
**DPIIT recognition is a prerequisite, not an entitlement** [2][3][4].

## Legal basis and successor section
- **Current for Tax Years up to FY 2025-26 / AY 2026-27 filings:** Income-tax Act 1961, s.80-IAC [3].
- **From Tax Year 2026-27:** Income-tax Act 2025, **s.140**; substance carried over without policy change [4]; s.80-IAC numbering still used for FY 2025-26 returns filed in 2026 [3]. Statute text not opened.

## Eligibility
- **Entity types:** private limited companies and LLPs only (not partnership firms, proprietorships, OPCs, public companies) [1][2][3]. (DPIIT recognition also covers partnership firms and cooperatives — those cannot use this deduction.)
- **Incorporation window:** on/after 1 Apr 2016 [1][2]; upper bound before 1 Apr 2030 (31 Mar 2030) after the Finance Act 2025 extension [3][4][5] — the official page opened states only the lower bound.
- **Age:** deduction claimable within first 10 years from the year of incorporation [1][3].
- **Turnover:** ≤₹100 crore per official page and WAFI [1][3] **vs** ₹300 crore per BVACA ("Finance Act 2026") [4] — **UNRESOLVED** (conflict file).
- **Eligible business:** innovation, development or improvement of products/processes/services, or scalable model with high employment/wealth potential; **not formed by splitting up or reconstructing** an existing business (CA certification) [1].
- **IMB assessment:** documents and scorecard-based evaluation; IMB may cancel the certificate for untrue information [1].

## Deduction
100% of profits and gains from the eligible business for **any 3 consecutive assessment years/tax years out of 10** beginning from the year of incorporation [3][4][5].

## Application/process
Startup India portal → Tax Exemptions → 80-IAC; five steps (documents, recognition confirmation, scorecard, broad parameters — innovation, wealth, employment — acknowledgement) [1][3]. Documents: shareholding, board resolutions, 3 years' audited financials, ITR acknowledgements, CA certificates (formation, scalability), IPR/award evidence, pitch deck and video, employment/investment proof [1]. Processing time ~120 days (commentary; unverified) [3]. No specific "Form 10-IC" found.

## Interactions
- **MAT:** companies claim to pay MAT (15%) on book profit even during the holiday (commentary [3]; verify against `../income_tax/mat_amt.md`-type procedure `PROC-ITAX-013`); LLP tax position not verified.
- **Concessional regimes:** commentary says it cannot be combined with s.115BAA/115BAB [3] — unverified.
- **Angel tax:** s.56(2)(viib) omitted by Finance (No.2) Act 2024 w.e.f. AY 2025-26 [4] — any DPIIT-related angel-tax exemption is moot.
- **Losses:** existing note in `losses_set_off_carry_forward.md`.
- **Return filing:** ITR-6/ITR-5 (`PROC-ITAX-003`, `-002`); claim must be within the return due date per commentary [3].

## Consequences
Incorrect/ineligible claim → disallowance with interest/penalty (general provisions; not specified here). IMB cancellation for false information [1].

## Transition / existing startups
Whether existing 80-IAC IMB certificates automatically continue under s.140, and any re-certification, **not established** → `REQUIRES VERIFICATION`.

## Professional boundary
CA/tax advisor for eligibility, certificate application, year selection and MAT; IMB scoring is discretionary.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type; incorporation date; age in years; DPIIT recognition (Y/N, date); IMB certificate (Y/N, date, validity); turnover for each FY; eligible-business flag (innovation/scalability); formed by split/reconstruction; tax regime elected (115BAA/BAB); profits from eligible business by year; MAT position.
**CONDITIONS:** IF entity ∈ {private limited, LLP} AND incorporated after 1 Apr 2016 (and before 1 Apr 2030 per extracts) AND DPIIT recognised AND IMB certified AND turnover within limit (₹100 crore or ₹300 crore — unresolved) AND not formed by split/reconstruction → 100% deduction of eligible-business profits for 3 consecutive years within first 10. IF tax year ≤ FY 2025-26 → cite s.80-IAC; IF Tax Year ≥ 2026-27 → s.140. IF DPIIT recognised but no IMB certificate → no deduction. IF entity type = partnership/other → not eligible. IF concessional regime elected → deduction combination barred (unverified).
**OUTPUTS:** eligibility (Y/N); IMB application on Startup India; year-selection decision; ITR claim (ITR-6/ITR-5); MAT interplay; escalation to CA for certification, turnover-limit question and regime choice.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Incorporation date and legal form (private limited/LLP) | Window and entity test | ITAX-040, DPIIT-001 | Yes | **Yes** | No | Already collected |
| DPIIT recognition and IMB certificate status/dates | Two-step gate | ITAX-040, DPIIT-001 | Yes | No | No | Yes |
| Turnover history per FY | Ceiling test | ITAX-040 | Yes | **Yes** | No | Yes (annual) |
| Profit from eligible business by year | Year selection | ITAX-040, ITAX-003/002 | Yes | No | **Yes** | Later |
| Tax regime elected (115BAA/BAB/normal) | Combination bar, MAT | ITAX-040, ITAX-013 | Yes | No | No | Already collected? (verify) |
| Formation history (split/reconstruction) | Ineligibility | ITAX-040, DPIIT-001 | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
Statutory text of s.80-IAC and s.140; turnover ceiling (₹100 vs ₹300 crore); incorporation cut-off (31 Mar vs 1 Apr 2030); transition for certified startups; MAT/AMT and LLP treatment; regime combination bar; ITR schedule/forms for the claim; certificate validity and revocation consequences; processing time.
