# Procedure: GST Registration

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/gst_registration/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** — one important open conflict (special-category-states list, see below) and several REQUIRES VERIFICATION flags; two primary-fetch attempts made, one succeeded.

## Legal Basis

- **Section 22, CGST Act, 2017** — persons liable for registration (threshold-based) [12].
- **Section 23, CGST Act, 2017** — persons not liable for registration [16, 17].
- **Section 24, CGST Act, 2017** — compulsory registration in certain cases, irrespective of threshold [14, 15].
- **Section 25, CGST Act, 2017** — procedure for registration, including Sec. 25(2) (multiple places of business within a state) [43, 44] and Sec. 25(3) (voluntary registration) [18, 19].
- **Section 27, CGST Act, 2017** — special provisions for casual taxable persons and non-resident taxable persons (implied by the 90-day validity/advance-deposit framework found; section number not independently confirmed against primary text in this pass — **REQUIRES VERIFICATION**).
- **Section 29, CGST Act, 2017** — cancellation or suspension of registration [35].
- **Section 30, CGST Act, 2017** — revocation of cancellation (implied by the REG-21/22 framework; section number not independently confirmed against primary text — **REQUIRES VERIFICATION**).
- **Section 52, CGST Act, 2017** — TCS collection by e-commerce operators, relevant to their compulsory-registration status [45, 46].
- **Section 122, CGST Act, 2017** — penalty for failure to register [6, 41, 42].
- **Rule 8, CGST Rules, 2017** — application for registration (Form REG-01) [1, 24, 25].
- **Rule 9, CGST Rules, 2017** — verification and grant of registration (base 3-working-day timeline; amended in practice to a 7-working-day standard, per Notification-driven changes — see Application Timeline below) [1, 28, 29].
- **Rule 10, CGST Rules, 2017** — issue of registration certificate (REG-06) [30, 31].
- **Rule 11, CGST Rules, 2017** — separate registration for multiple places of business within a state [7, 43, 44].
- **Rule 12, CGST Rules, 2017** — grant of registration to persons required to deduct/collect tax at source (implied; not independently confirmed against primary text — **REQUIRES VERIFICATION**).
- **Rule 13, CGST Rules, 2017** — grant of registration to non-resident taxable persons (implied by REG-09 form reference [39, 40]; not independently confirmed against primary text — **REQUIRES VERIFICATION**).
- **Rule 19, CGST Rules, 2017** — amendment of registration (REG-14, core/non-core fields) [3, 32].
- **Rule 20–22, CGST Rules, 2017** — application/order for cancellation, show-cause, cancellation order (REG-16 through REG-20) [33, 34, 35, 36].
- **Rule 21A, CGST Rules, 2017** — suspension of registration [5, 35].
- **Rule 23, CGST Rules, 2017** — revocation of cancellation (REG-21/22) [37, 38].
- **Notification No. 10/2019–Central Tax** (7 March 2019) — raised the goods-registration threshold to ₹40 lakh, with a state opt-in/opt-out mechanism for the ₹20 lakh threshold [9, 10, 21, 22]. **See the logged conflict on exactly which states currently apply which threshold: `../../05_conflicts_and_review/conflicts/gst_special_category_states_threshold.md`.**

## Applicability

### Who is required to register — threshold-based (Section 22)

- **Normal-category states/UTs:** ₹40 lakh aggregate turnover in a financial year for suppliers **exclusively of goods**; ₹20 lakh for suppliers of services (or of both goods and services) [1, 11, 13, 21].
- **Special-category states/UTs:** ₹20 lakh (goods) / ₹10 lakh (services) as the *statutory* halved default — but subject to each state's own election under Notification 10/2019–CT and its predecessor notifications. **The exact current state-by-state list is disputed across sources — see the logged conflict.** The best-anchored version found (via Notification 10/2019–CT) states: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Puducherry, Sikkim, Telangana, and Tripura retained ₹20 lakh; Assam and Jammu & Kashmir opted up to ₹40 lakh [21, 22]. **This should be independently re-confirmed as still current before being relied upon — REQUIRES VERIFICATION.**
- Constitutionally, "special category states" is defined by reference to Article 279A(4)(g) of the Constitution [12] — note that at least one state in the "opted for ₹20L" list (Telangana) is not itself a constitutionally-designated special category state, illustrating that the *threshold election* and the *special-category designation* are related but not identical concepts.

### Who is required to register — compulsory, irrespective of threshold (Section 24)

The following must register regardless of turnover [14, 15]:
- Persons making any **inter-state taxable supply**.
- **Casual taxable persons** making taxable supply.
- Persons required to pay tax under **reverse charge**.
- **E-commerce operators** required to collect TCS under Section 52 — no turnover threshold applies to them at all [45].
- Persons who supply goods/services **through** an e-commerce operator that is required to collect TCS (Section 24(ix)) — **but subject to a specific carve-out**: per one source, service suppliers through an ECO remain exempt from compulsory registration if their turnover is below ₹20 lakh, and (per a further, more recent easing) goods suppliers through an ECO are similarly only liable to register once their turnover exceeds the normal ₹40 lakh threshold, rather than being compulsorily registrable from ₹0 turnover [46]. **This is an important, easily-missed nuance — the blanket "e-commerce suppliers must always register regardless of turnover" statement found in several sources appears to be outdated or overstated relative to the current carve-out; flagged REQUIRES VERIFICATION against the specific enabling notification, which was not identified by number in this pass.**
- **Non-resident taxable persons** making taxable supply.
- Persons required to deduct tax under Section 51 (TDS deductors under GST).
- Persons who supply goods/services on behalf of another taxable person, whether as an **agent** or otherwise (including clearing & forwarding agents storing/selling on behalf of a principal) [15].
- **Input Service Distributors** (registration required for ISD status itself, distinct from the ISD's exclusion from GSTR-3B noted in `gstr_3b.md`).
- Any other category as may be separately notified by the Government.

### Who is NOT required to register (Section 23)

- Any person engaged **exclusively** in supplying goods/services that are wholly exempt from tax or not liable to tax at all [16, 17]. **Important:** this exemption applies only where the person's activity is *exclusively* exempt/non-taxable — a person with even partial taxable activity is treated as liable for registration on the whole (i.e., mixing a small taxable activity into an otherwise-exempt business does not preserve the Section 23 exemption) [17].
- An **agriculturist**, to the extent of supply of produce out of cultivation of land [16, 17].
- A person engaged in inter-state supply of taxable services as a **job worker**, or providing services on their own account, up to the aggregate turnover threshold, per Section 23(2)-type notified exemptions (specific notified categories not exhaustively catalogued in this pass — **REQUIRES VERIFICATION** for the precise current list of Section 23(2) notified exemptions).

### Voluntary registration (Section 25(3))

A person not otherwise required to register may apply voluntarily [18, 19]. Once voluntarily registered, the person must comply with all applicable GST provisions exactly as a mandatorily-registered person would (no lighter compliance regime for voluntary registrants) [18]. Commonly cited benefits: ability to claim input tax credit; ability to conduct inter-state supply without the Section 24(i) forced-registration-at-any-turnover trigger being a surprise; ability to issue GST-compliant tax invoices, which larger/GST-registered customers often require before engaging a supplier [18, 19]. **One source claims a voluntarily-registered person cannot apply for cancellation before completing one year of registration** [19] — this specific restriction was reported by only a single source in this pass and is flagged **REQUIRES VERIFICATION**.

### Casual taxable persons (CTP)

A person who occasionally undertakes transactions involving supply of goods/services in a state/UT where they have no fixed place of business [39]. Registration: Form GST REG-01 (same form as normal taxpayers, per one source) [39, 40] — **note a mild inconsistency across sources on whether CTP uses REG-01 or a CTP-specific variant; the weight of sources points to REG-01, treated as the better-supported answer, but flagged for confirmation.** Must make an **advance deposit of tax** equal to the estimated tax liability for the registration period, at the time of application [39, 40]. Certificate validity: the period specified in the application, or **90 days from the effective date of registration, whichever is earlier** [39, 40]. Extendable by a further period not exceeding 90 days, via Form GST REG-11, on payment of additional estimated tax for the extension period [40]. The advance deposit is refundable after adjustment against actual liability, but only once all returns for the entire registered period have been furnished [40].

### Non-resident taxable persons (NRTP)

A non-resident person occasionally undertaking transactions involving supply of goods/services, without a fixed place of business/residence in India [39]. Registration: **Form GST REG-09**, filed electronically [39] — distinct from the standard REG-01. Same advance-tax-deposit and 90-day (extendable) validity framework as CTP applies [39, 40].

### E-commerce operators and sellers

- **E-commerce operators** collecting TCS under Section 52 must register regardless of turnover [45].
- **E-commerce operators facilitating supplies under Section 9(5)** (specified services where the ECO itself is deemed the supplier, e.g., certain passenger transport/accommodation services) carry additional registration/compliance nuances not deeply researched in this pass — flagged for a dedicated follow-up if MyCA later builds an e-commerce-specific procedure.
- **Sellers/suppliers using an e-commerce platform** are subject to the nuanced threshold carve-out described above under Section 24 — not a blanket "always register" rule as often stated in secondary summaries [46].

### Multiple places of business / multiple registrations

- Default rule: **one registration per state/UT per PAN** [43].
- Since amendment effective 1 February 2019, a person with **multiple places of business** within a single state/UT may obtain a **separate GSTIN for each place of business**, if desired, subject to conditions prescribed in Rule 11 [7, 43, 44]. The earlier "business vertical" framing was replaced by a "multiple places of business" framing in later amendments [43].
- Different legal entities, different PANs, or different states each independently require their own separate registration — this is not an area of genuine dispute across sources [43].

## Trigger

- Crossing the applicable Section 22 turnover threshold (goods/services × normal/special-category state, per Applicability above).
- Falling within any Section 24 compulsory-registration category, irrespective of turnover.
- Commencing casual or non-resident taxable activity (Section 27-type provisions).
- A voluntary election under Section 25(3).

## Frequency

One-time event per registration (not a recurring filing) — though a business's *obligation* to remain registered is continuous once triggered, and casual/NRTP registrations are inherently time-bound (90 days, extendable).

## Deadline

- **Standard registration:** within **30 days** from the date on which the person becomes liable to register [1, 11].
- **Casual taxable person / non-resident taxable person:** must apply **at least 5 days prior to commencement of business** — this specific pre-commencement lead time was referenced only implicitly across sources in this pass (via the "advance deposit at time of application, before starting activity" framing) and is **not independently confirmed with a specific "5 days" figure against a primary source — REQUIRES VERIFICATION** before being relied upon as an exact number.
- **Effective date of registration:** if the application is submitted within the 30-day window, registration is effective from the date the person **became liable** to register (i.e., backdated to the liability trigger date); if submitted after 30 days, effective only from the **date registration is actually granted** [30].

## Prerequisites

- PAN of the business/entity (and of the proprietor, for a proprietorship) [1, 24, 25].
- Valid mobile number and email address for OTP verification [1, 24, 25].
- For casual/NRTP: an estimate of tax liability for the registration period, to compute the advance deposit [39, 40].
- From the risk-based Aadhaar/biometric rollout (see below), the applicant's own Aadhaar (or that of the authorized signatory/promoter/partner) may be required for authentication, with biometric + in-person document verification at a GST Suvidha Kendra for applicants flagged high-risk or otherwise selected by GSTN's risk-based system [26, 27].

## Required Business Information

- Legal name, trade name (if different), constitution of business (proprietorship/partnership/company/LLP/etc. — cross-reference `../../00_master/ENTITY_TYPES.md`).
- PAN.
- State/UT and jurisdiction (Centre/state ward).
- Principal place of business, and any additional places of business.
- Nature of business activity; goods/services dealt in (HSN/SAC-level detail expected on the form, not independently detailed field-by-field in this pass).
- Details of promoters/partners/directors/karta/trustees as applicable to the entity type.
- Authorized signatory details.
- Bank account details.

## Required Financial Information

- Estimated/actual aggregate turnover (to establish threshold applicability).
- For CTP/NRTP: estimated tax liability for the registration period (to compute the advance deposit).

## Required Documents

Per the REG-01 process [1, 24, 25]:
- PAN card.
- Photographs of promoters/partners/proprietor/authorized signatory.
- Proof of constitution of business (partnership deed, incorporation certificate, etc., per entity type).
- Proof of principal place of business (and additional places, if any) — e.g., electricity bill, property tax receipt, ownership/rent/lease document.
- Identity and address proof for the business and the authorized signatory.
- Bank account proof — a soft copy of the passbook/statement (or similarly, a cancelled cheque, per common practice — the exact accepted document types beyond "passbook/statement" were not exhaustively catalogued in this pass).
- Authorization form (e.g., board resolution or letter of authorization for the authorized signatory, per entity type).

## Authorized Signatory Requirements

The application requires nomination of an authorized signatory, captured in a dedicated tab of the REG-01 form ("Authorized Signatory," alongside "Authorized Representative" as a separate, related tab) [24]. Cross-reference `../../00_master/ENTITY_TYPES.md`'s "Key responsible persons" per entity type for who is eligible to serve in this role (e.g., a director for a company, a designated partner for an LLP).

## Principal / Additional Places of Business

The REG-01 form has dedicated tabs for "Principal Place of Business" and "Additional Places of Business" [24] — a business can register multiple additional places of business under the same GSTIN (distinct from the separate-GSTIN-per-place-of-business option under Rule 11, which is elective, not mandatory).

## PAN / Entity Information

GST registration is fundamentally PAN-linked: default architecture is one GSTIN per PAN per state (subject to the Rule 11 multiple-registration option). Cross-reference `../../00_master/REGISTRATION_UNIVERSE.md` §1 (PAN) — PAN must already be held before GST registration can be applied for.

## Bank/Account Information

Bank account details, evidenced by a passbook/statement copy, form part of the standard REG-01 document set [24]. **Note:** whether bank-account details remain a mandatory-at-application-time field, or have become an optional/post-registration-addable field in more recent portal iterations (a change reported for various GST portal fields over the years), was **not independently confirmed in this pass — REQUIRES VERIFICATION.**

## Verification Requirements / Government Verification Process

### Standard (non-biometric) path
- Application examined by the jurisdictional proper officer.
- If found in order, approval is granted — the **base statutory timeline under Rule 9 is 3 working days** [1], but this has been **practically extended to 7 working days as the standard deemed-approval timeline** via later amendment [28, 29] — i.e., 3 days is the original provision, 7 days is the current general standard. **Both figures are correctly sourced to different points in the rule's history; treat 7 working days as the current standard unless a specific applicant is in the low-risk/Aadhaar-authenticated fast-track category described below.**
- If deficient, the officer issues **Form GST REG-03** (notice for additional information/clarification) within the applicable window; the applicant responds via **Form GST REG-04** within **7 working days** of receiving the notice [1, 28, 29].
- If the response is unsatisfactory or not filed, the officer may reject the application (form/number for the rejection order not independently identified in this pass — likely REG-05 per common GST-form-numbering convention, but **not confirmed against a primary or even a specific secondary source in this research pass — REQUIRES VERIFICATION** rather than asserted).

### Risk-based Aadhaar/biometric path (recent rollout)
- For applicants identified as **low-risk** under a system-driven risk assessment (Rule 9A / Rule 14A-type fast-track provisions, per one source [28]), and who complete Aadhaar e-KYC authentication, deemed approval can occur within **3 working days** [28, 29].
- For applicants who either fail Aadhaar authentication, do not opt for it, or whom the proper officer otherwise decides require physical verification, the timeline extends to **30 days**, and the applicant must complete **biometric-based Aadhaar authentication and in-person document verification at a designated GST Suvidha Kendra** [26, 27, 28, 29].
- This biometric requirement has been rolled out **progressively, state by state**, rather than nationally in one step — e.g., reported effective dates include Uttar Pradesh (15 March 2025), Assam (1 April 2025), and Sikkim (1 May 2025) [26]. **This state-by-state rollout list is not exhaustive — only a handful of states' effective dates were identified in this pass; the current (2026) full-India rollout status was not independently confirmed. REQUIRES VERIFICATION for any state not explicitly listed here.**

## GSTIN Issuance

Upon approval, a **15-digit GSTIN** is issued, structured as: 2-digit state code, 10-character PAN, 1-digit entity code (for multiple registrations against the same PAN within a state), 1 default check-adjacent digit ("Z" by default), and 1 checksum digit [1, 30]. (The exact meaning of each of the final 3 characters beyond "entity code + checksum" was described somewhat loosely across sources — treated as SUPPORTED at the structural level, not verified digit-by-digit against primary documentation.)

## Registration Certificate

**Form GST REG-06** — the official registration certificate, digitally signed and system-generated, downloadable from the GST Portal [30, 31]. Contains: legal name, trade name, constitution, principal and additional places of business, effective date of registration, jurisdiction, GSTIN, a QR code for verification, and (for casual/NRTP registrations specifically) the validity period [30]. For normal taxpayers, the registration remains valid **until cancelled**; for CTP/NRTP, validity is time-bound as described above [30].

## Amendment of Registration

- **Form GST REG-14** is used for all amendment applications [3, 32].
- **Core fields** (legal name of business, principal place of business, additional places of business, details of partners/directors/designated partners) require **jurisdictional officer approval**; if approved, an order issues in **Form GST REG-15**, generally **within 15 working days**; if the officer neither approves nor queries within the prescribed time, the amendment is **deemed approved** [32].
- **Non-core fields** (trade name, mobile number, email, authorized signatory, bank account details) are **auto-approved** immediately on submission via DSC/EVC, with no officer review [32].
- Amendments must generally be filed **within 15 days** of the event necessitating the change [32].
- **Restriction:** a pending core-field amendment (ARN generated, not yet approved) blocks the filing of any non-core-field amendment until the core-field application is resolved [32].

## Cancellation

### Voluntary (by the taxpayer)
- **Form GST REG-16**, filed within **30 days** of the event necessitating cancellation (business discontinuation/closure, transfer including proprietor's death, change in constitution, or falling below the threshold with no ongoing Section 24 trigger) [33]. The form captures the reason, desired effective date, closing-stock detail, and ITC-reversal computation [33].
- If the officer has queries, **Form GST REG-18** (show-cause) is issued, with a **7-working-day** response window [33, 35, 36].
- If satisfied, the officer issues the cancellation order in **Form GST REG-19**, generally within **30 days of the application** [33]; the effective date of cancellation is at the officer's determination (the taxpayer's requested date, the order date, or another date the officer considers appropriate) [33].
- No government fee is charged for filing REG-16 [33].

### Suo moto (by the tax officer)
- Grounds and process governed by **Section 29(2)** and **Rule 21A** [35, 36].
- The officer issues a show-cause notice in **Form GST REG-17** [35, 36].
- On issuance of the SCN, the GSTIN status changes to **"Suspended"** — the taxpayer cannot issue tax invoices or file returns for periods after the suspension date while suspended [35, 36].
- The taxpayer has **7 working days** to respond via **Form GST REG-18** [35, 36].
- If the reply is satisfactory, proceedings are dropped via **Form GST REG-20**, and status reverts to "Active" [35, 36].
- If unsatisfactory or no reply, the officer issues **Form GST REG-19**, cancelling the registration from a determined effective date [35, 36].

## Suspension

Automatic upon issuance of a suo moto cancellation show-cause notice (Rule 21A) [35, 36] — a distinct, intermediate status between "Active" and "Cancelled," during which normal compliance activity (invoicing, return filing for post-suspension periods) is restricted. Not independently researched beyond this summary-level description in this pass (e.g., the precise scope of what remains permitted during suspension was not exhaustively detailed).

## Revocation of Cancellation

- **Form GST REG-21**, filed by the registered person whose registration was cancelled (suo moto only — voluntary/self-requested cancellations are not typically revocable in the same sense) [37, 38].
- **Time limit: genuinely disputed across sources in this pass.** One source states 30 days from service of the cancellation order; another (and the more recently-dated/detailed sources) states a **90-day** window, extendable by up to a further 180 days on sufficient cause, with intermediate 30-day extension tiers available from the Additional/Joint Commissioner and then the Commissioner [37, 38]. **Given the more detailed, more recently-dated sources converge on 90 days (with extension provisions), this extraction treats 90 days as the better-supported current figure — but this is flagged REQUIRES VERIFICATION, since it's plausible the law was amended from an original 30-day limit to the current 90-day limit at some point, similar to the 3-day→7-day registration-approval evolution documented above, and this specific evolution was not independently confirmed.**
- **Precondition:** if cancellation resulted from non-filing of returns, all pending returns must be filed and all outstanding tax/interest/late fee/penalty paid before the system will even permit a revocation application to be filed [37, 38].
- If satisfied, the officer issues **Form GST REG-22**, ideally within 30 days of the application [37, 38].

## Consequences of Not Registering When Required

- **Penalty under Section 122:** ₹10,000 or 10% of the tax due, **whichever is higher** [6, 41, 42].
- **Tax recovery:** the business remains liable for the tax that should have been charged/paid during the unregistered period, plus applicable interest [41].
- **Goods detention/seizure:** goods transported or stored without proper GST registration/documentation can be detained or seized under **Section 129**, released only after payment of tax, penalty, and other dues [41].
- **Further legal consequences**, including potential prosecution in cases of willful non-compliance, were referenced generally but not independently detailed (specific prosecution thresholds/provisions) in this pass [41].

## Exceptions and Special Cases

- Section 23's exclusively-exempt-supply and agriculturist exemptions (see Applicability).
- The e-commerce goods/services-supplier threshold carve-out under Section 24(ix) (see Applicability) — flagged as commonly mis-stated in secondary sources as an absolute rule.
- Special-category-state threshold elections — **unresolved conflict, see logged conflict file.**
- CTP/NRTP time-bound registration, distinct from the "valid until cancelled" norm for regular taxpayers.
- The Rule 11 multiple-registrations-within-a-state option (elective, not a separate applicability category as such).

## Open Questions

1. **Special-category-states list and current threshold elections** — formally logged as an unresolved conflict (`../../05_conflicts_and_review/conflicts/gst_special_category_states_threshold.md`); do not encode into `01_applicability/`/`04_rules/` until resolved.
2. **E-commerce supplier threshold carve-out** — the specific notification enabling the goods/services threshold exemption for ECO-facilitated suppliers was not identified by number; the *existence* of the carve-out is reasonably well-supported, but the exact conditions/effective date are not.
3. **CTP/NRTP pre-commencement lead time** (commonly cited elsewhere as "5 days before commencing business") — not independently confirmed with that specific figure against a primary source in this pass.
4. **Revocation-of-cancellation time limit** — 30 days vs. 90 days discrepancy; 90 days treated as better-supported but not confirmed as to whether/when the law changed from 30 to 90.
5. **Rejection order form number** — commonly expected to be REG-05 by GST form-numbering convention, but not independently confirmed in this specific research pass.
6. **Bank account details — mandatory-at-application vs. optional/deferred** — not independently confirmed for the current portal version.
7. **Full state-by-state biometric/Aadhaar rollout status as of 2026** — only a handful of specific state effective dates were found; not a complete national picture.
8. **Section 23(2) notified exemption categories** beyond the job-worker example — not exhaustively catalogued.
9. **Precise scope of restrictions during "Suspended" status** — described only at a summary level.

## Sources

See `../../01_raw_sources/gst/gst_registration/SOURCES.md` for the full numbered list (46 sources: 1 directly-fetched official CBIC page, 1 failed primary-fetch attempt, several T1 primary-repository pages cited via secondary description only, and the balance T3–T5 secondary sources).

## Verification Status

**SUPPORTED — NOT VERIFIED.** One formally logged unresolved conflict (special-category states). Multiple points flagged `REQUIRES VERIFICATION` above rather than presented as settled fact. One primary-source fetch succeeded (CBIC registration-rules page); one failed (GST Council flyer, unreadable PDF); several primary CBIC repository pages (Rule 11, Rule 21A, Section 122) were not independently fetched at all and are relied upon only via secondary description.
