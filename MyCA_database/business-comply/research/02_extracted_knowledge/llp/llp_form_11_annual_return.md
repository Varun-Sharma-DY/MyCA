# LLP Form 11 — Annual Return — Extracted Knowledge

Sources: `../../01_raw_sources/llp/llp_form_11_annual_return/SOURCES.md`. Procedure `PROC-LLP-002`. Confidence: **SUPPORTED (Tier 4)**; late-consequence **CONFLICTING**.

## What it is
Annual return of an LLP to the RoC summarising partners, contributions and changes during the year; distinct from Form 8 (financial statements).

## Legal basis
LLP Act 2008 **s.35**; LLP Rules 2009 **Rule 25(1)**. Not opened at primary level.

## Who is covered
Every LLP (entity type LLP). No turnover exemption identified.

## Due date / frequency
Annual; **within 60 days of FY end → 30 May**. LLP incorporated near year-end: not researched.

## Form / portal
eForm **LLP Form 11**, MCA V3. Signed by a designated partner (DSC) and certified by a practising professional (CA/CS/CWA) per #2; #4 limits mandatory CS certificate to **turnover > ₹5 cr or contribution > ₹50 lakh** → `REQUIRES VERIFICATION`.

## Contents (fields)
LLPIN, name, registered office, partner/DP details with DPIN/DIN, contribution received, profit-sharing, body-corporate partners and nominees, changes in partners during FY, penalties/compounding/prosecution details.

## Fees
By total contribution (source #2): up to ₹1 lakh ₹50; ₹1–5 lakh ₹100; ₹5–10 lakh ₹150; ₹10–25 lakh ₹200; ₹25–100 lakh ₹400; above ₹100 lakh ₹600 — `REQUIRES VERIFICATION` against current MCA fee schedule.

## Late filing / penalties — CONFLICTING
₹100 per day additional fee (all sources); plus either s.35(5) fine ₹25,000–₹5 lakh on DPs (#3) or capped ₹1 lakh (LLP)/₹50,000 (DP) (#4). Not resolved — see conflict file.

## Corrections / notices
Not researched → `REQUIRES VERIFICATION`.

## Interactions
Partner data must reconcile with **ITR-5** Schedule Partners and Form 3/Form 4 change filings (`../income_tax/itr_5.md` cross-filing consistency). Form 11 and Form 8 both gate Form 24 strike-off.

## Professional boundary
Certification of Form 11 (where required) is professional-only.

## RULE-EXTRACTION CANDIDATES
- entity=LLP → Form 11 every FY; due = FY end + 60 days (30 May).
- IF turnover > ₹5 cr OR contribution > ₹50 lakh → CS/professional certificate required (unconfirmed threshold).
- fee = f(contribution slab).
- late: days × ₹100 (+ possible fine — UNRESOLVED).
- Inputs: partner roster, DPINs, contribution total, changes in year, body-corporate partner flag.
- Dependency: partner changes filed via Form 3/4 within 30 days (not researched here).

## Open questions
Certification rule; fee slab currency; penalty structure (conflict); revised-filing route; effect of filing on ITR-5 consistency.
