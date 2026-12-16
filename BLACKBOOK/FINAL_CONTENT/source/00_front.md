:::cover

:::pagebreak

#front ABSTRACT

An Indian business meets its statutory obligations under several independent regimes, including goods and services tax, tax deducted at source, company law and labour-welfare schemes. Each regime has its own portal, return form, periodicity and evidence requirement, while the facts that decide whether an obligation applies are scattered across the owner's memory, accounting software, bank statements and earlier filings. Missing information and conflicting figures are therefore usually discovered at the moment of filing, when there is least time to resolve them.

This report presents MyCA – Business Compliance OS, a web application that organises a business's obligations, guides their preparation and preserves the evidence behind every step, while deliberately leaving the act of filing with the user on the official portal. The client tier, built with React 19, TypeScript and Vite, is organised in layers of screens, hooks, 39 service modules and 19 repositories behind explicit data contracts. It provides an onboarding wizard for ten entity types, a home dashboard and business profile that explain missing facts, a compliance centre and calendar, a ten-stage guided workflow for each obligation, a records repository with SHA-256 fingerprints and confidence-gated confirmation of extracted values, reconciliation governed by a five-level source-trust ranking, a register of government notices, six-role access control over twenty permissions, and a hash-chained activity ledger whose integrity can be verified on screen. A research data set of 216 sources has been converted into 93 machine-readable procedure records, which a rule engine based on three-valued logic evaluates without treating missing facts as false.

The application is functional in a demonstration mode on a fictional business, with a data client that reproduces a 25-endpoint REST interface. A target backend built on Node.js, Express, PostgreSQL and a Python extraction service is specified as the production integration path. All 188 automated unit tests pass and the type check reports no errors. The report describes the design, implementation and evaluation of the system and the engineering steps that lead from the present release to multi-user deployment.

**Keywords:** compliance management; role-based access control; tamper-evident audit log; rule engine; three-valued logic; data provenance; REST architecture; India.

:::pagebreak

#front TABLE OF CONTENTS

:::toc

:::pagebreak

#front LIST OF FIGURES

:::lof

#front LIST OF TABLES

:::lot
