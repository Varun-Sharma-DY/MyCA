# Income Tax Return Filing — ITR-6 (Companies) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/itr_6/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Legal Basis

Income-tax Act, 1961 (current for AY 2026-27) — general ITR-6 applicability provisions; **Section 11** (charitable/religious exemption, the ITR-6-to-ITR-7 routing test); **Section 115JB** (MAT); **Section 44AB** (tax audit, cross-referenced in full to `../tax_audit.md`).

## Applicability and Exclusions (Task-Required)

- **ITR-6 applies to companies** — **except** companies **claiming exemption under Section 11** (income from property held under charitable/religious trust) — such companies (e.g., a Section 8 company operating as a genuine charitable entity) file **ITR-7 instead** (cross-referenced in full to `../itr_7.md`).
- Applies to **both domestic and foreign companies** (with foreign companies having their own additional considerations — **DSC/e-verification specifics resolved 2026-09-16, see below**; other potential considerations, such as any foreign-company-specific schedule fields, remain unresearched).

## ⚠️ Expansion 2026-09-16 — Foreign Company DSC & E-Verification

**DSC (Digital Signature Certificate) is mandatory for ALL companies filing ITR-6 — domestic or foreign — with NO exceptions.** A company CANNOT verify its return via EVC, Aadhaar OTP, or a posted ITR-V, unlike individual filers. **Foreign-company-specific accommodation**: DSC is normally registered against the individual user's PAN, EXCEPT for a **Non-Resident Director of a Foreign Company** — in that specific case, the **DSC is registered against the director's EMAIL ID instead of PAN**, accommodating NR directors who may lack a linked Indian PAN. **Current due dates**: **31 October 2026** for companies requiring a tax audit; **31 August 2026** for non-audit companies.

## Company-Specific Schedules and Information Requirements

- **Schedule MAT**: computes Minimum Alternate Tax liability under **Section 115JB** — every company pays the **higher of** normal tax liability or **15% of book profit**.
- **Financial statements**: full balance sheet and profit-and-loss detail required as schedules within ITR-6 itself — distinct from, but informationally overlapping with, MCA's own financial-statement filings (see below).
- **Tax audit linkage**: companies liable for audit under Section 44AB (or under company law generally, given every company's statutory audit obligation) must provide audited-accounts detail and attach Forms 3CA/3CD (cross-referenced in full to `../tax_audit.md`, researched in this same task — not re-derived here).
- **Transfer pricing (Form 3CEB)**: applicable to companies with international or specified-domestic transactions with associated enterprises — identified as a major applicability condition per the task's instruction, but not independently, deeply researched to current thresholds/mechanics in this pass, consistent with this project's already-flagged, still-largely-unresearched Related-Party-Transactions-&-Transfer-Pricing category gap.
- **Mandatory DSC verification**: company ITR filings require a **Digital Signature Certificate**, not the Aadhaar-OTP/net-banking alternatives available to individuals — **resolved 2026-09-16**, confirmed via the official Income Tax Department DSC-registration page (cited, not independently WebFetched for full content).

## Ordinary Company Return vs. MCA Financial-Statement Filings (Task-Required Distinction)

| | ITR-6 (Income Tax) | MCA Filings (AOC-4, MGT-7) |
|---|---|---|
| Authority | Income Tax Department / CBDT | Ministry of Corporate Affairs / Registrar of Companies |
| Purpose | Tax computation and liability determination | Corporate-law compliance and public disclosure |
| Overlap | Uses the same underlying financial statements | Files the financial statements themselves, plus corporate-governance detail |

**These are two entirely separate filing obligations to two different authorities**, even though they draw on the same underlying books of account — a company filing ITR-6 does not thereby satisfy its MCA obligations, and vice versa. This project's `mca_companies` domain remains largely unresearched scaffolding, so the MCA-side specifics are cross-referenced only conceptually here.

## ⚠️ Expansion 2026-09-16 — Corporate Tax Regimes (Sections 115BAA / 115BAB)

**Section 115BAA (Current, 1961 Act)**: **22% concessional rate** (~25.17% effective with surcharge+cess), available to **any domestic company**, old or newly incorporated, with **no manufacturing-start deadline**. **Irrevocable once opted.** Companies opting in **forgo specified deductions/exemptions** (Section 10AA SEZ deduction, additional depreciation, most Chapter VI-A deductions other than 80JJAA/80M — not exhaustively catalogued).

**Section 115BAB (Current, 1961 Act)**: **15% concessional rate** (~17.16% effective with surcharge+cess), for **new manufacturing domestic companies only**, registered **on/after 1 October 2019**, that **commenced manufacturing/production by 31 March 2024**. **⚠️ Historical-vs-current flag: this is a passed deadline** — no company can newly qualify going forward; relevant only to companies that already met the condition. Irrevocable once opted. **Explicitly forgoes MAT applicability** — this directly **resolves `../mat_amt.md`'s own previously-flagged Open Question #4** ("MAT applicability exclusions/exemptions... not independently researched").

Neither section's Income-tax Act 2025 successor section number was found in this pass — flagged `REQUIRES VERIFICATION`.

## ⚠️ Expansion 2026-09-16 (second) — Election Forms 10-IC / 10-ID

Opting into Section 115BAA/115BAB is not automatic — it requires an affirmative election:

- **Form 10-IC** — election for **Section 115BAA**. Filed electronically (DSC-verified) via the e-Filing portal, **on or before the Section 139(1) due date** for the relevant year. **Directly confirmed via the official Income Tax Department User Manual.**
- **Form 10-ID** — the equivalent election form for **Section 115BAB**, same due-date/irrevocability pattern (official reference cited, not independently WebFetched in full).
- **Once exercised, the election cannot be withdrawn** — reinforcing the irrevocability already noted for both sections above.
- **Missed-deadline relief exists but is time-bound**: **CBDT Circular No. 17/2024** (18 November 2024) condones delayed Form 10-IC/10-ID filing specifically for **AY 2020-21, 2021-22, and 2022-23**, conditional on the ITR itself being filed on time with the correct option already selected within it, plus genuine hardship — delegated to Pr. CIT (delays ≤365 days) or Pr. CCIT (>365 days), with a 3-year application window and 6-month target resolution. **This circular's relief is NOT confirmed to extend to the current AY 2026-27 filing cycle** — treat as historical precedent, not a currently-available safety net, absent a more recent circular.

## MAT/AMT (Cross-Referenced)

Full MAT-credit carry-forward mechanics (15-year window, successor to Section 115JAA) are documented in `../self_assessment_tax.md` — this file adds only the **Section 115JB current-year computation** (15% of book profit) that generates the credit in the first place. `REQUIRES VERIFICATION`: the precise Income-tax Act 2025 successor section number to Section 115JB itself (as distinct from the credit-carry-forward provision already addressed) was not independently confirmed in this pass.

## Filing/Revised/Updated/Belated Returns

Follows the same Section 139 framework (current for AY 2026-27) documented in `../itr_1_2_3_4.md` — not independently re-derived here, since the mechanism is form-agnostic. Companies are, by their nature, almost always audit cases, so the 31 October deadline (cross-referenced) is the practically-relevant one for most ITR-6 filers.

## What MyCA Can Precompute vs. What Requires Taxpayer Confirmation (Task-Required)

| Function | Classification |
|---|---|
| MAT computation (Schedule MAT), given accurate book-profit and normal-tax-liability figures | AUTOMATABLE |
| Pulling financial-statement figures from accounting data, if integrated | AUTOMATABLE, given a verified accounting-software integration (none currently verified in this project) |
| Section 11-exemption-claim routing (ITR-6 vs. ITR-7) | USER/PROFESSIONAL CONFIRMATION REQUIRED — a substantive legal-status determination, not mechanically derivable from turnover/entity-type data alone |
| Transfer-pricing (Form 3CEB) applicability and computation | PROFESSIONAL JUDGMENT REQUIRED — outside MyCA's scope, consistent with this project's standing transfer-pricing-domain gap |
| Cross-checking ITR-6 financial figures against MCA-filed financial statements | AUTOMATABLE, given both datasets — a genuine future data-integration opportunity, no verified integration currently exists |

## Dependencies on Other Procedures

- **ITR-7** (`../itr_7.md`, researched in this same task) — the Section 11-exemption routing alternative.
- **Tax Audit** (`../tax_audit.md`, researched in this same task) — the audit-report attachment requirement.
- **Self-Assessment Tax** (`../self_assessment_tax.md`) — MAT-credit carry-forward mechanics.
- **ITR-1/2/3/4** (`../itr_1_2_3_4.md`) — the shared Section 139 filing/revision framework.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Section 11-exemption-claim determination for a company (the ITR-6-vs-ITR-7 routing decision).
- Any transfer-pricing (Form 3CEB) scenario.
- MAT computation disputes, particularly book-profit adjustments.
- Foreign-company-specific ITR-6 considerations.

## Sources

See `../../01_raw_sources/income_tax/itr_6/SOURCES.md` (27 sources: 8 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The ITR-6-vs-ITR-7 Section 11 routing test and the MAT/Schedule MAT framework are well-corroborated. **⚠️ Expanded 2026-09-16**: the DSC/e-verification requirement (mandatory for all companies; NR-director email-based registration) and current due dates are now resolved and well-corroborated, including via an official Income Tax Department portal citation. **Further expanded 2026-09-16**: Sections 115BAA/115BAB concessional-regime findings added, resolving `../mat_amt.md`'s Open Question #4. **A second same-day expansion**: election Forms 10-IC/10-ID and CBDT Circular 17/2024 condonation relief, with Form 10-IC directly confirmed via an official Income Tax Department User Manual page. No conflict logged.

## Open Questions

1. The precise Income-tax Act 2025 successor section number to Section 115JB (MAT computation itself, as distinct from the already-addressed credit-carry-forward provision).
2. Form 3CEB's current applicability thresholds and mechanics — not independently, deeply researched (cross-reference `International-Tax-DTAA-Transfer-Pricing.md` for the general Form 3CEB deadline/penalty, now separately resolved there).
3. Foreign-company-specific ITR-6 considerations BEYOND DSC/e-verification (e.g., any foreign-company-specific schedule fields) — not independently researched.
4. The foreign-company DSC email-registration process's exact procedural steps.
5. Sections 115BAA/115BAB's own Income-tax Act 2025 successor section numbers; the complete Section 115BAA forgone-deduction list.
6. **New (2026-09-16)**: Whether CBDT Circular 17/2024's Form 10-IC/10-ID condonation relief extends to AY 2026-27 (the current filing cycle) — not confirmed; Form 10-ID's official User Manual was cited but not directly WebFetched.
