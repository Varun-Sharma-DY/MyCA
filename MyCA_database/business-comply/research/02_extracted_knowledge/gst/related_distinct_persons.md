# GST Inward/Outward Supplies with Related Persons & Distinct Persons — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/related_distinct_persons/SOURCES.md`.

## Legal Basis

CGST Act, 2017 — **Section 15, Explanation** (related persons), **Section 25(4)/(5)** (distinct persons), **Schedule I** (deemed supply without consideration), **Schedule III** (activities treated as neither goods nor services supply), **Section 17(5)(h)** (ITC blocked on gifts/free samples, cross-referenced to `../itc.md`). CGST Rules, 2017 — **Rule 28** (valuation, cross-referenced in full to `../valuation.md`).

## Related Persons vs. Distinct Persons (Task-Required Distinction)

| | Related Persons (Section 15 Explanation) | Distinct Persons (Section 25(4)/(5)) |
|---|---|---|
| Basis of the relationship | **Personal/organizational connection** — a fixed list of 8 relationship categories | **Registration structure** — purely a function of holding (or being required to hold) more than one GST registration |
| Examples | Directors/officers of each other's business; legal partners; employer-employee; one party controlling the other (directly/indirectly); both controlled by a common third party; ≥25% common shareholding; sole agent/sole concessionaire/sole distributor relationships | Two GSTINs of the **same legal entity** — whether in the same state (multiple registrations under Rule 11) or different states |
| Can exist without any GST registration overlap? | Yes — related persons can be entirely separate legal entities (e.g., two independently-registered companies with common directors) | No — distinct persons are, by definition, the **same** legal entity operating through multiple registrations |
| Governing valuation rule | Rule 28 applies to **both** categories identically | Same |

**A single transaction can be both**: e.g., a head office and its branch (distinct persons) are, under most ownership structures, also related persons (common control) — the categories are not mutually exclusive, and Schedule I Entry 2 explicitly covers "related persons **or** distinct persons" as a single combined deeming trigger.

## Schedule I — The Four Deemed-Supply-Without-Consideration Entries

| Entry | What it deems as a supply | Key condition/carve-out |
|---|---|---|
| 1 | **Permanent transfer or disposal of business assets** | Only where **ITC was availed** on the asset — an asset on which no ITC was ever claimed does not trigger this entry |
| 2 | **Supply between related persons or distinct persons**, in the course/furtherance of business | **Proviso**: gifts **not exceeding ₹50,000 in value in a financial year**, from an **employer to an employee**, are **not** treated as supply — a narrow, specific carve-out, not a general related-party exemption |
| 3 | **Principal-agent goods supply**, in either direction (principal→agent for onward supply, or agent→principal for onward receipt) | Cross-referenced conceptually to `../job_work.md`'s principal/job-worker framework — a structurally similar but legally distinct principal-agent relationship |
| 4 | **Import of services from a related person or establishment outside India**, in the course of business | Applies even without consideration — a specific anti-avoidance provision for cross-border related-party service flows |

## Schedule III — What Is Explicitly Excluded from "Supply" Entirely

Most relevant entry for this file: **services by an employee to the employer, in the course of or in relation to employment**, are treated as **neither a supply of goods nor a supply of services** — entirely outside GST's scope, not merely zero-valued or exempt. This is a **one-directional** exclusion:
- **Employee → Employer** (ordinary salaried work): **not a supply** — Schedule III.
- **Employer → Employee** (e.g., a benefit, perquisite, or gift beyond the ordinary employment relationship): **is** a related-person supply under Schedule I Entry 2, **subject to** the ₹50,000/FY gift-value proviso.

This asymmetry — one direction entirely outside GST, the other direction a taxable deemed supply above a threshold — is the single most practically important distinction in this entire procedure area for any business with employees, and a frequent source of real-world confusion (casually assuming "it's just an employee benefit" without checking the ₹50,000 threshold and the direction of the flow).

## Deemed Supply vs. Not a Supply (Task-Required Distinction)

| | Deemed supply (Schedule I) | Not a supply (Schedule III) |
|---|---|---|
| GST consequence | **Taxable**, even without consideration, valued per Rule 28 | **No GST at all** — outside the Act's scope entirely |
| Examples | Asset disposal with prior ITC; related/distinct-person transfers above the ₹50,000 employer-gift threshold; principal-agent goods movement; related-party cross-border service import | Employee-to-employer services in the course of employment; (other Schedule III entries exist — e.g., court/tribunal functions, funeral services, sale of land — not independently researched in this pass as outside this file's related/distinct-person focus) |

## Common Real-World Scenarios (Task-Required Coverage)

- **Branch/HO stock transfers**: a deemed supply under Schedule I Entry 2 (distinct persons), valued per Rule 28 — cross-referenced in full to `../valuation.md`, including the full-ITC-recipient invoice-value-deemed-acceptable proviso that makes most such transfers valuation-neutral in practice when the receiving branch has full ITC eligibility.
- **Common third-party services procured centrally**: since 1 April 2025, must be distributed via the **mandatory ISD mechanism** (cross-referenced in full to `../isd_compliance.md`) rather than cross-charged, for third-party input services specifically — cross-charge (itself a Schedule I Entry 2 related/distinct-person supply) continues for **internally-generated** goods/services between the same entities.
- **Employee gifts**: not a supply up to ₹50,000/FY per employee (employer-to-employee direction only); above that threshold, the **full value** becomes taxable (not just the excess over ₹50,000 — a commonly-misunderstood point flagged for professional confirmation, `REQUIRES VERIFICATION` on whether it's cliff-edge full-value taxation or only-the-excess taxation).
- **Free samples/gifts to customers (third parties, not related/distinct persons)**: generally **not** a Schedule I supply (no related/distinct-person relationship exists with an ordinary customer) — but ITC on the goods given away is **blocked** under Section 17(5)(h) (cross-referenced to `../itc.md`). **Inter-unit transfer of the same samples** (e.g., from a manufacturing unit to a marketing-office GSTIN before final distribution) **is** a Schedule I deemed supply between distinct persons, a frequently-missed intermediate step.

## Dependencies on Other GST Procedures

- **GST Valuation** (`../valuation.md`) — Rule 28's valuation mechanics for every related/distinct-person transaction identified here.
- **GST ISD** (`../isd_compliance.md`) — the mandatory-since-2025 ISD-vs-cross-charge boundary for common third-party services specifically.
- **GST ITC** (`../itc.md`) — Section 17(5)(h)'s gift/sample ITC block; the recipient's own ITC eligibility on a received deemed supply.
- **GST Job Work** (`../job_work.md`) — the principal-agent Schedule I entry is conceptually adjacent to, but legally distinct from, the Section 143 job-work framework.
- **RCM** (`../rcm.md`) — Schedule I Entry 4's import-of-related-party-services-without-consideration interacts with the general import-of-services RCM framework.
- **GST Registration** (`../gst_registration.md`) — the distinct-persons concept depends directly on the multi-registration structure documented there.

## Professional Escalation

Per `CLAUDE.md` §13:
- Determining whether two entities are "related persons" under the more fact-specific Section 15 categories (indirect control, sole-agent/distributor relationships) can require genuine judgment.
- Structuring employee-benefit programs to correctly track the ₹50,000/FY per-employee gift threshold across a financial year.
- Any cross-border related-party service arrangement (Schedule I Entry 4), given the interaction with both RCM and transfer-pricing-adjacent valuation questions.
- Distinguishing a genuine "free sample to a customer" (not a supply) from an inter-unit transfer of the same goods (a deemed supply) within a business's own distribution chain.

## Sources

See `../../01_raw_sources/gst/related_distinct_persons/SOURCES.md` (27 sources: 6 official/T1–T2, 21 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 15/25/Schedule I/Schedule III framework is well-corroborated. No conflict logged.

## Open Questions

1. Whether the ₹50,000/FY employer-gift threshold, once exceeded, taxes the **full** gift value or only the **excess** over ₹50,000 — a commonly-confused point not definitively resolved across sources — `REQUIRES VERIFICATION`.
2. The complete, precise statutory wording of all 8 Section 15 Explanation related-person categories — corroborated but not clause-verified against primary text.
3. The other Schedule III entries beyond employee-employer services (not independently researched, as outside this file's related/distinct-person focus — flagged as a boundary, not a gap, given the task's specific scope).
4. ITC-reversal/re-availment mechanics for a Schedule I deemed-supply recipient lacking full ITC eligibility — cross-referenced conceptually, not independently re-derived.
