# Income Tax Return Filing — ITR-5 (Firm/LLP/AOP/BOI)

Built from `../../02_extracted_knowledge/income_tax/itr_5.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Governing law

Current filing (AY 2026-27) governed by the 1961 Act's Section 139 framework — cross-referenced in full from `../ITR-1-2-3-4.md`.

## Procedure Metadata

- **Procedure ID:** PROC-ITAX-002 (existing placeholder, converted from NOT STARTED to DRAFTED, scope confirmed/expanded to explicitly include AOP/BOI — not a new ID)
- **Procedure name:** ITR Filing — Firm/LLP/AOP/BOI (ITR-5)
- **Compliance category:** Income Tax
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The return form for firms, LLPs, AOPs, and BOIs — entities that are neither individuals/HUFs (ITR-1/2/3/4) nor companies (ITR-6) nor trust/exemption claimants (ITR-7).

## WHEN (Trigger)

Any qualifying firm/LLP/AOP/BOI with taxable income, or otherwise required to file.

## WHAT INFORMATION IS REQUIRED

Business income; per-partner detail (PAN, capital, remuneration, interest, profit share); Section 40(b) ceiling compliance (firms only, not LLPs); audit status.

## WHAT DOCUMENTS ARE REQUIRED

Books of account; partnership deed (for Section 40(b) authorization); tax audit report where applicable (`../Tax-Audit.md`); for LLPs, consistency with MCA Form 11.

## HOW — Step-by-Step

1. Confirm the entity is not eligible/required to use ITR-1/2/3/4/6/7 instead.
2. Compute business income (Schedule BP).
3. Compute partner remuneration/interest: for **firms**, verify both deed-authorization and Section 40(b) ceiling compliance — **on the first ₹6,00,000 of book profit, deduct the greater of ₹3,00,000 or 90%; on the balance, 60%** (e.g., ₹10,00,000 book profit → ₹7,80,000 max deductible remuneration); interest to partners capped at 12% p.a. simple interest; for **LLPs**, apply the LLP-specific (not Section 40(b)-ceiling) framework.
4. Complete Schedule Partners and Schedule 40(b) (where applicable).
5. Attach tax audit report if the entity crosses the audit threshold (`../Tax-Audit.md`).
6. File by the applicable deadline; for LLPs, ensure consistency with MCA Form 11 figures.
7. E-verify.
8. **Deduct 10% TDS under Section 194T** on remuneration/interest/commission/bonus paid to any partner once the aggregate to that partner exceeds ₹20,000/year (effective 1 April 2025) — cross-referenced in full to `../TDS-Partner-Payments-Section-194T.md`, not independently re-derived here.

## WHERE

Income Tax Department e-filing portal.

## WHAT HAPPENS AFTER

Processing; potential scrutiny if Section 40(b) or partner-detail discrepancies are flagged.

## WHAT IF SOMETHING GOES WRONG

- **Section 40(b) overclaim**: a commonly-caught disallowance in firm scrutiny — both conditions (deed authorization and ceiling) must hold.
- **ITR-5/MCA Form 11 mismatch (LLPs)**: a cross-filing consistency risk flag.
- **Missed deadline**: belated return, same Section 139(4) mechanism as `../ITR-1-2-3-4.md`.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Section 40(b) remuneration/interest computation.
- AOP/BOI-specific taxation (maximum marginal rate scenarios).
- Firm-vs-LLP remuneration-deduction distinction.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 40(b) ceiling computation, given deed terms and profit | AUTOMATABLE | Formula-driven once inputs are known. |
| Deed-authorization verification | USER-INPUT / DOCUMENT-DERIVABLE | Requires reading the actual partnership deed. |
| ITR-5-vs-MCA-Form-11 consistency check (LLPs) | AUTOMATABLE, given both datasets | A cross-filing reconciliation, not currently supported by any verified integration in this project. |
| Audit-threshold check | AUTOMATABLE | Cross-referenced to `../Tax-Audit.md`. |

## MyCA Applicability Connection

### Applicability level

**Entity-level**, with a genuine **firm-vs-LLP bifurcation** inside a single form — a nuance not present in the ITR-1/2/3/4 engine, where entity types don't share a form with materially different sub-rules.

### Genuine gaps discovered

1. **No BP question distinguishes "firm" from "LLP" for Section 40(b) purposes specifically** — both currently might be tracked under a general "partnership-type entity" bucket, but the tax treatment diverges materially.
2. **This project's LLP-domain research remains largely unresearched scaffolding** — the MCA Form 11 cross-filing dependency identified here has no corresponding, independently-verified LLP-domain counterpart to check against yet.
3. **Confirms the cross-filing-consistency pattern** (a fact reported in two different filings must match) as a recurring architectural theme, now observed in the income-tax-to-MCA direction specifically.
4. ~~No structure tracks Section 194T TDS~~ — **RESOLVED 2026-09-16**: see `../TDS-Partner-Payments-Section-194T.md` (`PROC-TDS-023`) for full mechanics; the underlying MyCA data-model gap (per-partner cumulative payment tracking) is documented there.

## Sources

`../../01_raw_sources/income_tax/itr_5/SOURCES.md` (12 sources: 3 official/T1–T2, 9 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. **⚠️ Expanded 2026-09-16**: exact Section 40(b) Finance Act 2024 limits and Section 194T TDS dependency added. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-16 (expanded; original draft 2026-09-03).
- **Source publication/update date:** Varies; current for the AY 2026-27 filing cycle.
