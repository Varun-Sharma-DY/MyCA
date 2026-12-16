# BIS Certification (ISI Mark / CRS) — Extracted Knowledge

Sources: `../../01_raw_sources/industry_specific/bis_certification/SOURCES.md` ([#]). Procedure `PROC-BIS-001`. Confidence: **PARTIALLY VERIFIED** (statute primary; scheme mechanics partly unconfirmed).

## What it is
Product conformity certification by the Bureau of Indian Standards. It is **voluntary in general**, but **compulsory for products notified by the Central Government through Quality Control Orders (QCOs)** for public-interest, safety, environment, unfair-trade or security reasons [1][2]. For such products the Standard Mark (ISI mark) must be used under a BIS licence or a Certificate of Conformity/registration [1][2].

## Legal basis
BIS Act 2016: s.16 (compulsory certification order), s.17 (prohibitions), s.18 (obligations of licence holder/seller; inspection, recall), s.29 (penalties) [1]; BIS (Conformity Assessment) Regulations 2018 (Schemes I, II, X etc.; text not opened) [4][5].

## Who is covered (applicability)
- **Manufacturers, importers, distributors, sellers, lessors, storers and exhibitors** of goods that are notified under a QCO — s.17(1) reaches every stage: "manufacture, import, distribute, sell, hire, lease, store or exhibit for sale" without a Standard Mark except under a valid licence [1].
- **Anyone** making a public claim of conformity to an Indian standard, or using the Standard Mark or an imitation, without a valid licence/CoC [1].
- **Product-by-product:** applicability depends on whether the specific product (with its standard) is covered by an in-force QCO; the BIS lists 230+ products under Scheme I [3]; CRS covers electronics/IT and similar (self-declaration route via the CRS portal) [5][7]. The full QCO list and effective dates are not modelled here.

## Schemes (as reported)
| Scheme | Nature | Key facts | Source |
|---|---|---|---|
| **Scheme I (ISI Mark)** | Licence to use the Standard Mark after assessing manufacturing and testing capability and product testing | Initial licence two years (varieties specified); renewal/extension by application; licence may be cancelled for breach (Reg. 11); application fee ₹1,000, inspection fee ₹7,000 per man-day, annual licence fee ₹1,000 plus minimum marking fee (search extract) | [4][6] |
| **Compulsory Registration Scheme (CRS, Scheme II of Schedule II)** | Self-declaration of conformity with BIS-recognised lab test reports; registration and R-number | Marking: reference to www.bis.gov.in on product/package even where e-labelling is used | [5][7] |
| FMCS / Hallmarking | Foreign manufacturers / jewellery hallmarking | Not researched | — |

## Seller/importer duties (s.18) [1]
Licence holder is responsible for conformance at all times; distributors and sellers must ensure goods with the Standard Mark are bought from licensed/certified sources and carry the specified labels/markings; BIS may inspect and sample, direct stop-supply and recall, and require repair/replace/compensation.

## Consequences (s.29) [1]
- Contravention of s.17: imprisonment up to two years **or** fine ≥₹2 lakh (first) / ≥₹5 lakh (subsequent), up to ten times the value of goods produced/sold/offered/marked, or both; cognizable offence. Where the value cannot be determined, one year's production is presumed and the previous year's annual turnover is used as the value.
- Contravention of ss.14(6)/(8) or s.15 (hallmarking/certified sales outlets): imprisonment up to one year or fine ≥₹1 lakh up to five times the value [1].

## Process (high level; not fully sourced)
Identify applicable QCO/standard → choose scheme (licence vs registration) → apply online (MANAK/CRS portal) → factory inspection/testing (Scheme I) or recognised-lab testing (CRS) → grant → mark products → pay marking fee → surveillance/renewal.

## Interactions
GST/customs (imports must also comply — customs clearance checks not researched), Legal Metrology (`PROC-LM-001`) labelling, MSME status (QCO relaxations for MSMEs unresearched), e-commerce listing requirements.

## Professional boundary
Standards mapping, test-lab coordination, factory inspection preparation and QCO exemptions → BIS consultants; determining applicability of a QCO to a product is a specialised judgment.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** product/HS code/Indian Standard; role (manufacturer/importer/distributor/seller); QCO applicability and effective date (from BIS list); country of manufacture; licence/registration status; MSME status.
**CONDITIONS:** IF product is notified under a QCO → Standard Mark under BIS licence/CoC compulsory for manufacture, import, distribution, sale, storage and exhibition [1][2]. IF role is seller/distributor → ensure stock is from licensed/certified source and carries required marking [1]. IF public claim of conformity to an Indian standard without licence → prohibited [1]. IF violation → s.29(3) penalties [1]. IF CRS product → registration and marking requirements [5]. Scheme fee/validity facts unconfirmed → do not encode.
**OUTPUTS:** certification required (Y/N per product); scheme; application; marking obligations; penalty exposure; escalation.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Product catalogue with Indian Standard/HS codes | QCO mapping | BIS-001, CUSTOMS-001, LM-001 | Yes | No | **Yes** | Yes |
| Role in supply chain (make/import/sell) | Who is liable | BIS-001 | Yes | No | No | Yes |
| Existing BIS licence/registration numbers and dates | Renewals | BIS-001 | Yes | No | No | Yes |
| Country of origin/import volumes | Import compliance | BIS-001, CUSTOMS-001 | Yes | Partly | **Yes** | Later |

## Open questions (REQUIRES VERIFICATION)
BIS (Conformity Assessment) Regulations 2018 text; current fees and licence validity; CRS registration validity/renewal; QCO list and effective dates; QCO exemptions for MSMEs/imports; interplay with hallmarking and FMCS.
