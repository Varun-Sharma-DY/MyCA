# Conclusion and Future Scope

## 6.1 Conclusion

The project set out to bring the facts, records and deadlines of an Indian business into one workspace without hiding uncertainty and without acting for the user with an authority. The result is a layered web application of 282 source files whose client tier provides onboarding, a dashboard and profile that explain missing facts, a compliance centre and calendar, a ten-stage preparation workflow, a records repository with integrity fingerprints, reconciliation with a trust ranking, a guarded notice register, role-based access and a hash-chained activity ledger. A research data set was converted into 93 rule records evaluated by a three-valued engine, and a target backend of Node.js, PostgreSQL and Python services was specified so that the same domain logic can serve many users. The type check passes and all 188 unit tests pass.

The distinctive result is a consistent treatment of doubt. A missing fact becomes "unknown", an unresolvable deadline becomes "no date, with a reason", a conflict stays visible until the user records a decision, an unconfirmed value is labelled as such, and an altered history can be detected. These behaviours are implemented as small, testable modules and are visible on the screens of Chapter 5.

## 6.2 Objectives Accomplished

{tab:eval} maps each objective to its evidence. Objectives O1 to O7 are met in the client tier on demonstration data, and objective O8 is met as a design. Three of them carry a defined next step: production extraction for O3, server-side enforcement for O5, and connection of the rule engine to the screens for O6, once the fact mapping of Section 4.8 is in place.

## 6.3 Scope of the Present Release

{tab:limits} states the boundaries of the present release together with the planned resolution of each.

:::table limits | Scope boundaries of the present release and their planned resolution | w=4,5.5
| Boundary | Planned resolution |
|---|---|
| Data kept in the browser's Web Storage | PostgreSQL and object storage in the target backend |
| Demonstration sign-in without password verification | Argon2id password hashing and server sessions |
| Permission checks enforced in the client | Middleware enforcing the same policy table, with row security |
| Audit chain without a secret key | Server-held key for the chain head |
| Extraction, accounting synchronisation and assistant in demonstration mode | Python extraction service, import parser and read-only connectors |
| Rule engine not yet connected to the screens | Fact-identifier mapping; count and period support |
| Rule data set awaiting primary-source verification | Verification stage of the research protocol |
| Tests cover the decision logic | Component, end-to-end and usability testing |

## 6.4 Future Scope

1. **Target backend.** Implement the Node.js API, the PostgreSQL schema with row security and the HTTP repository adapters in the four increments of Section 3.2.7, followed by the extraction service and the import parser.
2. **Rule-engine integration.** Map the business model to the data set's fact identifiers, add count conditions and period-based deadlines, and let the compliance centre and calendar consume engine output while keeping the review bucket and caveats visible.
3. **Knowledge verification.** Verify each procedure against its primary source through the research protocol, permit the verified tier only then, and track amendments to the underlying provisions.
4. **Connectors and reminders.** Add read-only connectors for TallyPrime and Zoho Books and deliver deadline reminders through the channels the business selects in its collection schedule.
5. **Evaluation.** Add component and end-to-end tests, measure performance under the deployed backend, and conduct a usability study with small-business owners and their professional advisers.
