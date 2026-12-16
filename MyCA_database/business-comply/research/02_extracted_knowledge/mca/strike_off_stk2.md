# MCA Company Strike-Off / Removal of Name (STK-2) — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/mca/strike_off_stk2/SOURCES.md`. Converts the existing `PROC-MCA-005` placeholder.

## Legal Basis

**Companies Act, 2013 — Section 248** — **248(1)** (ROC-initiated/compulsory strike-off, not deeply researched here) and **248(2)** (voluntary strike-off, this file's focus). Filed on **MCA V3**, routed to **C-PACE** (Centre for Processing Accelerated Corporate Exit).

## Eligibility — the "Clean 3-Month Lookback" (Current)

A company must be in good standing on all debts and, in the **3 months preceding** the STK-2 application, must **not** have:
- Changed its name,
- Shifted its registered office,
- Had any prosecution pending, or
- Any active charges registered against it (cross-referenced to `../charges_creation_satisfaction_chg.md` — an outstanding CHG-1 filing with no corresponding CHG-4 satisfaction is a direct bar to strike-off).

**Pre-filing checklist**: annual filings (AOC-4, MGT-7) current, no open charges, all statutory dues (income tax, GST, EPFO, ESIC) settled.

## Documents and Certification (Current)

| Document | Requirement |
|---|---|
| **STK-2** | The application itself — ₹10,000 fee, filed on MCA V3; only **one authorised director** needs an active DIN/DSC to sign it electronically |
| **STK-3** | Indemnity bond — **all directors** must physically sign |
| **STK-4** | Affidavit — **all directors** must physically sign |
| **STK-8** | Statement of accounts, **audited/certified by a Chartered Accountant**, made up to a date **no more than 30 days** before the STK-2 application |

**The signature-requirement split is notable**: the electronic STK-2 form needs only one director's active DIN, but the underlying STK-3/STK-4 paper documents need every director's physical signature — a company with a director whose DIN is currently deactivated (`../dir3_kyc.md`) can still submit STK-2 through another director, but cannot complete STK-3/STK-4 without that director's physical participation.

## Voluntary vs. Compulsory Strike-Off (Task-Required Distinction)

| | Voluntary (Section 248(2)) | Compulsory (Section 248(1)) |
|---|---|---|
| Initiated by | The company | The ROC, on reasonable cause to believe the company is not carrying on business |
| This file's coverage | Fully documented | **Not deeply researched** — flagged as an open question |

## Dormant Company (Section 455) as an Alternative — Not Researched

A company that is inactive but does not wish to be struck off (e.g., to preserve its corporate shell) may instead apply for **dormant status** under Section 455 via **Form MSC-1**. This was identified only via a cross-reference in `../aoc4_financial_statements.md`'s CCFS-2026 sources (which note a 50%-fee MSC-1 option) and **not independently researched** — flagged as a materially adjacent, distinct compliance path.

## Revival/Restoration After Strike-Off — Not Deeply Researched

Section 252 permits an application to the **NCLT within 20 years** for restoration, by the company, a member, a creditor, or the ROC itself. Not independently, deeply researched in this pass.

## Dependencies on Other Procedures

- **Charges** (`../charges_creation_satisfaction_chg.md`) — an active, unsatisfied charge is a direct bar to strike-off.
- **AOC-4 / MGT-7** (`../aoc4_financial_statements.md`, `../mgt7_annual_return.md`) — must be current before applying.
- **DIR-3 KYC** (`../dir3_kyc.md`) — the signing director's DIN must be active.
- **CCFS-2026** (`../aoc4_financial_statements.md`) — cross-referenced as also offering a reduced STK-2 fee for companies with pending annual filings; same time-sensitivity caveat applies.

## Professional Escalation

Per `CLAUDE.md` §13:
- The STK-8 statement-of-accounts certification is inherently CA-only.
- Any pending-liability or contingent-litigation assessment before applying.
- Dormant-status-vs-strike-off decision.
- Revival/restoration applications.

## Sources

See `../../01_raw_sources/mca/strike_off_stk2/SOURCES.md` (12 sources: 6 official/T1–T2, 6 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The STK-2/STK-3/STK-4/STK-8 document set, the ₹10,000 fee, and the 3-month clean-lookback eligibility rule are well-corroborated. The compulsory-strike-off route, dormant-status alternative, and revival mechanics are not established. No conflict logged.

## Open Questions

1. Section 248(1)'s exact dormancy grounds triggering eligibility in the first place.
2. The compulsory/ROC-initiated strike-off procedure (STK-1/STK-5/STK-6).
3. Dormant company status (Section 455/MSC-1) as an alternative path.
4. Revival/restoration mechanics under Section 252.
5. Whether the CCFS-2026 reduced STK-2 fee remains currently active.

## Expansion 2026-09-20 — Business-exit map; section 248(1) grounds; RULE-EXTRACTION CANDIDATES; Business Profile Gaps

**Mapping / overlap (kept explicit):** "Closure / Strike-Off / Business Exit Compliance" is entity-type dependent. **This procedure covers company strike-off (s.248) only.** Other exit routes: LLP strike-off (`PROC-LLP-003`, DRAFTED); proprietorship closure (`PROC-CLOSURE-001`), partnership dissolution (`-002`), HUF partition (`-003`), society dissolution (`-004`), cooperative winding-up (`-005`) and foreign-office closure (`PROC-RBIFEMA-001`) are all still NOT STARTED and were **not** researched in this batch (not requested by name). Company voluntary winding-up/IBC liquidation and dormant status (s.455/MSC-1) are also not researched. Sources this pass: TaxGuru s.248 guides (opened), Bar & Bench and Lexology extracts (search only), `PROC-MCA-019`.

### Findings
- **s.248(1) — Registrar-initiated grounds (reported):** company not commenced business within one year of incorporation; not carrying on any business/operations for the two immediately preceding financial years **and** has not applied for dormant status under s.455; subscribers have not paid the subscription within 180 days of incorporation. Notice **STK-1** with a 30-day window to show cause, then public notice and removal (compulsory route STK-5/STK-6/STK-7 sequence per search extracts — not fully verified). Closes open question 1 partially.
- **s.248(2) — voluntary:** application **STK-2** after extinguishing all liabilities, supported by a special resolution or consent of 75% of members by paid-up capital; documents STK-3 (indemnity bond) and STK-4 (affidavit) — already in this file; TaxGuru adds an accounts statement (certified within 30 days), bank-closure statement, and **MGT-14 filed with the special resolution** (single source; not in the existing file → `REQUIRES VERIFICATION`), two 15-day windows to cure defects, and a 30-day objection period after public notice.
- **Ineligibility (unchanged):** in the 3 months before the application — name change, registered-office shift, property disposal, non-essential business activity — plus pending tribunal compromise/arrangement applications and insolvency/winding-up proceedings (consistent with the existing "3-month clean-lookback" rule).
- **Effect:** the company ceases to exist and cannot operate; **restoration** via Tribunal under s.252 (period not in opened sources) — open question 4.
- **Interaction with post-registration compliance:** INC-20A default and non-commencement create s.248(1) exposure (`Commencement-of-Business-INC-20A.md`).
- **Pending law:** Corporate Laws (Amendment) Bill 2026 (JPC report tabled 3 Aug 2026) — decriminalisation and civil penalties generally; no strike-off-specific change identified in the opened summaries. Not law.

### RULE-EXTRACTION CANDIDATES
**INPUTS:** entity type; date of incorporation; commencement date; years without business activity; dormant status; liabilities outstanding (Y/N); member consent percentage; special-resolution date; events in the last 3 months (name change, office shift, asset disposal, business activity); pending proceedings (NCLT/insolvency/winding-up); pending annual filings; number of directors and signatory availability.
**CONDITIONS:** IF company AND liabilities extinguished AND 75% members/special resolution AND none of the 3-month events AND no pending proceedings → eligible for STK-2. IF no commencement within 1 year OR no business for 2 preceding FYs without dormant status → ROC-initiated STK-1 exposure. IF STK-3/STK-4 needed → all directors sign (existing). IF entity is not a company → different procedure (LLP-003, CLOSURE-001…005).
**OUTPUTS:** strike-off eligible (Y/N); forms STK-2/3/4 (+ MGT-14 unverified); fee (existing ₹10,000 — reduced CCFS-2026 rate unresolved); documents; escalation for restoration, tax/GST clearances, and non-company entities.

### Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Business-activity status by FY (operating/nil) | s.248(1) grounds | MCA-005, MCA-019 | Yes | **Yes** (2 years) | No | Yes |
| Outstanding liabilities and open tax/GST/labour registrations | Eligibility and clean exit | MCA-005, GST/income-tax exit steps | Yes | No | No | Later |
| Events in the last 3 months (name/office/asset/business) | Ineligibility lookback | MCA-005, MCA-009/010 | Yes | No | **Yes** | Event log |
| Pending litigation/insolvency proceedings | Ineligibility | MCA-005 | Yes | No | No | Later |
| Intent to exit and exit route chosen | Routing across entity types | MCA-005, LLP-003, CLOSURE-* | Yes (per entity type) | No | No | Yes |
