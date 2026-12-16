# IEC Annual Update / Confirmation and Modification — Extracted Knowledge

Sources: `../../01_raw_sources/import_export/iec_update_annual_confirmation/SOURCES.md` ([#]). Procedure `PROC-IEC-002`. Confidence: **SUPPORTED** (FTP 2023 and HBP 2023 text opened).

## What it is
Recurring maintenance of an Importer-Exporter Code: (1) the **annual electronic update/confirmation in April–June**, and (2) **event-based modification** of IEC details after changes.

## Current rules
| Obligation | Rule | Source |
|---|---|---|
| **Annual update** | IEC holder must update IEC details electronically **every year during April–June**; if nothing has changed, **confirm online that details are unchanged** | [1] FTP 2.05(d) |
| **Deactivation** | IEC is **de-activated if not updated within the prescribed period**; it is **re-activated on successful updation**; without prejudice to other action for FTP violations | [1] FTP 2.05(e) |
| Scrutiny flag | IEC flagged by the system for risk; holder must address flagged risks in time, else IEC is de-activated | [1] FTP 2.05(f) |
| **Event-based modification** | Change in constitution of firm, address, bank details or other primary details → update IEC online **within 30 days** of the change; online only, with applicable fees and documents | [2] HBP 2.14(a),(b) |
| Profile (ANF-1) | Holder updates profile immediately on change or at least once a year | [2] HBP 2.15(a) |
| **PAN-changing succession** | On merger/acquisition/liquidation/inheritance/business transfer giving a **different PAN**, obtain an IEC against the new PAN **within 30 days** (previous IEC may be operationally linked); unredeemed authorisations may be transferred with RA approval | [2] HBP 2.14(e),(f) |
| Cancellation; PAN change (numeric IECs) | Request to the jurisdictional Regional Authority | [2] 2.14(c),(d) |
| Surrender | Online; allowed only if all authorisations/obligations are closed or transferred (e.g., after amalgamation) | [2] 2.13 |
| Validity | **Permanent** unless suspended/cancelled; covers all branches/units; one IEC per PAN | [2] 2.10, 2.12 |

## Corrections to earlier repository statements (`PROC-IEC-001`)
- The **annual update window (April–June) and deactivation rule are now confirmed by FTP 2023 para 2.05(d)–(e)** (previously "secondary-sourced").
- **Service exports:** an IEC is necessary for services/technology only "on the date of rendering services for availing benefits under the FTP" (para 2.05(a)) — i.e., not a general precondition for service exports (resolves an earlier open question).
- **Exempt categories** are listed in HBP 2.07 (see SOURCES).
- Fee: ₹500 is from an undated DGFT overview [3]; modification/update fees not stated.

## Consequences
Deactivated IEC cannot be used for import/export activities on the portal/customs systems until re-activated by updating (practical effect: customs/portal blocks — not detailed in the opened text). Non-update within 30 days of change breaches HBP 2.14(b).

## Interactions
IEC application (`PROC-IEC-001`), RCMC (`PROC-RCMC-001/002`; e-RCMC pulls IEC profile data), customs (`PROC-CUSTOMS-001`), GST/LUT (`PROC-GST-026`), PAN changes/consolidations, business-conversion events (`PROC-ITAX-039`, `PROC-MCA-*`).

## Professional boundary
Simple online task; consultants needed for succession/transfer of authorisations and Regional Authority requests.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** IEC status (active/de-activated); last update date; change events (constitution, address, bank, primary details, PAN change) with dates; current date; whether details changed since last update; unredeemed authorisations.
**CONDITIONS:** IF IEC exists → each year between 1 April and 30 June: update or confirm online [1]. IF not updated in the period → IEC de-activated; reactivate by updating [1]. IF change in constitution/address/bank/primary details → update within 30 days of change [2]. IF business succession with new PAN → new IEC within 30 days [2]. IF surrender desired → all authorisations/obligations closed/transferred [2]. Exempt IEC categories per HBP 2.07 (no IEC).
**OUTPUTS:** annual reminder (April–June); 30-day event deadline; deactivation risk flag; surrender/transfer steps; escalation for succession cases.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| IEC number and status (active/de-activated), last update date | Annual cycle | IEC-001/002 | Yes | No | No | Yes |
| Constitution/address/bank/name/PAN change events with dates | 30-day rule | IEC-002, ENTFORM-*, MCA-009/010 | Yes | No | **Yes** | Event log |
| Outstanding authorisations (advance authorisation, EPCG) | Surrender/transfer | IEC-002 | Yes | No | Partly | Later |

## Open questions (REQUIRES VERIFICATION)
Portal mechanics and deactivation date; update/modification fees; whether a Trade Notice sets the annual April–June window each year; effect of deactivation on customs clearances and RCMC; treatment of IECs for entities that only export services.
