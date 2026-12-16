# Foreign Company Office Registration (Branch/Liaison/Project Office) — Extracted Knowledge

Sources: `../../01_raw_sources/rbi_fema/foreign_company_office_registration/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-013`. Confidence: **SUPPORTED** (FEMA Regulations and Companies Act s.380 both opened in full).

## What it is
A **two-step process** by which a person resident outside India establishes a Branch Office (BO), Liaison Office (LO), Project Office (PO), or other place of business in India:
1. **FEMA step:** RBI/Authorised Dealer (AD) Category-I bank approval under the FEMA 22(R)/2016 Regulations [1].
2. **Companies Act step:** registration with the Registrar of Companies (ROC) under s.380, using Form FC-1, within 30 days of establishing the place of business [4].

## Definitions [1]
- **Branch Office:** any establishment described as such by the company.
- **Liaison Office:** a communication channel between the head office and Indian entities; **cannot** undertake commercial/trading/industrial activity, and is funded only by inward remittances from abroad.
- **Project Office:** a place of business to represent a foreign company executing a specific project in India (excludes LO).
- **Site Office:** a sub-office of a Project Office at the project site.

## Step 1 — FEMA/RBI approval [1]
- **Prohibition:** no person resident outside India may open a BO/LO/PO without prior RBI approval, subject to carve-outs for banking companies (with Banking Regulation Act approval), insurance companies (with IRDA approval), and SEZ manufacturing/service branch offices meeting stand-alone conditions.
- **Eligibility:**
  - **Branch Office:** profit-making track record in the **preceding 5 financial years** in the home country, and net worth ≥ **USD 100,000**.
  - **Liaison Office:** profit-making track record in the **preceding 3 financial years**, and net worth ≥ **USD 50,000**.
  - A financially-unsound subsidiary may submit a **Letter of Comfort (Annex A)** from a parent meeting the criteria.
- **Application:** Form FNC to an AD Category-I bank, which may grant approval per RBI directions (or refer to RBI directly in Regulation-5 cases below).
- **Time-bound opening:** the office must open within **6 months** of the approval letter, or the approval is cancelled; the AD bank may grant one further 6-month extension for reasons beyond the applicant's control; any further extension needs RBI's prior approval.
- **Liaison Office validity:** granted for **3 years**, renewable in further 3-year blocks by the AD bank; banks/insurance-sector LOs apply directly to RBI's DBR/IRDA; **construction/development-sector and NBFC entities** get only a **2-year** LO with **no further extension** — must close or convert to a JV/WOS on expiry.
- **Project Office eligibility:** requires a contract to execute an Indian project that is (i) funded by inward remittance, (ii) funded by a bilateral/multilateral international financing agency, (iii) cleared by an appropriate authority, or (iv) backed by a term loan from a Public Financial Institution/bank in India.
- **State Police registration:** applicants from **Bangladesh, Sri Lanka, Afghanistan, Iran, China, Hong Kong or Macau** must register with the State Police Authorities; the AD bank's approval copy is marked to MHA's Internal Security Division.
- **Cases needing RBI's own prior approval (Regulation 5), not just the AD bank:** applicants from/registered in **Pakistan**; applicants from the listed sensitive-origin countries seeking an office in **J&K, North-East, or Andaman & Nicobar**; applicants in **Defence, Telecom, Private Security, or Information & Broadcasting** sectors (unless already Government/regulator-approved); and **NGOs/NPOs/foreign-government bodies** (who, if FCRA-covered, must register under FCRA instead of seeking this approval).
- **Additional offices:** a fresh Form FNC with justification.
- **Annual Activity Certificate (AAC):** as at 31 March, with audited financials, due **by 30 September** (or within 6 months of a non-March year-end).

## Step 2 — Companies Act registration (s.380) [4]
Within **30 days** of establishing the place of business, the foreign company must deliver to the Registrar:
(a) certified charter/MOA-AOA (translated if needed); (b) registered/principal office address; (c) directors/secretary particulars; (d) name/address of an Indian process-agent; (e) address of the Indian principal place of business; (f) particulars of any earlier opening/closing of a place of business in India; (g) a declaration of no director/representative conviction or debarment; (h) any other prescribed information. **Alterations** to any delivered particular must be notified within 30 days of the alteration. This is implemented via **e-Form FC-1**, supported by an attested copy of the RBI/AD-bank (or other regulator) approval, or a declaration that no approval is required [5].

## Interactions
`PROC-RBIFEMA-001` (closure — same Regulations, Reg.4(m)); `PROC-RBIFEMA-002` (FDI reporting — not applicable to BO/LO/PO, which are not equity-FDI vehicles); `PROC-RBIFEMA-003` (ODI — a different, outbound-investment regime); FCRA registration (`PROC-...FCRA-001` from a prior batch) as the alternative route for NGO/NPO foreign entities.

## Consequences
Opening a BO/LO/PO without RBI/AD-bank approval breaches Reg.3 (no penalty quantum independently verified this pass); failure to open within 6 months (or extension) cancels the approval; failure to file Form FC-1 within 30 days of establishment breaches s.380 (Companies Act general penalty provisions not independently re-verified here).

## Professional boundary
Eligibility assessment (profit track record, net worth), sector/country gating (Regulation 5), and the FC-1/RBI-approval coordination should involve a company secretary or FEMA consultant; the FNC and FC-1 filings themselves are largely procedural once eligibility is confirmed.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** applicant's country of incorporation/citizenship; sector of principal business; office type sought (BO/LO/PO); home-country profit-track-record years and net worth; NGO/NPO/foreign-government-body flag; FCRA-activity flag; construction/development-sector or NBFC flag.
**CONDITIONS:** IF office type = BO → require 5-year profit track record AND net worth ≥USD 100,000 [1]. IF office type = LO → require 3-year profit track record AND net worth ≥USD 50,000 [1]. IF applicant country = Pakistan, OR (sensitive-origin country AND location = J&K/NE/A&N), OR sector ∈ {Defence, Telecom, Private Security, I&B} (unless already approved), OR applicant is NGO/NPO/foreign-government body → RBI's own prior approval required, not just AD-bank [1]. IF NGO/NPO engaged in FCRA-covered activity → must use FCRA registration instead of this Regulation [1]. IF LO applicant is NBFC or construction/development-sector → 2-year validity, no further extension [1]. IF office established → FC-1 due to ROC within 30 days [4]. IF any FC-1 particular later changes → alteration return due within 30 days [4].
**OUTPUTS:** eligibility flag (BO/LO by track-record/net-worth); RBI-vs-AD-bank approval routing; LO validity-period flag (3-year standard vs 2-year NBFC/construction); FC-1 30-day compliance-calendar obligation; AAC annual compliance-calendar obligation (30 September).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Office type sought (BO/LO/PO) | Eligibility test selection | ENTFORM-013 | Yes | No | No | Yes |
| Home-country profit track record (years) and net worth | BO/LO eligibility | ENTFORM-013 | Yes | **Yes** (3/5 yrs; USD 50k/100k) | No | Yes |
| Applicant country of incorporation | Regulation 5 RBI-approval routing | ENTFORM-013 | Yes | No | No | Yes |
| Sector of principal business | Regulation 5 sector gating | ENTFORM-013 | Yes | No | No | Yes |
| NGO/NPO/foreign-government-body and FCRA-activity flags | Routes to FCRA instead | ENTFORM-013 | Yes | No | No | Yes |
| Date of establishing the Indian place of business | FC-1 30-day deadline | ENTFORM-013 | Yes | No | **Yes** (deadline) | Yes |

## Open questions (REQUIRES VERIFICATION)
Form FNC's exact field list and Annex B (permissible-activity Schedules I/II); the Master Direction on BO/LO/PO's consolidated procedural detail beyond the Regulations text itself; Form FC-1 instruction-kit field-level detail; monetary penalty quantum for Reg.3/s.380 non-compliance; whether any post-2019 amendment to FEMA 22(R) has altered these provisions.
