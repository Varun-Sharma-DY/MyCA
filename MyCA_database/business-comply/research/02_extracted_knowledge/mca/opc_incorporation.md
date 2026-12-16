# One Person Company (OPC) Incorporation — Extracted Knowledge

Sources: `../../01_raw_sources/mca/opc_incorporation/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-004`. Confidence: **PARTIALLY VERIFIED** (two commentaries opened; statute/rules and PIB not opened).

## What it is
A company with **one member** (Companies Act 2013 s.2(62) [4]) that gets limited liability and a separate legal identity for a sole founder. Formed through the same SPICe+ route as other companies (`../mca/company_incorporation.md`, `PROC-MCA-018`) with OPC-specific eligibility and nominee requirements.

## Who can incorporate (current)
- **Only a natural person who is an Indian citizen** [1]. Residents and **NRIs** are both eligible since **1 Apr 2021** (Companies (Incorporation) Second Amendment Rules 2021, G.S.R. 91(E), 1 Feb 2021) [1].
- "Resident in India" for OPC purposes = stayed in India for **not less than 120 days during the immediately preceding financial year** [1]. **Historical:** 182 days [1][2].

## Nominee
The OPC's MOA must name a **nominee** (2023 amendment per [2]); the nominee succeeds on the member's death/incapacity and may withdraw consent; a replacement-nominee procedure exists (timeline `REQUIRES VERIFICATION`) [2].

## Conversion
- **Current:** an OPC may convert to another company type **at any time**; the earlier thresholds (paid-up capital above ₹50 lakh or average annual turnover above ₹2 crore, and a two-year wait) were removed [1][2]. **Historical:** conversion compulsory within six months of crossing the thresholds [search extract].
- Forms: INC-5 discontinued; INC-6 revised for multiple conversion types [2].

## Compliance differences from other companies (repository-derived)
- **AGM:** OPCs are excluded from s.96 (`PROC-MCA-015`).
- **Board meetings:** OPC/small/dormant companies — one meeting per calendar half with a minimum 90-day gap; a single-director OPC cannot use that relaxed mode as recorded there (existing file).
- **Audit:** statutory audit is mandatory for every company regardless of turnover (`PROC-AUDIT-001`).
- **Director KYC/DIN/DSC:** `PROC-MCA-004`, `PROC-MCA-027`; **annual filings:** AOC-4, MGT-7A (`PROC-MCA-001/002`); **INC-20A:** `PROC-MCA-019`; **charges, deposits, RPT, CSR:** applicable per their thresholds and company class.
- **Small-company status:** an OPC may also qualify for small-company exemptions (fees, MGT-7A); pending Bill 2026 widens small-company limits — not law.

## Documents/information for SPICe+ (general, see PROC-MCA-018)
Name approval, MOA/AOA (with nominee), director (member) and nominee KYC (PAN, ID, address), consent of nominee, registered-office proof, DSC of the director, PAN/TAN/GST/EPFO/ESIC options in the SPICe+ bundle.

## Consequences
Ineligible member (non-citizen) → incorporation rejected; missing nominee → incorporation cannot complete; non-compliance follows the general company penalties (see linked procedures).

## Professional boundary
User-executable via SPICe+ with a professional for MOA/AOA drafting; advisory needed on OPC vs LLP vs proprietorship choice and on conversion planning.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** founder citizenship; founder residence days in the preceding FY; number of members; nominee named/consent; entity type sought; paid-up capital/turnover (no longer conversion triggers); intention to convert; other-company memberships.
**CONDITIONS:** IF proposed OPC AND founder is a natural person AND Indian citizen (resident or NRI) → eligible [1]. IF non-citizen or entity founder → not eligible for OPC [1]. IF OPC → nominee named in MOA [2]. IF residency test needed for classification → 120 days in the preceding FY [1]. IF OPC wants to convert → permissible at any time, no thresholds [1][2]. IF OPC → no AGM; relaxed board-meeting frequency (existing) ; statutory audit mandatory.
**OUTPUTS:** entity-choice eligibility (Y/N); SPICe+ filing with nominee; conversion form INC-6 option; downstream obligations list (AOC-4, MGT-7A, ADT-1, DIR-3 KYC, INC-20A).

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Founder citizenship and residence days | OPC eligibility | ENTFORM-004 | Yes | **Yes** (120 days classification) | No | Yes (pre-incorporation) |
| Nominee details and consent | MOA requirement | ENTFORM-004, MCA-018 | Yes | No | No | Yes |
| Other OPC memberships/directorships | Possible restrictions (unverified) | ENTFORM-004 | Yes | No | No | Later |
| Plan to convert/scale | Conversion timing | ENTFORM-004, MCA-011 | Yes | No | **Yes** | Later |

## Open questions (REQUIRES VERIFICATION)
Statute/Rules text and rule numbers; restrictions on activities and number of OPCs per person; nominee replacement timeline; SPICe+ OPC fields and fees; conversion procedure/time limits under INC-6; PIB release details.
