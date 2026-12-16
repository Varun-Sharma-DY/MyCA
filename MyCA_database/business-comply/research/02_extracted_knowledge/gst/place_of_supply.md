# GST Place of Supply — Extracted Knowledge

Structure per `CLAUDE.md` §10. Sources: `../../01_raw_sources/gst/place_of_supply/SOURCES.md`.

## Legal Basis

IGST Act, 2017 — **Section 7** (what counts as inter-state supply), **Section 8** (what counts as intra-state supply), **Section 10** (place of supply of goods, domestic), **Section 11** (place of supply of goods, import/export), **Section 12** (place of supply of services, both supplier and recipient in India), **Section 13** (place of supply of services, either party outside India). **Finance Act, 2026** (assented 30 March 2026) omitted **Section 13(8)(b)** (intermediary services), effective 30 March 2026.

## Why Place of Supply Matters (Consequence Rule)

Place of supply is not itself a tax — it is the **determinant** of which tax type applies:

- **Supplier's location = Place of supply, same State/UT** → **intra-state supply** (Section 8) → **CGST + SGST/UTGST**.
- **Supplier's location ≠ Place of supply, or different States/UTs** → **inter-state supply** (Section 7) → **IGST**.
- **Supply to/by a Special Economic Zone (SEZ) developer/unit is never treated as intra-state**, even where supplier and SEZ are physically in the same state — always IGST, and typically zero-rated (cross-referenced to `../lut.md`/`../gst_refunds.md`).
- **Export of goods/services** is deemed inter-state and zero-rated (cross-referenced to `../lut.md`).

## Place of Supply of Goods (Section 10 — domestic)

| Scenario | Place of supply |
|---|---|
| Supply involves movement of goods (by supplier, recipient, or any other person) | Location of goods **at the time movement terminates for delivery** to the recipient |
| No movement of goods (e.g., sold as-is at a location) | Location of goods **at the time of delivery** |
| Goods assembled/installed at site | Place of such installation/assembly |
| Goods supplied on board a conveyance (vessel/aircraft/train/motor vehicle) | Location at which the goods are **taken on board** |
| "Bill to" ship to" — third-party direction | Deemed place of supply is the **third party's** (billed-to person's) principal place of business, not the actual delivery address |

## Place of Supply of Goods (Section 11 — import/export)

| Scenario | Place of supply |
|---|---|
| Goods imported into India | Location of the **importer** |
| Goods exported from India | Location **outside India** (making it inter-state/zero-rated by definition) |

## Place of Supply of Services — Domestic (Section 12, both parties in India)

**Default rule (12(2)):**
- Recipient is **registered** → place of supply = **recipient's registered location**.
- Recipient is **unregistered**: if address on record exists → recipient's address on record; otherwise → **supplier's location**.

**Specific-category overrides (12(3)–12(14)):**

| Category | Place of supply |
|---|---|
| Immovable property / lodging / boat-and-vessel-related services | Location of the immovable property/boat/vessel; if outside India, recipient's location |
| Restaurant, catering, personal grooming, fitness, beauty treatment, health services | Location where the service is **actually performed** |
| Training and performance appraisal | Registered recipient → recipient's location; unregistered → location where actually performed |
| Admission to an event / amusement park | Location where the event/park is held |
| Organisation of an event (registered recipient) | Recipient's location; (unregistered recipient) → event location, or if outside India, event-organiser's location |
| Transportation of goods | Registered recipient → recipient's location; unregistered → location where goods are handed over for transport |
| Passenger transportation | Registered recipient → recipient's location; unregistered → **point of boarding** |
| Services on board a conveyance | **First scheduled point of departure** of that conveyance |
| Telecommunication services | Varies by service type — fixed line/leased circuit: installation location; mobile/DTH (post-paid): billing address; mobile/DTH (pre-paid via selling agent): agent's location; other pre-paid: location of sale/recharge |
| Banking and other financial services (incl. stock broking) to account holders | Recipient's address on the supplier's records; if none, supplier's location |
| Insurance services | Registered recipient → recipient's location; unregistered → recipient's address on record, else supplier's location |
| Advertisement services to Central/State Government | Apportioned across each State/UT in proportion to the amount attributable to that State/UT (specified apportionment basis) |

## Place of Supply of Services — Cross-Border (Section 13, at least one party outside India)

**Default rule (13(2)):** location of the **recipient** of the service — this is a destination-based default, unlike Section 12's registered-vs-unregistered split.

**Specific-category overrides (13(3)–13(13)):**

| Category | Place of supply |
|---|---|
| Services requiring physical presence of goods (e.g., repair) | Location where the service is actually performed; **exception**: goods temporarily imported into India for repair and re-exported without home-use — place of supply reverts to the default recipient-location rule |
| Services requiring physical presence of the recipient (e.g., personal-care services) | Location where actually performed |
| Immovable property-related services | Location of the immovable property |
| Admission to / organisation of an event | Location where the event is held |
| Banking/financial/intermediary services **[HISTORICAL for intermediary, until 29 March 2026]** | Location of the **supplier** |
| **Intermediary services [CURRENT, from 30 March 2026 — Finance Act 2026 omission of Section 13(8)(b)]** | **Location of the recipient** (falls under the Section 13(2) default now that the specific override is removed) — a landmark shift enabling Indian intermediaries (agents/brokers facilitating supply between two other parties) serving overseas principals to now qualify their own service as an **export**, zero-rated, where previously the supplier-location rule kept such services taxable in India regardless of the overseas recipient |
| Transportation of goods (other than by mail/courier) | Destination of the goods |
| Passenger transportation | Location where the passenger embarks for the continuous journey |
| Services on board a conveyance | First scheduled point of departure |
| Online Information Database Access and Retrieval (OIDAR) services | Location of the **recipient** (with a deemed-location test based on multiple non-conflicting indicators — billing address, IP address, bank details, etc.) — not exhaustively detailed in this pass, flagged as an open question |

## Export of Services — Four-Condition Test (Section 2(6), IGST Act)

Cross-referenced from `../lut.md`, restated here for completeness since place of supply is one of the four conditions:
1. Supplier located in India.
2. Recipient located outside India.
3. **Place of supply is outside India** (this is precisely where Section 13's rules apply).
4. Payment received in convertible foreign exchange (or INR where RBI permits) and supplier/recipient are not merely establishments of the same distinct legal person.

## The Section 13(8)(b) Amendment — Central Highlighted Finding

Before 30 March 2026, an "intermediary" (a broker/agent arranging or facilitating a supply between two other persons, without itself supplying on its own account) had its place of supply fixed at the **supplier's own location** (Section 13(8)(b)), regardless of where its principal/overseas client was located. This meant Indian intermediaries billing genuinely overseas clients could **never** treat that billing as an export — it was always taxable in India. The **Finance Act, 2026** (Presidential assent 30 March 2026), implementing the 56th GST Council Meeting's (September 2025) recommendation, **omitted Section 13(8)(b) entirely**. Intermediary services now fall under the **Section 13(2) default (recipient's location)**, so a genuine overseas-client intermediary arrangement can now qualify as an export and be zero-rated — a direct, structural relief for India's large outsourced-sales/agency-services export sector. Prospective only (not retroactive). `REQUIRES VERIFICATION` against primary Finance Act 2026 gazette text despite strong (6+ source) corroboration.

## Dependencies on Other GST Procedures

- **GST Invoicing** (`../invoicing.md`) — place of supply is a mandatory invoice particular (Rule 46), and determines whether IGST or CGST+SGST is charged on the invoice.
- **GST Payment & Ledgers** (`../payment_and_ledgers.md`) — the IGST-vs-CGST/SGST split flows directly into which liability head is credited.
- **LUT / GST Refunds** (`../lut.md`, `../gst_refunds.md`) — export/zero-rated-supply determination depends on place of supply being outside India.
- **RCM** (`../rcm.md`) — import of services relies on Section 13's cross-border rules to establish that a supply is properly characterized as received from outside India.
- **Time of Supply** (`../time_of_supply.md`, researched in this same task) — a distinct but related determinant; place of supply answers "where," time of supply answers "when."
- **GST Valuation** (`../valuation.md`, researched in this same task) — valuation and place of supply are independent determinations that together complete the tax computation.

## Professional Escalation

Per `CLAUDE.md` §13:
- Any multi-state or multi-jurisdiction transaction where the applicable category (default vs. specific override) is genuinely ambiguous.
- Intermediary-services characterization (is this arrangement genuinely an "intermediary" service, or a principal supply on the agent's own account?) — a frequently litigated distinction, now with direct, elevated financial stakes given the Section 13(8)(b) amendment.
- OIDAR classification and the multi-indicator recipient-location test.
- Advertisement-to-government apportionment computations spanning multiple states.

## Sources

See `../../01_raw_sources/gst/place_of_supply/SOURCES.md` (21 sources: 6 official/T1–T2, 15 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** Core Section 10–13 framework is well-corroborated. The Section 13(8)(b) omission (30 March 2026) is corroborated by 6+ sources but not primary-text-verified — flagged accordingly, consistent with this project's standing practice (cf. the Section 34(2) finding in the prior task). No conflict logged.

## Open Questions

1. OIDAR services' complete place-of-supply test (multi-indicator recipient-location determination) — not exhaustively researched — `REQUIRES VERIFICATION`.
2. Exact apportionment formula for advertisement services to government spanning multiple states — `REQUIRES VERIFICATION`.
3. Full "bill to/ship to" third-party-direction mechanics for Section 10 goods — cross-checked at a summary level only — `REQUIRES VERIFICATION`.
4. Primary Finance Act 2026 gazette text for the Section 13(8)(b) omission — not independently fetched — `REQUIRES VERIFICATION` despite strong corroboration.
5. Whether any transitional/savings clause applies to intermediary-service contracts spanning the 30 March 2026 changeover date — not addressed in sources found — `REQUIRES VERIFICATION`.
