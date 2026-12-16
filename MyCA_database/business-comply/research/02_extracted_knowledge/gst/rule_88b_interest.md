# GST Rule 88B Interest Computation — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/rule_88b_interest/SOURCES.md`.

## Legal Basis

CGST Rules, 2017 — **Rule 88B** (manner of calculating interest on delayed payment of tax), inserted by **Notification No. 14/2022-Central Tax** (5 July 2022), operationalizing the **Section 50 proviso** — applied **retrospectively to 1 July 2017**. Cross-referenced in full to `../payment_and_ledgers.md` (Section 50's headline 18%/24% rates, already documented) — this file supplies the precise **computational mechanics** that file's own research left flagged as `REQUIRES VERIFICATION`.

## ⚠️ This File Resolves a Previously Open Question

`../payment_and_ledgers.md` documented Section 50's net-liability interest basis but flagged a single-sourced exception ("gross liability where the return is filed after proceedings begin") as `REQUIRES VERIFICATION`. This file's stronger, multi-source research confirms that exception corresponds precisely to **Rule 88B(2)** below — a **general default rule**, not a narrow proceedings-specific carve-out as the earlier phrasing suggested. This is documented here as a clarification; the earlier file is not retroactively edited, per this task's cross-reference-not-modify instruction.

## The Three-Part Structure of Rule 88B

| Sub-rule | Scenario | Interest basis | Rate |
|---|---|---|---|
| **88B(1)** | GSTR-3B filed **late** (after due date), but **before** any Section 73/74/74A show-cause notice issues | **Net cash liability only** — i.e., only the portion of tax actually paid via the Electronic Cash Ledger, after ITC offset | 18% (standard, per Section 50(1)) |
| **88B(2)** | **Every other** delayed-payment scenario — including delay for any cause where the GSTR-3B itself was filed on time but payment was short/late, delay discovered post-SCN, or any other basis | **Gross tax liability** — the full unpaid amount, **without** any ITC-offset credit in computing the interest base | 18% (standard, per Section 50(1)) |
| **88B(3)** | **Wrongly availed and utilized** ITC | Interest runs from the **date of utilization** until the date of **reversal or payment** | 24% (per Section 50(3)) |

**The critical practical distinction**: Rule 88B(1)'s net-liability relief is **narrow** — available **only** for the specific, common case of a late-filed-but-not-yet-SCN'd GSTR-3B. Any other delay scenario (payment made late despite on-time filing, a delay identified only after department action, or any interpretive/inadvertent underpayment) defaults to **88B(2)'s gross-liability basis** — a materially larger interest bill for the identical number of delay-days, since it ignores whatever ITC would otherwise have offset the liability. This is not a minor technicality: for a taxpayer with substantial ITC available, gross-basis interest can be dramatically higher than net-basis interest for the same delay.

## Computation Mechanics

- **Rule 88B(1)/(2) — days delayed**: Actual date of payment **minus** due date of payment.
- **Rule 88B(3) — wrongly-availed-ITC days**: Date of reversal/payment **minus** date of utilization (not the date of availment — the clock starts when the credit was actually **used** to offset a liability, not merely claimed).
- **Formula (net-liability case, 88B(1))**: Interest = (Net Tax Liability − Minimum Electronic Cash Ledger balance held between the due date and the date of debit) × (Days Delayed ÷ 365) × Applicable Rate.
- **[CURRENT, effective from the January 2026 tax period, filed February 2026]**: the **GST Portal itself** now automates this net-cash-liability computation, crediting the taxpayer for whatever ECL balance was held during the delay window — aligning portal-generated interest figures with Rule 88B(1)'s proviso automatically, rather than requiring manual computation/verification against the portal's (previously less precise) auto-populated figure. `REQUIRES VERIFICATION` on whether this rollout is confirmed fully operational as of this research date.

## A Genuine, Documented Legal-Validity Question (Not Resolved Here)

At least one established tax-law firm (Lakshmikumaran & Sridharan) has published analysis questioning whether **Rule 88B(2)'s gross-liability default** — narrowing the Section 50 proviso's net-liability relief to only the specific 88B(1) scenario — is itself a valid exercise of rule-making power, or an impermissible narrowing of a statutory proviso by subordinate legislation. This is documented here as a **live, unresolved legal question**, not a settled position either way — MyCA should not present Rule 88B(2)'s gross-liability basis as beyond legal challenge, while also not representing it as currently invalid (no judicial ruling striking it down was found in this pass).

## What MyCA's Calculation Engine Needs (Task-Required)

| Input | Source |
|---|---|
| Due date of payment (per return type) | Already documented per-return (`../gstr_3b.md`, etc.) |
| Actual date of payment (CIN date, cross-referenced to `../payment_and_ledgers.md`) | GST Portal / Electronic Cash Ledger |
| Whether GSTR-3B was filed before or after any SCN issuance | A genuinely new data point — cross-referenced to `../demand_adjudication_recovery.md` for SCN-issuance tracking |
| Net tax liability (post-ITC-offset) vs. gross liability | Requires knowing the 88B(1)-vs-88B(2) routing first — **the classification precedes the calculation**, not the other way around |
| Electronic Cash Ledger balance held during the delay window (for the January-2026-onward net-basis formula) | GST Portal ledger data |
| For 88B(3): date of ITC utilization (not availment) and date of reversal/payment | Requires transaction-level ITC-utilization tracking, not just claim-date tracking |

**Do not invent a formula where the routing itself (88B(1) vs. 88B(2)) is unresolved** — this project's own practice, restated here per the task's explicit instruction: the computation is only as reliable as the correct sub-rule classification feeding it.

## Late Fee — Explicitly Not Merged With Interest

Per the task's explicit instruction, late fee (Section 47) is a **separate, distinct** consequence from Rule 88B interest — covered in `../payment_defaults.md` (researched in this same task), not here. Interest compensates for the time-value of unpaid tax; late fee is a flat, per-day filing-delay charge unrelated to the amount of tax involved. The two accrue **independently and simultaneously** for a late-filed return with unpaid tax.

## Dependencies on Other GST Procedures

- **GST Payment & Electronic Ledgers** (`../payment_and_ledgers.md`) — the general Section 50 rate structure (18%/24%) this file's mechanics operationalize.
- **GST ITC** (`../itc.md`) — Rule 37/37A reversal-delay interest and Rule 88D mismatch-intimation interest both apply the same Rule 88B mechanics to their own specific triggering events.
- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`) — SCN-issuance timing is the pivot point determining 88B(1)-vs-88B(2) routing.
- **GST Interest, Late Fee & Payment Defaults** (`../payment_defaults.md`, researched in this same task) — the broader routing/orchestration procedure this computational engine feeds into.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any 88B(1)-vs-88B(2) routing dispute (e.g., disagreement over whether a payment delay genuinely falls within the narrow 88B(1) scenario).
- Any interest computation challenging Rule 88B(2)'s gross-liability basis on the legal-validity grounds noted above — a matter for tax litigation counsel, not self-service computation.
- Rule 88B(3) date-of-utilization determinations in complex, multi-period ITC-usage scenarios.

## Sources

See `../../01_raw_sources/gst/rule_88b_interest/SOURCES.md` (12 sources: 5 official/T1–T2, 7 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** The three-sub-rule structure and its July 2022/retrospective-to-2017 basis are well-corroborated, including a law-firm-published legal analysis. No conflict logged — the Rule 88B(2) legal-validity question is documented as an open question, not a source conflict (no source claims it has been struck down; the LKS analysis raises the question prospectively).

## Open Questions

1. Whether the January 2026 portal-automation rollout is confirmed fully operational as of this research date (2026-09-03) — `REQUIRES VERIFICATION`.
2. The Rule 88B(2) legal-validity question (subordinate legislation narrowing a statutory proviso) — genuinely unresolved in the sources reviewed, not merely under-researched.
3. The precise interaction between Rule 88B(3)'s "date of utilization" standard and multi-period ITC ledger movements (e.g., FIFO-vs-other utilization-tracking assumptions) — not independently detailed.
4. Whether any further Rule 88B amendment has occurred closer to this research date than the sources found.
