# TDS/TCS Declarations & PAN-Aadhaar Rules: Form 15G/15H, Form 27C, Inoperative PAN — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/tds_tcs/pan_aadhaar_declarations_15g_15h_27c/SOURCES.md`. Fills three related gaps: Form 15G/15H's substantive eligibility (only named as "Form 121" elsewhere), the PAN-Aadhaar-inoperative trigger behind `../interest_penalties_defaults.md`'s Section 397(2)/206AA mechanics, and Form 27C (entirely unresearched elsewhere).

## ⚠️ The PAN-Aadhaar Deadline Has Already Passed — This Is Current, Not Future, Law

Linking was required by **31 December 2025**; non-compliant PANs became **inoperative from 1 January 2026**. As of this research date (2026-09-15), this is an **already-in-effect state**, not an upcoming deadline. Any taxpayer who has not linked is, right now, subject to every consequence below.

## Legal Basis

**Income-tax Act, 1961 — Section 139AA**, read with **Rule 114AAA** (inoperative PAN); **Section 197A/393(6)** (Form 15G/15H, cross-referenced to `../tds_deductor_compliance.md`'s "Form 121" finding); **Section 206C(1A)/394** (Form 27C/127); **Sections 277/278** (false-declaration prosecution).

## Inoperative PAN — Consequences (Current)

An inoperative PAN is **deemed as not furnished at all**, triggering:
1. TDS at the **higher Section 206AA/397(2) rate** (up to 20%, vs. the normal 1–10% on most payments).
2. TCS at the **higher Section 206CC** rate.
3. **No refund issued.**
4. **No interest on refund** for the inoperative period.
5. The holder **cannot file income tax returns.**
6. High-value transactions, mutual fund purchases, and certain banking services can be **blocked**.

**Curing it**: a ₹1,000 fee applies for any pending linkage (no free window remains as of 2026). **Whether reactivation cures the inoperative period's TDS/TCS consequences retroactively, or only prevents future higher-rate deduction, was not independently researched** — flagged as a genuinely important, unresolved practical question.

## Form 15G/15H — Substantive Eligibility (Current)

| Form | Age | Condition |
|---|---|---|
| **15G** | Under 60 | Total taxable income **below the basic exemption limit** (₹2.5 lakh old regime; **₹4 lakh new regime, FY 2025-26**) |
| **15H** | 60 or above | **Estimated final tax liability nil** after all deductions/rebates — **not a strict income ceiling**, since Section 87A's rebate can zero out tax even above the exemption limit for seniors within certain limits. **Valid PAN mandatory.** |

**Validity**: each form covers **only one financial year** — a fresh declaration is required every year, typically filed in April.

## False Declaration — Sections 277/278 (Current)

| Provision | Scope | Penalty |
|---|---|---|
| **Section 277** | The declarant makes a false statement | Rigorous imprisonment **6 months–7 years** + fine, if tax evasion exceeds ₹1,00,000; **3 months–2 years** + fine otherwise |
| **Section 278** | A person **abets/induces** another's false declaration | The same tiered imprisonment structure |

**Separately**, a declarant whose actual income exceeded the eligible threshold faces a **tax demand** on the interest income plus **Section 234B/234C interest** for the resulting advance-tax shortfall — a civil consequence layered on top of the criminal exposure.

## Form 27C / Form 127 — TCS Non-Collection Declaration (Current)

A **resident buyer's declaration** that purchased goods (otherwise subject to TCS under Section 206C(1)/(1A)/394) will be used for **manufacturing, processing, or production — not trading** — relieving the seller of the TCS-collection obligation.

**Mechanics**: filed **in duplicate** by the buyer to the seller, containing the buyer's **PAN**; the seller forwards **one copy to the income-tax authority by the 7th of the following month**. Historically governed by **Rule 37C**; a single source cites **Rule 212** as the 2025-Act-era successor Rule — **not independently, separately corroborated**, flagged `REQUIRES VERIFICATION`.

## Dependencies on Other Procedures

- **Interest, Penalties, Defaults & Notices for TDS/TCS** (`../interest_penalties_defaults.md`) — Section 397(2)/206AA/206CC, the mechanism this file's inoperative-PAN trigger activates.
- **TDS Deductor Compliance** (`../tds_deductor_compliance.md`) — the "Form 121" identity for Form 15G/15H, now given substantive eligibility content here.
- **Income Tax TCS** (`../tcs_compliance.md`) — Section 206C(1)/(1A) categories Form 27C/127 relieves.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any Form 15G/15H eligibility determination near the margins, given the criminal exposure for a wrong declaration.
- PAN-reactivation strategy and retroactive-consequence assessment.
- Form 27C/127 eligibility (manufacturing/processing classification).

## Sources

See `../../01_raw_sources/tds_tcs/pan_aadhaar_declarations_15g_15h_27c/SOURCES.md` (21 sources: 9 official/T1–T2, 12 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The inoperative-PAN consequence list, the Form 15G/15H eligibility conditions, the Sections 277/278 penalty tiers, and Form 27C/127's mechanics are well-corroborated, including by three official Income Tax Department pages. Rule 212's status is single-sourced. No conflict logged.

## Open Questions

1. **Whether PAN reactivation cures the inoperative period's TDS/TCS consequences retroactively** — the highest-priority practical question, unresolved.
2. The exact PAN-reactivation processing timeline after fee payment.
3. Rule 212 as Form 127's governing rule — single-sourced, unconfirmed.
4. Form 27C/127's interaction (if any) with the repealed Section 206C(1H).
5. Current Section 87A rebate mechanics underlying Form 15H's "nil final tax" test.
