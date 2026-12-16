# Private Trust Registration — Extracted Knowledge

Sources: `../../01_raw_sources/other/private_trust_registration/SOURCES.md` ([#]). Procedure `PROC-ENTFORM-009`. Confidence: **SUPPORTED** for the Trusts Act/Registration Act formation mechanics (bare-Act text opened); **NOT RESEARCHED** for tax treatment and state stamp duty.

## What it is
Creation of a **private trust** — an obligation annexed to the ownership of property, arising out of a confidence reposed in and accepted by the owner (the trustee), for the benefit of another (the beneficiary) or of another and the owner [2]. Governed by the Indian Trusts Act 1882, which the Act's own Statement of Objects expressly confines to private/family-type trusts, carving out Muhammadan waqf and Hindu/Buddhist religious and charitable endowments [1] — those fall under `PROC-ENTFORM-010` (public charitable trust) instead.

## Who may create a trust, and how [5][4]
- **Author:** any person competent to contract (Indian Contract Act 1872 s.11); a minor only with the permission of a principal Civil Court of original jurisdiction [5].
- **Creation test (s.6):** the author must indicate, with reasonable certainty, (a) an intention to create a trust, (b) its purpose, (c) the beneficiary, and (d) the trust-property — and (unless created by will, or the author is himself the trustee) must **transfer** the trust-property to the trustee [4].
- **Subject-matter (s.8):** must be property transferable to the beneficiary; a mere beneficial interest under an existing trust cannot itself be settled into a new trust [6].
- **Trustee (s.10):** any person capable of holding property; no one is bound to accept a trusteeship, and acceptance/disclaimer is by words or conduct indicating the decision with reasonable certainty [7].

## Registration requirement — the operative compliance step
- **Immovable property (s.5):** a trust of immovable property is **valid only** if declared by a **non-testamentary instrument in writing, signed by the author or the trustee, and registered** — or by the will of the author/trustee [3].
- **Movable property (s.5):** valid only by such a registered instrument, or by actually transferring ownership of the property to the trustee [3].
- **Registration mechanics (Registration Act 1908):** a trust deed relating to immovable property of ₹100+ value falls within the compulsorily-registrable instruments under s.17(1)(b) [8]; it must be **presented for registration within 4 months of execution** (s.23), subject to condonation provisions in ss.24–26 (not detailed here) [9]. Registration is at the jurisdictional **Sub-Registrar's office** (state Registration Department), not a central/online MCA-style portal.
- **Fraud carve-out:** s.5's registration/writing requirement does not apply where it would itself be used to effectuate a fraud [3].

## Process (as reconstructed from the statutory chain — no single official step-by-step portal exists)
1. Settlor(s)/author decide the trust's purpose, identify beneficiary(ies) and trust-property, and select trustee(s) who accept the trusteeship.
2. Draft a trust deed satisfying s.6's four certainty requirements.
3. Pay applicable **stamp duty** (state-specific, `REQUIRES VERIFICATION`) on the deed.
4. Present the deed for registration at the Sub-Registrar within 4 months of execution (s.23), with the author/trustee's signature and, for immovable trust-property, transfer of title as required.
5. Obtain the registered deed; apply for PAN of the trust (out of scope here — see income-tax PAN procedures) for banking/compliance purposes.

## Interactions
`PROC-ENTFORM-010` (public charitable trust — separate governing framework); PAN/income-tax registration of the trust entity (not researched here); `HUF-Creation.md` (contrast — HUF is not a trust and needs no registration instrument).

## Consequences of non-registration
A trust of immovable (or movable, per s.5) property that is not created by a registered instrument (or, for movables, without actual transfer) is **not valid** as a trust under the Act [3] — the central legal consequence, verified from primary text.

## Professional boundary
Drafting the trust deed (purpose, beneficiary class, trustee powers, revocability), stamp-duty computation, and any tax-structuring implications should go to an advocate/CA; the registration filing itself is largely procedural once the deed is settled.

## RULE-EXTRACTION CANDIDATES
**INPUTS:** trust-property type (movable/immovable); author's contractual capacity; whether author is a minor; whether trust created by instrument or by will; date of execution of the deed.
**CONDITIONS:** IF trust-property is immovable → registered non-testamentary instrument (or will) mandatory for validity [3]. IF trust-property is movable → registered instrument OR actual transfer of ownership to trustee [3]. IF deed is a non-testamentary instrument creating/declaring rights in immovable property of value ≥₹100 → compulsorily registrable under Registration Act s.17(1)(b) [8]. IF deed executed → must be presented for registration within 4 months (subject to condonation) [9]. IF author is a minor → Civil Court permission required [5].
**OUTPUTS:** validity flag for the trust; registration-deadline obligation (4 months); escalation flag for deed drafting.

## Business-profile gaps
| Missing input | Why | Depends | Entity-specific? | Threshold-based? | Transaction-based? | Onboarding field? |
|---|---|---|---|---|---|---|
| Trust-property type (movable/immovable) | Governs s.5 validity route | ENTFORM-009 | Yes | No | No | Yes (at formation) |
| Deed execution date | 4-month registration clock (s.23) | ENTFORM-009 | Yes | No | **Yes** (deadline) | Yes |
| State of registration (for stamp duty) | Duty rate varies by state | ENTFORM-009 | Yes | No | No | Yes |

## Open questions (REQUIRES VERIFICATION)
State-specific stamp duty rates on trust deeds; Registration Act ss.24–26 condonation mechanics for late presentation; PAN/income-tax filing obligations of a private trust (ss.160–164 Income-tax Act 1961, and Income-tax Act 2025 successor provisions); whether any state imposes an additional trust-registration statute for private trusts beyond the central Acts used here.
