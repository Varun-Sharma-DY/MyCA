# Section 80G Approval — Extracted Knowledge

Sources: `../../01_raw_sources/income_tax/section_80g_registration/SOURCES.md` ([#]). Procedure `PROC-NONPROFIT-002`. Confidence: **PARTIALLY VERIFIED** (official 10BD/10BE manual and commentaries opened; statutes and circular not opened).

## What it is
Approval that lets an eligible trust/institution/NGO issue a donation certificate so **donors** can claim a deduction. Two separate tracks: (1) **exemption registration** of the institution (s.12A/12AB → s.332; `PROC-NONPROFIT-001`) and (2) **80G approval** (1961 Act s.80G; **2025 Act: institution approval s.354, donor deduction s.133**) [4]. Each has its own validity and renewal.

## Approval and renewal (1961 Act)
- Form **10AB** is used for 80G renewal; approvals are now for **five-year periods** rather than perpetual [1]. First-time/provisional approval durations not confirmed (search extracts elsewhere say 3 years for provisional).
- **Relief for late renewal:** a CBDT circular dated **2 Jul 2026** (as reported) permits condonation of delay for trusts whose approval expired 31 Mar 2026 and whose Form 10AB was due by 30 Sep 2025; jurisdictional Principal Commissioners/Commissioners are to process such applications by **31 Dec 2026** [1]. Circular number/text `REQUIRES VERIFICATION`.
- The 10-year validity introduced for 12AB registrations does **not** appear to extend to 80G in the sources opened [5].

## 2025 Act (from 1 Apr 2026)
80G donor deduction → **s.133**; institution approval → **s.354**, separate from s.332 registration and renewed separately (every 5 years per commentary) [4]. Existing approvals: transition treatment for 80G not confirmed (registration transition s.355(m) is described for RNPO status [4]).

## Institution obligations after approval
- **Form 10BD** — statement of donations for each FY from FY 2021-22, filed by every entity approved under s.80G (and s.35(1A)) [2]; due **31 May** following the FY in which donations were received (secondary [3]).
- **Form 10BE** — certificate of donations downloaded after Form 10BD and issued to donors; donors need it to claim 80G [2][3].
- Donor particulars must be captured accurately (names, addresses, amounts, mode) [2]; missing donor particulars can also make donations "anonymous" for exemption purposes (s.337, see NONPROFIT-001) [SOURCES #4 of NONPROFIT-001].

## Donor-side condition
Deductions under s.80G are available **only under the old tax regime** (per the CBDT-circular report) and subject to s.80G's own conditions [1]; donor limits (50%/100%, qualifying limits) not verified.

## Interactions
Exemption registration (NONPROFIT-001), ITR-7 (`PROC-ITAX-004`), donor's return (`PROC-ITAX-001` deductions), FCRA for foreign donations (NOT STARTED), GST/other.

## Professional boundary
Approval applications, renewals under relief circular, and donor-certificate compliance → CA.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** institution type; registration status; 80G/s.354 approval (date, validity, expiry); Form 10AB filing date; donations received by donor (PAN, amount, date, mode); financial year; law applicable (period).
**CONDITIONS:** IF institution has 80G approval → file Form 10BD for each FY (from FY 2021-22) by 31 May after the FY (verify) and issue Form 10BE [2][3]. IF approval expiring → renew via Form 10AB (five-year approvals) [1]. IF approval expired 31 Mar 2026 and 10AB missed the 30 Sep 2025 date → possible condonation route with processing by 31 Dec 2026 (verify circular) [1]. IF donor claims deduction → needs Form 10BE and old regime [1][3]. IF Tax Year ≥2026-27 → s.354/s.133 [4].
**OUTPUTS:** approval/renewal action; Form 10BD/10BE filings and deadline; escalation for lapsed approvals.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| 80G approval details (date, expiry, section) | Renewal, 10BD duty | NONPROFIT-002 | Yes | No | No | Yes |
| Donation register (donor PAN, amount, date, mode) | Form 10BD/10BE | NONPROFIT-002 | Yes | No | **Yes** | Yes |
| Donor's tax regime choice (individual donors) | Whether 80G usable | ITAX-001, NONPROFIT-002 | Yes | No | No | Already (regime) |
| Exemption registration status | Interplay | NONPROFIT-001/002 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
s.80G/s.133/s.354 texts; provisional approval duration; qualifying limits; circular of 2 Jul 2026; Form 10BD due date and late-fee rules under the 2025 Act; new form numbers; transition of existing 80G approvals.
