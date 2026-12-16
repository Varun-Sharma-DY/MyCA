# Drug Licence (Sale of Drugs) — Extracted Knowledge

Sources: `../../01_raw_sources/industry_specific/drug_licence_sale/SOURCES.md` ([#]). Procedure `PROC-DL-001`. Confidence: **PARTIALLY VERIFIED (strong on rules; portals/State practice not covered)**.

## What it is
State-issued licence required to **sell, stock, exhibit, offer for sale or distribute drugs** — retail chemists/pharmacies, wholesalers and distributors — under Chapter IV of the Drugs and Cosmetics Act 1940 and Part VI of the Drugs Rules 1945 [1][2].

## Legal basis
D&C Act 1940 s.18(c) (licence prerequisite), s.27 (penalties) [2]; Drugs Rules 1945 rules 59–66A and Forms 19–21BB [1]. Licensing authority: State Drugs Controller/licensing authorities appointed by the State Government (r.59(1)) [1][3].

## Applicability
Any person selling/stocking/distributing drugs (allopathic; homoeopathic drugs follow Part VIA — not covered) at any place [1][2]. **A separate application and licence for each place of sale/stocking** (itinerant vendors licensed for an area) [1 r.62]. Applies to shops in villages/towns ≤5,000 population with a lower fee for restricted licences [1].

## Licence types and forms [1]
| Licence | Application | Licence form | Notes |
|---|---|---|---|
| Retail — drugs other than Schedules C, C(1), X | Form 19 (fee ₹1,500) | Form 20 | Pharmacy: Schedule N conditions |
| Retail — Schedules C/C(1) (excluding X) | Form 19 | Form 21 | |
| Restricted retail (no qualified person supervision) | Form 19A (₹500; ₹10 for village ≤5,000/itinerant) | Form 20A / 21A | Issued at licensing authority's discretion; premises suitable; itinerant vendors only in exceptional cases; 21A not for Schedule C drugs |
| Wholesale | Form 19 | Form 20B / 21B | Premises ≥10 sq m; competent person conditions |
| Wholesale/distribution from a motor vehicle | Form 19AA (₹500) | Form 20BB / 21BB | Not needed if public carrier/hired vehicle used |
| Schedule X drugs | Form 19C (₹500) | Form 20F (retail, pharmacy) / 20G (wholesale) | |
Duplicate licence fee ₹150 (₹2 for small village/itinerant) [1].

## Conditions before grant (r.62B, r.64) [1]
- Adequate premises with proper storage; premises in charge of a competent person to supervise sale/distribution/preservation; **pharmacy** requirements per Schedule N.
- **Area:** not less than 10 sq m for retail (Form 20/21); **15 sq m** where both retail and wholesale (Form 20/21 with 20B/21B); wholesale (20B/21B) not less than 10 sq m [1] (the rule text combines these provisos; area conditions for pre-1997 premises excepted).
- **Competent person for wholesale:** registered pharmacist, **or** matriculate with four years' experience in sale of drugs, **or** graduate with one year's experience [1].
- Licensing authority considers the average number of licences granted in the past three years and the applicant's occupation; may refuse for prior convictions/cancellations; appeal to the State Government within 30 days [1].

## Validity and retention fee (r.63) [1]
Licence remains valid if the licensee deposits a **licence retention fee equal to the respective grant fee before the expiry of every succeeding five years from issue**, unless suspended/cancelled; on delay: retention fee plus late fee at **2% of the licence fee per month or part** up to six months; failing that, the licence is **deemed cancelled**.

## Licence conditions (r.65) [1]
Compounding/dispensing only by or under a registered pharmacist; prescription register (serial number, date, prescriber, patient, drug, quantity, manufacturer/batch/expiry for Schedules C, H, H1, pharmacist signature); retail supply against serially numbered cash/credit memo; purchase records (date, supplier and licence number, drug, quantity, batch, manufacturer); Schedule H1 register kept three years; option of register vs cash/credit-memo book declared at application.

## Cancellation/suspension (r.66) [1]
After show-cause, licensing authority may cancel or suspend (wholly or for some drugs) for breach of licence conditions or the Act/Rules; licensee protected in agent/employee-lapse cases if due diligence shown; appeal to the State Government within three months; disposal of drugs on cancellation r.66A.

## Consequences of operating without licence [2]
s.18(c) prohibits sale/stock/distribution without a licence; s.27(b)(ii) punishes sale without the valid licence with imprisonment not less than three and up to five years and fine not less than ₹1 lakh or three times the value of drugs confiscated, whichever is more (court may reduce for adequate and special reasons); other contraventions of the Chapter — imprisonment 1–2 years and fine ≥₹20,000 (s.27(d)).

## Interactions
GST (drug sale; registrations), Legal Metrology (packaged commodity labelling), State Shops & Establishments (`PROC-SE-001`), municipal trade licence (`PROC-TL-001`), pharmacist registration (State Pharmacy Council — not researched), e-pharmacy rules (unresearched), Udyam.

## Professional boundary
Premises design/pharmacy compliance, competent person qualification, State-portal submissions and inspections → pharmacy consultant; licensing decisions rest with the State licensing authority.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** business activity (retail/wholesale/distribution/itinerant/vehicle); drug classes handled (Schedules C, C(1), X, H, H1); premises count and area (sq m); location population (≤5,000?); competent person qualification; registered pharmacist availability; State; licence numbers, issue dates and last retention-fee date; prior convictions/cancellations.
**CONDITIONS:** IF selling/stocking/distributing drugs → licence required per place [1][2]. IF retail with non-Schedule C/X drugs → Form 19→Form 20; IF Schedule C/C(1) → Form 21; IF Schedule X → Form 19C→20F/20G [1]. IF wholesale → Form 20B/21B with ≥10 sq m and competent person [1]. IF retail + wholesale at the same premises → ≥15 sq m [1]. IF pharmacy → Schedule N compliance [1]. IF five years from issue → retention fee (= grant fee) due before expiry; late fee 2%/month up to six months else deemed cancelled [1]. IF licence conditions breached → cancellation/suspension after show-cause [1]. IF no licence → offence s.27(b)(ii) [2].
**OUTPUTS:** licence type/form; fee; retention-fee calendar; register/record obligations; appeal windows; escalation for inspection findings and cancellation.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Sells/distributes medicines (Y/N), retail vs wholesale | Applicability | DL-001, LM-001, SE-001 | Yes | No | No | Yes |
| Drug classes/schedules handled | Licence form | DL-001 | Yes | No | No | Later |
| Premises area and address per outlet | Area conditions; per-place licence | DL-001, TL-001 | Yes | **Yes** (10/15 sq m) | No | Yes |
| Registered pharmacist/competent person details | Grant conditions | DL-001 | Yes | Partly | No | Later |
| Licence numbers and five-year retention-fee dates | Retention calendar | DL-001 | Yes | No | **Yes** | Yes |
| State | Licensing authority/portal | DL-001 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Amendments after Sept 2024/2022 texts; State portal workflows and fees; Schedule N details; e-pharmacy/online sale rules; homoeopathic and cosmetics licences; documentary checklist; retention-fee mechanics when a fee is revised.
