# Income Tax: PAN, TAN, Aadhaar & Core Taxpayer Identification Compliance — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/income_tax/pan_tan_aadhaar_identification/SOURCES.md`. Governing-law context cross-referenced from `../itr_1_2_3_4.md`.

## Scope Note — Consolidation

This file converts and **consolidates two existing NOT STARTED placeholders**, `PROC-PAN-001` ("PAN Application (Form 49A)") and `PROC-TAN-001` ("TAN Application (Form 49B)"), into one unified taxpayer-identification-compliance procedure, since the requesting task's own title bundles them together and their compliance mechanics (application, mandatory quoting, penalty for non-compliance, Aadhaar-linkage overlay) form one coherent framework a business encounters together at formation. This is genuinely foundational infrastructure — nearly every other procedure in this project's income-tax/TDS-TCS domains implicitly assumes PAN (and, for deductors, TAN) already exist.

## Legal Basis

- **Income-tax Act, 1961 (CURRENT for AY 2026-27)**: Section 139A (PAN), Section 139AA (PAN-Aadhaar linking), Section 203A (TAN), Section 272BB (TAN penalty), Section 234H (PAN-Aadhaar late-linking fee).
- **Income-tax Act, 2025**: **Section 262** (successor to Sections 139A/139AA — single-sourced, general framing only; `REQUIRES VERIFICATION`); **Section 397(1)** (successor to Section 203A, TAN) and **Section 397(2)** (successor to Section 206AA, no-PAN higher-deduction rate) — better-corroborated via a dedicated source specifically on Section 397.

## PAN — Application & Mandatory Quoting (Current, 1961 Act)

- **Form 49A**: PAN application for Indian citizens, Indian companies, and entities incorporated/formed in India, under Section 139A. (Form 49AA is the parallel form for foreign citizens/entities — identified in passing, not independently deeply researched.)
- **Mandatory quoting**: ITRs, tax payments, and specified high-value transactions (vehicle purchase, bank account opening, large deposits, credit card applications, demat account opening).

## TAN — Application & Mandatory Quoting (Current, 1961 Act)

- **Form 49B**: TAN application under Section 203A, required for **any person who deducts or collects tax at source** — a materially different, narrower applicant population than PAN (universal) vs. TAN (deductor-specific).
- **Mandatory quoting**: all TDS/TCS returns, payment challans, and TDS/TCS certificates issued to deductees.
- **Penalty (Section 272BB)**: **₹10,000** for failure to obtain a TAN (272BB(1)) or for quoting an incorrect TAN (272BB(1A)).

## Section 139AA — PAN-Aadhaar Linking (Current, 1961 Act) — CENTRAL CURRENT-LAW FINDING

Every PAN holder eligible for Aadhaar must quote/link their Aadhaar number with their PAN. **⚠️ Historical-vs-current flag, central finding of this file**: the general PAN-Aadhaar linking deadline **has already passed**. A special category (PAN allotted using an Aadhaar enrolment ID before 1 October 2024) had until 31 December 2025 to link without consequence. **As of this file's research date (2026-09-16), any PAN that remains unlinked has been inoperative since 1 January 2026.**

### Consequences of an Inoperative PAN (Current)

- **Blocks ITR filing.**
- **Freezes/restricts bank-account operations.**
- **Triggers higher TDS/TCS deduction rates** — an inoperative PAN is treated similarly to "no PAN" for withholding purposes, engaging the higher-rate mechanism (Section 397(2)/old Section 206AA, cross-referenced conceptually to this project's existing TDS-domain research, not re-derived here).

### Reactivation (Current)

- A statutory **₹1,000 fee** (Section 234H) must be paid before an inoperative PAN can be reactivated.
- **Reactivation takes up to 30 working days** after linking and fee payment.
- No further extension or amnesty had been announced as of the research date — this should be periodically re-verified, not treated as permanently settled, since CBDT could issue a new circular at any time.

## ⚠️ Expansion 2026-09-16 — PAN/TAN Correction & Change-Request Mechanics

A genuine gap not addressed by this file's own prior pass: the workflow for correcting/changing details on an ALREADY-allotted PAN or TAN (as distinct from a fresh application).

**PAN correction (current)**: any change to PAN-database details (name, date of birth, photo, address, father's/spouse's name) is made via the "Request For New PAN Card Or/And Changes or Correction in PAN Data" form, processed online through **Protean (formerly NSDL) or UTIITSL**. Online steps: select "Changes or Correction in existing PAN Data," enter the current PAN and email, tick the box beside each field to be changed, upload supporting proof, pay the fee. Where physical proof isn't e-uploaded, it must reach Protean's Pune processing unit within **15 days** of the online application.

**TAN correction (current)**: a parallel workflow via the Protean (NSDL) portal — select fields to update, submit with required documents (TAN allotment proof, PAN, address/identity proof), receive an acknowledgement number. **Processing time: 10-15 working days** after submission and document verification.

`REQUIRES VERIFICATION`: the exact current correction/change fee amounts; whether a correction application affects the underlying PAN-Aadhaar-linkage operative status; the complete correctable-field list for TAN.

## Dependencies on Other Procedures

- **Every ITR-filing procedure** (`../itr_1_2_3_4.md`, `../itr_5.md`, `../itr_6.md`, `../itr_7.md`) — an inoperative PAN blocks filing entirely, a foundational prerequisite check.
- **Every TDS-deductor procedure** (`../../tds_tcs/tds_deductor_compliance.md` and the entire 194-series/393-consolidated family) — TAN is the deductor's own identification number; an inoperative deductee PAN triggers the higher-rate withholding mechanism.
- **PAN-Aadhaar Declarations (15G/15H/27C)** (`../../tds_tcs/pan_aadhaar_declarations_15g_15h_27c.md`) — a distinct, narrower procedure about specific non-deduction *declarations*, not PAN/TAN application/allotment itself; cross-referenced, not duplicated.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any PAN reactivation dispute or delay beyond the stated 30-working-day window.
- NRI/foreign-entity PAN application nuances (Form 49AA).
- Any situation where an inoperative PAN has already caused a downstream compliance failure (blocked ITR filing, frozen bank account, incorrectly-applied higher TDS rate).

## Sources

See `../../01_raw_sources/income_tax/pan_tan_aadhaar_identification/SOURCES.md` (26 sources: 8 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The PAN/TAN application and mandatory-quoting framework, and the PAN-Aadhaar inoperative-status consequences, are well-corroborated across multiple independent sources including a government-authorized-registrar-adjacent source (Protean/NSDL). The Section 262 new-Act mapping is single-sourced and only generally framed. **⚠️ Expanded 2026-09-16**: the correction/change-request workflow for both PAN and TAN is now documented, well-corroborated across the government services portal and Protean. No official incometaxindia.gov.in bare-Act page was independently fetched (direct WebFetch returned HTTP 403). No conflict logged.

## Open Questions

1. **Section 262's status as the confirmed new-Act successor to Sections 139A/139AA** — single-sourced, only generally framed; the single highest-priority item in this file.
2. The exact current PAN/TAN application/correction fee amounts.
3. NRI/foreign-entity PAN application nuances (Form 49AA).
4. Whether a new CBDT circular has extended or modified the PAN-Aadhaar linking deadline since this research date — requires periodic re-verification.
6. **New (2026-09-16)**: whether a correction application affects PAN-Aadhaar-linkage operative status; the complete correctable-field list for TAN.
5. The exact new PAN/TAN-related form numbers (93/94/95/96/134/135) for post-1-April-2026 applications — single-sourced, not cross-verified.
