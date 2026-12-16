# MCA Creation, Modification & Satisfaction of Charges (CHG Forms) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/charges_creation_satisfaction_chg/SOURCES.md`. Converts the existing `PROC-MCA-006` placeholder (whose own note read "Exact form number not yet verified" — now resolved: CHG-1, CHG-4, CHG-9, plus CHG-8/CHG-6/CHG-7).

## ⚠️ The 120-Day Cliff — the Most Consequential Deadline in This Project's MCA Research

For a charge created **on or after 2 November 2018**, registration is permitted **only up to 120 days from creation**. Beyond that, **the MCA portal blocks filing entirely, condonation is not available, and the charge becomes void against the liquidator and other creditors under Section 77(3)**.

This is qualitatively different from every other MCA deadline researched in this project. Elsewhere (AOC-4, MGT-7, DIR-12, INC-22, SH-7, PAS-3), missing a deadline costs **money** — additional fees and penalties — but the filing can still be made. Here, missing the deadline **destroys the security interest itself**. A lender who financed against that charge becomes an unsecured creditor. MyCA must treat this deadline as categorically more urgent than a fee-bearing one.

## Legal Basis

**Companies Act, 2013 — Section 77** (duty to register charges; 30-day primary window, two 60-day provisos), **Section 82** (satisfaction of charge), read with the **Companies (Registration of Charges) Rules, 2014**. Timeline restructured by the **Companies (Amendment) Ordinance regime effective 2 November 2018**.

## Forms (Current)

| Form | Purpose |
|---|---|
| **CHG-1** | Creation or modification of a charge — **other than** debentures (mortgages on immovable property, hypothecation of movables, pledges of securities, floating charges on receivables) |
| **CHG-9** | Creation or modification of a charge **relating to debentures** |
| **CHG-4** | **Satisfaction** of a charge — within **30 days** of payment/satisfaction (Section 82) |
| **CHG-8** | Application for **condonation of delay** — **NOT available** for creation/modification of post-2-November-2018 charges beyond 120 days; its availability for delayed CHG-4 satisfaction filings was **not confirmed** |
| **CHG-6** | Notice of appointment/cessation of a receiver or manager — identified, not researched |
| **CHG-7** | The company's own **register of charges** — cross-referenced to `../statutory_registers_records.md` |

## Timeline and Fee Structure for Creation/Modification (Current — Post-2-November-2018 Charges)

| Window | What applies |
|---|---|
| **Days 0–30** (Section 77(1)) | Normal ROC fee only |
| **Days 31–60** (first proviso) | Additional fee: **3× normal** (small companies/OPCs) or **6× normal** (all other companies) |
| **Days 61–120** (second proviso) | The above **plus ad valorem fee**: **0.025% of the charge amount, max ₹1 lakh** (small companies/OPCs) or **0.05%, max ₹5 lakh** (other companies) |
| **Beyond 120 days** | **Filing blocked. No condonation. Charge void against liquidator and other creditors (Section 77(3)).** |

**A genuine small-company/OPC concession operates at both fee tiers** (half the multiplier, half the ad valorem rate, one-fifth the ad valorem cap) — one of the clearest entity-size-differentiated fee structures found anywhere in this project's MCA research, and a concrete reason MyCA's small-company-status determination (`../mgt7_annual_return.md`) matters beyond annual-return form selection.

## Historical Regime — Pre-2-November-2018 Charges

**[HISTORICAL]** For charges created **before 2 November 2018**, registration was permitted within **300 days** of creation on additional fees. This is retained here purely for historical interpretation of legacy charges; **it does not apply to any charge created in the current era** and must not be used for current-law guidance.

## Satisfaction of Charge — Section 82 / CHG-4 (Current)

Within **30 days** of payment or satisfaction of a registered charge, the company must intimate the ROC in CHG-4. **The extended window for delayed satisfaction filings (historically 300 days on additional fees) was not independently confirmed as current** — flagged `REQUIRES VERIFICATION`. Practically, a stale unsatisfied charge on the MCA record impairs the company's ability to raise fresh secured finance, since lenders' due diligence reads the public charge register.

## Dependencies on Other Procedures

- **Statutory Registers & Records** (`../statutory_registers_records.md`, researched in this same task) — CHG-7, the company's internal register of charges.
- **MGT-7/MGT-7A** (`../mgt7_annual_return.md`) — small-company status determines which fee tier applies here.
- **Acceptance of Deposits / DPT** (`../deposits_dpt_compliance.md`, researched in this same task) — secured borrowing and deposit classification interact conceptually (a secured loan from a bank is an exempt deposit), though the interaction was not independently researched.

## Professional Escalation

Per `CLAUDE.md` §13:
- **Any charge approaching or past the 120-day limit** — this is an urgent, security-destroying situation, not a routine late filing.
- Charge-modification scoping (whether a given change constitutes a modification requiring fresh filing).
- Delayed satisfaction filings, given the unconfirmed condonation availability.

## Sources

See `../../01_raw_sources/mca/charges_creation_satisfaction_chg/SOURCES.md` (16 sources: 8 official/T1–T2 including one Tier-3 ICAI source and one dedicated corporate-law-firm timeline analysis, 8 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 30/60/120-day structure, the entity-size-differentiated fee tiers, the 120-day no-condonation cliff, and the pre/post-2-November-2018 distinction are well-corroborated across multiple independent sources including an ICAI study module and a specialist firm's dedicated analysis. No conflict logged.

## Open Questions

1. **Whether CHG-8 condonation remains available for delayed CHG-4 (satisfaction) filings** — confirmed unavailable for creation/modification, unconfirmed for satisfaction.
2. The current extended window for delayed satisfaction filings (historically 300 days).
3. Whether the charge-holder may itself file where the company defaults (historically a Section 78 right).
4. Charge-modification-specific timeline/fee nuances, as distinct from creation.
5. CHG-6 (receiver/manager) mechanics.
6. The exhaustive list of security types requiring registration, and any exclusions.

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
