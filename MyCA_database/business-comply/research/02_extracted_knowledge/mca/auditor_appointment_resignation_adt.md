# MCA Appointment/Resignation of Auditor (ADT-1/ADT-3) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/auditor_appointment_resignation_adt/SOURCES.md`. Converts the existing `PROC-MCA-003` placeholder.

## ⚠️ ADT-1 Now Mandatory for the First Auditor Too — Effective 14 July 2025

**The central finding of this file.** Historically, many practitioners treated the first auditor's ADT-1 filing (board-appointed under Section 139(6)) as not strictly mandatory. **This has changed**: from **14 July 2025**, ADT-1 is mandatory for **all** auditor appointments, including the first auditor. Do not carry forward older commentary suggesting first-auditor ADT-1 is optional.

## Legal Basis

**Companies Act, 2013 — Section 139** (appointment: 139(6) first auditor, 139(1) AGM-appointed auditor, 139(2) rotation); **Section 140** (resignation/removal); **Section 141** (eligibility/disqualification, not independently deeply researched in this pass).

## Auditor Appointment — Two Distinct Scenarios (Current)

| Scenario | Who appoints | Timing | Form |
|---|---|---|---|
| **First auditor** (Section 139(6)) | Board of Directors | Within **30 days of incorporation** | **ADT-1** (now mandatory, per the 14 July 2025 change) |
| **Subsequent auditor** (Section 139(1)) | Shareholders, at the AGM | 5-year term | **ADT-1** |

Both routes require **ADT-1 within 15 days of the appointment**, filed on MCA V3, **auto-approved in STP mode** with Master Data updated within 24–48 hours.

## Auditor Resignation — Form ADT-3 (Current)

- Filed by the **resigning auditor** (not the company) — a notably different filer identity from every other form documented in this project's MCA domain, which are all company-filed.
- Within **30 days** of the resignation-letter date.
- Statutory basis: **Section 140(2)**, read with **Rule 8**, Companies (Audit and Auditors) Rules, 2014.
- Now a **web-based e-form on MCA V3**, effective 14 July 2025 — the same date as the ADT-1 first-auditor change, suggesting a coordinated MCA V3 audit-forms rollout.
- **Penalty for non-filing**: ₹50,000 + ₹500/day, capped at ₹5 lakh.

## Auditor Removal Before Tenure Expiry — Section 140(1) (Current)

Requires a **special resolution** plus **prior approval of the Central Government** — a materially higher bar than ordinary resignation, reflecting the law's protective stance toward auditor independence.

## Mandatory Auditor Rotation — Section 139(2) (Current)

| Auditor type | Maximum tenure |
|---|---|
| Individual | 1 term of 5 consecutive years |
| Audit firm | 2 terms of 5 consecutive years (10 years total) |

**Applies to**:
- All **listed companies**.
- All **unlisted public companies** with paid-up capital **≥₹10 crore**.
- **Any company** (any type) with public borrowings from financial institutions/banks/public deposits **≥₹50 crore**.

**Cooling-off period**: **5 years** before a rotated-out auditor is eligible for reappointment at the same company.

**A private-company-specific rotation threshold was cited by one source as raised from ₹20 crore to ₹50 crore** — **not independently, separately corroborated with a clear effective date** in this pass. Treat as `REQUIRES VERIFICATION`, not a confirmed current figure.

## Scope Limitations — Not Deeply Researched in This Pass

- **Auditor eligibility/disqualification (Section 141)** — conflicts of interest, indebtedness, relatives holding securities. A significant, practically important content gap.
- **Whether annual shareholder ratification of a 5-year appointment is still required** — historically a Section 139(1) proviso, reportedly removed by a 2018 amendment, not freshly re-confirmed here.
- **Casual-vacancy appointment (Section 139(8))** — filling a mid-term vacancy from resignation/death/disqualification, a distinct scenario from both first-auditor and AGM-appointed-auditor routes.

## Dependencies on Other Procedures

- **AOC-4** (`../aoc4_financial_statements.md`) — the audited financial statements this auditor relationship produces.
- **Director/KMP Changes** (`../director_kmp_changes.md`) — a structurally parallel appointment/cessation-reporting pattern, though auditor changes are filer-inverted (the auditor files ADT-3, not the company).

## Professional Escalation

Per `CLAUDE.md` §13:
- The statutory audit function itself (inherently CA-only).
- Auditor eligibility/disqualification determinations.
- Any Section 140(1) removal-before-expiry process (special resolution + Central Government approval).
- Rotation-threshold applicability at the margins, especially the unconfirmed private-company ₹50 crore figure.

## Sources

See `../../01_raw_sources/mca/auditor_appointment_resignation_adt/SOURCES.md` (20 sources: 10 official/T1–T2, 10 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The 14 July 2025 ADT-1/ADT-3 changes and the general Section 139(2) rotation framework are well-corroborated. The private-company ₹50 crore rotation threshold is single-sourced and unconfirmed. No conflict logged.

## Open Questions

1. **The private-company rotation threshold's exact current figure and effective date** — single-sourced, `REQUIRES VERIFICATION`.
2. Section 141 auditor eligibility/disqualification criteria — a significant, practically important gap.
3. Whether annual ratification of a 5-year appointment is still required.
4. Section 139(8) casual-vacancy appointment mechanics.
5. The exact ADT-1 late-filing fee slab structure (cited generally as "2x–12x normal fee," not broken down).
