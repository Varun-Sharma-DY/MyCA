# DSC / MCA e-Filing Prerequisites — Extracted Knowledge

Sources: `../../01_raw_sources/mca/mca_dsc_efiling_prerequisites/SOURCES.md` ([#]). Procedure `PROC-MCA-027` (NEW). Confidence: **PARTIALLY VERIFIED** (official MCA pages returned 403; one commentary opened; DSC class discrepancy).

## DSC vs DIN — do not conflate
| | **DIN** | **DSC** |
|---|---|---|
| What | Unique identification number of a person who is or intends to be a director (s.153; DIR-3 / SPICe+) | Class 2/3 digital certificate on a token/e-sign used to sign e-forms electronically [1][2] |
| Issued by | MCA | Licensed Certifying Authority (CCA framework) [2] |
| Needed by | Every individual director/intending director | Only persons who **sign e-forms** on behalf of the company or as professionals — not every director [1] |
| Relationship | DSC association for a director requires an approved/active DIN [1][4] | A DSC does not confer directorship |
| Lapse consequence | DIN deactivation for missed DIR-3 KYC (`../mca/dir3_kyc.md`) | Cannot sign/submit e-forms until valid DSC is (re)associated |

## Who requires DSC and for what
- **Directors/authorised signatories** who sign e-forms (INC, DIR-12, AOC-4, MGT-7, PAS-3, SH-7, CHG, STK-2 etc. — signatory rules per form vary; not verified for each form). Existing repo note: STK-2 needs one director with active DIN/DSC (`../mca/strike_off_stk2.md`).
- **Practising professionals** (CA/CS/CMA) who certify/sign forms; e.g., DIR-6/DIR-7 require a professional's digital signature [5].
- **Managers, secretaries, CEO** (with PAN/DIN as applicable) who sign [1].
- **Foreign directors** must obtain a DSC from an **Indian** Certifying Authority [1].

## MCA V3 prerequisites and process
1. Have a valid **signing DSC** (Class 2 per MCA snippet [2] and commentary [1]; some guides say Class 3 — see conflict) issued by a licensed CA (issuance ~3–7 days per MCA snippet [2]).
2. Hold an MCA **Business User** account: Directors and designated partners must use a Business User account — a Registered User account cannot register DSC linked to DIN/DPIN [4].
3. Director's **DIN must be approved and active** [4]; DIR-3/DIR-6 details must match records [1].
4. Use **Associate DSC** (MCA Services) and the DSC registration utility with the token inserted; select role (Director / Manager-Secretary / Practising Professional); enter DIN or PAN; validate certificate; submit [1][4]. DSC association maps the DSC to the user ID [2].
5. Filing authentication: forms are signed by the associated DSC(s) before submission (signatory combinations per form not verified).

## Validity and renewal
DSCs are usually valid one or two years; on renewal the association process is repeated with the new certificate [1]. Expiry alerts, revocation and lost-token handling not researched.

## MCA V2 vs V3
V2 permanently discontinued 18 June 2025; all filings on V3 (from `../mca/strike_off_stk2.md`). Older V2 DSC registration pages appear in search results and must not be used.

## Consequences
No DSC/lapsed DSC = cannot submit e-forms; late filing fees/penalties of the underlying form apply. Not a standalone penalty.

## Professional boundary
User-executable; certifying-authority selection and token issues are commercial/technical. Professional DSCs needed where the form requires certification.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** person role (director, designated partner, authorised signatory, professional, foreign director); DIN status; DSC class, issuer, expiry; MCA user type (Business/Registered); association status; forms planned and their signatory requirements; nationality/residence.
**CONDITIONS:** IF person signs an MCA e-form → valid associated DSC required [1][2]. IF role is director → DIN approved and active required for association [1][4]. IF foreign director → DSC from Indian CA [1]. IF DSC expired/renewed → re-associate [1]. IF Registered User account → cannot associate DIN-linked DSC; needs Business User [4]. Class requirement: Class 2 or above (verify).
**OUTPUTS:** DSC required (Y/N per signatory); registration action; expiry reminder; blocked-filing flag; escalation to professional for certification forms.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| DSC holders (person, class, issuer, expiry, associated Y/N) | Ability to file | MCA-027 and all MCA e-form procedures | Yes (per person) | No | No | Yes |
| Authorised signatory list per company/LLP | Who signs | MCA-027, MCA-008 | Yes | No | No | Yes |
| MCA V3 account type and status | Association | MCA-027 | Yes | No | No | Later |
| Pending MCA filings and their signatory requirements | Readiness check | MCA-027, all MCA | Yes | No | **Yes** | Later |
| Foreign directors/signatories | Indian-CA DSC route | MCA-027, MCA-008 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
Official MCA text on DSC class and association; per-form signatory rules; e-Sign alternatives; fees; certifying authority list; expiry handling; whether at least one director must hold DSC at incorporation (search extract only).
