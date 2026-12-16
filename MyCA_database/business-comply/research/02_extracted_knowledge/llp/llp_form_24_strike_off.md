# LLP Form 24 — Strike-off of Defunct LLP — Extracted Knowledge

Sources: `../../01_raw_sources/llp/llp_form_24_strike_off/SOURCES.md`. Procedure `PROC-LLP-003`. Confidence: **PARTIALLY VERIFIED (Tier 4/5; official kit not opened)**.

## What it is
Voluntary application to the Registrar to strike an inactive LLP's name off the register (removal of the LLP). Comparable to company STK-2 (`../mca/strike_off_stk2.md`) but under the LLP Act.

## Legal basis
LLP Act 2008 **s.75**; LLP Rules 2009 **Rule 37** (per secondary sources). Official instruction kit exists (MCA) but could not be opened.

## Eligibility (all must hold — source #2)
- LLP has not commenced business within one year of incorporation, OR has not carried on any business/operation for ≥ 1 year.
- Consent of all partners (resolution).
- Nil assets and nil liabilities at application (even a small bank balance disqualifies, per #2).
- All Form 8 and Form 11 returns filed up to date.
- All bank accounts closed.
- No pending criminal/court proceedings; not adjudicated insolvent.

## Documents (source #2)
Nil statement of accounts certified by CA (prepared within 30 days before filing); affidavit from each designated partner (notarised); indemnity bond from each DP (stamp paper); bank closure certificates; latest ITR-5 acknowledgement; partner resolution; SRNs of prior Form 8/11; Form 24 with DSC on MCA V3.

## Process and timeline
File Form 24 → Registrar issues public notice (30-day objection window) → if no valid objection, name struck off and notified in Official Gazette. Duration: **inconsistent** (25–30 days vs 3–5 months) → `REQUIRES VERIFICATION`.

## Fee
Unconfirmed (₹500 / ₹1,000 / ₹50–₹3,000 reported) → `REQUIRES VERIFICATION`.

## Consequences after strike-off
LLP ceases to exist from gazette notification; **partners' liability continues** and enforceable as if not dissolved (s.75); undisclosed assets vest in Central Government (#2); restoration within 5 years via NCLT (#2); GST, TAN, Professional Tax and other registrations must be cancelled separately.

## Interactions
- Requires filed **Form 8** and **Form 11** (`llp_form_8...`, `llp_form_11...`).
- Income tax: final return; closure consequences in `../income_tax/` (not researched here); GST cancellation (`../gst/gst_registration_cancellation_revocation.md`).
- Distinct from voluntary winding up under s.63–64 / NCLT (not researched).

## Professional boundary
CA-certified nil accounts; legal advice on liabilities/indemnity; contested objections.

## RULE-EXTRACTION CANDIDATES
- IF entity=LLP AND months_no_business ≥ 12 AND assets=0 AND liabilities=0 AND all Form 8/11 filed AND bank_accounts_closed=true AND all_partners_consent AND no_pending_proceedings → Form 24 eligible.
- IF any Form 8/11 unfiled → block; file first.
- Required attachments checklist (9 items above).
- Post-condition: schedule cancellation of GST/TAN/PT registrations.
- Mutually exclusive with: NCLT winding up; operational LLP.

## Open questions
Fee; timeline; official document list (kit not opened); whether nil-balance requirement is absolute; winding-up alternative.
