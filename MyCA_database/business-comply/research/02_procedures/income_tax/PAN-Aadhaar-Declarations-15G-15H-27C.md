# TDS/TCS Declarations & PAN-Aadhaar Rules: Form 15G/15H, Form 27C, Inoperative PAN

Built from `../../02_extracted_knowledge/tds_tcs/pan_aadhaar_declarations_15g_15h_27c.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ The PAN-Aadhaar linking deadline has already passed (31 Dec 2025) — inoperative PAN is current-state, not a future risk

Any unlinked PAN has been inoperative since 1 January 2026, with active consequences today: higher TDS/TCS, no refunds, no ITR filing.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-019 (new)
- **Procedure name:** TDS/TCS Declarations & PAN-Aadhaar Rules — Form 15G/15H, Form 27C, Inoperative PAN
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

Three related mechanisms governing when TDS/TCS is NOT deducted/collected despite an otherwise-applicable rate: Form 15G/15H self-declarations (below-exemption-limit or nil-final-tax individuals), Form 27C/127 (buyer declares manufacturing use to avoid TCS), and the PAN-Aadhaar linkage whose failure triggers the opposite — a higher, not lower, rate.

## WHEN (Trigger)

Annually for Form 15G/15H (fresh declaration each financial year); per-transaction for Form 27C/127; continuously for PAN-Aadhaar-inoperative status once triggered.

## WHAT INFORMATION IS REQUIRED

For 15G: age, total taxable income vs. basic exemption limit. For 15H: age 60+, estimated final tax liability, PAN. For 27C/127: buyer PAN, intended use (manufacturing/processing vs. trading). For inoperative-PAN status: linkage completion date, if any.

## WHAT DOCUMENTS ARE REQUIRED

Form 15G/15H (filed with the deductor, one per financial year); Form 27C/127 (filed in duplicate with the seller, who forwards one copy to the tax authority by the 7th of the following month).

## HOW — Step-by-Step

1. **Form 15G/15H**: verify eligibility (age + income/final-tax test) before accepting; file annually; do not carry forward a prior year's form.
2. **Form 27C/127**: buyer declares manufacturing/processing intent with PAN; seller retains one copy and forwards the other to the tax authority within the 7-day-of-following-month window; seller does not collect TCS on that sale.
3. **PAN-Aadhaar**: check linkage status before relying on a payee's PAN; if inoperative, apply the Section 206AA/206CC higher rate regardless of the payee's stated PAN.

## WHERE

Forms filed with the deductor/collector directly (not a government portal filing in themselves); PAN-Aadhaar linkage via the Income Tax e-filing portal.

## WHAT HAPPENS AFTER

A valid 15G/15H results in no TDS deduction; a valid 27C/127 results in no TCS collection; an inoperative PAN results in the higher-rate floor applying regardless of any other declaration.

## WHAT IF SOMETHING GOES WRONG

- **False 15G/15H declaration**: Sections 277/278 — imprisonment 3 months–7 years plus fine (tier depends on evasion amount), plus Section 234B/234C interest and a tax demand on the declarant.
- **PAN remains inoperative**: no refund, no return-filing capability, higher TDS/TCS, until the ₹1,000 fee is paid and linkage completes — with the retroactive-cure question unresolved.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Form 15G/15H eligibility at the margins, given criminal exposure for errors.
- PAN-reactivation strategy.
- Form 27C/127 manufacturing/processing classification.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 15G/15H eligibility check | AUTOMATABLE for the age/income test / PROFESSIONAL JUDGMENT for Form 15H's rebate-dependent "nil tax" test | The income threshold is a simple lookup; the nil-final-tax test requires a fuller computation. |
| Form 15G/15H annual-renewal tracking | AUTOMATABLE | A stored declaration should not silently carry forward past its financial year. |
| PAN-Aadhaar linkage status | MUST COME FROM OFFICIAL RECORDS | Not derivable from MyCA's own data without portal integration. |
| Form 27C/127 7-day forwarding deadline | AUTOMATABLE | Given the declaration-receipt date. |

## MyCA Applicability Connection

### Applicability level

**Person-level (payee), continuously re-evaluated, with a currently-live mass-applicability event (PAN-Aadhaar)** — unlike most TDS/TCS procedures gated by transaction type or entity size, PAN-Aadhaar-inoperative status potentially affects any individual payee in the system right now, regardless of transaction category.

### Genuine gaps discovered

1. **No structure tracks Form 15G/15H's one-year validity** to prevent a stale declaration being silently relied upon into a new financial year.
2. **No structure checks PAN-Aadhaar linkage status before applying a payee's stated PAN** — a potentially wide-reaching gap given the deadline has already passed for the whole taxpayer population.
3. **No structure tracks Form 27C/127's 7-day seller-forwarding deadline.**

## Sources

`../../01_raw_sources/tds_tcs/pan_aadhaar_declarations_15g_15h_27c/SOURCES.md` (21 sources: 9 official/T1–T2, 12 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items), notably the unresolved PAN-reactivation retroactivity question.

## Last Verified

- **Last verified date:** 2026-09-15 (initial draft research date — not a verification pass).
- **Source publication/update date:** PAN-Aadhaar inoperative status effective 1 January 2026; Form 15G/15H FY 2025-26 basic exemption limits (new regime ₹4 lakh).
