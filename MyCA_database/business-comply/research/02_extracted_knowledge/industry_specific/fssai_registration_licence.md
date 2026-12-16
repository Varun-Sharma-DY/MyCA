# FSSAI Registration / Licence — Extracted Knowledge

Sources: `../../01_raw_sources/industry_specific/fssai_registration_licence/SOURCES.md`. Procedure `PROC-FSSAI-001`. Confidence: **PARTIALLY VERIFIED / CONFLICTING (thresholds & fees)**.

## What it is
Mandatory registration or licence for every food business operator (FBO) under FSS Act 2006 s.31, obtained via FoSCoS.

## Three tiers (structure — SUPPORTED)
1. **Basic Registration** — petty/small FBOs.
2. **State Licence** — mid-size, granted by State/UT Food Safety Commissioner's office.
3. **Central Licence** — large FBOs, importers and specified categories, granted by FSSAI Central licensing authority.

## Thresholds — CONFLICTING
- **Official FoSCoS PDF (opened):** Registration up to ₹12 lakh annual turnover; State licence ₹12 lakh – ₹20 crore; Central above ₹20 crore (older-looking criteria); fee schedule older (registration ₹100/yr, State by category, Central ₹7,500/yr).
- **Secondary (2026 amendment):** Registration up to ₹1.5 crore; State up to ₹50 crore; fees ₹100 / ₹5,000 / ₹7,500.
Neither is asserted as current; see conflict file. **Do not compute the tier from either without verification.**

## Prerequisites
PAN/Aadhaar of applicant, address proof, premises proof, food category, list of products; for licences: Food Safety Management System plan, layout, water report, NOC/authority letters; declaration.

## Process
FoSCoS portal → create account → select Registration/State/Central → business details, kind of business, products → upload documents → fee → application scrutiny/inspection (licences) → grant. Registration/licence validity 1–5 years, renewable (secondary; verify).

## Annual return
Form D-1 annual return for manufacturers/importers (by 31 May; secondary) — `REQUIRES VERIFICATION`.

## Consequences
Operating without licence: imprisonment/fine under FSS Act (s.63 — not opened); amounts unverified.

## Interactions
Proprietorship commencement, Udyam (Udyam accepted as supporting doc — secondary), GST, Shops & Establishments.

## Professional boundary
Central licence / FSMS / category-specific standards: food consultant/regulatory professional.

## RULE-EXTRACTION CANDIDATES
- IF food_business = yes → FSSAI required (registration/State/Central).
- Tier = f(annual turnover, activity type, importer/e-commerce/multi-state flags) — thresholds `REQUIRES VERIFICATION` (conflict).
- IF multi-state operations or importer → Central (secondary).
- Renewal dependent on validity period; annual return conditional on manufacturer/importer.
- Mutually exclusive tiers per premises.

## Open questions (REQUIRES VERIFICATION)
Current thresholds/fees; mandatory-State categories; validity; annual return; penalties.
