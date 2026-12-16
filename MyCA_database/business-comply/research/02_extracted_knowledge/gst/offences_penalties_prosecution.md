# GST Offences, Penalties & Prosecution — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/offences_penalties_prosecution/SOURCES.md`.

## Legal Basis

CGST Act, 2017, Chapter XIX — **Section 122** (penalty for certain offences — the 21-offence list), **Section 125** (general/residuary penalty), **Section 129** (detention, seizure, release of goods/conveyances in transit), **Section 130** (confiscation), **Section 132** (punishment for certain offences — the criminal-prosecution provision), **Section 138** (compounding of offences). **Finance Act, 2023** — Section 132(1) monetary-threshold amendment (cross-referenced in full to `../inspection_search_seizure_arrest.md`).

## Four Distinct Consequence Tracks (Task-Required Distinction)

GST non-compliance can trigger up to four **legally distinct** consequence tracks, frequently conflated but each with its own basis, severity, and process — kept explicitly separate:

| Track | Section | Nature | Typical trigger |
|---|---|---|---|
| **Civil penalty (specific)** | 122 | Monetary penalty for one of 21 enumerated offences | False invoicing, wrongful ITC, registration failure, evidence tampering, etc. |
| **Civil penalty (residuary)** | 125 | Up to ₹25,000, for any Act/Rule contravention **not otherwise specifically penalized** | A catch-all for gaps not covered by 122 or elsewhere |
| **Goods detention/confiscation** | 129/130 | Detention (129) → possible confiscation (130) of **goods/conveyances**, not the person | Transit contraventions (e.g., missing e-way bill, mismatched documents) |
| **Criminal prosecution** | 132 | Imprisonment + fine, requiring Commissioner's prior sanction | Serious, high-value evasion/fraud — a small minority of cases |

## Section 122 — Penalty for Certain Offences (The 21-Offence List)

- **General penalty formula**: the higher of **₹10,000** or the **amount of tax involved** (tax evaded, ITC wrongly availed/utilized/passed on, or refund fraudulently claimed).
- **Representative offence categories** (not exhaustively enumerated in this pass — `REQUIRES VERIFICATION` for the complete 21-item list): supplying goods/services without an invoice, or with an incorrect/false invoice; issuing an invoice/bill **without actual supply** (fake invoicing — this specific category is treated with particular severity across the broader GST enforcement framework, including for Section 132 threshold purposes); taking or distributing ITC in contravention of Section 20 (ISD rules, cross-referenced to `../itc.md`); failing to obtain registration when required; tampering with or destroying evidence/documents relevant to a GST proceeding; disposing of or tampering with detained/seized/attached goods.

## Section 125 — General (Residuary) Penalty

A catch-all provision: any contravention of the Act/Rules for which **no other specific penalty is prescribed** attracts a penalty of **up to ₹25,000**. This is the lowest-severity, broadest-scope penalty provision — a genuine backstop rather than a targeted enforcement tool.

## Sections 129–130 — Detention, Seizure, and Confiscation of Goods in Transit

- **Section 129 (detention/seizure)**: goods and the conveyance transporting them, found in **contravention** of the Act/Rules during transit, are liable to detention/seizure.
  - **Release conditions**: payment of a penalty equal to **200% of the tax payable** on the goods (for taxable goods), or **2% of the goods' value** (for exempted goods) — or furnishing equivalent security for provisional release.
  - **MOV form sequence**: MOV-01/MOV-02 (inspection/detention initiation) → EWB-03 → MOV-04 (physical verification report) → MOV-05/MOV-06 (release order / detention order) → **MOV-07** (notice demanding tax and penalty) → **MOV-08** (provisional-release bond).
- **Section 130 (confiscation)**: a **materially more severe** consequence than mere detention — requires an element of **intent (mens rea)**, per judicial clarification (Gujarat High Court), distinguishing it from Section 129's more mechanical detention trigger. Process: **MOV-10** (show-cause notice for confiscation) → **MOV-11** (confiscation order, allowing a **3-month window** to pay tax/penalty to redeem the goods before final forfeiture).
  - **Consequence of confiscation**: title to the goods/conveyance **vests absolutely in the Government** upon the Section 130(1) order — an irreversible outcome once finalized.
  - **[CURRENT, 2026 judicial clarification]** Karnataka High Court (19 May 2026): once goods have **vested in government under Section 130**, a **Section 129 release cannot subsequently be claimed** — the two tracks are sequential and mutually exclusive once confiscation is finalized, not parallel remedies a taxpayer can choose between after the fact.

## Section 132 — Punishment for Certain Offences (Criminal Prosecution)

Cross-referenced in full detail to `../inspection_search_seizure_arrest.md` (researched in this same task, which covers the arrest-eligibility angle specifically) — summarized here for completeness from the offence/penalty-structure side:

- **Prior sanction requirement**: prosecution under Section 132 requires the **Commissioner's prior sanction** — an internal departmental check before any criminal case can be launched.
- **Cognizable/non-cognizable and bailable/non-bailable classification**: most Section 132 offences are **non-cognizable and bailable** (Section 132(4)); only offences under clauses (a)-(d) of 132(1), where the tax evaded/ITC wrongly availed **exceeds ₹5 crore**, are **cognizable and non-bailable** (up to 5 years imprisonment + fine). Between ₹2 crore and ₹5 crore, the offence remains non-cognizable and bailable (up to 3 years imprisonment + fine). Below the ₹2 crore threshold (raised from ₹1 crore by the Finance Act 2023), prosecution generally does not apply, **except** for fake-invoicing-type offences, which are treated differently and may not benefit from the general threshold relief (`REQUIRES VERIFICATION` on the precise fake-invoice carve-out mechanics).

## Section 138 — Compounding of Offences

- Allows an accused person to **pay a compounding amount** (to the Central/State Government) **either before or after prosecution is instituted**, in exchange for the criminal proceeding being **abated** (i.e., stopped) — a settlement mechanism distinct from, and available even after, a Section 132 prosecution has begun.
- **Compounding amount range**: lower limit = higher of **₹10,000 or 50% of the tax** involved; upper limit = higher of **₹30,000 or 150% of the tax** involved.
- Payment of the compounding amount **prevents further proceedings** under the Act for that offence, and any already-initiated criminal proceeding **abates**.

## Dependencies on Other GST Procedures

- **GST Inspection, Search, Seizure & Arrest** (`../inspection_search_seizure_arrest.md`, researched in this same task) — Section 132's threshold structure is the substantive basis for Section 69 arrest eligibility; the two files are complementary, not duplicative (this file covers the offence/penalty/prosecution structure; that file covers the enforcement-power/arrest-safeguard structure).
- **E-Way Bill** (`../e_way_bill.md`) — the most common real-world trigger for Section 129 detention is an e-way-bill or transport-documentation deficiency.
- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`) — Section 122/125 penalties are frequently imposed alongside, or as part of, a Section 73/74/74A demand order.
- **GST Appeals / Rectification / Review** (`../appeals_rectification_review.md`) — Section 129/130 orders and Section 122/125 penalty determinations are themselves appealable under the same Section 107→112→117→118 pathway.

## Professional Escalation

Per `CLAUDE.md` §13:
- **Any Section 132 prosecution scenario** requires criminal-defense-capable legal representation — unambiguously outside MyCA's scope.
- **Section 130 confiscation proceedings**, given the irreversible title-vesting consequence and the mens rea (intent) element genuinely at issue, warrant immediate professional involvement.
- **Section 129 detention** during ordinary goods transit is comparatively more routine (often a documentation/e-way-bill deficiency) and may be resolvable with prompt, correct action — but the 200%-of-tax penalty stakes still warrant at least professional awareness before deciding whether to pay, contest, or furnish security.
- **Section 138 compounding decisions** are a genuine strategic choice (pay now to end the matter vs. contest) requiring professional judgment on the merits of the underlying case.

## Sources

See `../../01_raw_sources/gst/offences_penalties_prosecution/SOURCES.md` (30 sources: 11 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 122/125/129/130/132/138 framework is well-corroborated, including one genuine `.gov.in`-hosted document mirror and a very recent (2026) High Court clarification on the Section 129/130 boundary. No conflict logged.

## Open Questions

1. The complete, current 21-offence enumeration under Section 122(1) — only representative categories confirmed, not the full list — `REQUIRES VERIFICATION`.
2. Section 122(1A)'s precise scope as distinct from Section 122(1) — not independently researched — `REQUIRES VERIFICATION`.
3. The complete current MOV form sequence and each form's exact current purpose — assembled from a single secondary source — `REQUIRES VERIFICATION`.
4. The precise fake-invoice carve-out mechanics relative to the general Section 132 monetary threshold — `REQUIRES VERIFICATION`.
