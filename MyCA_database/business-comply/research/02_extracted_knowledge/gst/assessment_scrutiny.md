# GST Assessment & Scrutiny — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/assessment_scrutiny/SOURCES.md`.

## Legal Basis

CGST Act, 2017, Chapter XII — **Section 59** (self assessment), **Section 60** (provisional assessment), **Section 61** (scrutiny of returns), **Section 62** (assessment of non-filers, registered persons), **Section 63** (assessment of unregistered persons), **Section 64** (summary assessment in special cases). CGST Rules, 2017 — **Rule 98** (provisional assessment forms), **Rule 99** (scrutiny of returns forms).

## The Five Assessment Types — Overview

GST is fundamentally a **self-assessment** regime (Section 59) — the taxpayer determines their own liability and files it via returns (`../GSTR-3B.md`, cross-referenced). The other four sections are the department's tools when self-assessment is uncertain, doubted, or absent:

| Section | Type | When used | Who it applies to |
|---|---|---|---|
| 59 | Self assessment | Always, by default | Every registered person |
| 60 | Provisional assessment | Taxpayer **cannot** determine value/rate with certainty and **requests** provisional treatment | Registered person (taxpayer-initiated) |
| 61 | Scrutiny of returns | Officer wants to verify correctness of an **already-filed** return | Registered person (officer-initiated, non-adversarial in first instance) |
| 62 | Best judgment — non-filers | Registered person **fails to file** a return despite notice | Registered, but delinquent |
| 63 | Best judgment — unregistered | Person **liable to register** but hasn't, or registration was cancelled but liability continued | Unregistered/de-registered persons |
| 64 | Summary assessment | **Urgent** revenue-protection need, evidence of tax liability has come to notice | Any person, in urgent/exceptional circumstances |

## Section 60 — Provisional Assessment (Taxpayer-Initiated)

- **Trigger**: the taxpayer is genuinely unable to determine the value or the applicable rate of tax for a supply.
- **Process (Rule 98)**: **ASMT-01** (taxpayer's application) → **ASMT-02** (officer's request for additional info, if needed) → **ASMT-03** (taxpayer's reply) → **ASMT-04** (officer's order permitting provisional assessment) → taxpayer executes a **bond** (**ASMT-05**) with a **bank guarantee not exceeding 25% of the bond amount** → officer calls for records (**ASMT-06**) → **final assessment order** (**ASMT-07**).
- **Time limit for final assessment**: within **6 months** of the date of communication of the provisional order, extendable by a **further 6 months** by the Joint/Additional Commissioner (and potentially further by the Commissioner — `REQUIRES VERIFICATION` on any additional extension tier).
- **Interest**: if final tax exceeds provisionally-paid tax, **Section 50(1) interest (18%)** applies on the shortfall from the day after the original due date.
- **Security release**: taxpayer applies via **ASMT-08**; officer verifies and releases security via **ASMT-09** within **7 working days**.

## Section 61 — Scrutiny of Returns (Officer-Initiated, Non-Adversarial First Step)

- **Trigger**: officer selects an already-filed return for scrutiny to verify correctness — **not** based on any specific allegation, simply a verification exercise.
- **Process (Rule 99)**: officer identifies a discrepancy → issues **ASMT-10** (notice of discrepancy, **not a demand notice**) → taxpayer has **up to 30 days** (extendable at the officer's discretion) to respond via **ASMT-11** — either explaining the discrepancy or paying the tax/interest/penalty to resolve it.
- **Outcomes**: if the officer is satisfied, **ASMT-12** (closure order) is issued — no further action. If **not** satisfied (or no response received), the officer may proceed to **audit (Section 65/66)**, **special audit**, or initiate **demand proceedings under Section 73/74/74A** (cross-referenced to `../demand_adjudication_recovery.md` — not duplicated here). Section 65/66 audit itself is a distinct procedure not independently researched in this pass — flagged as an open question/future-procedure candidate.
- **Relationship to automated mismatch tools**: the **Rule 88C/DRC-01B** (GSTR-1 vs. GSTR-3B liability mismatch) and **Rule 88D/DRC-01C** (GSTR-3B vs. GSTR-2B ITC mismatch) mechanisms — both already documented in `../itc.md` — function similarly to Section 61 scrutiny in spirit (a discrepancy notice with a response window) but operate through their own dedicated statutory basis and are **not** formally confirmed to be "Section 61 scrutiny" in this pass — treated here as a **related but formally distinct, automated pathway**, cross-referenced rather than merged. `REQUIRES VERIFICATION` on the precise legal relationship between the two.

## Section 62 — Best Judgment Assessment of Non-Filers (Registered Persons)

- **Trigger**: a registered person fails to file a required return **even after** being served a notice under Section 46 (a separate, prerequisite notice — not itself part of this file's core scope, cross-referenced conceptually to `../GSTR-3B.md`'s late-filing consequences).
- **Process**: officer assesses tax liability to the **best of their judgment**, based on available material, and issues **ASMT-13** — a summary of which is also uploaded as **DRC-07** (which itself functions as the recovery notice, cross-referenced to `../demand_adjudication_recovery.md`).
- **Time limit**: within **5 years** from the Section 44 annual-return due date for the relevant FY.
- **Self-withdrawal relief**: if the taxpayer files a **valid return within 30 days** of the ASMT-13 order's service, the assessment order is **automatically deemed withdrawn** — but **interest (Section 50) and any applicable late fee remain payable** regardless.

## Section 63 — Assessment of Unregistered Persons

- **Trigger**: a person who is liable to be registered but has not obtained registration, or whose registration was cancelled but who continued taxable activity.
- **Process**: officer issues **ASMT-14** (show-cause notice, with opportunity of hearing) → **ASMT-15** (assessment order).
- **Time limit**: within 5 years from the Section 44 annual-return due date for the relevant FY (mirroring Section 62's outer limit, per cross-checked sources — `REQUIRES VERIFICATION` on whether this is independently stated in Section 63 itself or inferred by analogy).

## Section 64 — Summary Assessment in Special Cases

- **Trigger**: officer has evidence that a tax liability exists, and there is an **urgent need to protect government revenue** — a genuinely exceptional, fast-track power, not a routine assessment path.
- **Precondition**: requires **prior permission of the Additional/Joint Commissioner** before the officer can proceed.
- **Process**: order issued in **ASMT-16**. The assessed person may apply for **withdrawal** of the summary order (**ASMT-17**) if they can show the assessment is erroneous; the officer's decision on that application (accept or reject) is issued as **ASMT-18**.

## Dependencies on Other GST Procedures

- **GSTR-3B / Return Filing** (`../GSTR-3B.md`) — self-assessment (Section 59) is the return-filing act itself; Section 62 presupposes a Section 46 non-filing notice already having been issued in that context.
- **GST ITC** (`../itc.md`) — Rule 88C/DRC-01B and Rule 88D/DRC-01C automated mismatch tools, related in spirit to Section 61 scrutiny but cross-referenced as formally distinct.
- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`) — the natural escalation path when Section 61 scrutiny, or a Section 62/63/64 assessment, is unresolved or disputed; DRC-07 is common to both this procedure (as an assessment-order summary) and the demand procedure (as the confirmed-demand order).
- **GST Appeals / Rectification / Review** (`../appeals_rectification_review.md`) — any of these five assessment orders (ASMT-04, ASMT-07, ASMT-13, ASMT-15, ASMT-16) is itself appealable under Section 107, same as a DRC-07 demand order.

## Professional Escalation

Per `CLAUDE.md` §13:
- Drafting an ASMT-11 response to a scrutiny notice, or an ASMT-01 provisional-assessment application, involves substantive factual/legal argument, not mere form-filling.
- Any Section 62/63/64 best-judgment assessment — the taxpayer's position is inherently reactive and disadvantaged (the officer has already determined a liability); professional representation is strongly advisable.
- Distinguishing a routine scrutiny discrepancy (correctable via ASMT-11) from a matter likely to escalate into formal demand proceedings requires judgment.

## Sources

See `../../01_raw_sources/gst/assessment_scrutiny/SOURCES.md` (26 sources: 12 official/T1–T2, 14 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core five-assessment-type framework and ASMT form sequences are well-corroborated. No conflict logged.

## Open Questions

1. The precise legal relationship between Section 61 scrutiny and the automated Rule 88C/88D mismatch-intimation mechanisms — `REQUIRES VERIFICATION`.
2. Section 65/66 audit (the typical escalation path from unsatisfactory scrutiny) — not independently researched in this pass; flagged as a candidate for future dedicated research.
3. Whether Section 60's final-assessment timeline has any extension tier beyond the Joint/Additional Commissioner's 6-month extension — `REQUIRES VERIFICATION`.
4. Section 63's exact statutory time limit (whether independently stated or inferred by analogy to Section 62) — `REQUIRES VERIFICATION`.
