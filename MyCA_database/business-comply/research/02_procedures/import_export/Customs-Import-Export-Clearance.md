# Customs Compliance — Import / Export Clearance

Built from `../../02_extracted_knowledge/import_export/customs_import_export_clearance.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`.

## Procedure Metadata
- **Procedure ID:** PROC-CUSTOMS-001 (converts existing NOT STARTED placeholder)
- **Procedure name:** Customs Compliance — Import/Export Clearance
- **Compliance category:** Import/Export / Customs
- **Authority:** CBIC / Customs (ICEGATE); DGFT for IEC

## Applicability
- **Applicable entity types:** Any person importing/exporting goods.
- **Applicability conditions:** Physical import into / export from India; distinct from IEC registration (`PROC-IEC-001`) and GST export compliance.
- **Trigger conditions:** Each consignment.
- **Thresholds:** None identified.
- **State/port-specific:** Port procedures vary; not researched.
- **Special cases:** ACP/RMS facilitation; warehousing; courier/postal/baggage (not researched).

## Legal Basis
Customs Act 1962 ss.17, 46, 47, 48, 50, 111, 112, 114, 114AA, 117; Customs Tariff Act 1975.

## Who Must Perform It
Importer/exporter or licensed customs broker.

## Frequency
Per consignment.

## Deadline
BoE timing `REQUIRES VERIFICATION` (conflict: `../../05_conflicts_and_review/conflicts/customs_bill_of_entry_filing_time.md`); clearance within 30 days of unloading (s.48).

## Prerequisites
IEC; ICEGATE registration; AD code (exports); designated bank account for drawback (if claiming).

## Required Information
Consignee/consignor, goods description, HS classification, value, quantity, origin, port, transport details.

## Required Documents
Invoice, packing list, bill of lading/AWB, other prescribed documents; licences/NOCs for restricted goods.

## Step-by-Step Procedure
### Import
1. Confirm IEC and ICEGATE registration.
2. Assemble documents.
3. File Bill of Entry (home consumption or warehousing) — verify timing.
4. Self-assess classification/value/duty (s.17).
5. Pay duty within the time allowed (verify).
6. Present goods for examination if selected.
7. Obtain out-of-charge; take delivery within 30 days of unloading (s.48).
### Export
1. Confirm IEC, AD code, bank-account registration.
2. File Shipping Bill / Bill of Export with truth declaration.
3. Present goods; Shipping Bill number issued.
4. Retain documents; claim drawback/GST benefits through their own procedures.

## Official Portal
ICEGATE (https://www.icegate.gov.in — named in sources; not opened); Compliance Information Portal https://cip.icegate.gov.in.

## Payment
Customs duty via authorised bank/treasury (mechanics not researched).

## Verification
BoE/SB status on ICEGATE; out-of-charge order; Shipping Bill number.

## Records / Acknowledgement
BoE, SB, invoices, packing lists, transport documents, duty challans — retention period not researched.

## Exceptions
ACP self-assessment clearance; extension of 30-day window; perishable/hazardous goods sale rules.

## Amendments / Corrections
Shipping Bill amendment via officer permission (older DGFT text); BoE amendment not researched.

## Penalties / Consequences
Late-presentation charges; sale of uncleared goods; confiscation/penalty for misdeclaration; s.117 up to ₹1 lakh (secondary). Other amounts unverified.

## Common Errors
Wrong classification/value; missing IEC/AD code; missing NOCs; delayed clearance.

## Professional Escalation
Customs broker/counsel for valuation, classification, seizure, show-cause notices.

## Sources
Tier 2: Chennai Customs, DGFT CIEP. Tier 3 reproductions of ss.46/48/50. Tier 4–5 commentary. CBIC not opened.

## Verification Status
- **Confidence:** PARTIALLY VERIFIED.
- **Open questions:** see extracted file.

## Last Verified
2026-09-20.

## MyCA Extensions
**Data mapping:** `imports_goods`, `exports_goods`, `iec_status`, `ad_code_status`. **Applicability level:** conditional, transaction-level. **Gaps:** see extracted-file profile-gap table.

## RULE-EXTRACTION CANDIDATES
See extracted file (INPUTS / CONDITIONS / OUTPUTS). No deadline/penalty rule extractable until the conflict is resolved.
