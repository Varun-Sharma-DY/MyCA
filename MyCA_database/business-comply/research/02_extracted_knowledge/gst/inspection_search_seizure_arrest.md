# GST Inspection, Search, Seizure & Arrest — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/inspection_search_seizure_arrest/SOURCES.md`.

## Legal Basis

CGST Act, 2017, Chapter XIV — **Section 67** (inspection, search, seizure), **Section 68** (inspection of goods in movement/transport), **Section 69** (power to arrest), **Section 70** (power to summon), **Section 71** (access to business premises). **CGST Rules, 2017 — Rule 139** (INS-01 authorization). **Section 132** (offences — cross-referenced in full to `../offences_penalties_prosecution.md`, researched in this same task; only the threshold structure needed to explain arrest eligibility is used here). **Finance Act, 2023** amendment to Section 132(1)'s monetary threshold. **Supreme Court — Radhika Agarwal v. Union of India, 2025 INSC 272** (27 February 2025) — the current, controlling precedent on arrest safeguards.

## Four Distinct Departmental Powers (Task-Required Distinction)

This procedure covers **four legally distinct powers**, frequently conflated in casual usage but each with its own trigger, threshold, and scope — kept explicitly separate throughout:

| Power | Section | Threshold to invoke | Scope |
|---|---|---|---|
| **Inspection, search, seizure** | 67 | "Reason to believe" (Joint Commissioner+ authorization) that suppression, excess ITC, or evasion has occurred | Any place, including business premises; can extend to seizure of goods/documents |
| **Inspection of goods in transport** | 68 | Interception of a conveyance carrying goods | Conveyance and its accompanying documents only — **not** a general premises-entry power |
| **Access to business premises** | 71 | Written authorization by Joint Commissioner+ for audit/scrutiny/verification purposes | Business premises of a **registered** person specifically, for routine revenue-safeguarding checks — a **lower-threshold, more routine** power than Section 67 |
| **Arrest** | 69 | Commissioner's belief, on evidence, that a **cognizable and non-bailable** Section 132 offence has been committed | Person, following the Radhika Agarwal safeguards below |

**Practical distinction for MyCA's purposes**: Section 71 access is a comparatively routine, audit-adjacent power (similar in spirit to Section 65/66 audit, though that itself is a separate, not-yet-researched procedure); Section 67 search/seizure is a materially more serious, evasion-suspicion-driven power; Section 69 arrest is the most severe and now carries the heaviest judicial safeguards of any GST enforcement action.

## Section 67 — Inspection, Search, Seizure

- **Authorization**: an officer **not below Joint Commissioner rank** must issue a written authorization (**Form INS-01**, per Rule 139(1)) to a subordinate officer before any search can occur.
- **"Reason to believe" standard**: not statutorily defined, but judicially understood (drawing on general Indian legal principle) as a **positive, firm opinion grounded in actual information/evidence** — not mere suspicion. Grounds include: suppression of transactions relating to goods/services/stock-in-hand, claimed ITC in excess of entitlement, or contravention of the Act/Rules to evade tax.
- **Scope discipline**: the search must stay **within the area/scope specified in the INS-01 authorization** — an officer cannot search beyond what was authorized.
- **Consequence of search**: goods/documents/books/things found may be **seized** if liable to confiscation.

## Section 68 — Inspection of Goods in Movement

- Applies specifically to **conveyances** (vehicles) carrying goods, intercepted in transit — not a premises-entry power.
- The person in charge of the conveyance must produce the prescribed transport documents (cross-referenced to `../e_way_bill.md`'s documentation requirements, not duplicated) and permit inspection.
- Distinct legal basis and trigger from Section 67 — an interception-based power, not a suppression-suspicion-based one.

## Section 71 — Access to Business Premises

- Officer (authorized in writing by Joint Commissioner+) has access to a **registered person's** business premises to inspect books, documents, computers/software, and related records — for **audit, scrutiny, verification, and revenue-safeguarding checks**.
- **Record-production timeline**: the person must produce declared records (trial balance, audited financial statements, cost-audit/income-tax-audit reports, etc.) within a **reasonable time, ordinarily not exceeding 15 working days** from the demand, subject to extension by the requisitioning authority.
- A materially **lower-stakes, more routine** power than Section 67 — grounded in ordinary revenue-safeguarding, not suspected evasion.

## Section 69 — Power to Arrest [CURRENT LAW, as reshaped by Radhika Agarwal, 2025]

- **Legal basis for the offence threshold**: arrest is available only where the alleged Section 132 offence is **cognizable and non-bailable** — per Section 132(5), this is generally reserved for the most serious tax-evasion/ITC-fraud amounts (cross-referenced in full to `../offences_penalties_prosecution.md`). Most Section 132 offences are **non-cognizable and bailable** (Section 132(4)) and do **not**, on their own, support an arrest.
- **Monetary threshold context** [CURRENT since Finance Act 2023]: the general prosecution-launch threshold was raised from ₹1 crore to **₹2 crore** of tax evaded/ITC wrongly availed (with a specific carve-out for fake-invoicing-type offences, which are treated differently — cross-referenced to `../offences_penalties_prosecution.md`, not re-derived here).
- **[CURRENT, controlling] Supreme Court safeguards — Radhika Agarwal v. Union of India, 2025 INSC 272 (27 February 2025)**:
  1. Constitutional validity of Sections 69/70 was **upheld** — arrest/summons powers are ancillary to the Article 246-A taxation power.
  2. Arrest **cannot** be made merely to investigate whether a cognizable/non-bailable offence exists — it requires the Commissioner to **already** have material/evidence establishing the Section 132(1)(a)-(d) conditions **and** cognizable/non-bailable classification, **before** arresting, not as a fishing exercise.
  3. **Written "reasons to believe"** must be recorded and **communicated to the arrestee** — mere suspicion is explicitly insufficient.
  4. The officer **cannot ignore exculpatory (exonerating) evidence** when forming the arrest decision.
  5. Procedural safeguards mirror CrPC-type protections: access to legal representation, presentation before a **Magistrate within 24 hours**, health/safety protection, and case-record disclosure (subject to legitimate confidentiality needs).
  6. **`REQUIRES VERIFICATION`** — apparent source variance on whether **anticipatory bail** is available for a mere **Section 69 summons** (as distinct from an actual arrest) — some sources describe it as unavailable at the summons stage, others describe a broader post-judgment availability; not resolved in this pass, flagged rather than silently reconciled, and not elevated to a formal conflict record pending a primary-judgment read-through.
- **Post-Radhika-Agarwal judicial application**: at least one High Court (Gauhati, 5 July 2025) has already granted interim bail specifically for **CrPC procedural-safeguard non-compliance** in a GST arrest — indicating these safeguards are being actively enforced by courts, not merely theoretical.

## Section 70 — Power to Summon

Not independently deep-researched in this pass beyond its role as part of the Radhika Agarwal ruling's scope (Sections 69 **and** 70 were both under constitutional challenge together) — flagged as an open question for potential future dedicated research if MyCA's scope ever extends to summons-response guidance specifically.

## Dependencies on Other GST Procedures

- **GST Offences, Penalties & Prosecution** (`../offences_penalties_prosecution.md`, researched in this same task) — Section 132's offence classifications and thresholds are the substantive basis that Section 69 arrest depends on; cross-referenced, not duplicated.
- **GST Demand, Adjudication & Recovery** (`../demand_adjudication_recovery.md`) — evidence gathered via Section 67 search/Section 71 access frequently feeds into a subsequent Section 73/74/74A demand.
- **E-Way Bill** (`../e_way_bill.md`) — Section 68 goods-in-transit inspection relies on the same transport-documentation framework.

## Professional Escalation

Per `CLAUDE.md` §13 — this is among the most severe procedure categories researched in this project, and MyCA must never understate or overstate the taxpayer's exposure:
- **Any Section 67 search or Section 69 arrest event** requires immediate legal representation — not a self-service or MyCA-guided scenario in any respect.
- **Any Section 70 summons** should prompt professional consultation before response, given its direct relationship to potential arrest proceedings per Radhika Agarwal's scope.
- **Section 71 access requests** are comparatively routine but still warrant at least professional awareness, particularly regarding the 15-working-day record-production timeline and what constitutes a legitimate scope-limited request.
- MyCA must **not overstate criminal exposure** — the vast majority of GST discrepancies never approach the cognizable/non-bailable threshold that makes arrest legally available; this procedure exists for the genuinely small minority of serious-evasion cases, and should be framed accordingly to avoid needlessly alarming ordinary users.

## Sources

See `../../01_raw_sources/gst/inspection_search_seizure_arrest/SOURCES.md` (29 sources: 10 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 67/68/69/71 framework and the Radhika Agarwal ruling's core safeguards are well-corroborated across many independent sources. No formal conflict logged this pass — the anticipatory-bail-for-summons point is flagged as an open, unresolved source-variance question rather than escalated to a conflict record, pending primary-judgment verification.

## Open Questions

1. Anticipatory bail availability specifically for a Section 69 **summons** (as distinct from an actual arrest) — apparent source variance, `REQUIRES VERIFICATION` against the primary Radhika Agarwal judgment text.
2. Section 70 (power to summon) — not independently, deeply researched as a standalone topic.
3. The complete INS-01 through INS-05 (or further) form sequence beyond INS-01 itself — not exhaustively catalogued.
4. Whether any further Supreme Court or High Court rulings after Radhika Agarwal (2025) and the Gauhati HC interim-bail order (July 2025) have refined these safeguards further, up to this research date (2026-09-03) — not exhaustively checked.
