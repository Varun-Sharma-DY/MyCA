# MSME Delayed Payment / Samadhaan — Extracted Knowledge

Sources: `../../01_raw_sources/other/msme_delayed_payment_samadhaan/SOURCES.md` ([#]). Procedure `PROC-MSME-001`. Confidence: **PARTIALLY VERIFIED** (official portal opened; Act text not readable; case law by commentary only).

## Two sides — keep distinct
| Side | Nature | Obligation/right |
|---|---|---|
| **Supplier (micro/small enterprise)** | Right/remedy — optional, initiated by the supplier | File a reference with MSEFC via Samadhaan/ODR when payment is delayed beyond 45 days from acceptance [1] |
| **Buyer (any buyer, esp. companies)** | Ordinary payment obligation + reporting | Pay within agreed period, never more than 45 days from acceptance/deemed acceptance (s.15) [4]; interest exposure (s.16) [1]; disclosure of unpaid MSME dues (s.22) and MSME Form 1 for specified companies [4]; income-tax s.43B(h) deduction timing [7] |

## Legal basis
MSMED Act 2006 ss.15 (payment liability), 16 (compound interest), 17 (recovery), 18 (reference to MSEFC), 19 (application to set aside — 75% deposit), 22 (disclosure); ss.15–24 override inconsistent law [1][5]. Companies Act s.405 / MSME Form 1 (order: MCA; not researched here beyond [4]).

## Applicability / eligibility (supplier)
- Micro or Small enterprise (medium enterprises are not covered by the portal) with **valid Udyam Registration** [1]. Classification per `PROC-UDYAM-001`.
- Registration timing: SC in Mahakali Foods (as reported) — supplier must be a registered MSE on date of contract; later registration operates prospectively [5]. Not verified from judgment.
- Buyer: any buyer of goods/services from such supplier (entity type not restricted in sources).

## Payment timeline
Agreed period in writing must not exceed 45 days from acceptance/deemed acceptance [4]; portal says 45 days [1]. Where no agreement: "appointed day" (s.15) — period **not verified** (commentary elsewhere often says 15 days; not opened). Existing `expense_deductions.md` records 45 days/15 days in s.43B(h) context.

## Interest (s.16)
Compound interest with monthly rests at three times the RBI-notified bank rate [1]. Monthly rests (interest on interest) per commentary [search extract]. Bank rate value not stated here — `REQUIRES VERIFICATION` at computation time. Whether interest is deductible/taxable: not researched.

## Forum and process (supplier) [1]
1. Confirm Udyam registration; gather purchase order/contract, invoice, proof of delivery/acceptance, ledger, reminders.
2. File application on Samadhaan; per portal, new applications go to **MSME ODR Portal (https://odr.msme.gov.in/)** [1] — mechanics not opened.
3. Application forwarded to the state/UT MSEFC (chaired by State Director of Industries) [1].
4. MSEFC conciliation/arbitration (s.18) — reference to be decided within 90 days [1].
5. Award/direction to buyer to pay principal + interest [1]; buyer appeal requires 75% deposit of award amount (s.19) [1]. The 75% rule as stated by the portal is for "non-supplier appellants".
Reported case law: MSEFC reference is maintainable notwithstanding an independent arbitration agreement [5].

## Buyer-side compliance [4][7]
- s.43B(h) Income-tax: payment to micro/small enterprise beyond the s.15 limit is deductible only on payment (`../income_tax/expense_deductions.md`).
- MSME Form 1: specified companies with outstanding dues to MSE suppliers beyond 45 days file half-yearly returns — due **31 Oct** (Apr–Sep) and **30 Apr** (Oct–Mar) [4]. "Specified company" definition, form mechanics: **not verified**.
- s.22: disclose principal and interest unpaid at year-end in annual accounts [4] (companies; applicability to other buyers not verified).
- Buyer has no legal duty to be notified by the supplier of MSME status [4] → practical need for a supplier-status register.
- LLP Form 8 includes MSME-related disclosure — see `../llp/llp_form_8_statement_of_account_solvency.md`.

## Consequences
Buyer: compound interest; enforceable award; deduction disallowance/timing under s.43B(h); reporting default penalties (amounts per [4], unverified). Supplier: no penalty for not filing; limitation for filing not researched → `REQUIRES VERIFICATION`.

## Professional boundary
Supplier: simple reference user-executable; contested cases (validity of Udyam date, arbitration clauses, set-off) → advocate. Buyer: disclosure/Form 1 and deductibility → CA.

## Interactions
Udyam (`PROC-UDYAM-001`), income tax s.43B(h), MCA disclosures, LLP Form 8, supplier/vendor management.

## RULE-EXTRACTION CANDIDATES
**INPUTS (supplier):** Udyam number and category; Udyam registration date; contract date; invoice/acceptance dates; amount unpaid; buyer identity/state; written payment terms. **INPUTS (buyer):** list of suppliers with MSE status/Udyam date; payment dates vs acceptance dates; entity type (company/LLP/other); year-end unpaid balances.
**CONDITIONS:** IF supplier is micro/small AND Udyam valid AND supply on/after registration [1][5] AND payment delayed beyond 45 days from acceptance [1][4] → supplier may refer to MSEFC. IF agreed period >45 days → treated as 45 (cap) [4]. IF company buyer with MSE dues beyond 45 days → MSME Form 1 half-yearly [4]. IF buyer pays micro/small supplier beyond s.15 limit → s.43B(h) timing effect [7]. IF buyer appeals award → 75% deposit [1]. Medium enterprise → not eligible [1]. Mutually exclusive: supplier vs buyer perspectives; MSEFC reference vs civil route (choice not researched).
**OUTPUTS:** supplier remedy available; interest exposure (3× bank rate compounded monthly); MSME Form 1 filing (dates 31 Oct/30 Apr); s.22 disclosure; deduction timing flag; escalation.
No penalty amounts or limitation period extractable.

## Business-profile gaps
| Missing input | Why | Depends | Entity/state | Onboarding? |
|---|---|---|---|---|
| Whether business itself is micro/small Udyam-registered (+ registration date) | Supplier eligibility | MSME, UDYAM | Not entity-specific | Yes (from Udyam capture) |
| Supplier MSME-status register and Udyam dates (buyer side) | s.43B(h), Form 1, s.22 | MSME, income tax | No | Later (vendor master) |
| Invoice acceptance date & payment terms | Delay computation | MSME | No | Later (transaction-level) |
| Entity type (company vs LLP vs other) | Form 1 / s.22 scope | MSME, MCA, LLP-001 | Entity-specific | Already collected |
| State of supplier/buyer | Which MSEFC | MSME | State-specific (council per state) | Yes |

## Open questions (REQUIRES VERIFICATION)
Act text for ss.15–23; appointed-day and deemed-acceptance rules; s.17; MSME Form 1 exact scope/penalty; limitation for filing; ODR portal mechanics; holdings of 2024 INSC 565 and 2025 INSC 91; current bank rate; medium-enterprise exclusion.
