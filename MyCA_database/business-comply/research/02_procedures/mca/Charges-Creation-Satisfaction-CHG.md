# MCA Creation, Modification & Satisfaction of Charges (CHG Forms)

Built from `../../02_extracted_knowledge/mca/charges_creation_satisfaction_chg.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ 120-day hard cliff — missing it destroys the security, not just money

Unlike every other MCA deadline in this project (where lateness costs fees), a charge created on/after 2 November 2018 that is not registered within 120 days **cannot be filed at all** — no condonation — and becomes **void against the liquidator and other creditors** (Section 77(3)). Treat as categorically urgent.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-006 (converts existing NOT STARTED placeholder; its "exact form number not yet verified" note is now resolved)
- **Procedure name:** Creation, Modification & Satisfaction of Charges (CHG Forms)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

The obligation to register any charge (security interest) created over the company's property with the ROC — so that the public charge register reflects encumbrances — and to report satisfaction when the secured debt is repaid.

## WHEN (Trigger)

Creation or modification of a charge (CHG-1, or CHG-9 for debenture-related charges); payment/satisfaction of a registered charge (CHG-4). Event-driven, not periodic.

## WHAT INFORMATION IS REQUIRED

Date of charge creation (the clock starts from instrument execution); charge amount; nature of the security and assets charged; charge-holder details; whether the company is a small company/OPC (determines the fee tier).

## WHAT DOCUMENTS ARE REQUIRED

The charge instrument (mortgage deed, hypothecation agreement, pledge, debenture trust deed); board resolution; CHG-1/CHG-9; for satisfaction, evidence of repayment and CHG-4.

## HOW — Step-by-Step

1. Identify the exact charge-creation date — the 120-day clock runs from instrument execution.
2. File **CHG-1** (or **CHG-9** for debenture-related charges) within **30 days** for the normal fee.
3. If past 30 days: file by **day 60** with additional fees (3× for small companies/OPCs, 6× for others).
4. If past 60 days: file by **day 120** with the above plus ad valorem fees (0.025%/max ₹1 lakh for small companies/OPCs; 0.05%/max ₹5 lakh for others).
5. **Do not allow the 120-day point to pass** — after it, filing is impossible and the charge is void against the liquidator and other creditors.
6. On repayment, file **CHG-4 within 30 days** of satisfaction.
7. Maintain the internal register of charges in **CHG-7** (`Statutory-Registers-Records.md`).

## WHERE

MCA V3 portal (mca.gov.in).

## WHAT HAPPENS AFTER

The charge appears on the company's public MCA record, visible to any lender conducting due diligence; on CHG-4, it is recorded as satisfied.

## WHAT IF SOMETHING GOES WRONG

- **Days 31–120**: recoverable with escalating additional/ad valorem fees.
- **Beyond 120 days (post-2-November-2018 charges)**: **filing blocked, no condonation, charge void against liquidator and other creditors** — the lender's security is lost.
- **CHG-4 not filed after repayment**: a stale charge remains on the public register, impairing the company's ability to raise fresh secured finance.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any charge approaching or past 120 days — urgent.
- Whether a given change constitutes a "modification" requiring fresh filing.
- Delayed satisfaction filings (condonation availability unconfirmed).

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 30/60/120-day window tracking | AUTOMATABLE — and high-priority | Given the charge-creation date. The 120-day cliff makes this the highest-value deadline alert in this domain. |
| Fee-tier computation | AUTOMATABLE | Requires small-company/OPC status plus the charge amount. |
| Small-company/OPC status | AUTOMATABLE, given capital/turnover data | Cross-referenced to `MGT-7-MGT-7A-Annual-Return.md`'s revised Section 2(85) thresholds. |
| Charge-satisfaction tracking | AUTOMATABLE, given loan-repayment data | Prevents stale charges impairing future finance. |

## MyCA Applicability Connection

### Applicability level

**Event-based, entity-level, with a consequence class unique in this project** — the only procedure researched to date where missing a deadline causes an **irreversible substantive legal loss** (void security) rather than a monetary penalty. This warrants a distinct severity classification in any future alerting layer.

### Genuine gaps discovered

1. **No structure tracks charge-creation dates** — the input to the most consequential deadline in this domain.
2. **No severity model distinguishes fee-bearing deadlines from rights-destroying deadlines** — every other MCA deadline in this project is recoverable with money; this one is not, and a uniform "overdue filing" treatment would materially understate the risk.
3. **No structure tracks outstanding vs. satisfied charges** — needed both for CHG-4 compliance and to keep the public register clean for future financing.
4. **Small-company/OPC status materially changes the fee here** — a concrete second use for that determination beyond annual-return form selection.

## Sources

`../../01_raw_sources/mca/charges_creation_satisfaction_chg/SOURCES.md` (16 sources: 8 official/T1–T2, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (6 items), notably condonation availability for delayed satisfaction filings.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Timeline regime effective 2 November 2018 (current); pre-that-date 300-day regime is historical only; MCA V2 discontinued 18 June 2025.

## Expansion 2026-09-20 — Charges: statutory windows, charge-holder filing, historical vs current, MCA V3 forms; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

Sources this pass (CAIRR reproductions, opened): s.77, Rule 3 and Rule 4 of the Companies (Registration of Charges) Rules 2014; search extracts for CHG-1/CHG-9 revisions. Main table above (30 / 31–60 / 61–120 days for post-2 Nov 2018 charges; 300 days historical) is **confirmed by s.77** and **contradicted by the Rules reproductions** — see conflict `../../05_conflicts_and_review/conflicts/charges_registration_extension_300_vs_120_days.md`. Partly answers open questions 2, 3 and 4.

### Findings
- **s.77(1):** particulars of a charge and the instrument are filed with the Registrar within **30 days** of creation, signed by both the company and the charge-holder, with the prescribed fee. **Extensions (as amended by the Companies (Amendment) Act 2019, effective 2 Nov 2018):** for charges created on/after 2 Nov 2018 — up to **60 days** on additional fees, then a further **60 days** on ad valorem fees (i.e., 120 days in total); for charges created before 2 Nov 2018 — up to 300 days, then 6 months from the amendment date on higher fees (**historical**). Rules 3/4 reproductions still describe a **300-day** period, apparently the pre-amendment text; s.77 (statute) is treated as controlling.
- **s.77(2):** Registrar issues a certificate of registration to the company and the charge-holder; **s.77(3):** an unregistered charge is disregarded by a liquidator and by creditors of the company (validity of the debt itself is unaffected, s.77(4)). This is the core non-registration consequence for the lender.
- **Charge-holder filing:** where the company fails to register, the **charge-holder may file** CHG-1/CHG-9 and recover the fees from the company (Rule 3 reproduction) — answers open question 3 at Tier-3 level (s.78 not opened).
- **Forms:** CHG-1 (non-debenture), CHG-9 (debentures) — forms revised (search extracts: substituted 29 Aug 2022; earlier effective 1 Aug 2019); CHG-4 (satisfaction, within 30 days of payment/satisfaction — existing); CHG-8 (condonation — existing view: not available beyond 120 days for post-2018 charges); CHG-6/CHG-7 named but not researched.
- **Condonation (Rule 4 reproduction):** Registrar may allow registration after 30 days on sufficient cause with a declaration by the company secretary or a director that the belated filing will not adversely affect intervening creditors; fees per the Registration Offices and Fees Rules.
- **Verification of copies:** by a director, company secretary or authorised officer (property outside India: seal or interested party).
- **Exemption:** charges by banking companies in favour of the RBI under specified provisions.
- **Consequences:** unregistered charge ignored in insolvency; company/officer penalties under s.86 (not opened); loss of lender priority; balance-sheet/financial-statement disclosure issues (not researched).
- **Modification:** modification of a charge is filed like creation (CHG-1/CHG-9) within the same windows (existing table); modification-specific nuances remain open (open question 4).

### RULE-EXTRACTION CANDIDATES
**INPUTS:** charge creation/modification date; charge type (debenture/non-debenture); security type; lender; amount; company size class (small/OPC vs other — fee tier); creation date vs 2 Nov 2018; date of satisfaction; filing dates; who files (company/charge-holder).
**CONDITIONS:** IF creation/modification → CHG-1 or CHG-9 within 30 days. IF created ≥2 Nov 2018 AND day 31–60 → additional fee; day 61–120 → additional + ad valorem fee (existing table); beyond 120 → no CHG-8 condonation (existing; unresolved vs Rule text). IF created <2 Nov 2018 → historical 300-day rules. IF satisfaction → CHG-4 within 30 days of payment. IF company defaults → charge-holder may file. IF unregistered → disregarded by liquidator/creditors (s.77(3)).
**OUTPUTS:** form and deadline; fee tier; condonation availability; certificate of registration; lender protection warning; escalation for delayed filings and contested charges.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Charge register (lender, asset, amount, creation/modification/satisfaction dates, CHG certificate no.) | Deadlines, status | MCA-006, MCA-016, MCA-023 | Yes | **Yes** (ad valorem fee) | **Yes** | Yes |
| Loan sanction/drawdown dates | Charge creation date | MCA-006 | Yes | No | **Yes** | Event log |
| Company size class (small/OPC) | Fee tier | MCA-006 | Yes | **Yes** | No | Derived |
| Historical pre-2018 charges | Legacy windows | MCA-006 | Yes | No | No | Later |
| Lender identity/type (bank/NBFC/debenture trustee) | Form choice, RBI exemption | MCA-006 | Yes | No | **Yes** | Yes |
