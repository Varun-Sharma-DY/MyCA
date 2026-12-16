# RCMC Renewal — Extracted Knowledge

Sources: `../../01_raw_sources/import_export/rcmc_renewal/SOURCES.md` ([#]); background in `rcmc_application.md`. Procedure `PROC-RCMC-002`. Confidence: **SUPPORTED** (DGFT policy/procedure/user-guide text opened).

## What it is
Renewal of an RCMC after the five-year validity has ended, through the DGFT e-RCMC module.

## Validity cycle (current) [1][2]
- RCMC is deemed valid from **1 April of the licensing year in which it was issued** and valid for **five (financial) years ending 31 March** of the licensing year, "unless otherwise specified" [1][2].
- **Renewal is available only for certificates that have expired** [2][3] — the portal does not offer early renewal. (Note: the fee/period for a gap is not stated.)

## Portal procedure (v4.0) [2]
Services > e-RCMC > **Renewal of RCMC** → Start fresh application (or continue draft) → select the expired RCMC (details pre-populated from the latest issued/amended certificate) → declare profile updated → RCMC details: EPC/Commodity Board and fee details (fee paid to the EPC outside the portal can be recorded), product group/panel, certifications, export products/services (ITC(HS), bulk upload), TDS section → attach documents → declaration → **sign** → payment gateway → e-receipt.

## Related actions [2]
- **Amendment** — active RCMC holder updates issued certificate details online.
- **Surrender** — available for active or expired certificates (Services > e-RCMC > Surrender of RCMC).
- **Change intimation** — within one month of change in ownership/constitution/name/address (HBP para 2.82) [1].

## Consequences
FTP requires a valid RCMC for authorisations/benefits (FTP 2.57) [4]; an expired RCMC therefore blocks such applications until renewal (inference; not stated in the opened text). De-registration/appeal rules as in `PROC-RCMC-001`.

## Interactions
IEC annual update (`PROC-IEC-002`) — keep IEC profile current so the RCMC application auto-populates; RCMC issuance (`PROC-RCMC-001`).

## RULE-EXTRACTION CANDIDATES
**INPUTS:** RCMC number, issuing authority, issue date and licensing year, expiry date (31 March of fifth year), current date; benefit applications planned.
**CONDITIONS:** IF today after expiry (i.e., on/after 1 April following the fifth year) → certificate expired → renewal application permitted [2][3]. IF today before expiry → portal renewal not available (only amendment) [2]. IF applying for FTP benefit → valid RCMC required [4]. IF changes in constitution → intimate within one month [1].
**OUTPUTS:** expiry date; renewal window opening date; reminder before expiry; renewal filing steps; escalation for lapses affecting scheme applications.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| RCMC register (number, EPC, dates) | Renewal calendar | RCMC-001/002 | Yes | No | No | Yes |
| Planned FTP scheme applications and dates | Impact of lapse | RCMC-002 | Yes | No | **Yes** | Later |

## Open questions (REQUIRES VERIFICATION)
Renewal fee and any late fee; validity end date arithmetic for certificates issued in different licensing years; consequence of using an expired RCMC; EPC-specific renewal documents; latest portal version after Jan 2025.
