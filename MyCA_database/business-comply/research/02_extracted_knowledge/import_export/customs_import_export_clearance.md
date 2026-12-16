# Customs Compliance — Import / Export Clearance — Extracted Knowledge

Sources: `../../01_raw_sources/import_export/customs_import_export_clearance/SOURCES.md` (cited as [#]). Procedure `PROC-CUSTOMS-001`. Confidence: **PARTIALLY VERIFIED** (statutory sections opened via reproductions; CBIC not opened; penalties/valuation/drawback not researched).

## Scope boundary (importer/exporter registration vs transaction)
| Layer | What | Where |
|---|---|---|
| Registration (once) | PAN → IEC (DGFT) → bank AD Code → ICEGATE registration | `PROC-IEC-001`; dependency only here |
| Transaction (each consignment) | Bill of Entry / Shipping Bill, self-assessment, duty payment, examination, out-of-charge | this procedure |
| GST overlay | IGST on import, LUT/zero-rating on export | `PROC-GST-026`, `PROC-GST-046` |
| Not researched | Customs Tariff/classification, valuation rules, drawback, warehousing, refunds, appeals, EOU/SEZ/AEO, courier/postal/baggage | gaps |

## Legal basis
Customs Act 1962: s.17 self-assessment [5]; s.46 Bill of Entry [1]; s.47 clearance on duty payment [4]; s.48 30-day clearance [3]; s.50 Shipping Bill [2]; ss.111/112/114/114AA/117 confiscation/penalty [9]. Customs Tariff Act 1975 (classification) and s.14 (valuation) [6].

## Applicability
Any person importing goods into, or exporting goods from, India (all entity types). IEC required [6] (DGFT exemptions — see `PROC-IEC-001`). Applies per consignment.

## Registration / status dependencies [6][7][8]
IEC (PAN-based) → EDI system receives IEC from DGFT → ICEGATE registration → bank AD Code registered at port(s) for exports (secondary) → exporter's designated-bank current account registered for drawback credit [7]. A customs broker may file on the party's behalf (licensing not researched).

## Import flow (Bill of Entry) [1][3][4][6]
1. Prepare documents (invoice, packing list, bill of lading/AWB, others "as prescribed").
2. File BoE electronically (home consumption or warehousing) — timing `REQUIRES VERIFICATION` (conflict).
3. Self-assess classification, value, duty (s.17) [5]; proper officer may verify/examine/test and re-assess.
4. Pay duty (BoE returned for payment → pay within one working day per s.47 extract [4]; interest on delay).
5. Examination if selected (Risk Management System); Accredited Clients Programme importers may be cleared on self-assessment without examination [6].
6. Out-of-charge order → delivery.
7. Goods not cleared/warehoused/transhipped within 30 days of unloading (extendable) may be sold by the custodian after notice [3].

## Export flow (Shipping Bill) [2][7]
Exporter presents Shipping Bill (vessel/aircraft) or Bill of Export (land) with truth declaration; EDI declarations via service centres; amendments via officer permission (older DGFT text); drawback credited to registered bank account [7]. Exporter must ensure accuracy/completeness, authenticity of documents, and compliance with restrictions/prohibitions [2].

## Responsibilities (s.46(4A)/s.50(3)) [1][2]
Accuracy and completeness of information; authenticity/validity of documents; compliance with restrictions/prohibitions under the Customs Act or other laws.

## Deadlines
- BoE: advance ≤30 days before arrival; otherwise by end of next day after arrival (excl. holidays) [1] — **conflicts with a Finance Act 2021 formulation; see conflict file.**
- Duty payment: within one working day after BoE returned for payment [4] (unopened).
- Clearance within 30 days of unloading [3].

## Consequences
Late BoE presentation: prescribed charges [1]. Uncleared 30 days: sale after notice [3]. Misdeclaration: confiscation s.111(m), penalty s.112(a)/114AA [9]. Residual penalty up to ₹1 lakh s.117 [9]. Other amounts **not verified**.

## Interactions
IEC (`PROC-IEC-001`); GST export/import (`PROC-GST-026`, `PROC-GST-046`); FEMA/AD bank; Legal Metrology import declarations (`../industry_specific/legal_metrology_registration.md`); FSSAI import (`../industry_specific/fssai_registration_licence.md`); income-tax withholding/TCS on foreign transactions (existing procedures).

## Professional boundary
Classification, valuation disputes, origin claims, drawback, notices/penalty proceedings → customs broker or customs counsel. Whether law *requires* a broker is not established.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** has IEC; ICEGATE registered; AD code registered; direction (import/export); mode (sea/air/land); restricted/prohibited-goods flag; arrival date; unloading date; BoE date; duty assessed; ACP status.
**CONDITIONS:** IF import AND no IEC → cannot file BoE [6]. IF import → BoE per consignment (home consumption or warehousing) [1][6]. IF unloading date + 30 days elapsed AND not cleared/warehoused/transhipped AND no extension → goods liable to sale [3]. IF export by vessel/aircraft → Shipping Bill; by land → Bill of Export [2]. IF ACP importer under RMS → self-assessed clearance without examination possible [6]. Mutually exclusive: home-consumption vs warehousing BoE.
**OUTPUTS:** filing required (BoE/SB) per consignment; deadline (only after conflict resolved); duty payment; records (invoice, packing list, transport document, BoE/SB copies, challans); escalation to broker/counsel for classification/valuation/penalty.
No numeric penalty rule is extractable yet.

## Business-profile gaps
| Missing input | Why | Depends | Entity/state-specific | Onboarding question? |
|---|---|---|---|---|
| Imports goods? Exports goods? | Gate | CUSTOMS, IEC, GST-026/046 | No | Yes |
| IEC / ICEGATE / AD code status | Prerequisites | CUSTOMS | No | Yes |
| Customs broker engaged? | Who files | CUSTOMS | No | Yes (optional) |
| HS code / restricted-goods flag | Restrictions, duty, other-agency NOCs | CUSTOMS, FSSAI, LM | No | Later (product-level) |
| Port / mode of shipment | Process differences | CUSTOMS | Port-specific | Later |
| AEO/ACP status | Facilitation | CUSTOMS | No | Later |

## Open questions (REQUIRES VERIFICATION)
s.46 timing; s.47 wording; penalty amounts; CBIC current notices; broker requirement; valuation and tariff; drawback; ICEGATE/AD-code current mechanics; EOU/SEZ.
