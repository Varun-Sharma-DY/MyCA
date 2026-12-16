# Income Tax TDS on Insurance Commission & Life Insurance Policy Payouts (Sections 194D/194DA)

Built from `../../02_extracted_knowledge/tds_tcs/tds_insurance_194d_194da.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-TDS-013 (new)
- **Procedure name:** TDS on Insurance Commission & Life Insurance Policy Payouts (Sections 194D/194DA)
- **Compliance category:** TDS/TCS
- **Authority:** Income Tax Department / CBDT.

## WHAT / WHY

The TDS obligations within the insurance ecosystem: Section 194D (2% on insurance commission/brokerage to a resident agent, >₹20,000 threshold) and Section 194DA (2% on the taxable portion of a life insurance policy payout to a resident policyholder, per the Section 10(10D) exemption boundary) — both consolidating into Section 393(1) of the 2025 Act.

## WHEN (Trigger)

Section 194D: payment of insurance commission/brokerage to a resident agent exceeding ₹20,000 in the relevant period. Section 194DA: payout of a life insurance policy to a resident policyholder, to the extent the payout exceeds the Section 10(10D) exempt amount.

## WHAT INFORMATION IS REQUIRED

Agent/policyholder residency and PAN status; commission amount (194D); policy payout amount and Section 10(10D) exemption computation (194DA, cross-referenced as out of this procedure's own scope).

## WHAT DOCUMENTS ARE REQUIRED

Commission payment records (194D); policy maturity/surrender documentation (194DA); TDS certificate (cross-referenced to `TDS-Returns-Certificates.md`).

## HOW — Step-by-Step

1. **194D**: Check whether commission paid to a resident agent exceeds ₹20,000; if so, deduct 2%.
2. **194DA**: Determine the Section 10(10D)-exempt portion of the policy payout (professional input recommended); deduct 2% on the taxable remainder only.
3. Deposit and report via the standard Section 393(1) mechanism.

## WHERE

Standard TAN-based TDS deposit/return mechanism.

## WHAT HAPPENS AFTER

TDS credit reflects in the recipient's Form 26AS/AIS.

## WHAT IF SOMETHING GOES WRONG

Cross-referenced in full to `TDS-TCS-Interest-Penalties-Defaults.md`. For 194DA specifically, an incorrect Section 10(10D) exemption determination risks either under-deduction (assessee-in-default exposure) or over-deduction (a refund-recovery burden on the policyholder).

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Determining the Section 10(10D) exempt portion of a life insurance payout.
- Insurance-agent commission-structuring questions affecting Section 194D applicability.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 194D threshold check | AUTOMATABLE | Given commission-payment data. |
| Section 10(10D) exemption computation | PROFESSIONAL JUDGMENT REQUIRED / MUST COME FROM OFFICIAL RECORDS | Policy-specific facts (premium-to-sum-assured ratio, policy date) determine exemption eligibility — not reliably automatable without deep tax-rule encoding. |

## MyCA Applicability Connection

### Applicability level

**Payment-level for 194D; payment-level with an embedded exemption-computation dependency for 194DA** — the latter cannot be correctly automated without first resolving the Section 10(10D) exemption question, a genuinely different applicability shape from a simple threshold-gated TDS category.

### Genuine gaps discovered

1. **No structure computes the Section 10(10D) life-insurance exemption** — a prerequisite fact for any correct Section 194DA determination, currently entirely outside this project's researched scope.
2. **No structure tracks insurance-agent commission aggregation** for the ₹20,000 Section 194D threshold.
3. This procedure has a narrower direct-applicability population within MyCA's SME-focused user base (most relevant to insurance agents/intermediaries as payees, and to insurers/policy-payers as deductors) compared to more broadly-applicable TDS categories.

## Sources

`../../01_raw_sources/tds_tcs/tds_insurance_194d_194da/SOURCES.md` (8 sources: 5 official/T1–T2, 3 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (4 items), notably the unresolved Section 10(10D) exemption boundary.

## Last Verified

- **Last verified date:** 2026-09-11 (initial draft research date — not a verification pass).
- **Source publication/update date:** Section 194D rate/threshold change effective 1 April 2025; Section 194DA rate change effective 1 October 2024; Section 393(1) consolidation effective 1 April 2026.
