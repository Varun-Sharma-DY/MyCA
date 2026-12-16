# Startup India / DPIIT Recognition — Extracted Knowledge

Sources: `../../01_raw_sources/other/dpiit_startup_recognition/SOURCES.md` ([#]). Procedure `PROC-DPIIT-001`. Confidence: **PARTIALLY VERIFIED** (official portal page opened; Gazette not opened).

## Recognition vs benefits — kept distinct
| Layer | What it is | Automatic on recognition? |
|---|---|---|
| **DPIIT recognition** | Status as a "Startup", Certificate of Recognition via NSWS [1] | — |
| **Section 80-IAC tax holiday** | Income-tax deduction: 3 consecutive years out of first 10; only private limited companies and LLPs incorporated after 1 Apr 2016; requires DPIIT recognition **and** a separate certification/approval by the Inter-Ministerial Board [1][5][6] | **No** |
| **Angel-tax exemption** | Portal page still describes a separate application [1]; commentary says s.56(2)(viib) abolished April 2025 and references removed in the 2026 framework [3] | No — and possibly obsolete → REQUIRES VERIFICATION |
| Other benefits (compliance self-certification, fast-track patents, procurement relaxations, funds) | Not researched; each has its own conditions | **No** |
| Startup convertible notes outside "deposit" (Rule 2(1)(c)(xviii), ≥₹25 lakh) | See `../mca/deposits_dpt_compliance.md`; whether the Rule keys off DPIIT recognition is **unverified** | Unknown |
**Recognition alone does not grant every Startup India benefit.**

## Legal/regulatory basis
Government notification defining "Startup": **G.S.R. 127(E) dated 19 Feb 2019 (historical)**, replaced by **G.S.R. 108(E) dated 4 Feb 2026 (current)** [2][3][4] (Gazette not opened). Tax benefit: Income-tax Act 1961 s.80-IAC (Income-tax Act 2025 counterpart not researched).

## Eligibility (current — per official portal page [1])
- **Entity types:** private limited company, registered partnership firm, LLP, cooperative society (multi-state and State/UT societies per [2][3]). Excluded (per older guide [4], consistent with list): sole proprietorships, OPCs, section 8 companies, trusts, societies (other than cooperatives), foreign entities — the exclusion list is **not on the official page** → REQUIRES VERIFICATION.
- **Age:** up to 10 years from incorporation/registration; **20 years for DeepTech** [1].
- **Turnover:** below ₹200 crore in any financial year (₹300 crore DeepTech) [1]. **Historical (2019):** ₹100 crore [4]. Existing recognised startups get the new ceilings without re-applying [2].
- **Innovation/scalability:** innovation or improvement of products/services/processes and/or scalable model with employment/wealth potential [1]; DeepTech requires solutions built on new scientific/engineering knowledge, high R&D share of expenditure, significant novel IP, long gestation/technical uncertainty [2][3].
- **Not formed by splitting up or reconstruction of an existing business** [1].
- **Fund utilisation and investment restrictions** through the recognition period (no residential property, luxury assets, speculative investment, except ordinary course); period extended 7 → 10 years [3].

## Process
Create an account on the National Single Window System (nsws.gov.in), add "Registration as a Startup", upload supporting documents, receive Certificate of Recognition [1]. **No fee; no agents appointed by DPIIT** [1]. Document list not confirmed.

## Validity, continuation, cancellation
- Status lasts up to the age limit (10/20 years) [1]; exceeding the turnover ceiling ends eligibility (older guide [4] — weakly sourced).
- Recognition obtained through false information can be revoked [2]. Formal revocation procedure not confirmed.

## Interactions
MCA entity formation (`../mca/company_incorporation.md`, `../llp/llp_incorporation_fillip.md`, `../other/partnership_firm_registration.md`); deposit exemption (`../mca/deposits_dpt_compliance.md`); income-tax deductions; DSC/MCA filing (`../mca/mca_dsc_efiling_prerequisites.md`).

## Professional boundary
User-executable for recognition. Section 80-IAC certification, IP/DeepTech qualification and tax structuring → CA/lawyer.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type; incorporation/registration date; turnover for each FY since incorporation; formed by splitting/reconstruction (Y/N); innovation/scalability declaration; DeepTech attributes; incorporation date vs 1 Apr 2016 / 1 Apr 2030 (for s.80-IAC); recognition certificate date/number; whether IMB certification obtained.
**CONDITIONS:** IF entity in {private limited, registered partnership, LLP, cooperative} AND age ≤10 years (≤20 DeepTech) AND turnover in every FY <₹200 crore (<₹300 crore DeepTech) AND not split/reconstructed AND innovation/scalable → eligible for DPIIT recognition [1]. IF recognised → recognition ≠ tax benefit. IF private limited or LLP AND incorporated after 1 Apr 2016 (and, per extract, before 1 Apr 2030) AND IMB certified AND statutory turnover condition (₹100 crore, unverified) → s.80-IAC claim possible. IF recognition obtained by false information → revocation risk [2].
**OUTPUTS:** recognition eligible (Y/N); NSWS filing; certificate; escalation for s.80-IAC application and DeepTech qualification; no deadline (recognition is elective).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Startup recognition status, certificate number/date | Gate for startup-linked reliefs | DPIIT, MCA-017, income tax | Yes | No | No | Yes |
| Turnover history per FY since incorporation | ₹200/300 crore test | DPIIT, income tax | Yes | **Yes** | No | Yes (annual) |
| Incorporation/registration date (already in profile) | 10/20-year window; 80-IAC window | DPIIT | Yes | **Yes** | No | Already collected |
| Formation history (split/reconstruction) | Ineligibility | DPIIT | Yes | No | No | Later |
| DeepTech characteristics (R&D %, IP) | Category | DPIIT | Yes | Partly | No | Later |
| Investments in restricted asset classes | Investment restriction | DPIIT | Yes | No | **Yes** | Later |
| 80-IAC/IMB certification status | Tax benefit | DPIIT, income tax | Yes | No | No | Later |

## Open questions (REQUIRES VERIFICATION)
Gazette text of G.S.R. 108(E); documents list; DeepTech certification mechanics; revocation procedure; effect of crossing turnover ceiling; s.80-IAC turnover limit, incorporation window and Income-tax Act 2025 counterpart; status of angel-tax provisions; other benefits' conditions; entity-exclusion list.
