# GST Registration of Casual Taxable Person (CTP) & Non-Resident Taxable Person (NRTP) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/ctp_nrtp_registration/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 27** (special registration provisions for CTP/NRTP), **Section 2(20)** (CTP definition), **Section 2(77)** (NRTP definition). CGST Rules, 2017 — **Rule 13** (NRTP registration procedure), **Rule 11(2)/Rule 15** (validity, REG-11 extension). Cross-referenced in full to `../gst_registration.md` (general registration mechanics) and `../gstr_5.md` (NRTP's dedicated return).

## CTP vs. NRTP — the Core Distinction

| | Casual Taxable Person (CTP) | Non-Resident Taxable Person (NRTP) |
|---|---|---|
| Definition (Section 2(20)/2(77)) | Occasionally supplies goods/services in a State/UT **where they have no fixed place of business** — but **does** have a business presence somewhere in India | Occasionally supplies goods/services and has **no fixed place of business or residence in India at all** |
| Typical scenario | An Indian business exhibiting at a trade fair or executing a short-term project in a state it isn't otherwise registered in | A foreign business/individual undertaking a one-off supply of goods/services into India |
| Registration form | Standard **REG-01** (per one strong source) | Dedicated **REG-09** |
| Authorized signatory | Ordinary signatory rules | **Must** be an India-resident individual holding a valid PAN — a structural requirement given the applicant itself has no Indian presence |
| Return filed | **Ordinary GSTR-1/GSTR-3B** (like any regular taxpayer) — **not** GSTR-5 | **GSTR-5** specifically (cross-referenced to `../gstr_5.md`, not duplicated) |
| Annual return | **Not required** (an explicit carve-out, consistent with GSTR-9's exclusion list already documented in `../gstr_9.md`) | Not applicable — the entire registration is time-bound |
| ITC eligibility | `REQUIRES VERIFICATION` — not as clearly established as NRTP's restriction; appears closer to ordinary ITC eligibility given CTP's use of standard returns | **Restricted to ITC on imported goods only** — explicitly excludes ITC on local procurement and on imported services |

Both share the **same Section 27 advance-tax-deposit mechanism and 90-day time-bound validity structure** — the substantive commonality that justifies treating them under one procedure, per the task's framing, while keeping their distinct downstream compliance tracks (return type, ITC scope) clearly separated.

## Section 27(2) — The Advance Tax Deposit (Shared Mechanism)

- At the time of applying for registration, both CTP and NRTP must make an **advance deposit of tax equivalent to their own estimated tax liability** for the period the registration is sought.
- The applicant receives a **temporary reference number** from the portal to make this deposit; the **registration certificate is issued only after** the deposit appears in the applicant's Electronic Cash Ledger — i.e., registration itself is conditional on payment, a structurally different sequencing from ordinary GST registration (which does not require any upfront tax payment).

## Validity and Extension

- **Initial validity**: a maximum of **90 days** from the effective registration date, **or** the specific period requested (whichever is **earlier**) — this is a genuinely temporary registration, not an indefinite one requiring cancellation to end.
- **Extension**: **Form GST REG-11**, acknowledged only upon payment of **further advance tax for the extension period** — extension is not automatic or free; it requires a fresh estimated-liability deposit.
- `REQUIRES VERIFICATION` — the precise cap on total extension (commonly cited as a further 90 days, for a maximum combined ~180 days), not independently confirmed against a single authoritative primary-text source.

## NRTP-Specific Registration Mechanics

- **REG-09 application**: must be submitted **at least 5 days prior** to the commencement of business — a lead-time requirement not applicable to CTP registration under REG-01.
- **Self-attested passport copy** required.
- **Authorized signatory** must be an **India-resident individual with a valid PAN** — since the NRTP applicant itself, by definition, has no Indian presence to sign on its own behalf.

## Refund of Unutilized Advance Tax Deposit

- Both CTP and NRTP are entitled to a **refund of any balance of the advance tax deposit** remaining after their actual tax liability for the period is settled.
- **Critical sequencing condition**: this refund can only be claimed **after all returns have been furnished** for the **entire period** the registration certificate was in force — i.e., the refund is not available mid-registration, only at/after the natural conclusion of the temporary registration period.
- Filed via the GST Portal's **"Refund of Excess Balance in Electronic Cash Ledger"** category, after all liabilities are discharged.

## Dependencies on Other GST Procedures

- **GST Registration** (`../gst_registration.md`) — general registration mechanics, documents, and the broader Section 24 compulsory-registration list (both CTP and NRTP are themselves Section 24 compulsory categories, already noted there).
- **GSTR-5** (`../gstr_5.md`) — the NRTP's dedicated return, fully documented there.
- **GSTR-5A** (`../gstr_5a.md`) — a related but **distinct** category (OIDAR service providers), not merged with NRTP despite some conceptual overlap (an OIDAR provider is not necessarily an NRTP).
- **GST Refunds** (`../gst_refunds.md`) — the general Section 54 refund-application mechanics underlying the advance-tax-deposit refund.
- **GST ITC** (`../itc.md`) — NRTP's restricted ITC scope is a specific carve-out from the general Section 16 framework.

## Professional Escalation

Per `CLAUDE.md` §13:
- Estimating the correct advance tax deposit amount at the time of application — an under-estimate creates a compliance gap, an over-estimate ties up working capital until the post-period refund.
- Determining whether a specific short-term Indian business activity qualifies as CTP (Indian presence elsewhere) vs. requires an entirely separate, permanent registration.
- Any NRTP registration, given the foreign-entity coordination, authorized-signatory, and passport-documentation requirements involved.
- Timing the REG-11 extension application and its associated further advance-tax payment correctly against the original 90-day window.

## Sources

See `../../01_raw_sources/gst/ctp_nrtp_registration/SOURCES.md` (26 sources: 8 official/T1–T2, 18 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 27 framework, the CTP-vs-NRTP return-type distinction (GSTR-1/3B vs. GSTR-5), and NRTP's ITC restriction are well-corroborated. No conflict logged.

## Open Questions

1. CTP's own ITC eligibility scope — not as clearly established as NRTP's — `REQUIRES VERIFICATION`.
2. The precise cap on total REG-11 extension duration — `REQUIRES VERIFICATION`.
3. Whether CTP genuinely uses standard REG-01 in all cases, or has any CTP-specific form variant — cross-checked but not verified against a single authoritative primary-text comparison.
4. GSTR-10 (final return) applicability specifically to an expired/non-extended CTP or NRTP registration — identified as a natural question in scope but not deeply, independently researched in this pass; cross-referenced conceptually to `../gstr_10.md`.

## Expansion 2026-09-20 — CTP vs NRTP vs ordinary registration; extension cap resolved; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping:** this is the existing procedure (`PROC-GST-050`); NRTP returns are in `GSTR-5.md` (PROC-GST-012) and the advance-deposit refund in `GST-Refunds.md`; **expanded, not duplicated**. Sources this pass: official GST portal FAQ "Registration by Non-Resident Taxable Person" (Tier 2, opened); search extracts for Rule 13/REG-09/REG-11 (IndiaFilings, TaxGuru, Tax2Win, RegisterKaro); GST Council flyer on CTP (PDF located, **not readable**).

### Findings
- **CTP vs NRTP vs ordinary:** an ordinary registrant has a fixed place of business in the State and needs registration only above the threshold (existing GST registration procedures). A **casual taxable person** occasionally supplies in a State where it has no fixed place of business and must register **before** starting (no threshold); an **NRTP** occasionally supplies in India without a fixed place of business or residence in India. Both use the s.27 advance-deposit mechanism and time-limited registration.
- **Timing:** apply **at least 5 days before** commencement of business (official FAQ for NRTP; extracts for CTP).
- **Forms:** NRTP — **GST REG-09** (official FAQ); CTP — standard registration form REG-01 per existing file (extracts vary); **OIDAR** non-resident providers supplying to non-taxable online recipients use **REG-10** (extracts) and are a different regime (not NRTP).
- **Official FAQ prerequisites (NRTP):** an **authorised signatory in India** with valid PAN, Indian mobile and email; **PAN is not mandatory for the NRTP itself** — PAN/passport/TIN or a unique government identification number is used; a place of business in the registration State is mandatory; bank details on the Bank tab made optional from 27 Dec 2018.
- **Advance deposit:** tax in advance on the estimated liability for the registration period; no fixed minimum (official FAQ); temporary reference number and certificate only after the deposit (existing file).
- **Validity and extension (resolves the open verification item):** valid for the period specified in the application **or 90 days from the effective date, whichever is earlier**; **extension only once, for a further 90 days**, by application in **Form GST REG-11** with further advance tax (official FAQ; multiple extracts) — a maximum of 180 days in total. Existing statement of an unverified "commonly cited" cap is now supported by the official FAQ.
- **Returns and after:** NRTP files **GSTR-5** (existing); CTP returns per existing file; balance of the advance deposit is refundable after settlement (existing file, cross-ref `GST-Refunds.md`). Amendment and cancellation mechanics for CTP/NRTP and the interaction with REG-16/GST cancellation were **not** researched.
- **Finance Bill 2025/2026 changes:** search extracts show no change to s.27 in the 2025 GST amendments (penalty pre-deposit, ITC distribution, SEZ/FTWZ provisions changed) — `REQUIRES VERIFICATION` for later notifications.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** supplier's residence/presence (India resident vs non-resident); fixed place of business in the State (Y/N); occasional supply nature; State of supply; expected duration; estimated turnover/tax for the period; authorised signatory in India (PAN, mobile, email); PAN/passport/TIN of NRTP; type of supply (goods/services; OIDAR to non-taxable persons).
**CONDITIONS:** IF supplies taxable goods/services occasionally in a State without a fixed place of business AND resident → CTP. IF non-resident with no fixed place of business/residence in India → NRTP. IF OIDAR to non-taxable online recipients → REG-10 regime. IF CTP/NRTP → apply ≥5 days before commencement; advance deposit of estimated tax; certificate valid the lesser of requested period or 90 days; extend once by 90 days (REG-11) with further deposit. IF NRTP → authorised signatory in India required; PAN of NRTP not mandatory. IF registration ends → refund of unutilised advance balance.
**OUTPUTS:** registration type; form (REG-09 / registration form for CTP / REG-10 / REG-11); advance deposit amount; validity and expiry date; returns (GSTR-5 for NRTP); refund of balance; escalation for estimating deposit and multi-State events.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Existing GST registrations by State (fixed places of business) | CTP need (no fixed place in the State) | GST-050, GST registration procedures | Yes | No | **Yes** (event in a new State) | Yes |
| Planned temporary events/exhibitions/events in other States (dates, expected sales) | CTP trigger and deposit | GST-050 | Yes | **Yes** (estimated tax) | **Yes** | Event log |
| Non-resident supplier status and India presence | NRTP/OIDAR classification | GST-050, GST-012 | Yes | No | No | Later |
| Authorised signatory in India (PAN, mobile, email) | NRTP registration | GST-050 | Yes | No | No | Later |
| CTP/NRTP registration validity dates and extension used | Expiry tracking | GST-050 | Yes | No | **Yes** | Yes |
