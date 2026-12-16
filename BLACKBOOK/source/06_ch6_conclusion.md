# Conclusion and Future Scope

## 6.1 Conclusion

The project set out to bring the facts, records and deadlines of an Indian business into one workspace without hiding uncertainty and without acting for the user with an authority. The result is a layered web application of 282 source files with onboarding, a profile and dashboard with explained data gaps, a ten-stage preparation workflow, a records repository with integrity fingerprints, reconciliation with a trust ranking, a guarded notice register, role-based access and a hash-chained ledger. A research data set was converted into 93 rule records evaluated by a three-valued engine, and a three-tier deployment architecture was specified for multi-user operation. The type check passes and all 188 unit tests pass.

The distinctive result is a consistent treatment of doubt. A missing fact becomes "unknown", an unresolvable deadline becomes "no date, with a reason", a conflict stays visible until the user records a decision, an unconfirmed value is labelled as such, and an edited history can be detected. These behaviours are small, testable modules, visible on the screens of Chapter 5.

## 6.2 Objectives Accomplished

{tab:eval} maps each objective to its evidence. All seven objectives are met for the client tier on demonstration data. Two carry a defined next step: access control (O5) is enforced in the client and is specified for server-side enforcement, and the rule engine (O6) is verified by its tests and is ready for integration with the screens once the fact mapping of Section 4.8 is in place.

## 6.3 Scope of the Present Release

:::table limits | Scope boundaries of the present release | w=4,5.5
| Boundary | Planned resolution |
|---|---|
| Data kept in the browser's Web Storage | PostgreSQL and object storage in the server tier |
| Demonstration sign-in without password verification | Hashed passwords and server sessions |
| Permission checks enforced in the client | Middleware enforcing the same policy table on the server |
| Audit chain without a secret key | Server-held key or external anchoring of the chain head |
| Extraction, accounting sync and assistant in demonstration mode | Python extraction service and read-only connectors |
| Rule engine not yet integrated with the screens | Fact-identifier mapping; count and period support |
| Rule data set awaiting primary-source verification | Verification stage and amendment tracking |
| Tests cover the decision logic | Component, end-to-end and usability testing |

## 6.4 Future Scope

1. **Server tier.** Implement the Node.js API, PostgreSQL schema and Python extraction service of Section 3.1.5, with password hashing, server-side authorisation and HTTP repository adapters; the repository contracts were written for this step.
2. **Connect the rule engine.** Map the business model to the data set's fact identifiers, resolve the known engine gaps (count conditions, period-based deadlines), and let the compliance centre and calendar consume engine output while keeping the review bucket and caveats visible.
3. **Complete verification.** Verify each procedure against primary sources through the research protocol, permit the verified tier only then, and track amendments.
4. **Extraction and assistant.** Connect the production extractor and extend the assistant's knowledge base, keeping a confidence and a source reference for every value, and evaluate both on a labelled sample.
5. **Ledger, integrations and testing.** Add keyed anchoring of the chain head, read-only accounting connectors with deadline reminders, and component, end-to-end and usability testing.
