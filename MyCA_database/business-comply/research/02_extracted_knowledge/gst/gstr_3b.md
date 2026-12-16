# Procedure: GSTR-3B (Monthly/Quarterly Summary Return)

Researched 2026-08-21. Source citations `[#]` refer to `../../01_raw_sources/gst/gstr_3b/SOURCES.md`'s numbered table. Overall verification status: **SUPPORTED** (see Verification Status section — one primary-source fetch failed, most legal-provision claims are sourced via T4 summaries quoting statute rather than this research's own direct reading of the primary text).

## Legal Basis

- **Governing Act provision:** Section 39, CGST Act, 2017 — furnishing of returns. The Supreme Court has held GSTR-3B is a "return" specified under Section 39 (reversing a contrary Gujarat High Court finding) [8].
- **Governing Rule:** Rule 61, CGST Rules, 2017 — form and manner of furnishing of return [3, 7]. **Rule 61's primary text could not be independently fetched in this pass** (TLS certificate error on the CBIC repository) — it is relied upon here only as quoted by secondary sources [7].
- **Late fee:** Section 47, CGST Act, 2017, as modified by Notification No. 19/2021–Central Tax (turnover-tiered caps) [10, 11].
- **Interest:** Section 50, CGST Act, 2017 — Sec. 50(1) for delayed payment of tax (rate not exceeding 18% p.a., as notified), Sec. 50(3) for wrongly availed-and-utilized ITC (24% p.a.) [9].
- **Sequential-filing restriction:** Rule 59(6), CGST Rules, inserted via Notification No. 94/2020–Central Tax dated 22 December 2020 [15, 16].
- **Three-year filing bar:** Proviso to Section 39, inserted by the Finance Act, 2023, given effect via Notification No. 28/2023–Central Tax (effective 1 October 2023); GSTN implemented the portal-level block starting the September 2025 tax period, with returns whose due date is more than three years old permanently barred from filing from 1 October 2025 onward [25, 26]. **Important:** this bar applies not just to GSTR-3B but also to GSTR-1, GSTR-1A, GSTR-4, GSTR-5, GSTR-5A, GSTR-6, GSTR-7, and others [25] — noted here for GSTR-3B's own applicability but not researched further for those other returns, per the "no unrelated procedures" scope boundary.
- **Recent portal-level changes (not new legislation, but GSTN advisories changing filing mechanics):**
  - From the July 2025 tax period, values auto-populated into GSTR-3B's outward-liability tables (3.1/3.2) from GSTR-1/IFF/GSTR-1A became **non-editable ("hard-locked")** — corrections must be routed through GSTR-1A before filing GSTR-3B for that period [20, 21, 22]. **A conflicting date (November 2025, specifically for Table 3.2) also appears in the source material — logged as an unresolved conflict, see `../../05_conflicts_and_review/conflicts/gstr_3b_hard_locking_effective_date.md`. REQUIRES VERIFICATION before this date is relied upon.**
  - From the October 2025 tax period, ITC auto-population into GSTR-3B from GSTR-2B is being phased out in favor of the Invoice Management System (IMS) — taxpayers must Accept/Reject/Pend each B2B invoice/debit note/credit note in IMS before filing [17, 18].

## Applicability

**Who must file [1, 27]:**
- Normal (regular) taxpayers.
- Casual taxable persons.
- SEZ units/SEZ developers registered as normal taxpayers (implied by their normal-taxpayer registration status, though their annual reporting flows to GSTR-9 [27] — GSTR-3B applicability during the year was not separately contradicted for this category).

**Who is excluded [1, 3, 7, 27]:**
- Composition-scheme taxpayers — file GSTR-4/CMP-08 instead.
- Non-resident taxable persons (NRTP) — file a separate NRTP-specific return instead.
- Persons paying tax under CGST Act Sections 51 (TDS deductors) or 52 (TCS collectors/e-commerce operators) — per Rule 61's exclusion list as quoted in [3]/[7].
- **Input Service Distributors (ISD): REQUIRES VERIFICATION.** Rule 61's exclusion list as quoted by [3] and [7] explicitly excludes ISD from GSTR-3B. However, one secondary source [27] describes ISD as filing GSTR-3B "though some sources indicate they may have different filing mechanisms" — an internally uncertain statement from a single lower-tier (T4) source. Given the exclusion is stated affirmatively and consistently by the sources quoting the Rule 61 text itself, this extraction treats **ISD as excluded from GSTR-3B** as the better-supported position, but flags it explicitly rather than treating it as settled, since the primary Rule 61 text was not independently confirmed (see Legal Basis).

**Trigger:** Holding an active GST registration as a normal taxpayer or casual taxable person (see `../../00_master/REGISTRATION_UNIVERSE.md` §3 and `../../01_applicability/APPLICABILITY_RULES.md` RULE-GST-001/002 for GST registration's own applicability logic — this procedure assumes registration already exists).

**Non-applicability:** A business not yet GST-registered has no GSTR-3B obligation at all (see the GST registration rules referenced above for when registration itself becomes required).

**Relevant thresholds:** GSTR-3B applicability itself has no independent turnover threshold — it is triggered by GST registration, not by a separate financial threshold. (Contrast with the QRMP *scheme choice*, which is turnover-gated — not independently verified in this pass, flagged as an open question below.)

**Relevant schemes:**
- **QRMP (Quarterly Return Monthly Payment) scheme:** GSTR-3B filed quarterly instead of monthly, but tax must still be paid monthly via Form GST PMT-06 for the first two months of the quarter (due 25th of the following month), with the balance settled when the quarterly GSTR-3B is filed [13]. **The turnover threshold for QRMP eligibility itself was not independently verified in this pass** — flagged as an open question.
- **Nil filing:** Available via the standard portal return or via SMS, subject to conditions (see Step-by-Step Procedure and Exceptions below) [1, 2, 14].

## Trigger (Frequency detail)

- **Monthly filers:** Filing period = one calendar month.
- **QRMP (quarterly) filers:** Filing period = one quarter, with two interim monthly tax payments via PMT-06 [13].

## Frequency

Monthly (standard) or quarterly (QRMP scheme) [1, 12, 13].

## Deadline

- **Monthly filers:** 20th of the month following the tax period [1, 3, 7, 12]. This is the general Rule 61 due date and can be extended by CBIC notification for specific tax periods — e.g., the March 2026 due date was extended from its standard date to 21 April 2026 by Notification No. 01/2026–Central Tax [5, 6]. **Businesses should always check for a tax-period-specific extension notification before assuming the 20th applies.**
- **QRMP (quarterly) filers:** 22nd of the month following the quarter for taxpayers in Group 1 states/UTs (Chhattisgarh, Madhya Pradesh, Gujarat, Maharashtra, Karnataka, Goa, Kerala, Tamil Nadu, Telangana, Andhra Pradesh, Daman & Diu, Dadra & Nagar Haveli, Puducherry, Andaman & Nicobar Islands, Lakshadweep); 24th for Group 2 states/UTs (Jammu & Kashmir, Himachal Pradesh, Punjab, Uttarakhand, Haryana, Rajasthan, Delhi, Uttar Pradesh, Bihar, Sikkim, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, Meghalaya, Assam, West Bengal, Jharkhand, Odisha, Chandigarh, Ladakh) [12, 13]. **This state grouping is sourced entirely from T4 aggregators, not independently confirmed against a primary CBIC notification in this pass — flagged as an open question.**
- **Interim QRMP monthly payment (PMT-06):** 25th of the month following each of the first two months of the quarter [13].

## Prerequisites

- Active GST registration (normal taxpayer or casual taxable person) — see `../../00_master/REGISTRATION_UNIVERSE.md` §3.
- For a smooth (non-blocked) filing: GSTR-3B for the **preceding two months** (monthly filers) or **preceding quarter** (quarterly filers) must already be filed, or the taxpayer's GSTR-1/IFF filing facility is automatically blocked under Rule 59(6) [15, 16] — this is a *consequence* of non-filing that itself becomes a prerequisite-like blocker for the *next* period's outward-supply reporting.
- From the October 2025 tax period onward, relevant inward-supply invoices should first be processed (Accepted/Rejected/Pending) in the Invoice Management System (IMS) for ITC to correctly flow into GSTR-3B [17, 18].
- The return whose due date is being met must not be more than three years old, or the portal will permanently bar its filing (applies from 1 October 2025 onward, for due dates more than three years in the past) [25, 26] — relevant mainly to businesses catching up on long-overdue filings.

## Required Information

- GSTIN and registration details (auto-associated with portal login).
- Outward taxable supplies (domestic), zero-rated supplies (exports/SEZ), nil-rated/exempt supplies, and inward supplies liable to reverse charge — Table 3.1 [28].
- E-commerce supplies under Section 9(5), CGST Act — Table 3.1.1 [28].
- Inter-state supplies made to unregistered persons, composition taxpayers, and UIN holders — Table 3.2 [28].
- Eligible input tax credit to be availed, and ITC to be reversed — Table 4 [28].
- Values needed to compute net tax payable and to record the actual payment/offset — Tables 5–6 [28].
- Interest and late fee amounts, where applicable, are also declared/computed within the return.

## Required Documents

- No document *upload* is part of GSTR-3B itself (it is a summary/declaration return, not a document-attaching one) — but the figures reported must be reconcilable against the business's own sales register, purchase register, and books of account (see Reconciliation below).
- Where GSTR-1/IFF has already been filed for the period, its data auto-populates Tables 3.1/3.2 [1, 28].
- Where IMS has been used (from October 2025 onward), the Accept/Reject/Pending decisions recorded there feed the ITC figures [17, 18].

## Calculations

- **Net tax payable** = output tax liability (Tables 3.1/3.1.1/3.2) minus eligible ITC (Table 4), offset first against the Electronic Credit Ledger, with any shortfall paid via the Electronic Cash Ledger [3, 7, 29].
- **Interest** on delayed payment: 18% p.a. (Sec. 50(1)), computed on the portion of tax paid via the Electronic Cash Ledger (i.e., on the net cash-ledger liability, not on ITC-offset amounts) [9]. Wrongly-availed-**and**-utilized ITC separately attracts 24% p.a. (Sec. 50(3)) [9].
- **Late fee:** ₹50/day (₹25 CGST + ₹25 SGST) for a return with tax liability; ₹20/day (₹10 CGST + ₹10 SGST) for a nil return [10]. **Maximum cap is turnover-tiered** per Notification 19/2021: ₹2,000 total for aggregate turnover up to ₹1.5 crore in the preceding year; ₹5,000 total for turnover between ₹1.5 crore and ₹5 crore; ₹10,000 total for turnover above ₹5 crore; nil returns are separately capped at ₹500 total [10, 11]. **This late-fee framework should be re-confirmed against the primary notification before being encoded as a rule** — it was consistently reported across sources but not independently verified against the primary CBIC text (see Legal Basis limitation).

## Step-by-Step Procedure

High-level only, per the task's scope boundary (detailed field-by-field procedure content belongs to a later, dedicated procedure-drafting pass, not this extraction):

1. Log in to the GST Portal; navigate to Services > Returns > Returns Dashboard [1].
2. Select the financial year and tax period (month or quarter).
3. Open Form GSTR-3B; review auto-populated values from GSTR-1/IFF/GSTR-1A (Tables 3.1/3.2) and from GSTR-2B/IMS (Table 4) [1, 17, 28].
4. From July 2025 (subject to the logged date conflict), Table 3.1/3.2 outward-liability values may be non-editable — corrections require filing GSTR-1A for the same period *before* filing GSTR-3B [20, 21, 22].
5. Any other editable fields that are manually changed are highlighted in red with a warning [1].
6. Compute/confirm net tax payable; generate a PMT-06 challan if additional cash-ledger balance is needed [29].
7. Discharge liability by debiting the Electronic Credit Ledger and/or Electronic Cash Ledger [3, 7, 29].
8. Submit and file the return using a Digital Signature Certificate (DSC) or Electronic Verification Code (EVC) [1].
9. **For a nil return only:** may alternatively be filed via SMS to 14409 (`NIL 3B <GSTIN> <tax period MMYYYY>`, followed by an OTP confirmation `CNF 3B <code>`), subject to eligibility conditions (no pending liability from a prior period, all prior GSTR-3B returns filed, registered as a Normal/Casual taxpayer/SEZ Unit/SEZ Developer, authorized signatory's mobile number registered on the portal) [2, 14].

## Official Portal

GST Common Portal — https://www.gst.gov.in/ — return filed via Services > Returns > Returns Dashboard [1, 4].

## Exceptions

- Composition-scheme taxpayers, NRTPs, and Sec. 51/52 payers do not file GSTR-3B at all (see Applicability) [1, 3, 7].
- ISD's status **REQUIRES VERIFICATION** (see Applicability).
- Nil-return SMS filing is only available if no data needs to be reported and no prior-period liability is outstanding [2, 14].
- A return more than three years past its due date cannot be filed at all, from 1 October 2025 onward [25, 26].

## Corrections

- **No direct revision of a filed GSTR-3B is possible** [24]. Errors are corrected by adjusting the figures in a *subsequent* month's/quarter's GSTR-3B (e.g., reporting a corrected net figure) [24].
- **Time limit for corrections:** must be made by 30 November following the end of the relevant financial year, or before filing that year's annual return (GSTR-9), whichever is earlier [24]. **This specific cutoff was reported by only one T4 source in this pass and was not independently cross-confirmed against a second source or the primary statute — flagged for verification.**
- From July 2025 (subject to the logged date conflict), corrections to the auto-populated *outward-liability* figures specifically must be made via GSTR-1A **before** filing that period's GSTR-3B, rather than via a later month's adjustment [20, 21, 22].

## Consequences

- **Late filing:** attracts late fee under Sec. 47 (see Calculations) plus interest under Sec. 50 on any tax paid late (see Calculations) [9, 10, 11].
- **Non-filing for two consecutive periods:** blocks the taxpayer's own GSTR-1/IFF filing facility for the *next* period under Rule 59(6), automatically restored once the overdue GSTR-3B is filed (no officer approval needed) [15, 16].
- **Filing beyond three years of the due date:** permanently barred from filing that return at all, from 1 October 2025 onward [25, 26] — this is a severe, essentially irreversible consequence and should trigger professional escalation (see below) well before the three-year mark is reached.

## Reconciliation

GSTR-3B figures should reconcile against: (a) the business's own books of account/sales and purchase registers, (b) GSTR-1 (outward supply detail) for the same period, and (c) GSTR-2B/IMS-accepted invoices (inward supply/ITC detail) for the same period [1, 17, 28]. Detailed reconciliation mechanics (e.g., handling of timing differences between books and returns) were not researched in this pass — out of scope per the task's procedure-only boundary.

## Professional Escalation

Per `CLAUDE.md` §13 and the specific facts above, escalate to a CA/tax professional when:
- The business is approaching the three-year filing-bar cutoff on any overdue return [25, 26].
- There is a mismatch between auto-populated ITC (from IMS/GSTR-2B) and the business's own purchase records, especially post-October 2025 IMS changes [17, 18].
- A correction is needed to outward-liability figures that are now hard-locked, requiring a GSTR-1A filing decision [20, 21, 22].
- Interest computation is disputed (e.g., whether it applies to the gross or net liability, or whether cash-ledger deposit before the due date — even if the return itself is filed late — avoids interest, a point on which case law was referenced but not independently researched in this pass).
- Any conflicting-source point flagged `REQUIRES VERIFICATION` in this document is actually relevant to the business's specific filing.

## Sources

See `../../01_raw_sources/gst/gstr_3b/SOURCES.md` for the full numbered list with tiers, dates, and access method. In summary: 1 directly-fetched official GST Portal page (T2), 1 failed primary-fetch attempt (CBIC Rule 61 text — noted as a limitation), and ~27 secondary (T3–T5) sources used for cross-confirmation.

## Verification Status

**SUPPORTED** — consistent, multiply-corroborated claims across a large number of independent secondary sources, anchored by one directly-fetched official GST Portal page. **Not VERIFIED**, because: (a) the primary CBIC rule-text fetch failed, so Rule 61/Sections 39/47/50's exact statutory wording was not independently read by this research; (b) one date conflict (hard-locking effective date) remains unresolved; (c) several specific figures (QRMP turnover threshold, exact correction-deadline rule, ISD's inclusion/exclusion) rest on a single source each and are flagged `REQUIRES VERIFICATION` above rather than presented as settled.

## Open Questions

1. **ISD's GSTR-3B status** — excluded per Rule 61 (as quoted secondarily) vs. one contradictory secondary mention. REQUIRES VERIFICATION against the primary Rule 61 text.
2. **Hard-locking effective date** — July 2025 (broad) vs. November 2025 (Table 3.2 specifically) vs. an April 2025 mention. Logged as an unresolved conflict in `05_conflicts_and_review/conflicts/gstr_3b_hard_locking_effective_date.md`.
3. **QRMP scheme eligibility threshold** (the turnover limit for opting into QRMP) — not independently researched in this pass; only the *mechanics* of QRMP once enrolled were captured.
4. **State grouping for the 22nd/24th QRMP due date** — sourced from T4 aggregators only, not cross-confirmed against a primary CBIC notification.
5. **Correction deadline (30 November of next FY / before annual return, whichever earlier)** — reported by a single T4 source; not independently cross-confirmed.
6. **Interest-on-cash-ledger-deposit-before-due-date case law** — referenced by one source (a Madras High Court ruling cited via secondary reporting) but not independently researched; flagged for professional escalation rather than asserted as a general rule.
7. **Exact notification number for the October 2025 IMS-driven ITC auto-population change** — the change itself is well-corroborated across sources, but no specific notification/circular number was identified in this pass.
