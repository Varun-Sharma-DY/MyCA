# Sources — Payroll TDS Integration: Salary Structure, Perquisites, Deductions & the Payroll-Input → TDS-Calculation Data Layer

Research date: 2026-09-13. Procedure ID: `PROC-PAYROLL-001` (**repurposes** the existing `NOT STARTED` placeholder "Monthly Payroll Processing & Salary TDS Computation," per the task's explicit instruction to narrow this procedure to the payroll-input data layer specifically, rather than re-deriving the general Section 192/Form 24Q/Form 16 material already covered by `PROC-TDS-005`, `PROC-TDS-014`, and `PROC-TDS-003`).

## Scope Note — Deliberately Not a New Web-Research Pass on Section 192 Itself

Per the task's explicit "IMPORTANT OVERLAP CHECK" instruction, this procedure does **not** re-research Section 192, Form 24Q, or Form 16 mechanics — those are already fully researched in:
- `../../tds_tcs/tds_salary_form16/SOURCES.md` → `TDS-Salary-Form16-Employer-Compliance.md` (`PROC-TDS-005`)
- `../../tds_tcs/salary_tds_annual_reconciliation/SOURCES.md` → `Salary-TDS-Annual-Reconciliation.md` (`PROC-TDS-014`)
- `../../tds_tcs/tds_deductor_compliance/SOURCES.md` → `TDS-Deductor-Compliance.md` (`PROC-TDS-003`)
- `../../tds_tcs/pan_aadhaar_declarations_15g_15h_27c/SOURCES.md` → `PAN-Aadhaar-Declarations-15G-15H-27C.md` (`PROC-TDS-019`)

This file instead synthesizes those existing findings into the specific **data-layer question**: what structured fields does MyCA need to collect/maintain to correctly drive the payroll → TDS computation, and one materially new finding not yet reflected in the above files.

## Tier 1–2 (Official / Primary) — carried by cross-reference, not re-researched

Governing law (Income-tax Act, current for AY2026-27; Income-tax Act 2025, current from Tax Year 2026-27) fully cited in the four cross-referenced files above.

## New Finding in This Pass

| # | Source | URL | Notes |
|---|---|---|---|
| 1 | Keka / Tax2win / Aditya Birla Capital / Bajaj Finserv / IndiaFilings / TaxGarden / CallMyCA / Bajaj Life Insurance (8 cross-corroborating sources) — Form 12BB renamed Form 124 | https://www.keka.com/compliance/forms/form-12bb | **Form 12BB (employee investment/exemption declaration) is renamed Form 124 under the Income-tax Act 2025, effective 1 April 2026.** This directly resolves an Open Question already flagged in `PROC-TDS-005`'s own extracted-knowledge file (`tds_salary_form16.md` Open Question #3) — that file has been updated in this same research pass with a ⚠️ RESOLVED banner, consistent with this project's "expand, don't duplicate" discipline. Not independently traced to the Act's own bare text — SUPPORTED, not primary-verified. |

## Search queries run

1. "Form 12BB investment declaration proof renamed Income-tax Act 2025 employer payroll TDS 2026"

## Known limitations

- This file deliberately does not re-verify facts already sourced in the four cross-referenced files — any limitation noted in those files' own "Known limitations" sections (e.g., Form 12BA's own unconfirmed renumbering, Section 89's unconfirmed 2025-Act successor section, perquisite-valuation Rule 3 mechanics not deeply researched) applies equally here by reference and is not re-stated in full.
- The specific "which fields are shared across EPF/ESI/PT/TDS" cross-procedure data-model analysis in the companion procedure file is original synthesis by this research pass, not independently sourced from any external document — it is a structural/architectural finding derived from comparing this batch's own researched procedures, not a legal/factual claim requiring a citation.
