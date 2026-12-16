# Master Compliance Map — Applicability Logic

Purpose: A single cross-domain map of how compliance obligations relate to one another — the layer that takes a completed [`BUSINESS_PROFILE_QUESTIONNAIRE.md`](BUSINESS_PROFILE_QUESTIONNAIRE.md) answer set and determines **which registrations and compliance domains are likely relevant** for that specific business. Built entirely from [`ENTITY_TYPES.md`](ENTITY_TYPES.md) and [`REGISTRATION_UNIVERSE.md`](REGISTRATION_UNIVERSE.md); no new external research performed for this pass.

## What this file is — and is not

**Is:** the taxonomy that connects a business's profile to the *set of domains* it needs to look into — the routing/decision layer sitting conceptually between the questionnaire and `04_rules/`.

**Is not:** a finished compliance-rules engine. Per `CLAUDE.md` §12, rules should only be generated after the underlying procedure has been researched and verified — and no individual procedure (GSTR-3B filing mechanics, exact TDS section rates, EPFO return deadlines, etc.) has been researched yet in this project. This file tells you *that* GST is likely relevant to a business; it does not yet tell you *how* to file GSTR-3B. That distinction is deliberate and load-bearing — do not treat anything below as a finished `04_rules/` rule.

**Verification status of this file: SUPPORTED**, inheriting the verification status of its two source files. Every applicability rule below carries its own confidence tag (see next section) rather than a single blanket status, because the underlying certainty varies enormously rule to rule — a GST-turnover-threshold trigger is on much firmer ground than a Fire-NOC or BIS-QCO trigger.

## Confidence taxonomy (reused from `CLAUDE.md` §8, not a new scale)

- **SUPPORTED** — trigger condition and threshold are clearly stated in `ENTITY_TYPES.md`/`REGISTRATION_UNIVERSE.md`, consistently sourced, no known state-variance or unresolved gap affecting the applicability determination itself.
- **PARTIALLY VERIFIED** — the *direction* of the rule is right (this fact makes that domain more/less likely to apply), but a specific figure, scope, or eligibility list has a documented gap (state-variant threshold not exhaustively catalogued, entity-eligibility list not cross-verified against a primary source, etc.).
- **PROFESSIONAL REVIEW REQUIRED** — a business owner's self-report cannot resolve this at all; the applicability determination fundamentally requires matching against an external reference list not present in this knowledge base (CPCB's 257-sector list, BIS's 679+ QCO product categories) or professional judgment (building-code-specific Fire NOC thresholds, transfer-pricing associated-enterprise analysis).

---

## The applicability funnel

```
Business Profile (Phase 1 answers)
        │
        ▼
  Entity Type ─────────────────► fixes: MCA applicability, audit regime,
   (BP-001)                       income-tax treatment, closure mechanism
        │                         (ENTITY_TYPES.md — near-total determination)
        ▼
     State(s)  ──────────────────► fixes: which state-conditional registrations
  (BP-005/801/504)                 even exist (Professional Tax, Labour Welfare
        │                          Fund, Shops & Establishments procedure,
        │                          GST special-category threshold band)
        ▼
    Industry / Activity ─────────► fixes: which sector-specific licences enter
   (BP-006/007/901-906)            the picture at all (FSSAI, Factories Act,
        │                          Pollution Control Board, Legal Metrology,
        │                          BIS, Drug Licence)
        ▼
     Turnover ────────────────────► fixes: GST threshold, tax-audit threshold,
    (BP-012)                        MSME/Udyam tier, FSSAI tier, Startup India
        │                           eligibility, domestic-company tax rate
        ▼
    Employees ────────────────────► fixes: EPFO, ESIC, Contract Labour Act,
  (BP-501/502/503)                  Apprentices Act, Labour Welfare Fund,
        │                           Professional Tax (employer side)
        ▼
    Activities ───────────────────► fixes: which of the industry-specific
  (BP-902-910)                      licences actually fire, once the broad
        │                           industry signal (above) is narrowed
        ▼
   Transactions ─────────────────► fixes: TDS/TCS obligation, foreign-
  (BP-402/403/701-710/1004-1005)    transaction/FEMA screening, related-party
        │                           and transfer-pricing screening
        ▼
  Registrations & Domains Required
```

Each layer **narrows, rather than replaces**, the layer above it — a fact established at the Entity Type layer (e.g., "Private Limited → MCA applies") is never re-derived later; it's carried forward and combined with what each subsequent layer adds.

---

## Applicability rule set

Organized as: baseline regimes that attach to (almost) every business first, then the 24 registrations from `REGISTRATION_UNIVERSE.md` in the same order as that file.

### Baseline regimes (evaluated before/independent of the 24 registrations)

**PAN**
Rule: Universal — every entity/individual in the tax system needs one.
Depends on: BP-003 (capture only; not conditional).
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §1.

**Income Tax (which regime, not whether it applies — it always applies)**
Rule: `BP-001` fixes the regime directly — Proprietorship/HUF → individual/HUF slab rates on business income; Partnership/LLP → flat 30% + surcharge + cess; OPC/Pvt/Public Ltd → domestic company rate (25% if prior-year turnover ≤ ₹400 crore else 30%, + surcharge + cess); Section 8/Trust/Society → exempt on surplus only if separately 12A/12AB-registered (`BP-160`), otherwise taxable; Cooperative → Sec. 80P activity-specific deductions; Foreign Company Office → flat 35% + surcharge + cess on India-sourced income only.
Depends on: BP-001, BP-160 (non-profits), BP-012 (company-rate eligibility).
Confidence: SUPPORTED for the entity→regime mapping; **PARTIALLY VERIFIED** for exact current figures, because `ENTITY_TYPES.md` flags that the Income-tax Act, 2025 has replaced the 1961 Act (effective 1 April 2026) and the old-Act section numbers cited throughout have not yet been mapped to their 2025-Act equivalents.
Source: `ENTITY_TYPES.md` §1–12 (per-entity "Income-tax treatment" subsections) and its Income-tax Act 2025 critical note.

**TAN**
Rule: `IF BP-008 = Yes (has employees) OR any BP-402 selection made OR BP-403 = Yes` → TAN required.
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §2.

**TDS/TCS obligation**
Rule: `IF BP-402 has any selection` (salary/contractor/professional fees/rent/interest/commission above the relevant threshold) → a TDS obligation exists on that payment category. `IF BP-403 = Yes` → a TCS obligation exists.
Confidence: **PARTIALLY VERIFIED** at the "an obligation exists" level — but the specific section, rate, and threshold *per payment type* (there are roughly 15 distinct TDS provisions in normal SME use) has **not been researched at all** in this knowledge base. This rule can currently only say "TDS/TCS is in scope, get a professional to identify which sections" — it cannot yet resolve to a specific obligation.
Source: `REGISTRATION_UNIVERSE.md` §2 (TAN); underlying TDS/TCS section-by-section research is an open item for a dedicated `tds_tcs` domain pass.

**Tax Audit (Income Tax, Sec. 44AB old-Act numbering)**
Rule: `IF BP-012 > ₹1 crore (business turnover)` [or `> ₹10 crore` if `BP-301` (cash %) ≤ 5%] `OR BP-012 > ₹50 lakh AND BP-006 = Professional services` → tax audit required.
Confidence: SUPPORTED for the threshold figures; **PARTIALLY VERIFIED** given the Sec. 44AB → Sec. 63 renumbering under the Income-tax Act 2025 has not been fully mapped.
Source: `ENTITY_TYPES.md` §1–2, §8 (repeated Sec. 44AB citations).

**Statutory Audit (Companies Act, Sec. 139)**
Rule: `IF BP-001 ∈ {OPC, Private Limited, Public Limited, Section 8}` → mandatory, **regardless of turnover**.
Confidence: SUPPORTED.
Source: `ENTITY_TYPES.md` §4–7.

**LLP Audit (Sec. 34(4) LLP Act 2008 / Rule 24(8) LLP Rules 2009)**
Rule: `IF BP-001 = LLP AND (BP-012 > ₹40 lakh OR BP-122 (capital contribution) > ₹25 lakh)` → audit required.
Confidence: SUPPORTED.
Source: `ENTITY_TYPES.md` §3.

**MCA / ROC Annual Compliance**
Rule: `IF BP-001 ∈ {LLP, OPC, Private Limited, Public Limited, Section 8}` → annual ROC filings required (AOC-4 + MGT-7/MGT-7A for companies; Form 8 + Form 11 for LLP).
Confidence: SUPPORTED.
Source: `ENTITY_TYPES.md` §3–7.

### The 24 registrations (`REGISTRATION_UNIVERSE.md` order)

**1–2. PAN / TAN** — see Baseline regimes above.

**3. GST Registration**
Rule: `IF BP-009 = Yes` → already applicable (confirm/reconcile). `ELSE IF BP-012 crosses the threshold for BP-210's supply type` (>₹40L goods / >₹20L services in normal-category states; >₹20L goods / >₹10L services in special-category states, per `BP-802`) → registration required. `OR IF BP-205 (inter-state supply) = Yes OR BP-206 (e-commerce) = Yes OR BP-207 (ISD) = Yes OR BP-208 (reverse charge) = Yes` → registration **compulsory regardless of turnover** (Sec. 24, CGST Act).
Confidence: SUPPORTED — Sec. 24 categories are T1-sourced, thresholds are consistently T4-confirmed.
Source: `REGISTRATION_UNIVERSE.md` §3.

**4. IEC**
Rule: `IF BP-701 = Yes OR BP-702 = Yes (import/export goods)` → required, subject to personal-use/government exemptions (not independently captured as their own BP question — minor gap). `OR IF BP-703 = Yes (services only) AND BP-708 = Yes (claiming FTP benefits)` → required.
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §4.

**5. Professional Tax**
Rule: `IF BP-008 = Yes AND BP-504 includes a PT-levying state` → employer registration (PTRC) likely applicable in that state. `OR IF BP-006 = Professional services AND operates in a PT-levying state` → self-employed registration (PTEC) applicable.
Confidence: **PARTIALLY VERIFIED** — the full list of PT-levying states and their income slabs were not exhaustively catalogued in `REGISTRATION_UNIVERSE.md`; only a representative state list exists.
Source: `REGISTRATION_UNIVERSE.md` §5.

**6. EPFO**
Rule: `IF BP-501 (headcount) ≥ 20` → mandatory. (Voluntary opt-in below 20 exists in law but is not currently captured by any BP question — minor gap.)
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §6.

**7. ESIC**
Rule: `IF BP-501 ≥ 10 (standard; some notified categories retain a 20-employee threshold) AND BP-502 > 0 (employees within the ₹21,000/month wage ceiling) AND the establishment falls in a notified class` → likely applicable.
Confidence: **PARTIALLY VERIFIED** — the exact 10-vs-20 category split by establishment type was not resolved in `REGISTRATION_UNIVERSE.md`, and no current BP question explicitly confirms "is this establishment in an ESIC-notified class" (it infers this loosely from `BP-505`).
Source: `REGISTRATION_UNIVERSE.md` §7.

**8. Shops & Establishments**
Rule: `IF BP-008 = Yes OR any commercial premises exists (BP-005/BP-801)` → registration required in that state.
Confidence: SUPPORTED for the existence-trigger; **PARTIALLY VERIFIED** for exact per-state procedure (every state runs its own Act/portal, not individually catalogued).
Source: `REGISTRATION_UNIVERSE.md` §8.

**9. Factories Act Licence**
Rule: `IF BP-505 = Factory AND ((BP-506 = Yes (power) AND BP-501 ≥ 10) OR (BP-506 = No AND BP-501 ≥ 20))` → licence required.
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §9.

**10. Contract Labour (Regulation & Abolition) Act**
Rule: `IF BP-503 = Yes AND contract-worker count ≥ 20` (central default) → registration/licence required.
Confidence: **PARTIALLY VERIFIED** — several states set their own threshold (reported range 5–50), not resolved per state.
Source: `REGISTRATION_UNIVERSE.md` §10.

**11. Labour Welfare Fund**
Rule: `IF BP-504 includes an LWF-levying state (AP, Chandigarh, Chhattisgarh, Goa, Gujarat, Haryana, Karnataka, Kerala, MP, Maharashtra, Odisha, Punjab, TN, Telangana, WB) AND the state's employee threshold is met` → likely applicable.
Confidence: **PARTIALLY VERIFIED** — state thresholds only partially known (e.g., Maharashtra reported at 5, Karnataka at 50; not exhaustively catalogued for all 15 states).
Source: `REGISTRATION_UNIVERSE.md` §11.

**12. Apprentices Act**
Rule: `IF BP-501 ≥ 4` → eligible (optional). `IF BP-501 ≥ 30` → mandatory, at a 2.5%–15% workforce ratio.
Confidence: SUPPORTED.
Source: `REGISTRATION_UNIVERSE.md` §12.

**13. Udyam Registration**
Rule: `IF BP-909 = Yes AND (investment, turnover) falls within Micro (≤₹2.5Cr/≤₹10Cr) / Small (≤₹25Cr/≤₹100Cr) / Medium (≤₹125Cr/≤₹500Cr) bands` → eligible, classification per the matched band.
Confidence: SUPPORTED (recently revised, T1-sourced order, cleanly stated composite criterion).
Source: `REGISTRATION_UNIVERSE.md` §13.

**14. Startup India (DPIIT) Recognition**
Rule: `IF BP-910 = Yes AND BP-001 ∈ {Private Limited, LLP, registered Partnership, Cooperative/Multi-State Cooperative} AND (current date − BP-004) ≤ 10 years AND BP-012 < ₹200Cr (₹300Cr for DeepTech)` → eligible, pending the qualitative innovation criterion.
Confidence: **PARTIALLY VERIFIED** — the entity-type eligibility list was flagged in `REGISTRATION_UNIVERSE.md` as sourced from secondary summaries only, not cross-verified against the primary DPIIT notification (in particular, whether proprietorship/OPC are genuinely excluded).
Source: `REGISTRATION_UNIVERSE.md` §14.

**15. FSSAI Registration/Licence**
Rule: `IF BP-901 = Yes` → tier by `BP-012`: ≤₹1.5Cr → Registration; ₹1.5Cr–₹50Cr → State Licence; >₹50Cr → Central Licence. Certain categories (caterers, proprietary foods, health supplements, nutraceuticals — inferred from `BP-007` text) override the tier regardless of turnover.
Confidence: SUPPORTED (recently revised, T1-sourced FSSAI order effective 1 April 2026).
Source: `REGISTRATION_UNIVERSE.md` §15.

**16. Trade Licence (Municipal)**
Rule: `IF any physical business premises exists (BP-005/BP-801)` → required from the local municipal body.
Confidence: SUPPORTED for the existence-trigger; **PROFESSIONAL REVIEW REQUIRED** for exact procedure/fee, since it is administered municipality-by-municipality with no single catalogued source.
Source: `REGISTRATION_UNIVERSE.md` §16.

**17. Fire NOC**
Rule: `IF BP-907 ∈ {Yes, Not sure}` → likely required, exact trigger (building height/floors/occupancy class) needs confirmation.
Confidence: **PROFESSIONAL REVIEW REQUIRED** — building-code-specific thresholds cannot be reliably self-assessed by a business owner.
Source: `REGISTRATION_UNIVERSE.md` §17.

**18. Pollution Control Board Consent (CTE/CTO)**
Rule: `IF BP-902 = Yes` → CPCB Red/Orange/Green/White classification must be determined (`BP-903`); White is exempt, Red/Orange/Green require CTE/CTO.
Confidence: **PROFESSIONAL REVIEW REQUIRED** at the classification step — the underlying 257-sector CPCB list is not enumerated anywhere in this knowledge base, so `BP-903`'s free-text answer cannot be mechanically resolved to a category yet.
Source: `REGISTRATION_UNIVERSE.md` §18.

**19. Legal Metrology Registration/Licence**
Rule: `IF BP-904 = Yes` → registration/licence required (manufacturer/repairer/dealer licence, or packaged-commodity registration — `BP-904` does not currently distinguish which of the two sub-triggers applies; minor gap).
Confidence: SUPPORTED for the existence-trigger; **PARTIALLY VERIFIED** for which specific sub-registration applies.
Source: `REGISTRATION_UNIVERSE.md` §19.

**20. BIS Certification (ISI/CRS)**
Rule: `IF BP-905 ∈ {Yes, Not sure}` → possible match against a Quality Control Order; needs product-level confirmation.
Confidence: **PROFESSIONAL REVIEW REQUIRED** — the 679+ product categories under 187 QCOs are not enumerated in this knowledge base.
Source: `REGISTRATION_UNIVERSE.md` §20.

**21. Trademark Registration**
Rule: `IF BP-908 = Yes` → elective path, not a compliance obligation.
Confidence: SUPPORTED (it is simply an elective option, not a threshold determination).
Source: `REGISTRATION_UNIVERSE.md` §21.

**22. FCRA Registration**
Rule: `IF BP-162 = Yes (receives/intends foreign contributions) AND BP-001 ∈ {Section 8, Trust, Society}` → registration required, **subject to** the entity having existed ≥3 years and spent ≥₹15 lakh on core activities over that period (else the "prior permission" route applies instead of full registration).
Confidence: **PARTIALLY VERIFIED** — the 3-year/₹15-lakh eligibility bar exists in `REGISTRATION_UNIVERSE.md` but **no BP question currently captures the ₹15-lakh core-activity spend figure** (only `BP-004`, entity age, is available) — this is a genuine gap between the questionnaire and this rule; flagged below.
Source: `REGISTRATION_UNIVERSE.md` §22.

**23. RCMC**
Rule: `IF BP-708 = Yes (claiming Foreign Trade Policy benefits)` → required from the Export Promotion Council/Commodity Board matching the product category (inferred from `BP-007`).
Confidence: SUPPORTED for the existence-trigger; **PARTIALLY VERIFIED** for which of the 26 EPCs/9 commodity boards applies (not individually catalogued).
Source: `REGISTRATION_UNIVERSE.md` §23.

**24. Drug Licence**
Rule: `IF BP-906 = Yes` → required from the State Licensing Authority.
Confidence: SUPPORTED for the existence-trigger.
Source: `REGISTRATION_UNIVERSE.md` §24.

### Flagged gap: Customs

The user-facing example this file was built to satisfy (see **Worked example** below) expects "Customs" to appear as a distinct compliance domain whenever a business imports/exports. **This knowledge base does not yet have a Customs entry.** `REGISTRATION_UNIVERSE.md` covers IEC (the DGFT-side gate to import/export) but not customs-specific registrations/procedures — AD Code registration with Customs, ICEGATE registration, Bill of Entry/Shipping Bill mechanics, customs duty computation, or customs-broker licensing. The rule below is therefore a **placeholder signal, not a resolved applicability determination**:

Rule: `IF BP-701 = Yes OR BP-702 = Yes` → Customs compliance is *categorically* relevant, but the specific registrations/procedures within it are undetermined.
Confidence: **PROFESSIONAL REVIEW REQUIRED** (in the strongest sense — this isn't just an unresolved threshold, it's an entirely unresearched domain).
Source: none yet — flagged as a priority gap for a dedicated `import_export` domain research pass, likely needing new entries added to `REGISTRATION_UNIVERSE.md` itself before this rule can mature.

---

## Worked example

Reproducing the scenario from the task brief: **Private Limited Company, Maharashtra, ₹8 crore turnover, 35 employees, GST registered, imports, TDS applicable, manufacturing.**

Mapped to BP-IDs: `BP-001 = Private Limited Company`, `BP-005 = Maharashtra`, `BP-006 = Manufacturing`, `BP-008 = Yes`, `BP-009 = Yes`, `BP-011 = Yes`, `BP-012 = ₹8 crore`, `BP-501 = 35`.

**Resolves immediately from the 8 given facts:**

| Domain | Why it fires | Confidence |
|---|---|---|
| PAN | Universal | SUPPORTED |
| Income Tax | BP-001 = Pvt Ltd → domestic company rate (25%, since ₹8Cr ≤ ₹400Cr) | SUPPORTED (rate) / PARTIALLY VERIFIED (Act-2025 renumbering) |
| MCA / ROC Annual Compliance | BP-001 = Pvt Ltd | SUPPORTED |
| Statutory Audit | BP-001 = Pvt Ltd → mandatory regardless of turnover | SUPPORTED |
| Tax Audit (Income Tax) | BP-012 = ₹8Cr > ₹1Cr threshold | SUPPORTED |
| GST | BP-009 = Yes (already registered) | SUPPORTED |
| TAN | BP-008 = Yes, 35 employees implies salary payments | SUPPORTED |
| TDS | Salary TDS on 35 employees near-certain; exact sections need Phase 5 follow-up | PARTIALLY VERIFIED |
| EPFO | BP-501 = 35 ≥ 20 | SUPPORTED |
| Shops & Establishments | Physical premises in Maharashtra | SUPPORTED |
| Labour Welfare Fund | Maharashtra is an LWF state; reported 5-employee threshold, 35 well above it | PARTIALLY VERIFIED |
| Professional Tax | Maharashtra levies PT; 35 employees | PARTIALLY VERIFIED |
| IEC | BP-011 = Yes (imports) | SUPPORTED |
| Customs | BP-011 = Yes (imports) | PROFESSIONAL REVIEW REQUIRED (unresearched domain, see above) |

**Cannot resolve yet — needs 1–2 more follow-up questions each (this is the progressive-questioning mechanic in action):**

| Domain | What's missing | Which BP question(s) would resolve it |
|---|---|---|
| ESIC | Need to know how many of the 35 employees earn ≤₹21,000/month | BP-502 |
| Factories Act Licence | Need to know if the manufacturing premises uses power | BP-505, BP-506 |
| Contract Labour Act | Need to know if any of the 35 are contract (vs. direct) employees | BP-503 |
| Pollution Control Board Consent | Need the specific industrial process, to classify Red/Orange/Green/White | BP-903 |
| Legal Metrology | Need to know if the business pre-packs goods or deals in weighing/measuring instruments | BP-904 |
| BIS Certification | Need to know the specific product, to check against QCO list | BP-905 |

**Does not fire, given the facts stated:**

RCMC (no export/FTP-benefit signal given — only imports were mentioned), FCRA (not a non-profit entity type), Trademark/Udyam/Startup India (all elective — no "do you want this" signal given), Drug Licence/FSSAI (no drug or food signal given).

**Result:** of the ~30 baseline+registration rules evaluated, roughly 14 resolve immediately from the 8 stated facts, ~6 need one or two cheap follow-up questions, and the rest don't fire at all — this is exactly the shape the questionnaire's Phase 2/6/10 conditional design (see `BUSINESS_PROFILE_QUESTIONNAIRE.md`) was built to produce.

## Progressive questioning — the short path

For contrast: a small proprietorship offering a local service (the brief's own "roofing company" example), single state, ₹15 lakh turnover (below the ₹20L services GST threshold), 3 employees, no imports/exports, no manufacturing.

Walking the funnel: `BP-001 = Proprietorship` → the entire Phase 2 company/LLP/non-profit blocks are skipped (only `BP-101`, 1 question, fires). `BP-009 = No` and `BP-012` is below threshold → Phase 3 collapses to a single predictive check (`BP-209`). `BP-011 = No` → **all 10 of Phase 8's import/export questions are skipped outright.** `BP-010 = No` (single location) → **both of Phase 9's questions are skipped.** `BP-501 = 3` → below every labour threshold (EPFO's 20, ESIC's 10, Apprentices' 4-eligibility floor, most states' Contract Labour Act floor) — Phase 6 still asks its ~6 questions to establish this, but nothing downstream fires as a result. `BP-006` = Services, not food/manufacturing → most of Phase 10 is skipped except a few elective/screening prompts.

Rough total: Phase 1 (15) + Phase 2 (1) + Phase 3 (1) + Phase 4 (~3) + Phase 5 (~2) + Phase 6 (~5) + Phase 7 (0, not MCA-registered) + Phase 8 (0) + Phase 9 (0) + Phase 10 (~4) + Phase 11 (~1) + Phase 12 (~4) + Phase 13 (~2, only the domains that plausibly apply — Shops & Establishments, maybe Professional Tax) ≈ **38 questions** — squarely inside the 25–40 range the brief describes, versus the Private Limited manufacturing example above, which would touch nearly every phase.

This is an illustrative approximation, not a mechanically-verified simulation of every conditional branch — but it demonstrates the mechanism the questionnaire and this map are designed to produce: a business's own profile prunes the question tree, not a fixed form length.

---

## Known gaps in the questionnaire → applicability-logic link

Surfaced while building this map (in addition to the domain-level gaps already flagged per-rule above):

1. **No BP question captures FCRA's ₹15-lakh/3-year eligibility spend figure** — only entity age (`BP-004`) is available, which is necessary but not sufficient to resolve the FCRA rule above.
2. **No BP question captures EPFO's voluntary-coverage-below-20 intent** for a business under the mandatory threshold that might still want to opt in.
3. **BP-904 (Legal Metrology) does not distinguish** "manufactures/repairs/deals in instruments" from "pre-packs commodities for sale" — these are two different licences under two different Rules, currently collapsed into one screening question.
4. **BP-503 (Contract Labour Act) does not currently ask *which state*** the contract labour is engaged in, even though the Act's threshold is state-variant (5–50) — it should be cross-referenced against `BP-504`, but no explicit rule ties them together in the questionnaire itself.
5. **The Customs domain has no registration entries at all** in `REGISTRATION_UNIVERSE.md` (see the flagged gap above) — this is the single largest structural gap in the current taxonomy, since import/export is a common SME activity and "Customs" was explicitly named as an expected output in the brief's own example.

## Sources

Entirely derived from [`ENTITY_TYPES.md`](ENTITY_TYPES.md) and [`REGISTRATION_UNIVERSE.md`](REGISTRATION_UNIVERSE.md); question IDs cross-referenced against [`BUSINESS_PROFILE_QUESTIONNAIRE.md`](BUSINESS_PROFILE_QUESTIONNAIRE.md). No new external research was performed for this pass — see each source file for its own T1–T5 citations per individual claim.

## Research Limitations / Open Questions

All limitations already flagged in the three source files are inherited here and are not re-litigated. New limitations specific to this synthesis layer:

1. **This file expresses applicability logic in prose/table form, not as executable rules.** Converting it into an actual `04_rules/` engine (e.g., a decision table or rules-as-code format) is a separate, later task — and per `CLAUDE.md` §12, several of the rules above (TDS/TCS section-level detail, Customs, CPCB/BIS classification) are not yet mature enough to encode as rules regardless of format, because the underlying procedures haven't been researched.
2. **Confidence tags are this project's own judgment call**, not an external audit — they should be read as "how much further verification this specific rule needs before being trusted," not as a certified accuracy rating.
3. **The two worked examples above are illustrative, not exhaustively simulated** against every single conditional branch in the 131-question questionnaire — they demonstrate the mechanism, not a guaranteed exact question count for any real business.
