# 04_rules/ — Machine-Readable Rules and Obligations

Status: **Batches 1–5 complete — 93 procedure records.** Batch 1: 9 MCA/LLP procedures plus the GST worked example. Batches 2–4 (2026-09-23): 34 further procedures across identity, payroll, labour, Professional Tax and TDS; MCA/LLP event filings; and import-export, trademarks, FSSAI and the GST LUT. Batch 5 (2026-09-27): 49 procedures — the remaining T1 queue (GST annual/refund/temporary registration, accounting, DPIIT/MSME, trade licence, entity formation and closure, MCA transactional approvals, CSR, adjudication, non-resident TDS, FEMA, customs/RCMC, international tax, non-profit, industry licences, FCRA) plus five T2 GST procedures. See `../../docs/architecture/KNOWLEDGE_ENGINE_ARCHITECTURE.md` (design) and `../../docs/architecture/EXTRACTION_AUDIT.md` (readiness audit, §10.1 conversion order).

## Layout

```
04_rules/
  _shared/
    fact_registry.json        278 facts — every user/business/context input a rule may read
    evidence_registry.json    84 document/evidence types
    predicates.json           reusable named conditions (PRED-COMPANY, PRED-SMALL-COMPANY)
  mca/               PROC-AUDIT-001, PROC-ENTFORM-004, PROC-ENTFORM-006, PROC-MCA-001, PROC-MCA-002, PROC-MCA-003, PROC-MCA-004, PROC-MCA-005, PROC-MCA-006, PROC-MCA-008, PROC-MCA-009, PROC-MCA-010, PROC-MCA-011, PROC-MCA-012, PROC-MCA-013, PROC-MCA-014, PROC-MCA-015, PROC-MCA-017, PROC-MCA-018, PROC-MCA-019, PROC-MCA-022, PROC-MCA-023, PROC-MCA-025, PROC-MCA-026, PROC-MCA-027, PROC-MCA-028
  llp/               PROC-AUDIT-002, PROC-ENTFORM-003, PROC-LLP-001, PROC-LLP-002, PROC-LLP-003
  gst/               PROC-GST-003, PROC-GST-004, PROC-GST-005, PROC-GST-006, PROC-GST-008, PROC-GST-017, PROC-GST-019, PROC-GST-023, PROC-GST-026, PROC-GST-050
  income_tax/        PROC-ITAX-016, PROC-ITAX-025, PROC-ITAX-028, PROC-ITAX-040, PROC-NONPROFIT-001, PROC-NONPROFIT-002, PROC-PAN-001
  tds_tcs/           PROC-TDS-003, PROC-TDS-006
  accounting/        PROC-ACCT-001, PROC-ACCT-002
  payroll/           PROC-EPFO-001, PROC-EPFO-002, PROC-ESIC-001, PROC-ESIC-002
  professional_tax/  PROC-PT-001, PROC-PT-002
  labour/            PROC-LWF-001, PROC-SE-001
  state_compliance/  PROC-TL-001
  import_export/     PROC-CUSTOMS-001, PROC-IEC-001, PROC-IEC-002, PROC-RCMC-001, PROC-RCMC-002
  industry_specific/ PROC-BIS-001, PROC-DL-001, PROC-FSSAI-001, PROC-FSSAI-002, PROC-LM-001, PROC-PCB-001, PROC-PCB-002
  rbi_fema/          PROC-ENTFORM-013, PROC-RBIFEMA-001, PROC-RBIFEMA-002, PROC-RBIFEMA-003
  other/             PROC-CLOSURE-002, PROC-CLOSURE-003, PROC-CLOSURE-004, PROC-CLOSURE-005, PROC-DPIIT-001, PROC-ENTFORM-002, PROC-ENTFORM-008, PROC-ENTFORM-009, PROC-ENTFORM-011, PROC-ENTFORM-012, PROC-FCRA-001, PROC-FCRA-002, PROC-MSME-001, PROC-TM-001, PROC-TM-002, PROC-UDYAM-001
```

One file per procedure, conforming to `../../data/schemas/rule_record_schema.json`. Shared items are defined once and referenced by id, so a statutory definition cannot drift between records.

## Tooling

```
node tools/rules/validate.js                      # integrity + safety + numeric provenance
node tools/rules/query.js tools/rules/fixtures/<f>.json [--json]
```

`validate.js` must exit clean before a batch is considered done. It enforces:

- **referential integrity** — every fact, obligation, predicate, calculation, evidence type, caveat, conflict slug and source file/section referenced actually exists;
- **safety invariants** — no rule may be `VERIFIED_PRIMARY`; `PROFESSIONAL_REVIEW` implies `professional_review_required`; `REQUIRES_VERIFICATION` implies a caveat or conflict reference; penalty amounts require provenance;
- **numeric provenance** — every legal figure (threshold, amount, percentage, day/month count, date, member count) carries a `prov` id whose `literal` is found verbatim in the cited section of the cited research file, and for `compare: "numeric"` parses back to the stored value (₹, lakh/crore, %, durations and dates are all parsed).

`query.js` is a **reference harness, not the production engine** — it exists to prove the dataset is deterministically queryable and to regression-test conversions. It contains no thresholds, dates or amounts of its own.

## Confidence mapping (applied, not assumed)

Decided per rule from what `SOURCES.md` records about source access — **never upgraded during extraction**:

| Evidence in the research layer | Canonical tier |
|---|---|
| Figure the source itself flags (`REQUIRES VERIFICATION`, single-sourced, carried-forward, CONFLICTING) | `REQUIRES_VERIFICATION` |
| Determination marked PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM OFFICIAL RECORDS / CA-ONLY | `PROFESSIONAL_REVIEW` |
| Governing primary/official text recorded as **OPENED** and labelled PRIMARY/OFFICIAL | `SUPPORTED_PRIMARY` |
| Everything else (convergent secondary; official text cited but not fetched) | `SECONDARY_SUPPORTED` |
| — | `VERIFIED_PRIMARY` is **never** assigned; no procedure has been through a verification pass |

**Batch 1 finding:** all six MCA `SOURCES.md` files state that direct fetches of official MCA text were not attempted, so "SUPPORTED" there maps to `SECONDARY_SUPPORTED`, not `SUPPORTED_PRIMARY`. Only the LLP audit record reaches `SUPPORTED_PRIMARY` (bare Act/Rules mirror opened).

## Conversion checklist (applied to every record)

1. Read the procedure file, then the extracted-knowledge file, then Data Source Mapping / MyCA Applicability Connection, then explicit rule blocks, then deadline/frequency sections (Dialect A) or prose trigger sections (Dialect B), then `SOURCES.md`, then conflicts.
2. Encode only what the source states. Nothing is inferred to fill a gap.
3. Set confidence from the mapping above; never upgrade.
4. Give every figure a provenance entry and let the validator prove it.
5. Preserve `REQUIRES VERIFICATION` flags, open questions and conflicts as `caveats` / `conflict_refs`; route professional-judgment items to review.
6. Record anything deliberately left out in `not_converted[]` — nothing is silently dropped.

## Conversion status

| Procedure | File | Dialect | Rules | Obligations | Status |
|---|---|---|---|---|---|
| PROC-MCA-001 AOC-4 (incl. XBRL, CFS) | `mca/PROC-MCA-001.json` | B | 1 | 2 | **EXTRACTED** |
| PROC-MCA-002 MGT-7 / MGT-7A | `mca/PROC-MCA-002.json` | B | 1 | 1 | **EXTRACTED** |
| PROC-MCA-003 Auditor ADT-1 / ADT-3 | `mca/PROC-MCA-003.json` | B | 6 | 7 | **EXTRACTED** |
| PROC-MCA-004 DIR-3 KYC | `mca/PROC-MCA-004.json` | B | 1 | 3 | **EXTRACTED** |
| PROC-MCA-018 SPICe+ incorporation | `mca/PROC-MCA-018.json` | B | 4 | 6 | **EXTRACTED** |
| PROC-MCA-019 INC-20A | `mca/PROC-MCA-019.json` | B | 2 | 2 | **EXTRACTED** |
| PROC-LLP-001 LLP Form 8 | `llp/PROC-LLP-001.json` | A | 2 | 2 | **EXTRACTED** |
| PROC-LLP-002 LLP Form 11 | `llp/PROC-LLP-002.json` | A | 3 | 2 | **EXTRACTED** |
| PROC-AUDIT-002 LLP Audit | `llp/PROC-AUDIT-002.json` | A | 4 | 4 | **EXTRACTED** |
| PROC-GST-004 GSTR-3B | `gst/PROC-GST-004.json` | A | 1 | 2 | **EXTRACTED** (migrated to 1.1.0) |
| PROC-ENTFORM-002 Partnership Firm Registration (Registrar of Firms) | `other/PROC-ENTFORM-002.json` | A | 2 | 2 | **EXTRACTED** (Batch 2) |
| PROC-EPFO-001 EPF Registration, Applicability & Employer/Employee Contribution Compliance | `payroll/PROC-EPFO-001.json` | B | 3 | 3 | **EXTRACTED** (Batch 2) |
| PROC-EPFO-002 EPF Monthly ECR Filing, Payment, UAN & Contribution Reconciliation | `payroll/PROC-EPFO-002.json` | A | 2 | 2 | **EXTRACTED** (Batch 2) |
| PROC-ESIC-001 ESIC Registration, Applicability & Employer/Employee Contribution Compliance | `payroll/PROC-ESIC-001.json` | B | 2 | 2 | **EXTRACTED** (Batch 2) |
| PROC-ESIC-002 ESIC Monthly Contribution Filing, Payment & Employee Data Compliance | `payroll/PROC-ESIC-002.json` | A | 1 | 1 | **EXTRACTED** (Batch 2) |
| PROC-LWF-001 Labour Welfare Fund — Applicability, Registration, Contributions & Returns | `labour/PROC-LWF-001.json` | B | 7 | 10 | **EXTRACTED** (Batch 2 · conflict ref) |
| PROC-PAN-001 PAN, TAN, Aadhaar & Core Taxpayer Identification Compliance | `income_tax/PROC-PAN-001.json` | B | 5 | 5 | **EXTRACTED** (Batch 2) |
| PROC-PT-001 Professional Tax Registration & Enrollment | `professional_tax/PROC-PT-001.json` | B | 3 | 3 | **EXTRACTED** (Batch 2) |
| PROC-PT-002 Professional Tax Deduction, Periodic Returns & Payment | `professional_tax/PROC-PT-002.json` | B | 6 | 7 | **EXTRACTED** (Batch 2) |
| PROC-SE-001 Shops & Establishments Registration, Renewals & State-Level Compliance | `labour/PROC-SE-001.json` | B | 8 | 9 | **EXTRACTED** (Batch 2 · conflict ref) |
| PROC-TDS-003 TDS — Deductor Compliance | `tds_tcs/PROC-TDS-003.json` | A | 2 | 3 | **EXTRACTED** (Batch 2) |
| PROC-UDYAM-001 Udyam Registration | `other/PROC-UDYAM-001.json` | A | 1 | 1 | **EXTRACTED** (Batch 2) |
| PROC-AUDIT-001 Statutory Audit (Companies Act 2013) | `mca/PROC-AUDIT-001.json` | A | 1 | 1 | **EXTRACTED** (Batch 3) |
| PROC-LLP-003 LLP Form 24 — Strike-off of Defunct LLP | `llp/PROC-LLP-003.json` | A | 1 | 1 | **EXTRACTED** (Batch 3) |
| PROC-MCA-005 Company Strike-Off / Removal of Name (STK-2) | `mca/PROC-MCA-005.json` | A | 2 | 2 | **EXTRACTED** (Batch 3) |
| PROC-MCA-006 Creation, Modification & Satisfaction of Charges (CHG Forms) | `mca/PROC-MCA-006.json` | A | 2 | 3 | **EXTRACTED** (Batch 3 · conflict ref) |
| PROC-MCA-008 Appointment, Resignation & Changes in Directors / KMP | `mca/PROC-MCA-008.json` | A | 3 | 3 | **EXTRACTED** (Batch 3) |
| PROC-MCA-009 Registered Office Change (INC-22 and Escalation Tiers) | `mca/PROC-MCA-009.json` | A | 3 | 3 | **EXTRACTED** (Batch 3) |
| PROC-MCA-010 Company Name Change (RUN / MGT-14 / INC-24) | `mca/PROC-MCA-010.json` | A | 2 | 6 | **EXTRACTED** (Batch 3) |
| PROC-MCA-011 MOA/AOA Alteration (Objects Clause & Articles) | `mca/PROC-MCA-011.json` | A | 2 | 2 | **EXTRACTED** (Batch 3) |
| PROC-MCA-012 Increase/Alteration of Share Capital (Form SH-7) | `mca/PROC-MCA-012.json` | A | 1 | 1 | **EXTRACTED** (Batch 3) |
| PROC-MCA-013 Share Allotment, Private Placement & Related PAS Filings | `mca/PROC-MCA-013.json` | A | 5 | 7 | **EXTRACTED** (Batch 3 · conflict ref) |
| PROC-MCA-014 Significant Beneficial Ownership (SBO) — BEN-1/BEN-2/BEN-3/BEN-4 | `mca/PROC-MCA-014.json` | A | 2 | 2 | **EXTRACTED** (Batch 3 · conflict ref) |
| PROC-MCA-015 Board Meetings, General Meetings, Notices, Quorum & Minutes | `mca/PROC-MCA-015.json` | A | 5 | 5 | **EXTRACTED** (Batch 3) |
| PROC-MCA-017 Acceptance of Deposits / Exempt Deposits & DPT Compliance | `mca/PROC-MCA-017.json` | A | 1 | 2 | **EXTRACTED** (Batch 3) |
| PROC-MCA-026 Share Transfer / Transmission Compliance | `mca/PROC-MCA-026.json` | A | 2 | 2 | **EXTRACTED** (Batch 3) |
| PROC-MCA-027 DSC / MCA e-Filing Prerequisites | `mca/PROC-MCA-027.json` | A | 1 | 1 | **EXTRACTED** (Batch 3 · conflict ref) |
| PROC-FSSAI-001 FSSAI Registration / Licence | `industry_specific/PROC-FSSAI-001.json` | A | 1 | 1 | **EXTRACTED** (Batch 4 · conflict ref) |
| PROC-FSSAI-002 FSSAI Registration / Licence Renewal | `industry_specific/PROC-FSSAI-002.json` | A | 1 | 3 | **EXTRACTED** (Batch 4) |
| PROC-GST-026 Letter of Undertaking (LUT, Form GST RFD-11) | `gst/PROC-GST-026.json` | A | 1 | 2 | **EXTRACTED** (Batch 4 · conflict ref) |
| PROC-IEC-001 Importer-Exporter Code (IEC) Application | `import_export/PROC-IEC-001.json` | A | 2 | 1 | **EXTRACTED** (Batch 4) |
| PROC-IEC-002 IEC Annual Profile Update / Confirmation and Modification | `import_export/PROC-IEC-002.json` | A | 3 | 3 | **EXTRACTED** (Batch 4) |
| PROC-TM-001 Trademark Registration Application | `other/PROC-TM-001.json` | A | 2 | 2 | **EXTRACTED** (Batch 4) |
| PROC-TM-002 Trademark Renewal and Restoration | `other/PROC-TM-002.json` | A | 1 | 3 | **EXTRACTED** (Batch 4) |
| PROC-ACCT-001 Books of Account Maintenance (Companies Act s.128) | `accounting/PROC-ACCT-001.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-ACCT-002 Financial Statement Preparation (Schedule III / AS / Ind AS) | `accounting/PROC-ACCT-002.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-BIS-001 BIS Certification (ISI Mark / CRS) | `industry_specific/PROC-BIS-001.json` | A | 2 | 2 | **EXTRACTED** (Batch 5) |
| PROC-CLOSURE-002 Partnership Firm Dissolution | `other/PROC-CLOSURE-002.json` | A | 1 | 2 | **EXTRACTED** (Batch 5) |
| PROC-CLOSURE-003 HUF Partition (Section 171 Recognition) | `other/PROC-CLOSURE-003.json` | A | 2 | 2 | **EXTRACTED** (Batch 5) |
| PROC-CLOSURE-004 Society Dissolution (Societies Registration Act 1860) | `other/PROC-CLOSURE-004.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-CLOSURE-005 Cooperative Society Winding-up (Multi-State) | `other/PROC-CLOSURE-005.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-CUSTOMS-001 Customs Compliance — Import/Export Clearance | `import_export/PROC-CUSTOMS-001.json` | A | 2 | 3 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-DL-001 Drug Licence (Sale of Drugs) | `industry_specific/PROC-DL-001.json` | A | 2 | 3 | **EXTRACTED** (Batch 5) |
| PROC-DPIIT-001 Startup India / DPIIT Recognition | `other/PROC-DPIIT-001.json` | A | 3 | 2 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-ENTFORM-003 LLP Incorporation (RUN-LLP / FiLLiP / Form 3) | `llp/PROC-ENTFORM-003.json` | A | 2 | 3 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-004 One Person Company (OPC) Incorporation | `mca/PROC-ENTFORM-004.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-006 Public Limited Company Incorporation | `mca/PROC-ENTFORM-006.json` | A | 2 | 2 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-008 HUF Creation (Deed + PAN) | `other/PROC-ENTFORM-008.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-009 Private Trust Registration | `other/PROC-ENTFORM-009.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-011 Society Registration (Societies Registration Act 1860) | `other/PROC-ENTFORM-011.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-012 Cooperative Society Registration (Multi-State) | `other/PROC-ENTFORM-012.json` | A | 1 | 2 | **EXTRACTED** (Batch 5) |
| PROC-ENTFORM-013 Foreign Company Office Registration (Branch/Liaison/Project Office) | `rbi_fema/PROC-ENTFORM-013.json` | A | 6 | 8 | **EXTRACTED** (Batch 5) |
| PROC-FCRA-001 FCRA Registration / Prior Permission | `other/PROC-FCRA-001.json` | A | 4 | 4 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-FCRA-002 FCRA Annual Return (Form FC-4) | `other/PROC-FCRA-002.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-GST-003 GST Registration Cancellation and Revocation | `gst/PROC-GST-003.json` | A | 5 | 5 | **EXTRACTED** (Batch 5 · T2) |
| PROC-GST-005 GSTR-1 — Details of Outward Supplies | `gst/PROC-GST-005.json` | A | 1 | 2 | **EXTRACTED** (Batch 5 · T2) |
| PROC-GST-006 GSTR-9 — Annual Return | `gst/PROC-GST-006.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · T2 · conflict ref) |
| PROC-GST-008 GSTR-9C — Reconciliation Statement | `gst/PROC-GST-008.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-GST-017 GSTR-10 — Final Return | `gst/PROC-GST-017.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · T2 · conflict ref) |
| PROC-GST-019 CMP-08 — Statement for Payment of Self-Assessed Tax (Composition) | `gst/PROC-GST-019.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · T2) |
| PROC-GST-023 GST Refunds — Application and Processing Workflow | `gst/PROC-GST-023.json` | B | 5 | 5 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-GST-050 GST Registration of Casual Taxable Person & Non-Resident Taxable Person | `gst/PROC-GST-050.json` | B | 2 | 2 | **EXTRACTED** (Batch 5) |
| PROC-ITAX-016 International Taxation, DTAA, Transfer Pricing & Foreign Transactions | `income_tax/PROC-ITAX-016.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-ITAX-025 Equalisation Levy & Digital Transactions (Current Status: Repealed) | `income_tax/PROC-ITAX-025.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-ITAX-028 Foreign Assets/Income, Schedule FA & Foreign Tax Credit (Form 67/Form 44) | `income_tax/PROC-ITAX-028.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-ITAX-040 Startup Tax Holiday — Section 80-IAC / Section 140 | `income_tax/PROC-ITAX-040.json` | A | 1 | 1 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-LM-001 Legal Metrology Registration / Compliance (Packaged Commodities) | `industry_specific/PROC-LM-001.json` | A | 2 | 2 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-MCA-022 Related Party Transactions — Section 188 & AOC-2 | `mca/PROC-MCA-022.json` | A | 3 | 4 | **EXTRACTED** (Batch 5) |
| PROC-MCA-023 Loans, Guarantees, Securities & Investments by Company — Section 185/186 (with s.180 borrowing powers) | `mca/PROC-MCA-023.json` | A | 5 | 6 | **EXTRACTED** (Batch 5) |
| PROC-MCA-025 Corporate Social Responsibility (CSR) — Section 135 | `mca/PROC-MCA-025.json` | A | 1 | 4 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-MCA-028 MCA Penalty Adjudication & Show-Cause Notice Response (Section 454) | `mca/PROC-MCA-028.json` | A | 1 | 4 | **EXTRACTED** (Batch 5) |
| PROC-MSME-001 MSME Delayed Payment / Samadhaan | `other/PROC-MSME-001.json` | A | 3 | 3 | **EXTRACTED** (Batch 5) |
| PROC-NONPROFIT-001 Section 12A/12AB Registration (now Section 332 RNPO Registration) | `income_tax/PROC-NONPROFIT-001.json` | A | 3 | 3 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-NONPROFIT-002 Section 80G Approval (s.354 under the 2025 Act) and Donation Reporting | `income_tax/PROC-NONPROFIT-002.json` | A | 3 | 5 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-PCB-001 Pollution Control Board — Consent to Establish (CTE) | `industry_specific/PROC-PCB-001.json` | A | 2 | 2 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-PCB-002 Pollution Control Board — Consent to Operate (CTO) | `industry_specific/PROC-PCB-002.json` | A | 2 | 2 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-RBIFEMA-001 Foreign Office Closure (Branch/Liaison/Project Office) | `rbi_fema/PROC-RBIFEMA-001.json` | A | 1 | 1 | **EXTRACTED** (Batch 5) |
| PROC-RBIFEMA-002 Foreign Direct Investment (FDI) Reporting (FC-GPR / FC-TRS / FLA) | `rbi_fema/PROC-RBIFEMA-002.json` | A | 4 | 4 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-RBIFEMA-003 Overseas Direct Investment (ODI) Reporting | `rbi_fema/PROC-RBIFEMA-003.json` | A | 5 | 6 | **EXTRACTED** (Batch 5) |
| PROC-RCMC-001 Registration-cum-Membership Certificate (RCMC) Application | `import_export/PROC-RCMC-001.json` | A | 2 | 3 | **EXTRACTED** (Batch 5) |
| PROC-RCMC-002 RCMC Renewal | `import_export/PROC-RCMC-002.json` | A | 1 | 2 | **EXTRACTED** (Batch 5) |
| PROC-TDS-006 TDS on Non-Resident Payments & Section 195 Compliance (Forms 145/146) | `tds_tcs/PROC-TDS-006.json` | A | 5 | 5 | **EXTRACTED** (Batch 5 · conflict ref) |
| PROC-TL-001 Municipal Trade Licence | `state_compliance/PROC-TL-001.json` | A | 2 | 2 | **EXTRACTED** (Batch 5) |

`EXTRACTED` = emitted and machine-validated. `REVIEWED` is set only after a human re-reads the source against the record (pipeline stage 4) — **not yet done for any record**.

## Conflicts logged during Batch 1

Extraction surfaced three discrepancies that already existed in the research layer. Each is logged under `../05_conflicts_and_review/conflicts/`; none was resolved, and no procedure or extracted-knowledge file was edited.

- `llp_audit_threshold_and_or_reading` — Rule 24(8)'s literal "OR" exemption vs the practitioner "either limit exceeded" reading. They agree when both limits are exceeded and when neither is; they diverge when exactly one is. The dataset decides the agreed cases and routes the divergent case to review.
- `dir3_kyc_change_of_particulars_form` — the procedure's two research passes name different forms for a mid-cycle KYC change. The 30-day deadline is agreed; the form is left unselected.
- `llp_form_8_late_filing_consequence` — uncapped ₹100/day additional fee (secondary) vs the capped s.34(5) penalty (bare-Act mirror). Both are recorded; they are never summed.

## Batches 2–4 (2026-09-23) — notes

- **Batch labels** (in each record's `extraction.batch`): `BATCH-02-IDENTITY-PAYROLL`, `BATCH-03-MCA-LLP-EVENTS`, `BATCH-04-TRADE-IP-SECTOR`.
- **Conflicts referenced, never resolved** (all pre-existing files under `../05_conflicts_and_review/conflicts/`):
  - `pas3_private_placement_filing_period_15_vs_30_days` — the research's retained 15-day working value is used and flagged.
  - `charges_registration_extension_300_vs_120_days`, `sbo_amendment_rules_2024_date`, `mca_dsc_class_requirement`, `lut_approval_instant_vs_3_working_days` — referenced with caveats.
  - `fssai_registration_licence_thresholds_2026` — tier thresholds deliberately **not** encoded.
  - `chandigarh_lwf_rate_and_cycle` — routed to review ("do not encode").
  - `gujarat_shops_establishments_renewal_validity` (RESOLVED) — Gujarat encoded per the resolution.
- **Inconsistencies inside single research files** (no conflict file exists; carried as `REQUIRES_VERIFICATION` caveats, not resolved):
  - PROC-MCA-009 — the INC-22 notice period is 30 days in the tier material but 15 days in the s.12 reproduction, so the deadline is left unresolved.
  - PROC-SE-001 — working hours are confirmed for 3 states in the extracted file but 4 in the procedure's gap list, so working hours are not converted.
  - PROC-MCA-014 — s.90 penalties are stated in the extracted file but "not verified" in the expansion.
- **Additive schema changes:**
  - `obligation_schema.json` — `responsible_party.party` and `penalties.applies_to` gain `business`.
  - `evidence_schema.json` — `provided_by` gains `business`.
  - `business_profile_schema.json` — 67 nullable paths tagged `new_field`, each with `introduced_by`.
- **Validator/schema divergences** (pre-existing, not fixed):
  - `validate.js` and every record use slug strings for `procedure.conflict_refs`, but `procedure_schema.json` declares `conflictReference` objects.
  - `validate.js` accepts `structural: true` on count leaves (PROC-MCA-004), but `condition_tree_schema.json` does not declare it.
  - The obligation `frequency` enum has no half-yearly value, so half-yearly cycles are encoded as two ANNUAL obligations (PROC-LWF-001, including Kerala's 30 June / 31 December cycle).
- **Not converted, with reasons:** each record's `not_converted[]`. Procedure-level skips are listed in the batch report.

## Batch 5 (2026-09-27) — notes

- **Batch labels:** `BATCH-05-T1-COMPLETION` (44 records) and `BATCH-05-T2-GST` (5 records) — 114 rules, 134 obligations, 15 calculations.
- **Skipped:** PROC-CLOSURE-001 (Business Closure — Exit Checklist). It orchestrates exits that are already separate procedures (GST cancellation/GSTR-10, strike-off, dissolution), and several of its exits are unresearched, so encoding it would duplicate rules. PROC-ENTFORM-001 remains skipped for the same reason (Batch 2 report).
- **Conflicts referenced, never resolved** (pre-existing files under `../05_conflicts_and_review/conflicts/`; no new conflict files were created):
  - `cpcb_pollution_index_category_bands` — PROC-PCB-001, PROC-PCB-002
  - `csr_pending_bills_threshold_proposals` — PROC-MCA-025
  - `customs_bill_of_entry_filing_time` — PROC-CUSTOMS-001
  - `dpiit_startup_definition_and_80iac_conditions` — PROC-DPIIT-001, PROC-ITAX-040
  - `fcra_form_numbers_and_eligibility_figures` — PROC-FCRA-001, PROC-FCRA-002
  - `fdi_late_submission_fee_formula` — PROC-RBIFEMA-002
  - `form_145_146_rule_number_and_exemption_list` — PROC-TDS-006
  - `gst_excess_cash_ledger_refund_limitation` — PROC-GST-023
  - `gstr_10_late_fee_cap_and_composition_exemption` — PROC-GST-017
  - `gstr_9_late_fee_cap_above_20cr` — PROC-GST-006, PROC-GST-008
  - `legal_metrology_ecommerce_country_of_origin_date` — PROC-LM-001
  - `section_140_startup_turnover_limit_100_vs_300_crore` — PROC-ITAX-040
  - `section_332_registration_form_numbers_and_timelines` — PROC-NONPROFIT-001, PROC-NONPROFIT-002
- **Inconsistencies inside single research files** (no conflict file exists; carried as `CONFLICT` caveats with `REQUIRES_VERIFICATION` confidence, not resolved):
  - PROC-ITAX-016 — Form 3CEB is "generally" due 30 November following the FY end, but one source cites 31 October in some contexts (possibly an audit-linked distinction) — unreconciled in the research; no conflict file logged.
  - PROC-MCA-022 — The research file is internally inconsistent on the shareholder resolution type: the original section says "Shareholder ordinary resolution"; the 2026-09-20 expansion (CAIRR s.188 reproduction) says "special resolution". Not resolved here — confirm the current s.188(1) text before passing the resolution.
  - PROC-MCA-022 — The research file is internally inconsistent on ordinary-course + arm's-length transactions: the original section says Board approval is still always required ("The exemption removes the shareholder-approval layer, not the board-approval layer"); the 2026-09-20 expansion says such transactions are "outside s.188(1) approval requirements". Not resolved here.
- **Deliberately not encoded** (per the research or conflict handling notes): FEMA late-submission-fee formula; customs Bill of Entry deadline; Legal Metrology penalty amounts and e-commerce country-of-origin date; FCRA first-registration spend figure; GSTR-10 late-fee cap; GSTR-9 cap above ₹20 crore; the GSTR-9 blocking of GSTR-3B claim; pending CSR / FCRA / company-law Bills; s.80-IAC conditions (PROC-ITAX-040); the repealed Equalisation Levy as a current obligation.
- **Additive schema changes:**
  - `business_profile_schema.json` — 117 entity-level nullable paths tagged `new_field` with `introduced_by`, plus 4 registration-item fields (`current_period_start_date`, `cancellation_type`, `cancellation_order_date`, `cancellation_effective_date`).
  - `fact_registry.json` / `evidence_registry.json` — now 278 facts and 84 evidence types.
- **Schema limits met in this batch** (worked around, not changed):
  - No USD unit — FEMA office thresholds (PROC-ENTFORM-013) are carried as text.
  - No division operator — ratios are runtime inputs (PROC-GST-023 Rule 89 formulas; PROC-GST-017 capital-goods reversal).
  - No area (sq m) unit — drug-licence premises areas (PROC-DL-001) are in a caveat.
  - No working-day offsets — the 7-working-day GST REG-18 reply is stated, not computed.
  - No per-transaction / per-payee instance scope — PROC-TDS-006, PROC-CUSTOMS-001, PROC-MCA-022 and PROC-MCA-023 describe one event at a time through event facts.
  - The shared registration `status` enum does not fit the FCRA route, so FCRA status is stored as the registration item's `category`.
- **Pre-existing divergences still open:** string `procedure.conflict_refs` vs the schema's object form; `structural: true` on PROC-MCA-004 count leaves; no half-yearly frequency.
