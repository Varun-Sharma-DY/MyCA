# Foreign Assets/Income, Schedule FA & Foreign Tax Credit (Form 67/Form 44)

Built from `../../02_extracted_knowledge/income_tax/foreign_assets_schedule_fa_ftc.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-028 (**new**)
- **Procedure name:** Foreign Assets/Income, Schedule FA & Foreign Tax Credit
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT; Black Money Act exposure administered separately.

## WHAT / WHY

Two independent obligations: (1) claiming credit for foreign tax already paid (Form 67/44), and (2) disclosing foreign asset holdings (Schedule FA) — the latter backed by the much harsher Black Money Act, 2015 rather than ordinary income-tax penalties.

## WHEN (Trigger)

Foreign tax paid on foreign-source income (FTC); foreign asset ownership/signing authority (Schedule FA) — independent triggers.

## WHAT INFORMATION IS REQUIRED

Foreign tax paid/income/country/DTAA article (FTC); foreign account/asset details and values (Schedule FA).

## WHAT DOCUMENTS ARE REQUIRED

Proof of foreign tax payment; TRC where DTAA relief also claimed; foreign account statements/asset documentation.

## HOW — Step-by-Step

1. If foreign tax was paid on foreign-source income, compute FTC **country-by-country** (lower of foreign tax paid or Indian tax on that income, summed across countries, TT buying rate conversion, **no carry-forward** of excess) and claim via **Form 67** (AY 2026-27 and earlier) or **Form 44** (Tax Year 2026-27 onward, per new **Rule 76**). For MAT/AMT payers, compute a separate parallel FTC sub-claim.
2. INDEPENDENTLY assess Schedule FA applicability based on foreign asset holdings — regardless of the FTC determination.
3. Disclose all applicable Schedule FA categories; note the **₹20 lakh de minimis exemption** for foreign movable assets.
4. If past disclosures were missed, evaluate the **FAST Disclosure Scheme 2026** amnesty (window **16 August-31 December 2026**, valuation date 31 March 2026, ₹1 lakh fixed fee where aggregate qualifying assets ≤₹5 crore).

## WHERE

Income Tax Department e-filing portal, via the ITR and Form 67/44.

## WHAT HAPPENS AFTER

FTC reduces Indian tax liability; Schedule FA disclosure creates a compliance record reviewable by tax authorities, with severe Black Money Act consequences for omission.

## WHAT IF SOMETHING GOES WRONG

Black Money Act: **₹10 lakh/year** flat penalty for non-disclosure; **~120% effective charge** (30% tax + 300% penalty) on assessment-detected undisclosed amounts; embedded prosecution (with partial immunity for sub-₹20-lakh cases from 1 October 2026).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- ANY foreign asset holding, given the Black Money Act's severity.
- Any missed past Schedule FA disclosure — FAST Scheme 2026 eligibility evaluation.
- Multi-country FTC computation.
- Any Black Money Act assessment/prosecution exposure.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| FTC claim eligibility/amount | AUTOMATABLE | Given foreign tax paid, income, and country data — country-wise lower-of-tax computation is now a confirmed, mechanical formula. |
| Schedule FA applicability screening | AUTOMATABLE, given asset data | Given confirmed foreign-asset facts, a threshold/category check. |
| De minimis exemption check (₹20 lakh) | AUTOMATABLE | Given aggregate movable-asset value. |
| FAST-DS 2026 eligibility (₹1 lakh/₹5 crore tier) | AUTOMATABLE, given confirmed asset aggregate value | Only for the one confirmed relief tier; the scheme's full category structure remains unconfirmed. |

## MyCA Applicability Connection

### Applicability level

**Cross-border-holding-specific** — relevant to any MyCA user with foreign bank accounts, investments, or business interests, a meaningful and growing population given Indian outward investment trends.

### Genuine gaps discovered

1. **Foreign Tax Credit had ZERO prior coverage in this project** despite being a common need for any Indian taxpayer with foreign-source income — a significant, now-closed gap.
2. **The FTC-vs-Schedule-FA independence is a critical, easy-to-miss data-model distinction** — MyCA must not let a user believe that claiming FTC "covers" their foreign-asset disclosure obligation, or vice versa.
3. **The Black Money Act's severity (relative to ordinary Income-tax Act consequences) makes this one of the highest-stakes compliance gaps in this project** — a ~120% effective charge on undisclosed value is dramatically more severe than typical income-tax penalties, and MyCA should treat foreign-asset non-disclosure as a maximum-priority proactive warning, not a routine checklist item.
4. **⚠️ Resolved 2026-09-16**: the FAST Disclosure Scheme 2026's core terms (window, valuation date, a specific relief tier) are now confirmed — MyCA can proactively surface this time-bound amnesty (closes 31 December 2026) to any user with past Schedule FA gaps, rather than flagging it as an unresolved "watch this space" item.
5. **The Form-67-is-procedural-not-fatal case-law finding is a genuinely useful, taxpayer-favorable nuance** MyCA can surface to reduce user anxiety about a late-but-eventually-filed Form 67/44.
6. **The no-carry-forward FTC rule is a genuinely important planning fact** — MyCA should flag this proactively to users with high-foreign-tax-jurisdiction income, since unused credit cannot be banked for a future year.

## Sources

`../../01_raw_sources/income_tax/foreign_assets_schedule_fa_ftc/SOURCES.md` (0 official Tier 1-2, 23 secondary T4-T5; 23 total).

## Verification Status

**PARTIALLY VERIFIED.** Form 67→44 renumbering, FTC-vs-Schedule-FA independence, Black Money Act penalties, FTC computation mechanics, and FAST Scheme 2026 core terms are all well-corroborated. No conflict logged.

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** FAST Scheme cited via Finance Bill 2026; prosecution-immunity relief effective 1 October 2026.

## Expansion 2026-09-20 — Disclosure vs taxability; AIS/AEOI data; who reports; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** "Foreign Asset / Foreign Income Reporting" is this procedure (with residential status in `PROC-ITAX-031`); **expanded, not duplicated**. Existing content already covers Form 67/44 FTC, the Black Money Act ₹10 lakh penalty, the ₹20 lakh movable-asset relief and the FAST Disclosure Scheme 2026 (window 16 Aug–31 Dec 2026). New sources this pass: TaxUpdate India on the CBDT order of 8 Jul 2026 (opened, Tier 5); search extracts (ClearTax, Vested, CA Alok Kumar, IncomeTaxIndia Schedule FA page — the ITD page returned HTTP 403 and was **not opened**).

### Findings
- **Disclosure is independent of taxability:** Schedule FA is a **disclosure** of foreign assets held (and income from foreign sources) by an assessee who is **Resident and Ordinarily Resident (ROR)**; income need not be taxable or even earned for an asset to be reportable; foreign tax credit (Form 67/44) is the separate **income-side** claim. Non-residents and RNOR persons are generally **not** required to complete Schedule FA (TaxUpdate) — rule tied to residential status determined per `PROC-ITAX-031`.
- **No value threshold for disclosure.** The Black Money Act penalty relief (₹20 lakh aggregate value, movable non-immovable foreign assets, effective 1 Oct 2024 per TaxUpdate) removes only the ₹10 lakh penalty, **not** the disclosure duty.
- **Asset/income categories:** foreign bank accounts, signing authority over foreign accounts, foreign equity/debt/financial instruments, immovable property and other capital assets, trusts/entities where the assessee is beneficiary/settlor/trustee (categories per Schedule FA; not exhaustively researched), plus Schedules **FSI** (foreign-source income) and **TR** (tax relief) where applicable.
- **Reporting period:** search extracts state that for AY 2026-27 foreign assets held **at any time during the calendar year ended 31 Dec 2025** are reported (whereas income is per the financial year); the interplay of the calendar-year assets vs financial-year income is flagged as an uncertainty by TaxUpdate → `REQUIRES VERIFICATION`. Under the Income-tax Act 2025 (Tax Year 2026-27 returns due in 2027) the corresponding schedule/period is not researched.
- **Relevant ITR forms:** Schedule FA appears in ITR-2 and ITR-3 (extracts); simplified ITR-1/ITR-4 are not available to persons with foreign assets (per general knowledge; not sourced here).
- **CBDT order dated 8 Jul 2026** (TaxUpdate; issued under s.119 of the 1961 Act and s.239 of the 2025 Act): AIS now displays AEOI (CRS/FATCA) data on foreign accounts — for calendar years 2022–2024 at present; 2025 data expected around Sept–Oct 2026; the department "is not asking for new data" — it shows data already received. Taxpayers should reconcile AIS against Schedule FA and correct earlier omissions. Single-source; order not opened.
- **Black Money Act consequences:** s.43 ₹10 lakh penalty for failure to furnish information/inaccurate particulars on foreign assets; s.42 ₹10 lakh for failure to file a return where required (TaxUpdate); prosecution/other consequences under the Act not researched here.
- **Non-disclosure corrections:** revised/updated return; FAST Disclosure Scheme 2026 window (existing file).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** residential status by year (ROR/RNOR/NR); foreign accounts, securities, immovable property, signing authority, trust/entity interests (dates, values, country); foreign-source income and foreign tax paid; calendar-year holding facts; ITR form; AIS/AEOI data present; prior omissions.
**CONDITIONS:** IF ROR AND held any foreign asset (or signing authority) at any time in the reporting period → Schedule FA disclosure (no minimum value). IF foreign-source income → Schedule FSI; IF foreign tax paid → Schedule TR and Form 67/44. IF NR or RNOR → Schedule FA generally not required. IF non-immovable foreign assets aggregate ≤₹20 lakh → Black Money Act ₹10 lakh penalty not attracted (disclosure still required). IF omission found → correct via revised/updated return or FAST scheme (if within window and eligible). Taxability decisions are separate from disclosure.
**OUTPUTS:** Schedule FA/FSI/TR completion; ITR-2/3 selection; AIS reconciliation; penalty exposure; escalation to CA/counsel for Black Money Act notices, trusts/entities, unreported accounts.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Residential status history and day counts | ROR trigger | ITAX-028, ITAX-031 | Yes (individuals/HUF) | **Yes** | No | Yes |
| Foreign account/asset register (country, institution, peak/closing values, dates, signing authority) | Schedule FA data | ITAX-028 | Yes | No (no threshold) | **Yes** | Yes |
| Foreign income and foreign tax paid by country | FSI/TR, FTC | ITAX-028, ITAX-016 | Yes | No | **Yes** | Yes |
| Foreign trusts/entities interests | Schedule FA categories | ITAX-028 | Yes | No | No | Later |
| AIS/AEOI reconciliation status | Mismatch handling | ITAX-028, ITAX-037 | Yes | No | No | Later |
| Prior-year omissions | FAST/revised return | ITAX-028 | Yes | No | No | Later |
