# Country-by-Country Reporting (CbCR) & Master File — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/cbcr_master_file/SOURCES.md`. **New procedure, `PROC-ITAX-027`** — deepens the gap `international_tax_dtaa_transfer_pricing.md` (`PROC-ITAX-016`) explicitly flagged. ⚠️ Read `international_tax_dtaa_transfer_pricing.md` first — that procedure covers transaction-level TP documentation (Section 92D/new 171, Form 3CEB); this procedure covers the GROUP-LEVEL reporting layer above it.

## Legal Basis

Income-tax Act, 1961 — Section 92D(4) read with Rule 10DA (Master File) and Section 286 read with Rule 10DB (Country-by-Country Reporting). **Section 92D's new-Act mapping is already confirmed elsewhere in this project as new Section 171** (`PROC-ITAX-016`) — the Master File obligation lives WITHIN that already-mapped section, not a separate one. **Section 286's new-Act mapping rests on a single, unconfirmed Bill-stage citation ("Clause 511")** — `REQUIRES VERIFICATION`.

## The Two-Layer Group Reporting Structure

| Layer | Governing section | Form(s) | Threshold |
|---|---|---|---|
| **Master File** | Section 92D(4) / Rule 10DA (new Section 171) | **Form 3CEAA** (Part A + Part B) | Part A: every constituent entity, no threshold. Part B: consolidated group revenue **> ₹500 crore**, AND (aggregate international transactions **> ₹50 crore** OR intangible-property transactions **> ₹10 crore**). |
| **Country-by-Country Report (CbCR)** | Section 286 / Rule 10DB (new-Act number unconfirmed) | **Form 3CEAD** (the CbC report itself); **Form 3CEAC** (constituent entity's intimation of the parent/alternate-reporting-entity, due **2 months before** the CbCR deadline, ≈**30 September**); **Form 3CEAE** (role unresolved) | Consolidated group revenue **≥ ₹5,500 crore** in the previous year. |

**These are structurally distinct, threshold-independent obligations** — a group could exceed the Master File threshold (₹500 crore) without reaching the much higher CbCR threshold (₹5,500 crore), triggering Master File filing alone.

## Master File — Form 3CEAA

**Part A**: filed by EVERY constituent entity of an international group, regardless of whether the Master File threshold itself is crossed — a baseline disclosure obligation. **Part B**: filed only if the ₹500 crore + (₹50 crore/₹10 crore) threshold combination is met — the substantive Master File content (group organizational structure, business description, intangibles, intercompany financial activities, financial/tax positions). A group with multiple Indian constituent entities may designate one entity to file on the group's behalf.

## CbCR — Form 3CEAD

Filed by the Indian-resident parent entity (or an Indian-resident alternate reporting entity) for every reporting accounting year, containing **aggregate information per jurisdiction** the group operates in: revenue, profit/loss before income tax, income tax paid, income tax accrued, stated capital, accumulated earnings, number of employees, and tangible assets. **Filed within 12 months from the end of the reporting accounting year.**

## Trigger

Membership in an international group meeting the applicable Master File and/or CbCR thresholds.

## Frequency

Annual, per reporting accounting year.

## Deadline

CbCR (Form 3CEAD): 12 months from the end of the reporting accounting year. **Master File (Form 3CEAA): 30 November of the Assessment Year — resolved 2026-09-16.** Form 3CEAC (parent/reporting-entity intimation): 2 months before the CbCR deadline (≈30 September).

## Prerequisites

Membership in a multinational group meeting the relevant revenue/transaction thresholds.

## Required Information

Group organizational structure, intangibles, intercompany financing, per-jurisdiction financial/tax data (revenue, profit/loss, tax paid/accrued, capital, employees, assets).

## Required Documents

Form 3CEAA (Parts A/B), Form 3CEAD, Form 3CEAC (parent/alternate-reporting-entity intimation), and Form 3CEAE (exact role not independently confirmed in this pass).

## Calculations

Not applicable in the traditional tax-computation sense — these are disclosure/reporting obligations, not calculations of tax liability themselves.

## Step-by-Step Procedure

1. Determine whether the entity is a constituent entity of an international group.
2. File Form 3CEAA Part A regardless of threshold.
3. Check the Master File threshold (₹500 crore consolidated revenue + ₹50 crore/₹10 crore transaction test) — if met, file Form 3CEAA Part B by **30 November** of the Assessment Year.
4. Separately check the CbCR threshold (₹5,500 crore consolidated revenue) — if met, the constituent entity files the **Form 3CEAC intimation ~30 September** (2 months before the CbCR deadline), and the Indian parent/alternate reporting entity files **Form 3CEAD within 12 months** of the reporting accounting year's end.
5. File Form 3CEAE if applicable (role not independently confirmed).

## Exceptions

A group with multiple Indian constituent entities may designate one to file the Master File on the group's behalf.

## Corrections

Not independently researched.

## Consequences

Not independently researched — cross-reference `Penalties-Prosecution-Interest-Consequences.md` (`PROC-ITAX-020`); non-compliance with CbCR/Master File obligations plausibly carries its own specific penalty structure under BEPS-Action-13-aligned rules generally, not independently confirmed for India specifically in this pass.

## Reconciliation

Not applicable.

## Professional Escalation

Per `CLAUDE.md` §13, explicitly naming "complicated international taxation":
- Any group approaching either threshold — determining exact consolidated-group-revenue and transaction-value figures for threshold testing is inherently a professional accounting exercise.
- Multi-entity Indian-group filing-designation decisions.
- Any CbCR filing, given its cross-jurisdictional aggregation complexity.

## Sources

`../../01_raw_sources/income_tax/cbcr_master_file/SOURCES.md` (0 official Tier 1-2 [though sources 8/9 are official-adjacent: a PIB press release and an incometaxindia.gov.in form page, both cited but not independently fetched], 14 secondary T4-T5; 14 total).

## Verification Status

**PARTIALLY VERIFIED.** The Master File threshold (₹500 crore/₹50 crore/₹10 crore) and CbCR threshold (₹5,500 crore) are both well-corroborated (SUPPORTED), including by a PIB press release citation. **⚠️ Expanded 2026-09-16**: Form 3CEAA's deadline (30 November) and Form 3CEAC's role/deadline (parent-entity intimation, ~30 September) are now resolved. Section 286's new-Act successor number rests on a single, unconfirmed Bill-stage citation. Form 3CEAE's exact role remains undisambiguated. No conflict logged.

## Open Questions

1. Section 286's confirmed Income-tax Act 2025 successor section number — only an unconfirmed Bill-stage citation ("Clause 511") was found.
2. Form 3CEAE's precise role, distinct from 3CEAD (the CbC report itself) and 3CEAC (the parent-entity intimation).
3. CbCR/Master File-specific penalty structure for non-compliance.
4. Whether any Master-File/CbCR-specific exemption exists (e.g., for groups with all constituent entities in a single jurisdiction).

## Last Verified

- **Last verified date:** 2026-09-16.
- **Source publication/update date:** General current-law framework; Income-tax Act 2025 successor mapping for Section 286 unconfirmed.
