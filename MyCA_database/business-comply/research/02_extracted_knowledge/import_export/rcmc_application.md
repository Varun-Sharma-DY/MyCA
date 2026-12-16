# RCMC Application — Extracted Knowledge

Sources: `../../01_raw_sources/import_export/rcmc_application/SOURCES.md` ([#]). Procedure `PROC-RCMC-001`. Confidence: **VERIFIED to primary policy/procedure text (FTP 2023 and HBP 2023); fee and per-EPC documentation not obtained** — reported as SUPPORTED.

## What it is
The **Registration-cum-Membership Certificate (RCMC)** is the certificate of membership of an Export Promotion Council (EPC)/Commodity Board/other registering authority. Under the Foreign Trade Policy it is a **condition for claiming FTP benefits/authorisations**, not a general condition of exporting itself (that is the IEC) [1][2].

## When is RCMC required? (applicability)
- **Required** when a person applies for an **Authorisation to import/export under the FTP** (other than items listed as "Restricted" in ITC(HS)) **or for any other benefit or concession under the FTP** — para 2.57(a) [1]. Examples of such benefits are FTP schemes administered through DGFT (specific schemes not researched here).
- **Not required merely to export** — export needs an IEC (`PROC-IEC-001`); GST zero-rating and customs clearance do not require RCMC (`PROC-GST-026`, `PROC-CUSTOMS-001`).
- Deemed equivalents: Spices Board CRES and Coir Board registration are treated as RCMC for FTP purposes (para 2.57(b)) [1].

## Registering authority selection [2]
1. Declare the **main line of business**; obtain RCMC from the **Council for that product** (para 2.80(a)).
2. Product not covered by any EPC/Commodity Board → **FIEO**; multi-product exporters with no settled main line may choose FIEO (2.80(b)).
3. Multi-product exporters with head/registered office in the **North-Eastern States** may use the Shellac & Forest Products EPC (except APEDA/Spices Board/Tea Board products) (2.80(c)).
4. Handicrafts/handloom exporters from **J&K/Ladakh**: Director of Handicrafts, J&K (2.80(d)).
List of notified Registering Authorities: Appendix 2T (not extracted) [1][2].

## Application (electronic) [2][3]
- Exporter applies in **ANF 2C**; on admission to membership, RCMC is granted "forthwith" in the Appendix 2R format; **manufacturer-exporters** furnish evidence of manufacturing; prospective exporters may join as **associate members** (para 2.79) [2].
- Portal: DGFT e-RCMC module (since 6 Dec 2021): Services > e-RCMC > Apply for e-RCMC: profile declaration → select EPC/Commodity Board and fee details (fee paid outside the portal can be recorded) → product group/panel → certifications held → export products/services (ITC(HS)) → authorised representatives → countries → attachments → declaration → sign → pay → e-receipt [3]. Issue is electronic and real-time with IEC details auto-authenticated (PAN/DIN validation) [3].
- **Prerequisite:** valid IEC (the e-RCMC uses IEC profile data) [3].
- **Fees:** membership/registration fee is fixed by each EPC and paid on the portal gateway — amounts not in DGFT documents `REQUIRES VERIFICATION`.

## Validity [2][3]
Deemed valid from **1 April of the licensing year of issue** and valid for **five (financial) years ending 31 March**, unless otherwise specified (para 2.81). Renewal: `PROC-RCMC-002`.

## Obligations of the holder [2]
- **Intimate** change in ownership, constitution, name or address to the registering authority **within one month** (registering authority may condone delay) (para 2.82).
- Comply with conditions of registration; **de-registration** possible for a specified period after show-cause (2.83); **appeal to DGFT or designated officer within 45 days** (2.84); DGFT may direct registration/de-registration (2.85).

## Interactions
IEC (`PROC-IEC-001/002`), FTP schemes and Authorisations (not researched), Udyam/MSME registration (EPC fees/benefits not researched), e-Commerce exports.

## Professional boundary
Simple for routine exporters; consultants help with product-group selection and scheme applications.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** IEC status; export product/service (ITC(HS)); main line of business; manufacturer-exporter status; State/UT of head office; benefit/authorisation sought; existing RCMC (number, validity); date of change in constitution.
**CONDITIONS:** IF applying for an FTP authorisation/benefit (non-restricted item) → RCMC required [1]. IF applying as exporter → EPC = Council of main line of business; else FIEO if uncovered/undecided; NE-States multi-product → Shellac & Forest Products EPC; J&K/Ladakh handicrafts → Director of Handicrafts [2]. IF RCMC issued in licensing year Y → valid five years ending 31 March of year Y+4 (per "five years ending 31st March of the licensing year") [2][3]. IF ownership/constitution/name/address changes → intimate within one month [2]. IF de-registration ordered → appeal within 45 days [2].
**OUTPUTS:** RCMC required/not; registering authority; application steps; validity end date; change-intimation deadline; appeal window.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Export product/service classification (ITC(HS)) and main line of business | Choose EPC | RCMC-001, IEC-001/002 | Yes | No | No | Yes |
| Intent to use FTP schemes/benefits | RCMC need | RCMC-001 | Yes | No | **Yes** | Yes |
| RCMC details (number, EPC, issue and validity dates) | Renewal | RCMC-001/002 | Yes | No | No | Yes |
| Registered office State | NE/J&K special rules | RCMC-001 | Yes | No | No | Already collected |
| Change events (constitution, name, address) | One-month intimation | RCMC-001, IEC-002 | Yes | No | **Yes** | Event log |

## Open questions (REQUIRES VERIFICATION)
Appendix 2T and 2R text; EPC-wise fees and documents; whether any relaxations apply to MSMEs/first-time exporters; developments after the Jan 2025 portal guide; precise start/end dates for a certificate issued mid-year.
