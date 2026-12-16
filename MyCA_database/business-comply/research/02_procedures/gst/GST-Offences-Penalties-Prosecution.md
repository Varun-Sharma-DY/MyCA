# GST Offences, Penalties & Prosecution

Built from `../../02_extracted_knowledge/gst/offences_penalties_prosecution.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## ⚠️ Read this before anything else in this file

This procedure keeps **four legally distinct consequence tracks** separate: Section 122 (specific civil penalties, 21-offence list), Section 125 (residuary civil penalty, ≤₹25,000), Sections 129/130 (goods detention/confiscation — a property-focused track, not personal), and Section 132 (criminal prosecution — the smallest, most severe minority of cases). MyCA must never conflate an ordinary Section 122 penalty exposure with Section 132 criminal risk.

## Procedure Metadata

- **Procedure ID:** PROC-GST-040 (new)
- **Procedure name:** GST Offences, Penalties & Prosecution
- **Compliance category:** GST
- **Authority:** CBIC / jurisdictional GST officers; Commissioner (prosecution sanction, compounding).

## WHAT / WHY

The complete consequence structure for GST non-compliance, ranging from a modest residuary penalty to goods confiscation to criminal prosecution. Exists to give proportionate consequences matched to the severity of the underlying non-compliance.

## WHEN (Trigger)

Section 122: one of 21 enumerated offences is committed. Section 125: any Act/Rule contravention with no specific penalty elsewhere. Section 129: goods/conveyance found in transit contravention. Section 130: intent-driven (mens rea) evasion involving goods. Section 132: serious, high-value evasion/fraud, Commissioner-sanctioned.

## WHAT INFORMATION IS REQUIRED

- The specific offence/contravention alleged and its Section 122 category (if applicable).
- For goods-in-transit matters: the underlying transport documentation (e-way bill, invoice — `../E-Way-Bill.md`).
- The tax amount involved (drives both the Section 122 penalty formula and the Section 132 prosecution threshold).

## WHAT DOCUMENTS ARE REQUIRED

MOV-01 through MOV-11 (goods detention-to-confiscation sequence); Section 122/125 penalty orders (typically issued alongside a DRC-07, cross-referenced to `../GST-Demand-Adjudication-Recovery.md`).

## HOW — What Happens at Each Track

### Section 122/125 — Civil Penalties
1. Officer identifies the specific offence (122) or residuary contravention (125).
2. Penalty computed: higher of ₹10,000/tax-involved (122), or up to ₹25,000 (125).
3. Typically issued alongside a demand order (`../GST-Demand-Adjudication-Recovery.md`).

### Sections 129–130 — Goods in Transit
4. Goods/conveyance detained on a transit contravention (MOV-01/02, EWB-03, MOV-04).
5. Release via payment of 200% of tax (taxable goods) / 2% of value (exempt goods), or security (MOV-05/06/07/08).
6. If intent is found, escalation to confiscation proceedings (MOV-10 show-cause → MOV-11 order, 3-month redemption window).
7. Once confiscation is finalized, title vests in Government — no subsequent Section 129 release is available (Karnataka HC, 2026).

### Section 132 — Criminal Prosecution
8. Requires Commissioner's prior sanction.
9. Classification (cognizable/non-cognizable, bailable/non-bailable) depends on the amount evaded — cross-referenced in full to `../GST-Inspection-Search-Seizure-Arrest.md`.
10. **Section 138 compounding** available before or after prosecution begins — paying the compounding amount (10,000/50% of tax to 30,000/150% of tax, whichever higher at each end) abates the proceeding.

## WHERE

Departmental proceedings, not portal-only; goods-in-transit matters are typically resolved at the point of interception or the relevant tax office.

## WHAT HAPPENS AFTER

Civil penalties feed into the standard demand/recovery and appeal pathways. Confiscated goods become government property. Prosecution proceeds through ordinary criminal courts.

## WHAT IF SOMETHING GOES WRONG

- **Detained goods not addressed promptly**: risk of escalation from Section 129 detention to Section 130 confiscation if intent is found.
- **Confiscation finalized**: irreversible — no Section 129 release route remains available afterward.
- **Prosecution initiated**: Section 138 compounding remains an option even after institution, but only via payment of the compounding amount and Commissioner approval.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Any Section 132 prosecution scenario — criminal-defense representation, unambiguously outside MyCA's scope.
- Section 130 confiscation proceedings, given the irreversible consequence and the intent element.
- Section 129 detention decisions (pay, contest, or furnish security) given the 200%-of-tax stakes.
- Section 138 compounding strategy.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| Section 122 penalty computation (higher of ₹10,000/tax involved) | AUTOMATABLE, given the offence classification and tax amount | The classification itself may require judgment. |
| Section 129 release-penalty computation (200%/2%) | AUTOMATABLE, given goods value/tax and taxable-vs-exempt status | Pure arithmetic once inputs are known. |
| Offence classification (which Section 122 category, or Section 125 residuary) | PROFESSIONAL JUDGMENT REQUIRED | Not mechanically derivable from transaction data alone. |
| Section 129 vs. 130 track determination (intent/mens rea assessment) | PROFESSIONAL JUDGMENT REQUIRED | Explicitly a legal, fact-specific determination per judicial guidance. |
| General educational content on offence categories and penalty structure | AUTOMATABLE | MyCA can provide accurate, non-alarmist procedural orientation. |

## MyCA Applicability Connection

### Applicability level

**Event-level**, consistent with every other enforcement/dispute procedure researched across this and the prior task — now confirmed a fifth consecutive time (after Demand/Adjudication/Recovery, Appeals/Rectification/Review, Assessment/Scrutiny, Inspection/Search/Seizure/Arrest).

### Genuine gaps discovered

1. **Confirms the event-level applicability category as the dominant, stable shape across GST's entire enforcement lifecycle** — five consecutive procedures now independently validate this as a genuine architectural category, not a one-off pattern.
2. **No BP question or structure captures a business's goods-in-transit compliance history** (prior Section 129/130 events) — relevant risk context with no current data-model home.
3. **The Section 122/125/129/130/132 severity gradient itself is a useful classification MyCA could surface even without deep case-specific automation** — i.e., helping a user understand *which track* their situation falls into (a civil-penalty matter vs. a criminal-exposure matter) is a genuinely valuable, safely-automatable orientation function distinct from any substantive legal advice.

## Sources

`../../01_raw_sources/gst/offences_penalties_prosecution/SOURCES.md` (30 sources: 11 official/T1–T2, 19 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items).

## Last Verified

- **Last verified date:** 2026-09-03 (initial draft research date — not a verification pass).
- **Source publication/update date:** Varies; most specific and most recent anchor is the Karnataka High Court's 19 May 2026 Section 129/130 boundary clarification.
