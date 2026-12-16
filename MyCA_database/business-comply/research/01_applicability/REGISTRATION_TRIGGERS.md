# Registration Triggers

Purpose: For every one of the 24 registrations catalogued in [`../00_master/REGISTRATION_UNIVERSE.md`](../00_master/REGISTRATION_UNIVERSE.md), state in one place: what triggers it, how mandatory it is, which questionnaire questions determine it, what information is required, which entity types it can touch, what state/industry/transaction dependencies exist, and which rule (in [`APPLICABILITY_RULES.md`](APPLICABILITY_RULES.md)) formalizes it. Grouped identically to `REGISTRATION_UNIVERSE.md`'s own A–G grouping for easy cross-reference. No new facts were researched — every cell traces to `REGISTRATION_UNIVERSE.md` or `ENTITY_TYPES.md`.

**Applicability classification legend:** **Mandatory** (applies automatically once the trigger is met, no election involved) · **Conditional** (applies once a threshold/condition is met, but the condition itself involves a choice or circumstance, e.g. state of operation) · **Optional/Elective** (the business chooses whether to pursue it; never legally compelled) · **Activity-specific** (turns entirely on the specific product/industry, not a general business characteristic).

---

## A. Core tax identifiers

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| PAN | Existence as an operating entity/individual | Mandatory | BP-001, BP-003 | Entity type | All | None — universal | Income Tax Department (CBDT); Income-tax Act Sec. 139A (pending 2025-Act remap) | SUPPORTED |
| TAN | Employees, or contractor/professional/rent/interest/commission payments above threshold, or TCS liability | Mandatory once triggered | BP-008, BP-401, BP-402, BP-403 | Payment categories made; TCS activity | All | None — universal trigger, but exact per-payment thresholds vary | Income Tax Department; Sec. 203A | SUPPORTED (trigger) / PARTIALLY VERIFIED (per-payment thresholds) |
| GST Registration | Turnover threshold **or** Sec. 24 compulsory category (inter-state supply, e-commerce, reverse charge, ISD, casual/non-resident taxable person, agent) | Mandatory once triggered; voluntary below threshold | BP-005, BP-009, BP-012, BP-205–210, BP-801, BP-802 | State(s); nature of supply; turnover; inter-state/e-commerce/reverse-charge/ISD status | All | State (special-category threshold band); transaction type (inter-state, e-commerce) | CBIC / GST Council; CGST Act 2017 Sec. 22 & 24 | SUPPORTED |
| IEC | Import/export of goods; or services export claiming FTP benefits | Mandatory once triggered | BP-011, BP-701–703, BP-708, BP-709 | Import/export activity; goods vs. services; FTP-benefit intent; SCOMET involvement | All | None state-specific; transaction-type dependent (cross-border) | DGFT | SUPPORTED |
| Professional Tax | Employees earning above a state's PT slab, or self-employed professional, in a PT-levying state | Conditional (state-dependent) | BP-006, BP-008, BP-504 | State(s) where employees work; profession status | All with employees or self-employed professionals | **State-dependent — does not exist in non-PT states**; determined by employee work-location, not registered office | State Professional Tax Departments | PARTIALLY VERIFIED (state list/slabs incomplete) |

## B. Labour & employment

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| EPFO | Headcount ≥ 20 (voluntary below) | Mandatory once triggered; optional below | BP-501 | Total headcount (incl. temporary/contract/casual) | All with employees | None state-specific — central, uniform scheme | EPFO; EPF & MP Act 1952 Sec. 1(3)/(4) | SUPPORTED |
| ESIC | Headcount ≥ 10 (some categories 20) **and** wage-ceiling employees exist **and** notified establishment class | Mandatory once triggered | BP-501, BP-502, BP-505 | Headcount; wage-band count; premises/establishment type | All with employees, in notified classes | Notified-class and 10-vs-20 split not exhaustively catalogued | ESIC; ESI Act 1948 | PARTIALLY VERIFIED |
| Shops & Establishments | Employees, or any commercial premises | Mandatory (near-universal) | BP-005, BP-008, BP-801 | State(s) of premises | All with a physical premises | **State-by-state Act, forms, procedure — not individually catalogued** | State Labour Departments | SUPPORTED (trigger) / PARTIALLY VERIFIED (procedure) |
| Factories Act Licence | Manufacturing process, worker count ≥10 (with power) / ≥20 (without power) | Mandatory once triggered; activity-specific | BP-505, BP-506, BP-501 | Premises type; power usage; worker count | All operating a qualifying factory | None state-specific beyond administering authority | State Chief Inspector of Factories; Factories Act 1948 | SUPPORTED |
| Contract Labour Act | Contract labour engaged; worker count ≥ 20 (central default; state range 5–50) | Mandatory once triggered | BP-503, BP-504 | Contract-labour engagement; worker count; state | Principal employers and contractors of any entity type | **State-variant threshold — not resolved per state** | State Labour Departments; Central Labour Commissioner (central-sphere); CLRA Act 1970 | PARTIALLY VERIFIED |
| Labour Welfare Fund | Employees in an LWF-levying state, above the state's threshold | Conditional (state-dependent) | BP-504, BP-501 | State(s); headcount | All with employees | **State-dependent — only 15 states levy it; thresholds only partially known** | State Labour Welfare Boards | PARTIALLY VERIFIED |
| Apprentices Act | Headcount ≥ 4 (eligible) / ≥ 30 (mandatory) | Optional 4–29; mandatory 30+ | BP-501 | Headcount | All with qualifying headcount | Ratio may vary by "designated trade" — not verified | Ministry of Skill Development; NATS/BOAT; Apprentices Act 1961 | SUPPORTED |

## C. MSME & promotional (both elective)

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| Udyam Registration | Business wants MSME status; investment + turnover within Micro/Small/Medium bands | Optional (precondition for MSME benefits) | BP-909, BP-012 | Intent; investment in plant/machinery/equipment; turnover | All | None state-specific; central classification | Ministry of MSME | SUPPORTED |
| Startup India (DPIIT) | Business wants recognition; entity type + age + turnover eligibility met | Optional | BP-910, BP-001, BP-004, BP-012 | Intent; entity type; incorporation date; turnover; innovation description | Private Ltd, LLP, registered Partnership, Cooperative/Multi-State Cooperative (proprietorship/OPC exclusion **unverified**) | None state-specific; central recognition | DPIIT | PARTIALLY VERIFIED (entity-eligibility list unconfirmed) |

## D. Sector / premises licences

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| FSSAI | Any food-business activity | Mandatory once triggered; tiered by turnover | BP-901, BP-012, BP-007 | Food-business activity; turnover; specific food category | All conducting a food business | Activity-specific; certain categories override tier regardless of turnover | FSSAI (via FoSCoS) | SUPPORTED |
| Trade Licence | Physical premises in a municipal area | Mandatory (near-universal) | BP-005, BP-801 | Location of premises | All with physical premises | **Administered municipality-by-municipality — not catalogued** | Municipal Corporation/Council | SUPPORTED (trigger) / PROFESSIONAL REVIEW REQUIRED (procedure) |
| Fire NOC | Premises above a specified size/height, or high-occupancy/high-risk use | Mandatory once triggered, activity/premises-specific | BP-907, BP-505 | Premises size/height; occupancy type | All operating a qualifying premises | State Fire Service Acts/Rules layered on the National Building Code 2016 — thresholds not self-assessable | State Fire Service Department | PROFESSIONAL REVIEW REQUIRED |
| Pollution Control Board Consent (CTE/CTO) | Industrial unit in CPCB Red/Orange/Green category | Mandatory once triggered; activity-specific | BP-902, BP-903 | Manufacturing activity; specific industrial process | All operating a qualifying industrial unit | **257-sector CPCB classification list not enumerated in this KB** | State/Central Pollution Control Board | SUPPORTED (trigger) / PROFESSIONAL REVIEW REQUIRED (classification) |
| Legal Metrology | Manufacture/repair/dealing in weighing-measuring instruments, or pre-packing commodities | Mandatory once triggered; activity-specific | BP-904 | Which of the two trigger activities applies | All engaged in either trigger activity | State-administered licensing; which specific sub-licence not disambiguated by current question | State Controller of Legal Metrology | SUPPORTED (trigger) / PARTIALLY VERIFIED (which sub-licence) |
| BIS Certification (ISI/CRS) | Product covered by a mandatory Quality Control Order | Mandatory only for QCO-notified products; otherwise voluntary; activity-specific | BP-905, BP-007 | Specific product manufactured/imported | All manufacturing/importing a QCO-covered product | **679+ product categories under 187 QCOs not enumerated in this KB** | Bureau of Indian Standards | PROFESSIONAL REVIEW REQUIRED |
| Drug Licence | Manufacture/sale/distribution/import of drugs or cosmetics | Mandatory once triggered; activity-specific | BP-906 | Drug/cosmetics trade activity | All in the drugs/cosmetics trade | State Licensing Authority (state-administered); CDSCO for new-drug/clinical-trial matters | CDSCO; State Drug Control Authority | SUPPORTED (trigger) |

## E. Intellectual property (elective)

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| Trademark Registration | Business wants exclusive brand-name/logo rights | Optional (renewal compulsory once registered) | BP-908 | Intent; goods/services class(es) | All | None — central, class-based | Trade Marks Registry (CGPDTM) | SUPPORTED |

## F. Non-profit / foreign funding

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| FCRA Registration | Non-profit entity receiving/intending foreign contributions; ≥3 years old and ≥₹15L core-activity spend for full registration (else "prior permission") | Mandatory once triggered; entity-type-restricted | BP-162, BP-001, BP-004 | Intent to receive foreign funds; entity age; **core-activity spend (no current BP question captures this — gap)** | Section 8 Company, Trust, Society only | None state-specific; central administration | Ministry of Home Affairs | PARTIALLY VERIFIED |

## G. Export promotion

| Registration | What triggers it | Classification | Determining questions | Required information | Entity types potentially affected | State / Industry / Transaction dependencies | Source to ultimately verify | Confidence |
|---|---|---|---|---|---|---|---|---|
| RCMC | Exporting **and** claiming Foreign Trade Policy benefits | Mandatory only if claiming FTP benefits | BP-702, BP-708, BP-007 | Export activity; FTP-benefit intent; product category | All exporters seeking FTP benefits | Product-category-driven (which of 26 EPCs/9 commodity boards — not individually catalogued) | Export Promotion Councils / Commodity Boards, via DGFT | SUPPORTED (trigger) / PARTIALLY VERIFIED (EPC/Board mapping) |

---

## Cross-check against `REGISTRATION_UNIVERSE.md`

All 24 registrations from `REGISTRATION_UNIVERSE.md` (#1 PAN through #24 Drug Licence) are represented above. No registration was renamed, merged, or split beyond what `REGISTRATION_UNIVERSE.md` itself already established.

## Registrations flagged for likely future addition (not yet in `REGISTRATION_UNIVERSE.md` — documented here, not silently added)

Per the task instruction not to silently alter the existing master files, the following gap is recorded here rather than edited into `REGISTRATION_UNIVERSE.md`:

- **Customs-specific registrations** (AD Code registration with Customs, ICEGATE registration, customs-broker licensing where applicable) — triggered by the same import/export activity that triggers IEC, but currently has no registration entry at all. See `RULE-CUSTOMS-001` in `APPLICABILITY_RULES.md` and the corresponding flag in `MASTER_COMPLIANCE_MAP.md`. Recommend this be added to `REGISTRATION_UNIVERSE.md` as registration #25 in a future dedicated `import_export`/customs research pass, rather than appended here speculatively.
