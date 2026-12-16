:::cover

:::pagebreak

#front CERTIFICATE

This is to certify that the project report entitled **"MyCA – Business Compliance OS"** is a bona fide record of the work carried out by [[Student name(s)]], bearing enrolment number(s) [[Enrolment number(s)]], in partial fulfilment of the requirements for the award of the degree of [[Degree and programme]] at [[Institution name]], during the academic year [[Academic year]].

The work described in this report was carried out under the supervision of the undersigned. To the best of the supervisor's knowledge, the report has not been submitted to any other university or institution for the award of any degree or diploma.

:::signatures Project Guide: [[Name, designation]] | Head of Department: [[Name]] | External Examiner: [[Name, affiliation]]

Place: [[Place]]  
Date: [[Date of submission]]

:::pagebreak

#front DECLARATION

The undersigned declare that this report, entitled **"MyCA – Business Compliance OS"**, is the outcome of the project work described in it and that, except where an external source is acknowledged through a numbered citation, the text, diagrams, tables and screenshots have been prepared by the undersigned from the project's own source code, repository and test runs.

All screens, names, identifiers and figures shown in the application and reproduced in this report belong to a fictional demonstration data set; none of them describes a real person or business. The report distinguishes the capabilities that are implemented from those that run in demonstration mode and those proposed for the server tier. The report has not been submitted, in whole or in part, for any other degree or diploma.

Similarity-check report reference: [[Reference of the institutional similarity-check report]]

:::signatures Student(s): [[Name(s) and enrolment number(s)]]

Place: [[Place]]  
Date: [[Date]]

:::pagebreak

#front ACKNOWLEDGEMENT

The undersigned record their gratitude to [[Guide name and designation]] for guidance, regular review of the work and constructive criticism during the project, and to [[Head of Department]] and the faculty of [[Department name]], [[Institution name]], for the academic environment and facilities that made the work possible.

Thanks are also due to the maintainers of the open-source tools on which the application is built, in particular React, TypeScript, Vite, Tailwind CSS, React Router and Vitest, and to the authors of the publications listed in the References, whose work shaped the design of the access-control model, the activity ledger and the rule evaluator.

Finally, the authors thank their families and friends for their support and patience during the preparation of this report. [[Any additional acknowledgements]]

:::pagebreak

#front ABSTRACT

Businesses in India meet statutory obligations under several independent regimes: indirect tax, tax deducted at source, company law, labour-welfare schemes and state levies. Each regime has its own portal, form, periodicity and evidence requirement, and owners of small enterprises often track them through memory, spreadsheets and occasional professional advice. Missing information and conflicting figures are therefore discovered late, at the moment of filing.

This project presents MyCA – Business Compliance OS, a web application that organises obligations, guides their preparation and preserves the evidence behind each step, while deliberately leaving the act of filing with the user on the official portal. The client tier is built with React 19, TypeScript, Vite and Tailwind CSS in a layered architecture of screens, hooks, 39 service modules and 19 repositories behind explicit contracts. It provides an onboarding wizard for ten entity types, a business profile with explained data gaps, a ten-stage guided workflow for each obligation, a records repository with SHA-256 fingerprints and confidence-gated confirmation of extracted values, reconciliation governed by a five-level source-trust ranking, a government-notice register with a guarded status machine, six-role access control over twenty permissions, and a hash-chained activity ledger whose integrity can be verified on screen.

A research data set of 216 collected sources has been converted into 93 machine-readable procedure records holding 225 rules and 269 obligations, and a rule engine based on three-valued (true, false, unknown) logic evaluates them while keeping missing facts explicit.

The application runs in a demonstration mode on a fictional business, with a data client that reproduces a 25-endpoint REST catalogue. A server tier built on Node.js, PostgreSQL and Python services is specified as the proposed deployment architecture. The type check succeeds and all 188 automated unit tests pass. The report documents the design, implementation and evaluation of the system and the path to multi-user deployment.

**Keywords:** compliance management; role-based access control; tamper-evident audit log; rule engine; three-valued logic; data provenance; React; India.

:::pagebreak

#front TABLE OF CONTENTS

:::toc

:::pagebreak

#front LIST OF FIGURES

:::lof

#front LIST OF TABLES

:::lot
